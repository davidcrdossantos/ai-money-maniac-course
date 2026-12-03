'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CONSENT_KEY, persistUtmAfterConsent, clearPersistentUtm } from '@/lib/utm'

// Cookie banner wired to Google Consent Mode v2.
// The defaults (everything denied) are set in app/layout.tsx before GA loads.
// A footer link ("Cookie settings") reopens this banner by dispatching 'aimm:open-cookie-settings'.

export const OPEN_COOKIE_SETTINGS_EVENT = 'aimm:open-cookie-settings'

declare global {
  interface Window {
    __aimmLoadGA?: () => void
  }
}

/** Deletes Google Analytics cookies (_ga, _ga_*) on this domain and its parent domain. */
function deleteGaCookies() {
  const host = window.location.hostname
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  for (const c of document.cookie.split('; ')) {
    const name = c.split('=')[0]
    if (!name.startsWith('_ga')) continue
    for (const d of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ''}`
    }
  }
}

function updateConsent(granted: boolean) {
  if (granted) {
    // Loads Google Analytics for the first time (defined in app/layout.tsx)
    window.__aimmLoadGA?.()
  } else {
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: 'denied' })
    deleteGaCookies()
  }
}

export function CookieConsent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(CONSENT_KEY)
    } catch {
      stored = null
    }
    if (stored !== 'granted' && stored !== 'denied') setOpen(true)

    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen)
  }, [])

  function choose(granted: boolean) {
    try {
      window.localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied')
    } catch {
      /* storage blocked: choice applies to this page view only */
    }
    updateConsent(granted)
    if (granted) persistUtmAfterConsent()
    else clearPersistentUtm()
    setOpen(false)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-gray-800 bg-gray-950/95 p-4 backdrop-blur-md sm:p-5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-gray-300">
          With your permission, I use Google Analytics cookies, and remember which video link you came from, to see which
          videos and pages are useful. Nothing is stored or sent to Google unless you accept. Essential cookies for logging in
          and checkout are always on.{' '}
          <Link href="/cookies" className="underline hover:text-white">
            Cookie policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={() => choose(false)}
            className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-gray-700"
          >
            Reject
          </button>
          <button
            onClick={() => choose(true)}
            className="rounded-lg bg-green-500 px-4 py-2 text-sm font-bold text-black transition-colors hover:bg-green-400"
          >
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  )
}

/** Footer link that reopens the banner. */
export function CookieSettingsLink({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
      className={className}
    >
      Cookie settings
    </button>
  )
}
