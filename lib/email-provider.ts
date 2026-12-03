// lib/email-provider.ts
// One place to connect the site's email sign-ups to your email tool.
// Pick a provider with the EMAIL_PROVIDER environment variable (set it in Vercel):
//
//   webhook     POSTs JSON to EMAIL_WEBHOOK_URL (Make, Zapier, n8n). Easiest; works with any ESP.
//   kit         Kit (ConvertKit) API v4. Needs KIT_API_KEY plus a form ID per list.
//   mailerlite  MailerLite API. Needs MAILERLITE_API_KEY plus a group ID per list.
//   log         Logs the sign-up to the server console only. Default in development.
//
// See WEBSITE-STAGE-1.md for the full setup steps.

export type ListId = 'free-kit' | 'course-waitlist'

export interface Subscriber {
  email: string
  firstName: string
  list: ListId
  /** utm_source, utm_medium, utm_campaign, utm_content, utm_term, landing_page and first_* copies */
  attribution: Record<string, string>
  pagePath: string
  formLocation: string
}

export type SubscribeResult = { ok: true } | { ok: false; error: string }

type Provider = 'webhook' | 'kit' | 'mailerlite' | 'log'

function getProvider(): Provider | null {
  const p = (process.env.EMAIL_PROVIDER || '').toLowerCase()
  if (p === 'webhook' || p === 'kit' || p === 'mailerlite' || p === 'log') return p
  // Not configured: log in development, refuse in production so a missing setup is noticed.
  return process.env.NODE_ENV === 'production' ? null : 'log'
}

/** Whether to send utm_* values into custom fields. Only enable once those fields exist in your ESP. */
const sendUtmFields = () => process.env.EMAIL_SEND_UTM_FIELDS === 'true'

function utmFields(attribution: Record<string, string>): Record<string, string> {
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
  const out: Record<string, string> = {}
  for (const k of keys) if (attribution[k]) out[k] = attribution[k]
  return out
}

async function postJson(url: string, body: unknown, headers: Record<string, string> = {}) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
    body: JSON.stringify(body),
    cache: 'no-store',
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`${url} responded ${res.status}: ${text.slice(0, 300)}`)
  }
  return res
}

// ── Providers ──────────────────────────────────────────────────────────────

async function sendWebhook(s: Subscriber) {
  const url = process.env.EMAIL_WEBHOOK_URL
  if (!url) throw new Error('EMAIL_WEBHOOK_URL is not set')
  const headers: Record<string, string> = {}
  if (process.env.EMAIL_WEBHOOK_SECRET) headers['X-Webhook-Secret'] = process.env.EMAIL_WEBHOOK_SECRET
  await postJson(
    url,
    {
      email: s.email,
      first_name: s.firstName,
      list: s.list,
      tags: [s.list],
      page_path: s.pagePath,
      form_location: s.formLocation,
      signed_up_at: new Date().toISOString(),
      ...s.attribution,
    },
    headers
  )
}

async function sendKit(s: Subscriber) {
  const apiKey = process.env.KIT_API_KEY
  if (!apiKey) throw new Error('KIT_API_KEY is not set')
  const formId = s.list === 'free-kit' ? process.env.KIT_FORM_ID_FREE_KIT : process.env.KIT_FORM_ID_COURSE_WAITLIST
  const tagId = s.list === 'free-kit' ? process.env.KIT_TAG_ID_FREE_KIT : process.env.KIT_TAG_ID_COURSE_WAITLIST
  if (!formId && !tagId) throw new Error(`No Kit form or tag ID set for list ${s.list}`)
  const headers = { 'X-Kit-Api-Key': apiKey }

  // Create or update the subscriber, then add them to the form and/or tag.
  await postJson(
    'https://api.kit.com/v4/subscribers',
    {
      email_address: s.email,
      first_name: s.firstName,
      ...(sendUtmFields() ? { fields: utmFields(s.attribution) } : {}),
    },
    headers
  )
  if (formId) await postJson(`https://api.kit.com/v4/forms/${formId}/subscribers`, { email_address: s.email }, headers)
  if (tagId) await postJson(`https://api.kit.com/v4/tags/${tagId}/subscribers`, { email_address: s.email }, headers)
}

async function sendMailerLite(s: Subscriber) {
  const apiKey = process.env.MAILERLITE_API_KEY
  if (!apiKey) throw new Error('MAILERLITE_API_KEY is not set')
  const groupId =
    s.list === 'free-kit' ? process.env.MAILERLITE_GROUP_ID_FREE_KIT : process.env.MAILERLITE_GROUP_ID_COURSE_WAITLIST
  if (!groupId) throw new Error(`No MailerLite group ID set for list ${s.list}`)
  await postJson(
    'https://connect.mailerlite.com/api/subscribers',
    {
      email: s.email,
      fields: { name: s.firstName, ...(sendUtmFields() ? utmFields(s.attribution) : {}) },
      groups: [groupId],
    },
    { Authorization: `Bearer ${apiKey}` }
  )
}

// ── Entry point ────────────────────────────────────────────────────────────

export async function subscribe(s: Subscriber): Promise<SubscribeResult> {
  const provider = getProvider()
  if (!provider) {
    console.error('[subscribe] EMAIL_PROVIDER is not set. Sign-up not sent anywhere:', s.list)
    return { ok: false, error: 'not_configured' }
  }
  try {
    if (provider === 'webhook') await sendWebhook(s)
    else if (provider === 'kit') await sendKit(s)
    else if (provider === 'mailerlite') await sendMailerLite(s)
    else console.log('[subscribe] (log mode)', JSON.stringify(s))
    return { ok: true }
  } catch (err) {
    console.error(`[subscribe] ${provider} failed:`, err)
    return { ok: false, error: 'provider_error' }
  }
}
