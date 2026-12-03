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

/** First-touch: the first tagged link this browser arrived from. */
export function getFirstTouch(req: NextRequest): AttributionFields {
  return toFields(parseCookie(req, 'aimm_utm_first'))
}

/** Last-touch: the most recent tagged link. */
export function getLastTouch(req: NextRequest): AttributionFields {
  return toFields(parseCookie(req, 'aimm_utm_last'))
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
