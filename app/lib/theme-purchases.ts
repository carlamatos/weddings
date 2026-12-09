import { sql } from '@vercel/postgres';
import type Stripe from 'stripe';
import { ensurePageFeaturesTable } from './page-features';
import { isPremiumTheme, PREMIUM_FALLBACK_THEME, PREMIUM_THEMES, themeFeatureKey } from './premium-themes';
import { isPagePaidAndLive } from './plans';

// Premium themes (app/lib/premium-themes.ts): included with Live Party, or
// bought for one page, kept in page_features as 'theme:<slug>' rows that
// don't expire. A page may use a premium theme only when one of those holds
// (pageMayUseTheme): the theme switcher, page creation, guests and checkout
// all go by it. Server only.

// Far enough ahead to mean "for good" (page_features needs an expiry).
const NEVER = '2200-01-01T00:00:00Z';

// The premium themes this page owns, by slug.
export async function fetchOwnedThemes(pageId: number | string): Promise<string[]> {
  try {
    await ensurePageFeaturesTable();
    const { rows } = await sql<{ feature: string }>`
      SELECT DISTINCT feature FROM page_features
      WHERE user_page_id = ${pageId} AND feature LIKE 'theme:%' AND expires_at > NOW()
    `;
    return rows.map((r) => r.feature.slice('theme:'.length));
  } catch (error) {
    console.error('Failed to fetch the page’s premium themes:', error);
    return [];
  }
}

export async function ownsTheme(pageId: number | string, slug: string): Promise<boolean> {
  return (await fetchOwnedThemes(pageId)).includes(slug);
}

// Whether the page is on Live Party, which includes every premium theme.
async function hasLiveParty(pageId: number | string): Promise<boolean> {
  try {
    const { rows } = await sql<{ plan_type: string | null }>`SELECT plan_type FROM user_page WHERE id = ${pageId} LIMIT 1`;
    return isPagePaidAndLive({ plan_type: rows[0]?.plan_type });
  } catch (error) {
    console.error('Failed to read the page’s plan:', error);
    return false;
  }
}

// Whether a page may use a theme: any free theme; a premium one with Live
// Party or once bought for the page.
export async function pageMayUseTheme(pageId: number | string, slug: string | null | undefined): Promise<boolean> {
  if (!isPremiumTheme(slug)) return true;
  return (await hasLiveParty(pageId)) || (await ownsTheme(pageId, slug));
}

// The premium themes a page may use now, by slug (for the theme gallery).
export async function usablePremiumThemes(pageId: number | string): Promise<string[]> {
  if (await hasLiveParty(pageId)) return Object.keys(PREMIUM_THEMES);
  return fetchOwnedThemes(pageId);
}

// The page's theme when it's a premium theme the page may use, else
// undefined: its dashboard sections (Menu Card, Wedding party) and their
// designs go by it.
export async function pagePremiumTheme(page: { id: number | string; theme_slug?: string | null }): Promise<string | undefined> {
  if (!isPremiumTheme(page.theme_slug)) return undefined;
  return (await pageMayUseTheme(page.id, page.theme_slug)) ? page.theme_slug : undefined;
}

// The theme guests see: the page's own, unless it's a premium theme the page
// may not use (not bought, and no Live Party, or Live Party has ended).
export async function guestThemeSlug(pageId: number | string, slug: string | null | undefined): Promise<string | undefined> {
  if (!isPremiumTheme(slug)) return slug ?? undefined;
  return (await pageMayUseTheme(pageId, slug)) ? slug : PREMIUM_FALLBACK_THEME;
}

// Records a paid checkout for a premium theme (metadata.theme) and switches
// the page to it. Called by
// both the checkout return (/api/stripe/confirm) and the webhook; the
// session id keeps it to one row. The page must belong to the buyer.
export async function recordThemePurchase(session: Stripe.Checkout.Session): Promise<string | null> {
  const theme = session.metadata?.theme;
  const userId = session.metadata?.userId;
  const pageId = session.metadata?.pageId ? Number(session.metadata.pageId) : null;
  if (!isPremiumTheme(theme) || !userId || !pageId || session.payment_status !== 'paid') return null;
  await ensurePageFeaturesTable();
  const paidBeforeTax = (session.amount_total ?? 0) - (session.total_details?.amount_tax ?? 0);
  await sql`
    INSERT INTO page_features (user_page_id, user_id, feature, expires_at, amount_cents, currency, stripe_session_id, stripe_customer_id)
    SELECT id, ${userId}, ${themeFeatureKey(theme)}, ${NEVER}, ${Math.max(paidBeforeTax, 0)}, ${session.currency ?? 'cad'}, ${session.id}, ${(session.customer as string | null) ?? null}
    FROM user_page WHERE id = ${pageId} AND user_id = ${userId}
    ON CONFLICT (stripe_session_id) DO NOTHING
  `;
  // Bought to use it: the page switches to it (pages created with it start
  // on another theme until it's paid for).
  await sql`
    UPDATE user_page SET theme_id = t.theme_id
    FROM event_themes t
    WHERE t.slug = ${theme} AND user_page.id = ${pageId} AND user_page.user_id = ${userId}
  `;
  return theme;
}
