// Plans and their limits. Kept free of server-only imports so client
// components can share it.

// Live Party is a one-time payment per event page, not a recurring subscription:
// it unlocks that page's paid features for a fixed term, then the page drops
// back to the free tier (it stays live — just without the paid-only
// features) until the owner extends it.
export const PLAN_ONE_TIME_PRICE = 49.99;
// Charged in Canadian dollars (Stripe Checkout uses PLAN_CURRENCY too).
export const PLAN_CURRENCY = 'CAD';
// How the price is written everywhere it's shown: "$49.99 CAD".
export const PLAN_PRICE_LABEL = `$${PLAN_ONE_TIME_PRICE} ${PLAN_CURRENCY}`;
// Prices are tax-exclusive: GST/HST and provincial sales tax are added at
// checkout from the buyer's billing address (Stripe Tax). "$49.99 CAD + tax".
export const PLAN_PRICE_PLUS_TAX = `${PLAN_PRICE_LABEL} + tax`;
// New purchases from 2026-11 get 12 months; pages bought earlier keep the
// expiry date stored on them (plan_expires_at).
export const PLAN_TERM_MONTHS = 12;

// Feature bullets for the two plans — one list shared by the homepage
// pricing cards and the dashboard plan picker so they can't drift apart.
export const PLAN_FEATURES = {
  free: [
    'As many event pages as you need',
    'All themes',
    'RSVP & guest count',
    'Meal choices & dietary needs on the RSVP',
    'Guest list (import from a spreadsheet or contacts)',
    'Invitations by email, text & WhatsApp',
    'Countdown & event details',
    'Event Program',
    'Budget tracker & RSVP timeline reminders',
    'Guest photo wall & table QR codes (up to 50 photos)',
    'Secret Santa gift exchange with anonymous messages',
    'Potluck sign-up',
    'Custom sections & gift registry link',
    'MyGala URL (mygala.ca/yourname)',
  ],
  plus: [
    'Everything in Free',
    'Live photo slideshow & message wall (also $9.99 on its own)',
    'Up to 500 guest photos',
    'Livestream link (also $5.99 on its own)',
    'Song requests (also $5.99 on its own)',
    'Find-your-table seating with a QR sign (also $9.99 on its own)',
    'Automatic reminder emails to guests (also $9.99 on its own)',
    'Sponsors (also $5.99 on its own)',
    'Password-protected page (also $9.99 on its own)',
    'Custom domain support (also $9.99 on its own)',
    'Every premium theme, like Antique (also $9.99 each)',
    'Priority support',
  ],
} as const;

// Every account can create as many event pages as it needs; each page is
// free or Live Party on its own (Live Party is bought per event). The cap only guards
// against abuse — raise it with MAX_PAGES_PER_ACCOUNT.
const DEFAULT_MAX_PAGES_PER_ACCOUNT = 50;

export function maxPagesPerAccount(): number {
  const fromEnv = Number(process.env.MAX_PAGES_PER_ACCOUNT);
  return Number.isInteger(fromEnv) && fromEnv >= 1 ? fromEnv : DEFAULT_MAX_PAGES_PER_ACCOUNT;
}

// expireIfPast (app/lib/plan-expiry) flips plan_type back to 'free' the
// moment a one-time-payment term runs out, so plan_type === 'paid' alone is
// always an accurate, current answer to "does this page have paid features
// unlocked right now" — no separate "and not expired" check needed.
export function isPagePaidAndLive(page: { plan_type?: string | null }): boolean {
  return page.plan_type === 'paid';
}

// True when this page was paid before but its term has lapsed (now free) —
// used to show "extend" messaging instead of a plain "upgrade" pitch.
export function hasExpiredPlan(page: { plan_type?: string | null; plan_expires_at?: string | Date | null }): boolean {
  if (page.plan_type === 'paid' || !page.plan_expires_at) return false;
  return new Date(page.plan_expires_at).getTime() <= Date.now();
}

// New event pages one account can create: per 24 hours and per 30 days
// (deleted pages count too). Stops runaway page-making; createUserPage.
export const MAX_NEW_PAGES_PER_DAY = 2;
export const MAX_NEW_PAGES_PER_MONTH = 10;

// When a Live Party purchase ends: PLAN_TERM_MONTHS from the payment itself
// (the Checkout Session's `created`, in seconds), never from when the
// confirmation is processed, so reopening an old confirmation link (or a
// late webhook) can't stretch the term.
export function planExpiryFromPayment(createdSeconds: number): Date {
  return new Date(createdSeconds * 1000 + PLAN_TERM_MONTHS * 30 * 24 * 60 * 60 * 1000);
}
