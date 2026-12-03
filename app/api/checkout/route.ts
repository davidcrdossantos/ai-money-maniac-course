import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { stripe, getCoursePriceCents, COURSE_CURRENCY, COURSE_NAME, COURSE_DESCRIPTION } from '@/lib/stripe';
import { prisma } from '@/lib/db';
import { COURSE_MODE } from '@/lib/site-config';
import { getFirstTouch, getLastTouch, hasAttribution, toStripeMetadata } from '@/lib/attribution-server';

export const dynamic = 'force-dynamic';

type CheckoutResult =
  | { kind: 'redirect'; url: string }
  | { kind: 'error'; status: number; error: string };

function getOrigin(request: NextRequest): string {
  return (
    request.headers.get('origin') ||
    process.env.NEXTAUTH_URL ||
    `${request.nextUrl.protocol}//${request.nextUrl.host}`
  ).replace(/\/$/, '');
}

async function createCheckout(request: NextRequest): Promise<CheckoutResult> {
  if (COURSE_MODE === 'waitlist') {
    return { kind: 'error', status: 403, error: 'Enrollment is currently closed. Join the waitlist on the course page.' };
  }

  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return { kind: 'error', status: 401, error: 'You must be logged in to purchase' };
  }

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return { kind: 'error', status: 404, error: 'User not found' };

  const origin = getOrigin(request);
  if (user.hasPurchased) return { kind: 'redirect', url: `${origin}/dashboard` };

  // Attribution: last-touch for this purchase; backfill first-touch on the user if missing
  // (covers Google sign-ins, which skip /api/signup).
  // Cookie if the visitor accepted analytics, otherwise the query string the browser sent
  const query = request.nextUrl.searchParams;
  const lastTouch = getLastTouch(request, query);
  const firstTouch = getFirstTouch(request, query);
  if (!user.utmSource && !user.utmContent && hasAttribution(firstTouch)) {
    await prisma.user.update({ where: { id: user.id }, data: firstTouch });
  }

  const amount = getCoursePriceCents();

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: COURSE_CURRENCY,
          product_data: { name: COURSE_NAME, description: COURSE_DESCRIPTION },
          unit_amount: amount,
        },
        quantity: 1,
      },
    ],
    customer_email: session.user.email,
    client_reference_id: user.id,
    success_url: `${origin}/purchase/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/course?checkout=cancelled#pricing`,
    metadata: {
      userId: user.id,
      userEmail: session.user.email,
      ...toStripeMetadata(lastTouch),
    },
  });

  await prisma.purchase.create({
    data: {
      userId: user.id,
      stripeSessionId: checkoutSession.id,
      amount,
      currency: COURSE_CURRENCY,
      status: 'pending',
      ...lastTouch,
    },
  });

  if (!checkoutSession.url) return { kind: 'error', status: 500, error: 'Stripe did not return a checkout URL' };
  return { kind: 'redirect', url: checkoutSession.url };
}

/** Used by buttons that call fetch() and redirect themselves. Returns { url }. */
export async function POST(request: NextRequest) {
  try {
    const result = await createCheckout(request);
    if (result.kind === 'error') return NextResponse.json({ error: result.error }, { status: result.status });
    return NextResponse.json({ url: result.url });
  } catch (error: any) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 });
  }
}

/**
 * Used by the signup page (router.push) and the Google sign-in callback.
 * Redirects straight to Stripe, or to the right page if something is off.
 */
export async function GET(request: NextRequest) {
  const origin = getOrigin(request);
  try {
    const result = await createCheckout(request);
    if (result.kind === 'redirect') return NextResponse.redirect(result.url, 303);
    if (result.status === 401) return NextResponse.redirect(`${origin}/signup`, 303);
    if (result.status === 403) return NextResponse.redirect(`${origin}/course#waitlist`, 303);
    return NextResponse.redirect(`${origin}/course?checkout=error#pricing`, 303);
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.redirect(`${origin}/course?checkout=error#pricing`, 303);
  }
}
