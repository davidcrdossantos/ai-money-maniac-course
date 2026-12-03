import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import { stripe } from '@/lib/stripe';
import { completePurchase } from '@/lib/purchases';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'You must be logged in' },
        { status: 401 }
      );
    }

    const { sessionId } = await request.json();

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    // Retrieve the checkout session from Stripe
    const checkoutSession = await stripe.checkout.sessions.retrieve(sessionId);

    if (checkoutSession.payment_status !== 'paid') {
      return NextResponse.json(
        { success: false, error: 'Payment not completed' },
        { status: 400 }
      );
    }

    const userId = checkoutSession.metadata?.userId;
    const sessionUserId = (session.user as any).id;

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID not found in session metadata' },
        { status: 400 }
      );
    }

    // The Stripe session must belong to the logged-in user
    if (sessionUserId && userId !== sessionUserId) {
      return NextResponse.json({ error: 'This payment belongs to a different account' }, { status: 403 });
    }

    const { firstTime } = await completePurchase(checkoutSession, userId);

    return NextResponse.json({ 
      success: true,
      message: 'Payment verified and course access granted',
      transactionId: checkoutSession.id,
      value: (checkoutSession.amount_total ?? 0) / 100,
      currency: (checkoutSession.currency ?? 'usd').toUpperCase(),
      firstVerification: firstTime,
    });
  } catch (error: any) {
    console.error('Verification error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to verify payment' },
      { status: 500 }
    );
  }
}
