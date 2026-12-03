'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { getAttribution, hasAnalyticsConsent, UTM_KEYS } from '@/lib/utm'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

type ListId = 'free-kit' | 'course-waitlist'

interface SignupFormProps {
  /** Which list the sign-up joins. Defaults to the free kit. */
  list?: ListId
  /** 'full' stacks the fields with visible labels; 'compact' puts them in one row. */
  variant?: 'full' | 'compact'
  /** Where on the site this form sits. Sent to GA4 and your email tool, e.g. "home-hero". */
  formLocation: string
  buttonLabel?: string
  /** Where to send people after a successful sign-up. Free kit defaults to /free-kit/thanks. */
  redirectTo?: string | null
  successMessage?: string
  className?: string
}

type Status = 'idle' | 'submitting' | 'success' | 'error'

/** Fires a GA4 event and resolves once it is sent (or after 800 ms, so navigation never hangs). */
function sendGaEvent(name: string, params: Record<string, string>): Promise<void> {
  return new Promise(resolve => {
    // Only send to Google Analytics if the visitor accepted analytics cookies
    if (typeof window === 'undefined' || typeof window.gtag !== 'function' || !hasAnalyticsConsent()) return resolve()
    let done = false
    const finish = () => {
      if (!done) {
        done = true
        resolve()
      }
    }
    window.gtag('event', name, { ...params, event_callback: finish, event_timeout: 800 })
    setTimeout(finish, 900)
  })
}

export function SignupForm({
  list = 'free-kit',
  variant = 'full',
  formLocation,
  buttonLabel,
  redirectTo,
  successMessage,
  className = '',
}: SignupFormProps) {
  const router = useRouter()
  const pathname = usePathname()
  const id = useId()
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [attribution, setAttribution] = useState<Record<string, string>>({})
  const startedAt = useRef<number>(0)

  useEffect(() => {
    startedAt.current = Date.now()
    setAttribution(getAttribution())
  }, [])

  const isKit = list === 'free-kit'
  const label = buttonLabel ?? (isKit ? 'Get the free kit' : 'Join the waitlist')
  const target = redirectTo === undefined ? (isKit ? '/free-kit/thanks' : null) : redirectTo

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')

    const trimmedName = firstName.trim()
    const trimmedEmail = email.trim()
    if (!trimmedName) return setError('Please add your first name.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) return setError('Please enter a valid email address.')

    setStatus('submitting')
    const latestAttribution = getAttribution()
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: trimmedName,
          email: trimmedEmail,
          website,
          list,
          startedAt: startedAt.current,
          attribution: latestAttribution,
          pagePath: pathname,
          formLocation,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Sorry, that did not go through. Please try again.')

      // GA4: generate_lead for kit sign-ups (mark it as a key event in GA4), join_waitlist for the course waitlist.
      const gaParams: Record<string, string> = { form_location: formLocation, list }
      for (const k of UTM_KEYS) if (latestAttribution[k]) gaParams[k] = latestAttribution[k]
      await sendGaEvent(isKit ? 'generate_lead' : 'join_waitlist', gaParams)

      setStatus('success')
      if (target) router.push(target)
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Sorry, that did not go through. Please try again.')
    }
  }

  if (status === 'success' && !target) {
    return (
      <div role="status" className={`rounded-xl border border-green-500/40 bg-green-500/10 p-4 text-sm text-green-200 ${className}`}>
        {successMessage ?? 'You are on the list. Check your inbox for a confirmation email.'}
      </div>
    )
  }

  const compact = variant === 'compact'
  const inputClass =
    'w-full rounded-lg border border-gray-700 bg-gray-950 px-4 py-3 text-base text-white placeholder-gray-500 focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-400/40'

  return (
    <form onSubmit={handleSubmit} noValidate className={className} aria-describedby={`${id}-note`}>
      <div className={compact ? 'flex flex-col gap-3 sm:flex-row' : 'space-y-3'}>
        <div className={compact ? 'sm:w-40 sm:shrink-0' : ''}>
          <label htmlFor={`${id}-name`} className={compact ? 'sr-only' : 'mb-1 block text-sm font-medium text-gray-300'}>
            First name
          </label>
          <input
            id={`${id}-name`}
            name="firstName"
            type="text"
            autoComplete="given-name"
            placeholder="First name"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            className={inputClass}
            required
          />
        </div>
        <div className="flex-1">
          <label htmlFor={`${id}-email`} className={compact ? 'sr-only' : 'mb-1 block text-sm font-medium text-gray-300'}>
            Email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className={inputClass}
            required
          />
        </div>

        {/* Honeypot: hidden from people and screen readers, tempting to bots */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor={`${id}-website`}>Website</label>
          <input
            id={`${id}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={e => setWebsite(e.target.value)}
          />
        </div>

        {/* Attribution as hidden fields (also sent in the request body) */}
        {Object.entries(attribution).map(([k, v]) => (
          <input key={k} type="hidden" name={k} value={v} />
        ))}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`rounded-lg bg-green-500 px-6 py-3 text-base font-bold text-black transition-colors hover:bg-green-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-300 disabled:cursor-wait disabled:opacity-70 ${
            compact ? 'sm:shrink-0' : 'w-full'
          }`}
        >
          {status === 'submitting' ? 'Sending...' : label}
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-400">
          {error}
        </p>
      )}
      <p id={`${id}-note`} className="mt-3 text-xs text-gray-500">
        {isKit ? 'Free. After the kit, I email new builds and tool verdicts. ' : ''}Unsubscribe any time.{' '}
        <Link href="/privacy" className="underline hover:text-gray-300">
          Privacy policy
        </Link>
      </p>
    </form>
  )
}
