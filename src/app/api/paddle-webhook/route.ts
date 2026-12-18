import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { getSupabaseAdmin } from '../../../lib/quota';

function verifyPaddleSignature(rawBody: string, sigHeader: string, secret: string): boolean {
  const parts = Object.fromEntries(sigHeader.split(';').map(p => p.split('=')));
  if (!parts.ts || !parts.h1) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${parts.ts}:${rawBody}`)
    .digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(parts.h1);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const sig = req.headers.get('paddle-signature') || '';
    const secret = process.env.PADDLE_WEBHOOK_SECRET || '';

    if (secret && !verifyPaddleSignature(rawBody, sig, secret)) {
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    const event = JSON.parse(rawBody);
    const eventType: string = event.event_type || '';
    const email: string = (
      event.data?.custom_data?.user_email ||
      event.data?.customer?.email ||
      ''
    ).toLowerCase();

    if (!email) return NextResponse.json({ received: true });

    const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 });
    if (eventType === 'subscription.activated' || eventType === 'transaction.completed') {
      await supabase.from('sheetpdf_users_quota').upsert({
        email,
        plan: 'pro',
        paddle_customer_id: event.data?.customer_id || null,
        updated_at: new Date().toISOString(),
      });
    } else if (eventType === 'subscription.canceled' || eventType === 'subscription.past_due') {
      await supabase
        .from('sheetpdf_users_quota')
        .update({ plan: 'free', updated_at: new Date().toISOString() })
        .eq('email', email);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Webhook error' }, { status: 500 });
  }
}
