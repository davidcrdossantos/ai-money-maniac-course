import { NextRequest, NextResponse } from 'next/server'
import { subscribe, type ListId } from '@/lib/email-provider'

export const dynamic = 'force-dynamic'

const LISTS: ListId[] = ['free-kit', 'course-waitlist']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const ATTRIBUTION_KEYS = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'landing_page',
  'first_utm_source', 'first_utm_medium', 'first_utm_campaign', 'first_utm_content', 'first_utm_term', 'first_landing_page',
]
// Forms submitted faster than this are almost certainly bots.
const MIN_FILL_MS = 1500

function clean(v: unknown, max = 200): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: real people never see or fill the "website" field.
  // Pretend it worked so bots do not retry.
  if (clean(body.website)) return NextResponse.json({ ok: true })
  const startedAt = Number(body.startedAt)
  if (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true })
  }

  const firstName = clean(body.firstName, 80)
  const email = clean(body.email, 254).toLowerCase()
  const list = clean(body.list) as ListId

  if (!LISTS.includes(list)) return NextResponse.json({ error: 'Unknown list.' }, { status: 400 })
  if (!firstName) return NextResponse.json({ error: 'Please add your first name.' }, { status: 400 })
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })

  const rawAttribution = (typeof body.attribution === 'object' && body.attribution) || {}
  const attribution: Record<string, string> = {}
  for (const k of ATTRIBUTION_KEYS) {
    const v = clean((rawAttribution as Record<string, unknown>)[k])
    if (v) attribution[k] = v
  }

  const result = await subscribe({
    email,
    firstName,
    list,
    attribution,
    pagePath: clean(body.pagePath),
    formLocation: clean(body.formLocation, 50),
  })

  if (!result.ok) {
    return NextResponse.json(
      { error: 'Sorry, that did not go through. Please try again in a minute.' },
      { status: result.error === 'not_configured' ? 503 : 502 }
    )
  }
  return NextResponse.json({ ok: true })
}
