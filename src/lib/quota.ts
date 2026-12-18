import { createClient } from '@supabase/supabase-js';

const FREE_MONTHLY_LIMIT = 15;

export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function checkAndConsumeQuota(email: string, rowCount: number) {
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!cleanEmail) return { allowed: true, isFreePlan: true, remaining: FREE_MONTHLY_LIMIT };

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    console.warn('Supabase env vars missing; skipping quota check.');
    return { allowed: true, isFreePlan: true, remaining: FREE_MONTHLY_LIMIT };
  }

  try {
    const currentMonth = new Date().toISOString().slice(0, 7);

    const { data: user } = await supabase
      .from('sheetpdf_users_quota')
      .select('*')
      .eq('email', cleanEmail)
      .maybeSingle();

    const isPro = user?.plan === 'pro';
    let currentCount = user?.period_month === currentMonth ? (user?.monthly_count || 0) : 0;

    if (!isPro && currentCount + rowCount > FREE_MONTHLY_LIMIT) {
      return {
        allowed: false,
        isFreePlan: true,
        remaining: Math.max(0, FREE_MONTHLY_LIMIT - currentCount),
      };
    }

    currentCount += rowCount;
    await supabase.from('sheetpdf_users_quota').upsert({
      email: cleanEmail,
      plan: isPro ? 'pro' : 'free',
      monthly_count: currentCount,
      period_month: currentMonth,
      updated_at: new Date().toISOString(),
    });

    return {
      allowed: true,
      isFreePlan: !isPro,
      remaining: isPro ? 999999 : Math.max(0, FREE_MONTHLY_LIMIT - currentCount),
    };
  } catch (err) {
    console.error('Quota check failed, failing open:', err);
    return { allowed: true, isFreePlan: true, remaining: FREE_MONTHLY_LIMIT };
  }
}
