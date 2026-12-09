import { sql } from '@vercel/postgres';
import type Stripe from 'stripe';
import { PLAN_ONE_TIME_PRICE } from './plans';
import { isFeatureKey, type FeatureKey } from './plus-features';
export { pageHasFeature } from './plus-features';

// Live Party features bought on their own (app/lib/plus-features.ts
// SOLD_FEATURES): one row per purchase, for one event page, lasting
// PLAN_TERM_MONTHS like Live Party. A page has a feature when it's on Live
// Party or has a row for it that hasn't expired. Server only.

// The products in the Stripe catalog, so Stripe's reports group sales by
// product and coupons can be limited to one. Live and test mode have
// different IDs: the environment variable wins, and checkout falls back to
// naming the product itself when Stripe doesn't know the ID (e.g. a live
// ID with a test key), as it did before the catalog was used.
export const STRIPE_PRODUCTS: Record<FeatureKey | 'live_party', string | undefined> = {
  live_party: process.env.STRIPE_PRODUCT_LIVE_PARTY || undefined,
  find_your_table: process.env.STRIPE_PRODUCT_FIND_YOUR_TABLE || 'prod_VlJ1jPFW4PKJrO',
  // Until these products exist in Stripe (and their IDs are set), checkout
  // names them itself.
  sponsors: process.env.STRIPE_PRODUCT_SPONSORS || undefined,
  reminders: process.env.STRIPE_PRODUCT_REMINDERS || undefined,
  slideshow: process.env.STRIPE_PRODUCT_SLIDESHOW || undefined,
  song_requests: process.env.STRIPE_PRODUCT_SONG_REQUESTS || undefined,
  livestream: process.env.STRIPE_PRODUCT_LIVESTREAM || undefined,
  password: process.env.STRIPE_PRODUCT_PASSWORD || undefined,
  custom_domain: process.env.STRIPE_PRODUCT_CUSTOM_DOMAIN || undefined,
};

// Whether one page has a feature, for server code that has the page but not
// its purchases: Live Party, or the feature bought on its own.
export async function pageHasFeatureNow(page: { id: number | string; plan_type?: string | null }, key: FeatureKey): Promise<boolean> {
  if (page.plan_type === 'paid') return true;
  return (await fetchPageFeatures(page.id)).includes(key);
}

let tableReady: Promise<unknown> | null = null;
export function ensurePageFeaturesTable(): Promise<unknown> {
  tableReady ??= sql`
    CREATE TABLE IF NOT EXISTS page_features (
      id SERIAL PRIMARY KEY,
      user_page_id INTEGER NOT NULL REFERENCES user_page(id) ON DELETE CASCADE,
      user_id TEXT NOT NULL,
      feature TEXT NOT NULL,
      expires_at TIMESTAMPTZ NOT NULL,
      -- What the buyer paid before tax, in cents of currency: the credit
      -- toward Live Party on the same page.
      amount_cents INTEGER NOT NULL DEFAULT 0,
      currency TEXT NOT NULL DEFAULT 'cad',
      stripe_session_id TEXT UNIQUE,
      stripe_customer_id TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `.then(() => sql`CREATE INDEX IF NOT EXISTS idx_page_features_page ON page_features (user_page_id)`)
    .catch((error) => { tableReady = null; throw error; });
  return tableReady;
}

// The features a page has bought on its own and still has.
export async function fetchPageFeatures(pageId: number | string): Promise<FeatureKey[]> {
  try {
    await ensurePageFeaturesTable();
    const { rows } = await sql<{ feature: string }>`
      SELECT DISTINCT feature FROM page_features WHERE user_page_id = ${pageId} AND expires_at > NOW()
    `;
    return rows.map((r) => r.feature).filter(isFeatureKey);
  } catch (error) {
    // Never lock a page out of what it has for a database hiccup here:
    // Live Party pages still pass, and the error is logged.
    console.error('Failed to fetch the page’s features:', error);
    return [];
  }
}

// Live Party's price for this page, in cents before tax: what its features
// bought on their own (and still running) already paid comes off, so buying
// one first never means paying for it twice. At least half of Live Party.
export async function livePartyPriceCents(pageId: number | string): Promise<number> {
  const full = Math.round(PLAN_ONE_TIME_PRICE * 100);
  try {
    await ensurePageFeaturesTable();
    const { rows } = await sql<{ credit: number | null }>`
      SELECT sum(amount_cents)::int AS credit FROM page_features
      WHERE user_page_id = ${pageId} AND expires_at > NOW() AND lower(currency) = 'cad'
        -- Premium themes are their own purchase, not credit toward Live Party.
        AND feature NOT LIKE 'theme:%'
    `;
    return Math.max(full - (rows[0]?.credit ?? 0), Math.round(full / 2));
  } catch (error) {
    console.error('Failed to work out the Live Party credit:', error);
    return full;
  }
}

// Records a paid checkout for one feature (metadata.feature). Called by both
// the checkout return (/api/stripe/confirm) and the webhook; the session id
// keeps it to one row. The page must belong to the buyer.
export async function recordFeaturePurchase(session: Stripe.Checkout.Session, expiresAt: Date): Promise<FeatureKey | null> {
  const feature = session.metadata?.feature;
  const userId = session.metadata?.userId;
  const pageId = session.metadata?.pageId ? Number(session.metadata.pageId) : null;
  if (!isFeatureKey(feature) || !userId || !pageId || session.payment_status !== 'paid') return null;
  await ensurePageFeaturesTable();
  const paidBeforeTax = (session.amount_total ?? 0) - (session.total_details?.amount_tax ?? 0);
  await sql`
    INSERT INTO page_features (user_page_id, user_id, feature, expires_at, amount_cents, currency, stripe_session_id, stripe_customer_id)
    SELECT id, ${userId}, ${feature}, ${expiresAt.toISOString()}, ${Math.max(paidBeforeTax, 0)}, ${session.currency ?? 'cad'}, ${session.id}, ${(session.customer as string | null) ?? null}
    FROM user_page WHERE id = ${pageId} AND user_id = ${userId}
    ON CONFLICT (stripe_session_id) DO NOTHING
  `;
  // The custom domain: kept on the page too (user_page.domain_paid_until), so
  // the page's address (publicPageUrl, which has only the page) can use it.
  if (feature === 'custom_domain') {
    await sql`
      UPDATE user_page SET domain_paid_until = GREATEST(COALESCE(domain_paid_until, ${expiresAt.toISOString()}::timestamptz), ${expiresAt.toISOString()}::timestamptz)
      WHERE id = ${pageId} AND user_id = ${userId}
    `;
  }
  return feature;
}
