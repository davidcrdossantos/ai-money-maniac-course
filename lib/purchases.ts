// lib/purchases.ts
// One place that marks a Stripe checkout as paid. Called by both the Stripe webhook and the
// /purchase/success verification, whichever runs first. Safe to call more than once:
// only the first call unlocks the course and sends the owner notification.

import type Stripe from 'stripe'
import { prisma } from '@/lib/db'
import { notifyOwner } from '@/lib/notify'

export async function completePurchase(
  session: Stripe.Checkout.Session,
  userId: string
): Promise<{ firstTime: boolean }> {
  const paymentId = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id ?? null

  // Flip pending -> completed. count tells us whether this call did it.
  const updated = await prisma.purchase.updateMany({
    where: { stripeSessionId: session.id, NOT: { status: 'completed' } },
    data: { status: 'completed', stripePaymentId: paymentId },
  })
  let firstTime = updated.count > 0

  if (!firstTime) {
    const existing = await prisma.purchase.findUnique({ where: { stripeSessionId: session.id } })
    if (!existing) {
      // No pending row (edge case): create it from the Stripe session.
      const md = session.metadata ?? {}
      try {
        await prisma.purchase.create({
          data: {
            userId,
            stripeSessionId: session.id,
            stripePaymentId: paymentId,
            amount: session.amount_total ?? 0,
            currency: session.currency ?? 'usd',
            status: 'completed',
            utmSource: md.utmSource,
            utmMedium: md.utmMedium,
            utmCampaign: md.utmCampaign,
            utmContent: md.utmContent,
            utmTerm: md.utmTerm,
            landingPage: md.landingPage,
          },
        })
        firstTime = true
      } catch {
        // Unique constraint: the other path created it at the same moment. Not first time.
      }
    }
  }

  await prisma.user.update({ where: { id: userId }, data: { hasPurchased: true } })

  if (firstTime) {
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, name: true } })
    const md = session.metadata ?? {}
    await notifyOwner('purchase', {
      customer_email: user?.email ?? session.customer_email,
      customer_name: user?.name ?? '',
      amount: (session.amount_total ?? 0) / 100,
      currency: (session.currency ?? 'usd').toUpperCase(),
      stripe_session_id: session.id,
      utm_source: md.utmSource ?? '',
      utm_campaign: md.utmCampaign ?? '',
      utm_content: md.utmContent ?? '',
    })
  }

  return { firstTime }
}
