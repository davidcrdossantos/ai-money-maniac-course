// lib/notify.ts
// Owner notifications (new purchase, contact form message). Replaces the old Abacus email API.
// Set NOTIFY_WEBHOOK_URL in Vercel to a Make (or Zapier/n8n) webhook that emails you.
// Without it, notifications are only written to the server log (Vercel > Logs).

export type NotificationType = 'purchase' | 'contact'

export async function notifyOwner(type: NotificationType, data: Record<string, unknown>): Promise<boolean> {
  const url = process.env.NOTIFY_WEBHOOK_URL
  const payload = { type, sent_at: new Date().toISOString(), ...data }
  if (!url) {
    console.log(`[notify] NOTIFY_WEBHOOK_URL not set. ${type}:`, JSON.stringify(payload))
    return false
  }
  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' }
    if (process.env.NOTIFY_WEBHOOK_SECRET) headers['X-Webhook-Secret'] = process.env.NOTIFY_WEBHOOK_SECRET
    const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(payload), cache: 'no-store' })
    if (!res.ok) throw new Error(`webhook responded ${res.status}`)
    return true
  } catch (err) {
    console.error(`[notify] ${type} notification failed:`, err, JSON.stringify(payload))
    return false
  }
}
