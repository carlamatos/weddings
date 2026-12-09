// Premium themes: designs included with Live Party, or bought once for one
// event page on their own (they never expire). A page may switch to one only
// when it has either (app/lib/theme-purchases.ts: pageMayUseTheme); else the
// theme gallery offers to buy it, and paying switches the page over. Guests
// see PREMIUM_FALLBACK_THEME on a page that has one without either (a Live
// Party that ended).
// Shared by client and server, so no server-only imports.
//
// To add a premium theme: add it here with its price, then (optionally)
// create its product in Stripe (one-off price, tax category "Software as a
// service (SaaS) – personal use") and set its product ID's environment
// variable; checkout names the product itself until then.

export type PremiumTheme = {
  slug: string;
  name: string;
  // Price before tax, in PLAN_CURRENCY (CAD): what checkout charges.
  price: number;
  // What the buyer sees at checkout and on their receipt.
  productName: string;
  // The Stripe catalog product, when there is one.
  stripeProduct?: string;
};

export const PREMIUM_THEMES: Record<string, PremiumTheme> = {
  antique: {
    slug: 'antique', name: 'Antique', price: 9.99,
    productName: 'MyGala Antique premium wedding theme',
    stripeProduct: process.env.STRIPE_PRODUCT_THEME_ANTIQUE || undefined,
  },
};

// What guests see on a page whose premium theme isn't bought yet.
export const PREMIUM_FALLBACK_THEME = 'champagne';

export const isPremiumTheme = (slug: unknown): slug is string =>
  typeof slug === 'string' && Object.prototype.hasOwnProperty.call(PREMIUM_THEMES, slug);

// How a bought theme is recorded in page_features (app/lib/theme-purchases.ts).
export const themeFeatureKey = (slug: string) => `theme:${slug}`;

// "$9.99 CAD", as prices are written everywhere ("$49.99 CAD").
export const premiumThemePriceLabel = (t: PremiumTheme, currency = 'CAD') => `$${t.price.toFixed(2)} ${currency}`;
