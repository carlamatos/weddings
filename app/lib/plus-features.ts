// The Live Party features as the dashboard presents them. A free page can set any
// of them up completely; only the step that shows it to guests (turning the
// section on, sending, connecting a domain) asks for Live Party. Shared by client
// and server, so no server-only imports.

export type PlusFeature = {
  name: string;
  // The setting that shows it on the page. After paying from "turn on",
  // checkout switches it on, so the upgrade finishes what the host started.
  setting?: string;
  // What goes live once the page is on Live Party, for the upgrade dialog.
  goesLive: string;
};

// Keyed by the section's path in the dashboard (see nav-links.tsx).
export const PLUS_FEATURES: Record<string, PlusFeature> = {
  '/reminders': { name: 'Event Reminders', goesLive: 'your reminder emails go out to guests on the schedule you set' },
  '/seating': { name: 'Find Your Table', setting: 'show_seating', goesLive: 'guests can look up their table from your QR sign or your page' },
  '/messages': { name: 'Messages Wall', setting: 'show_guest_messages', goesLive: 'guests can leave messages that rotate on your photo slideshow' },
  '/slideshow': { name: 'Photo Slideshow', goesLive: 'your photo slideshow plays on any screen at your event' },
  '/song-requests': { name: 'Song Requests', setting: 'show_song_requests', goesLive: 'guests can request songs from your page' },
  '/livestream': { name: 'Live Stream', setting: 'show_livestream', goesLive: 'your live stream shows on your page' },
  '/sponsors': { name: 'Sponsors', setting: 'show_sponsors', goesLive: 'your sponsors show on your page' },
  '/password': { name: 'Password Protection', setting: 'password_protect', goesLive: 'only guests with the password can open your page' },
  '/domain': { name: 'Custom Domain', goesLive: 'your own domain points to your page' },
};

// Live Party features also sold on their own, for one event page, in place
// of the whole Live Party package (which keeps including them). Keyed like
// PLUS_FEATURES by the section's dashboard path. To sell another feature
// separately: add it here with its own key and price, create its product in
// Stripe (one-off price, tax category "Software as a service (SaaS) –
// personal use"), add its product ID to STRIPE_PRODUCTS in
// app/lib/page-features.ts, and gate the feature with pageHasFeature
// instead of the page's plan alone.
export type FeatureKey = 'find_your_table' | 'sponsors' | 'reminders' | 'slideshow' | 'song_requests' | 'livestream' | 'password' | 'custom_domain';
export type SoldFeature = {
  key: FeatureKey;
  // Price before tax, in PLAN_CURRENCY (CAD): what checkout charges.
  price: number;
  // What the buyer sees at checkout and on their receipt.
  productName: string;
  // For the pricing page, FAQ, structured data and llms.txt: its name, its
  // feature page and one line on what it does.
  name: string;
  href: string;
  summary: string;
};
export const SOLD_FEATURES: Record<string, SoldFeature> = {
  '/seating': {
    key: 'find_your_table', price: 9.99, productName: 'MyGala Find Your Table',
    name: 'Find Your Table', href: '/features/find-your-table',
    summary: 'A QR code seating chart: guests scan a sign at the entrance, type their name and see their table.',
  },
  '/slideshow': {
    key: 'slideshow', price: 9.99, productName: 'MyGala Photo Slideshow + Message Wall',
    name: 'Photo Slideshow + Message Wall', href: '/features/live-photo-slideshow',
    summary: 'Guests’ photos and messages play as a live slideshow on any screen at your event.',
  },
  // The same purchase as the slideshow: the messages rotate on it.
  '/messages': {
    key: 'slideshow', price: 9.99, productName: 'MyGala Photo Slideshow + Message Wall',
    name: 'Photo Slideshow + Message Wall', href: '/features/live-photo-slideshow',
    summary: 'Guests’ photos and messages play as a live slideshow on any screen at your event.',
  },
  '/reminders': {
    key: 'reminders', price: 9.99, productName: 'MyGala Event Reminders',
    name: 'Event Reminders', href: '/features/event-reminder-emails',
    summary: 'Reminder emails go out to your guests before the event, on the schedule you set.',
  },
  '/password': {
    key: 'password', price: 9.99, productName: 'MyGala Password Protection',
    name: 'Password Protection', href: '/features/password-protection',
    summary: 'Only guests with the password can open your event page.',
  },
  '/domain': {
    key: 'custom_domain', price: 9.99, productName: 'MyGala Custom Domain',
    name: 'Custom Domain', href: '/features/custom-domain',
    summary: 'Your event page on your own domain, like ourwedding.com.',
  },
  '/sponsors': {
    key: 'sponsors', price: 5.99, productName: 'MyGala Sponsors',
    name: 'Sponsors', href: '/live-party',
    summary: 'Thank the people and businesses supporting your event, with their logos on your page.',
  },
  '/song-requests': {
    key: 'song_requests', price: 5.99, productName: 'MyGala Song Requests',
    name: 'Song Requests', href: '/live-party',
    summary: 'Guests request and vote for songs on your page, and your DJ gets the queue.',
  },
  '/livestream': {
    key: 'livestream', price: 5.99, productName: 'MyGala Live Stream',
    name: 'Live Stream', href: '/features/livestream',
    summary: 'Your live stream on your event page, for guests who can’t be there.',
  },
};
// The features sold on their own, in order, for the public pages (once each:
// the slideshow and the message wall are one purchase).
export const SOLD_FEATURE_LIST: SoldFeature[] = Object.values(SOLD_FEATURES).filter((f, i, all) => all.findIndex((g) => g.key === f.key) === i);
export const isFeatureKey = (v: unknown): v is FeatureKey =>
  Object.values(SOLD_FEATURES).some((f) => f.key === v);
export function soldFeatureByKey(key: FeatureKey): SoldFeature & { section: string } {
  const [section, f] = Object.entries(SOLD_FEATURES).find(([, f]) => f.key === key)!;
  return { ...f, section };
}
// Whether a page has a Live Party feature: Live Party includes them all; a
// feature sold on its own also counts once bought (features: the page's
// still-running purchases, from fetchPageFeatures in page-features.ts).
export function pageHasFeature(page: { plan_type?: string | null }, features: readonly string[], key: FeatureKey): boolean {
  return page.plan_type === 'paid' || features.includes(key);
}
// The dashboard sections a purchase unlocks (the slideshow's covers Messages too).
export const sectionsOfFeature = (key: FeatureKey): string[] =>
  Object.entries(SOLD_FEATURES).filter(([, f]) => f.key === key).map(([section]) => section);
// The same for a dashboard section: true for a section bought on its own.
export function sectionUnlocked(paid: boolean, features: readonly string[], section: string): boolean {
  const sold = SOLD_FEATURES[section];
  return paid || (!!sold && features.includes(sold.key));
}

// "$9.99 CAD", as prices are written everywhere ("$49.99 CAD").
export const featurePriceLabel = (f: SoldFeature, currency = 'CAD') => `$${f.price.toFixed(2)} ${currency}`;

// Settings checkout may switch on after payment.
export const PLUS_ENABLE_SETTINGS = new Set(
  Object.values(PLUS_FEATURES).map((f) => f.setting).filter((s): s is string => !!s),
);

// A dashboard screen of this page to come back to after checkout:
// /dashboard/pages/<id> or /dashboard/pages/<id>/<section>.
export function isPageReturnPath(path: unknown, pageId: number): path is string {
  return typeof path === 'string' && new RegExp(`^/dashboard/pages/${pageId}(/[a-z-]+)?$`).test(path);
}
