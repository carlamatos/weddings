import { siteUrl } from '@/app/lib/site-url';
import { COMPANY } from '@/app/lib/company';
import { FEATURES } from '@/app/lib/marketing/features';
import { EVENT_TYPES } from '@/app/lib/marketing/events';
import { BLOG_POSTS, postPath } from '@/app/lib/marketing/blog';
import { HELP_GUIDES } from '@/app/lib/marketing/help';
import { PLAN_CURRENCY, PLAN_FEATURES, PLAN_PRICE_PLUS_TAX, PLAN_TERM_MONTHS } from '@/app/lib/plans';
import { featurePriceLabel, SOLD_FEATURE_LIST } from '@/app/lib/plus-features';
import { LIVE_PARTY_EN, LIVE_PARTY_ES } from '@/app/lib/marketing/live-party';
import { INVITATION_LANDING_PAGES } from '@/app/lib/marketing/invitation-landing';
import { TRY_INVITATION_PAGES } from '@/app/lib/marketing/try-invitation';
import { WEDDING_LANDING_FR } from '@/app/lib/marketing/landing';
import { ALL_EVENT_PAGES_I18N } from '@/app/lib/marketing/event-pages-i18n';
import { ES_FEATURES, ES_HOME, ES_PAGES, ES_QUINCE, ES_QUINCEANERA } from '@/app/lib/marketing/es';

// /llms.txt — a plain-language summary of MyGala for AI assistants and LLM
// crawlers (https://llmstxt.org): what it is, who it's for, the plans and the
// key pages. Built from the same data as the site, so it can't drift.
export const dynamic = 'force-static';

export function GET() {
  const base = siteUrl();
  const link = (title: string, path: string, note?: string) => `- [${title}](${base}${path})${note ? `: ${note}` : ''}`;
  const body = [
    '# MyGala',
    '',
    `> MyGala (${base.replace(/^https?:\/\//, '')}) is a Canadian event website builder. Hosts create a website for any event — weddings, birthdays, baby showers, quinceañeras, conferences, galas, holiday parties and community events — and share one link where guests find every detail and RSVP. Free to start; MyGala Live Party is a one-time ${PLAN_PRICE_PLUS_TAX} per event page (not a subscription).`,
    '',
    `MyGala is owned and operated by ${COMPANY.legalName}, ${COMPANY.address.join(', ')}. Contact: ${COMPANY.email}${COMPANY.phone ? `, ${COMPANY.phone}` : ''}.`,
    '',
    'Key facts:',
    '- Guests never need an account or an app to RSVP, upload photos or sign up for a potluck.',
    '- Event pages can be shown in English, French or Spanish.',
    '- An account can create as many event pages as it needs; each page is free or Live Party on its own.',
    `- Live Party unlocks premium features for that page for ${PLAN_TERM_MONTHS} months, then the page stays live on the free plan. Live Party never renews automatically.`,
    '- Live Party purchases are non-refundable except where the law requires; charges made in error can be reported within 14 days.',
    '- Payments are processed by Stripe in Canadian dollars (CAD).',
    '',
    '## Plans',
    '',
    `- Free ($0): ${PLAN_FEATURES.free.join('; ')}.`,
    `- Live Party (${PLAN_PRICE_PLUS_TAX}, one-time, per event): ${PLAN_FEATURES.plus.join('; ')}.`,
    // Live Party features also sold on their own (app/lib/plus-features.ts SOLD_FEATURES).
    ...SOLD_FEATURE_LIST.map((f) => `- ${f.name} on its own (${featurePriceLabel(f, PLAN_CURRENCY)} + tax, one-time, per event, for ${PLAN_TERM_MONTHS} months, without Live Party): ${f.summary} Live Party includes it; buying Live Party later for the same page takes off what was paid for it.`),
    link('Live Party', '/live-party', 'everything the plan includes, with a video'),
    link('Pricing', '/pricing'),
    '',
    '## What Live Party adds',
    '',
    ...LIVE_PARTY_EN.groups.flatMap((g) => g.items.map((i) => `- ${i.title}: ${i.text}`)),
    '',
    '## Features',
    '',
    link('All features', '/features'),
    ...FEATURES.map((f) => link(f.navLabel, `/features/${f.slug}`, `${f.summary} (${f.plan})`)),
    '',
    '## Event types',
    '',
    link('All event types and themes', '/events'),
    ...EVENT_TYPES.map((e) => link(e.name, `/events/${e.slug}`, e.seo.description)),
    link('Event website builder in Canada', '/event-website-builder-canada', 'A Canadian event website builder: free to start, prices in Canadian dollars with no subscription, and pages in English or French.'),
    '',
    '## Invitations and free tools',
    '',
    ...Object.values(INVITATION_LANDING_PAGES).map((p) => link(p.seo.title, p.path, p.seo.description)),
    ...Object.values(TRY_INVITATION_PAGES).map((p) => link(p.seo.title, p.path, p.seo.description)),
    link('Free planning tools', '/tools', 'Budget calculator, guest count planner, RSVP deadline calculator and colour palette generator'),
    '',
    '## In Spanish and French',
    '',
    link(ES_HOME.seo.title, ES_PAGES.home.path, `In Spanish. ${ES_HOME.seo.description}`),
    link(ES_QUINCE.seo.title, ES_PAGES.quince.path, ES_QUINCE.seo.description),
    link(ES_QUINCEANERA.seo.title, ES_PAGES.quinceanera.path, `In Spanish. ${ES_QUINCEANERA.seo.description}`),
    link(ES_FEATURES.seo.title, ES_PAGES.features.path, ES_FEATURES.seo.description),
    link(LIVE_PARTY_ES.seo.title, LIVE_PARTY_ES.path, LIVE_PARTY_ES.seo.description),
    link(WEDDING_LANDING_FR.seo.title, '/fr/mariage', `In French. ${WEDDING_LANDING_FR.seo.description}`),
    ...ALL_EVENT_PAGES_I18N.map(({ lang, page }) => link(page.seo.title, page.path, `In ${lang === 'es' ? 'Spanish' : 'French'}. ${page.seo.description}`)),
    '',
    '## Blog',
    '',
    link('Blog', '/blog', 'Wedding and event planning guides'),
    ...BLOG_POSTS.map((p) => link(p.title, postPath(p), p.seo.description)),
    '',
    '## Help and policies',
    '',
    link('FAQ', '/faq', 'Answers about pricing, RSVPs, privacy, photos, languages and custom domains'),
    link('Help centre', '/help', 'Step-by-step guides for every MyGala feature'),
    ...HELP_GUIDES.map((g) => link(g.title, `/help/${g.slug}`, g.summary)),
    link('About MyGala', '/about'),
    link('Contact', '/contact'),
    link('Terms of Service', '/terms', 'Including Live Party payment, refund and cancellation terms (section 8)'),
    link('Privacy Policy', '/privacy'),
    link('Company Information', '/company'),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
