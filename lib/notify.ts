// lib/notify.ts
// Owner alerts (new purchase, contact form message), emailed through Resend.
//
//   RESEND_API_KEY   required. Without it, alerts are only written to the server log.
//   NOTIFY_FROM      optional. Default: "AI Money Maniac <alerts@aimoneymaniac.com>"
//                    (the domain must be verified in Resend).
//   NOTIFY_TO        optional. Default: the site contact address in lib/course-config.ts.
//
// Failures are logged (Vercel > Logs) and reported back to the caller as false.

import { courseConfig } from '@/lib/course-config'

export type NotificationType = 'purchase' | 'contact'

const DEFAULT_FROM = 'AI Money Maniac <alerts@aimoneymaniac.com>'

function esc(v: unknown): string {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function row(label: string, value: unknown): string {
  return `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;vertical-align:top">${esc(label)}</td><td style="padding:6px 0;color:#111827">${esc(value) || '<span style="color:#9ca3af">none</span>'}</td></tr>`
}

function buildEmail(type: NotificationType, d: Record<string, unknown>) {
  if (type === 'purchase') {
    const amount = `${Number(d.amount ?? 0).toFixed(2)} ${esc(d.currency)}`
    return {
      subject: `New course purchase: ${amount} from ${d.customer_email}`,
      replyTo: typeof d.customer_email === 'string' ? d.customer_email : undefined,
      html: `<div style="font-family:Arial,sans-serif;max-width:560px">
        <h2 style="color:#16a34a;margin:0 0 12px">New course purchase</h2>
        <table style="border-collapse:collapse;font-size:14px">
          ${row('Customer', d.customer_name)}
          ${row('Email', d.customer_email)}
          ${row('Amount', amount)}
          ${row('Stripe session', d.stripe_session_id)}
          ${row('utm_source', d.utm_source)}
          ${row('utm_campaign', d.utm_campaign)}
          ${row('utm_content', d.utm_content)}
        </table></div>`,
    }
  }
  return {
    subject: `Website message from ${d.name}`,
    replyTo: typeof d.email === 'string' ? d.email : undefined,
    html: `<div style="font-family:Arial,sans-serif;max-width:560px">
      <h2 style="color:#111827;margin:0 0 12px">New message from the contact form</h2>
      <table style="border-collapse:collapse;font-size:14px">
        ${row('Name', d.name)}
        ${row('Email', d.email)}
      </table>
      <p style="white-space:pre-wrap;font-size:14px;color:#111827;border-left:3px solid #22c55e;padding-left:12px">${esc(d.message)}</p>
      <p style="font-size:12px;color:#6b7280">Reply to this email to answer ${esc(d.name)} directly.</p></div>`,
  }
}

export async function notifyOwner(type: NotificationType, data: Record<string, unknown>): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error(`[notify] RESEND_API_KEY not set. ${type} alert not emailed:`, JSON.stringify(data))
    return false
  }

  const { subject, html, replyTo } = buildEmail(type, data)
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM || DEFAULT_FROM,
        to: [process.env.NOTIFY_TO || courseConfig.contactEmail],
        subject,
        html,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      cache: 'no-store',
    })
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(`Resend responded ${res.status}: ${text.slice(0, 300)}`)
    }
    return true
  } catch (err) {
    console.error(`[notify] ${type} alert failed:`, err, JSON.stringify(data))
    return false
  }
}
