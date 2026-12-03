// lib/utm.ts
// Captures utm_* parameters so each signup can be credited to the YouTube video that sent it.
// Stores two sets in localStorage (with a cookie fallback):
//   first-touch: the first tagged link this browser ever arrived from (never overwritten)
//   last-touch:  the most recent tagged link (overwritten on every tagged visit)
// The signup sends last-touch as utm_* and first-touch as first_utm_*.
//
// Consent: until the visitor accepts analytics cookies, attribution is kept only for the
// current browser session (sessionStorage + a session cookie that expires when the browser
// closes). After they accept, it is saved for 90 days. See components/cookie-consent.tsx.

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
export type UtmKey = (typeof UTM_KEYS)[number]
export type UtmParams = Partial<Record<UtmKey, string>>

const FIRST_KEY = 'aimm_utm_first'
const LAST_KEY = 'aimm_utm_last'
const COOKIE_DAYS = 90

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.split('; ').find(c => c.startsWith(`${name}=`))
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null
}

export const CONSENT_KEY = 'aimm_consent'

export function hasAnalyticsConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === 'granted'
  } catch {
    return false
  }
}

function writeCookie(name: string, value: string, persistent: boolean) {
  if (typeof document === 'undefined') return
  const expires = persistent ? `; expires=${new Date(Date.now() + COOKIE_DAYS * 864e5).toUTCString()}` : ''
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)}${expires}; path=/; SameSite=Lax${secure}`
}

function store(key: string, value: UtmParams) {
  const json = JSON.stringify(value)
  const persistent = hasAnalyticsConsent()
  try {
    if (persistent) window.localStorage.setItem(key, json)
    else window.sessionStorage.setItem(key, json)
  } catch {
    /* storage blocked: cookie below still works */
  }
  writeCookie(key, json, persistent)
}

function load(key: string): UtmParams {
  let raw: string | null = null
  try {
    raw = window.localStorage.getItem(key) ?? window.sessionStorage.getItem(key)
  } catch {
    raw = null
  }
  raw = raw ?? readCookie(key)
  if (!raw) return {}
  try {
    const parsed = JSON.parse(raw)
    return typeof parsed === 'object' && parsed ? parsed : {}
  } catch {
    return {}
  }
}

/** Reads utm_* from the current URL and saves them. Safe to call on every page view. */
export function captureUtmFromUrl() {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const found: UtmParams = {}
  for (const k of UTM_KEYS) {
    const v = params.get(k)
    if (v) found[k] = v.slice(0, 200)
  }
  if (Object.keys(found).length === 0) return
  const withLanding = { ...found, landing_page: window.location.pathname } as UtmParams
  store(LAST_KEY, withLanding)
  if (Object.keys(load(FIRST_KEY)).length === 0) store(FIRST_KEY, withLanding)
}

/** Flat object for the signup request and the GA4 event. */
export function getAttribution(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  const last = load(LAST_KEY) as Record<string, string>
  const first = load(FIRST_KEY) as Record<string, string>
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(last)) if (v) out[k] = v
  for (const [k, v] of Object.entries(first)) if (v) out[`first_${k}`] = v
  return out
}

/** Called when the visitor accepts analytics cookies: keep this session's attribution for 90 days. */
export function persistUtmAfterConsent() {
  for (const key of [FIRST_KEY, LAST_KEY]) {
    const value = load(key)
    if (Object.keys(value).length > 0) store(key, value)
  }
}

/** Called when the visitor rejects analytics cookies: drop any long-lived copies. */
export function clearPersistentUtm() {
  for (const key of [FIRST_KEY, LAST_KEY]) {
    const value = load(key)
    try {
      window.localStorage.removeItem(key)
    } catch {
      /* ignore */
    }
    if (Object.keys(value).length > 0) {
      try {
        window.sessionStorage.setItem(key, JSON.stringify(value))
      } catch {
        /* ignore */
      }
      writeCookie(key, JSON.stringify(value), false)
    }
  }
}
