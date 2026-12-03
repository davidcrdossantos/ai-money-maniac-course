// lib/attribution-server.ts
// Reads the UTM cookies written by lib/utm.ts on the server, so account sign-ups and
// Stripe purchases can be credited to the video that sent them (works for Google sign-in too).

import type { NextRequest } from 'next/server'

export interface AttributionFields {
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmContent?: string
  utmTerm?: string
  landingPage?: string
}

function parseCookie(req: NextRequest, name: string): Record<string, string> {
  const raw = req.cookies.get(name)?.value
  if (!raw) return {}
  try {
    const parsed = JSON.parse(decodeURIComponent(raw))
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    try {
      const parsed = JSON.parse(raw)
      return parsed && typeof parsed === 'object' ? parsed : {}
    } catch {
      return {}
    }
  }
}

function toFields(o: Record<string, string>): AttributionFields {
  const v = (k: string) => (typeof o[k] === 'string' && o[k] ? o[k].slice(0, 200) : undefined)
  return {
    utmSource: v('utm_source'),
    utmMedium: v('utm_medium'),
    utmCampaign: v('utm_campaign'),
    utmContent: v('utm_content'),
    utmTerm: v('utm_term'),
    landingPage: v('landing_page'),
  }
}

/** Turns a flat map with an optional prefix ("first_") into attribution fields. */
function fromFlat(o: Record<string, unknown> | URLSearchParams | null | undefined, prefix = ''): AttributionFields {
  if (!o) return {}
  const get = (k: string) => (o instanceof URLSearchParams ? o.get(prefix + k) : (o as Record<string, unknown>)[prefix + k])
  const out: Record<string, string> = {}
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'landing_page']) {
    const v = get(k)
    if (typeof v === 'string' && v) out[k] = v
  }
  return toFields(out)
}

/**
 * First-touch: the first tagged link this browser arrived from.
 * Reads the consent-gated cookie first, then a fallback the browser sent explicitly
 * (sign-up body or checkout query string) for visitors who have not accepted cookies.
 */
export function getFirstTouch(req: NextRequest, fallback?: Record<string, unknown> | URLSearchParams | null): AttributionFields {
  const fromCookie = toFields(parseCookie(req, 'aimm_utm_first'))
  if (hasAttribution(fromCookie)) return fromCookie
  const first = fromFlat(fallback, 'first_')
  return hasAttribution(first) ? first : fromFlat(fallback)
}

/** Last-touch: the most recent tagged link. Same fallback rules as getFirstTouch. */
export function getLastTouch(req: NextRequest, fallback?: Record<string, unknown> | URLSearchParams | null): AttributionFields {
  const fromCookie = toFields(parseCookie(req, 'aimm_utm_last'))
  if (hasAttribution(fromCookie)) return fromCookie
  return fromFlat(fallback)
}

export function hasAttribution(a: AttributionFields): boolean {
  return Object.values(a).some(Boolean)
}

/** Flat string map for Stripe metadata (max 500 chars per value). */
export function toStripeMetadata(a: AttributionFields): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(a)) if (v) out[k] = v.slice(0, 500)
  return out
}
