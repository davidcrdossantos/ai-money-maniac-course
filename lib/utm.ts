// lib/utm.ts
// Captures utm_* parameters so each signup can be credited to the YouTube video that sent it.
//
// Consent (strict EU reading):
//   Before the visitor accepts analytics cookies, NOTHING is written to their browser.
//   The tags are kept in page memory only, which survives in-site navigation but not a reload.
//   They are sent with a sign-up the visitor submits themselves (disclosed in the privacy policy).
//   After the visitor accepts, the tags are saved for 90 days (localStorage + a first-party cookie
//   the server can read at checkout). If they reject or withdraw consent, saved copies are deleted.
//
// Two sets are kept: first-touch (first tagged link ever) and last-touch (most recent tagged link).
// Sign-ups send last-touch as utm_* and first-touch as first_utm_*.

export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
export type UtmKey = (typeof UTM_KEYS)[number]
export type UtmParams = Partial<Record<UtmKey | 'landing_page', string>>

export const CONSENT_KEY = 'aimm_consent'
const FIRST_KEY = 'aimm_utm_first'
const LAST_KEY = 'aimm_utm_last'
const COOKIE_DAYS = 90

// In-memory copies (pre-consent, and a cache after consent)
const memory: { first: UtmParams; last: UtmParams } = { first: {}, last: {} }

export function hasAnalyticsConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === 'granted'
  } catch {
    return false
  }
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.split('; ').find(c => c.startsWith(`${name}=`))
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null
}

function writeCookie(name: string, value: string) {
  const expires = new Date(Date.now() + COOKIE_DAYS * 864e5).toUTCString()
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax${secure}`
}

function deleteCookie(name: string) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`
}

function parse(raw: string | null): UtmParams {
  if (!raw) return {}
  try {
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function loadPersisted(key: string): UtmParams {
  let raw: string | null = null
  try {
    raw = window.localStorage.getItem(key)
  } catch {
    raw = null
  }
  return parse(raw ?? readCookie(key))
}

function persist(key: string, value: UtmParams) {
  if (Object.keys(value).length === 0) return
  const json = JSON.stringify(value)
  try {
    window.localStorage.setItem(key, json)
  } catch {
    /* storage blocked: the cookie still works */
  }
  writeCookie(key, json)
}

const isEmpty = (o: UtmParams) => Object.keys(o).length === 0

/** Reads utm_* from the current URL. Safe to call on every page view. */
export function captureUtmFromUrl() {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const found: UtmParams = {}
  for (const k of UTM_KEYS) {
    const v = params.get(k)
    if (v) found[k] = v.slice(0, 200)
  }
  if (isEmpty(found)) return
  const withLanding: UtmParams = { ...found, landing_page: window.location.pathname }

  memory.last = withLanding
  if (isEmpty(memory.first)) {
    const saved = hasAnalyticsConsent() ? loadPersisted(FIRST_KEY) : {}
    memory.first = isEmpty(saved) ? withLanding : saved
  }

  if (hasAnalyticsConsent()) {
    persist(LAST_KEY, memory.last)
    if (isEmpty(loadPersisted(FIRST_KEY))) persist(FIRST_KEY, memory.first)
  }
}

function current(): { first: UtmParams; last: UtmParams } {
  if (typeof window !== 'undefined' && hasAnalyticsConsent()) {
    const first = loadPersisted(FIRST_KEY)
    const last = loadPersisted(LAST_KEY)
    return {
      first: isEmpty(first) ? memory.first : first,
      last: isEmpty(memory.last) ? last : memory.last,
    }
  }
  return memory
}

/** Flat object for the sign-up request and the GA4 event. */
export function getAttribution(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  const { first, last } = current()
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(last)) if (v) out[k] = v
  for (const [k, v] of Object.entries(first)) if (v) out[`first_${k}`] = v
  return out
}

/** Query string for /api/checkout so purchases are attributed even without the cookie. */
export function getAttributionQuery(): string {
  if (typeof window === 'undefined') return ''
  const { first, last } = current()
  const q = new URLSearchParams()
  for (const [k, v] of Object.entries(last)) if (v) q.set(k, v)
  for (const [k, v] of Object.entries(first)) if (v) q.set(`first_${k}`, v)
  const s = q.toString()
  return s ? `?${s}` : ''
}

/** Visitor accepted analytics: save this visit's tags for 90 days. */
export function persistUtmAfterConsent() {
  if (!isEmpty(memory.last)) persist(LAST_KEY, memory.last)
  if (!isEmpty(memory.first) && isEmpty(loadPersisted(FIRST_KEY))) persist(FIRST_KEY, memory.first)
}

/** Visitor rejected or withdrew consent: delete saved copies (page memory is kept for this visit). */
export function clearPersistentUtm() {
  for (const key of [FIRST_KEY, LAST_KEY]) {
    try {
      window.localStorage.removeItem(key)
      window.sessionStorage.removeItem(key)
    } catch {
      /* ignore */
    }
    deleteCookie(key)
  }
}
