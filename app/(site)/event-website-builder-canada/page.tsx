import type { Metadata } from 'next';
import type { EventType } from '@/app/lib/marketing/events';
import { marketingMetadata } from '@/app/lib/marketing/seo';
import { translationsOf } from '@/app/lib/marketing/event-pages-i18n';
import { EventTypeView } from '@/app/ui/marketing/event-type-view';

// /event-website-builder-canada: MyGala for Canadian hosts (CAD prices,
// English and Canadian French, a Canadian company). Same layout as the
// event type pages (app/ui/marketing/event-type-view.tsx).

const PATH = '/event-website-builder-canada';

const PAGE: EventType = {
  slug: 'event-website-builder-canada',
  category: 'wedding',
  name: 'Canada',
  learnMoreLabel: 'Event websites in Canada',
  seo: {
    title: 'Event Website Builder in Canada: CAD Prices, English & French',
    description:
      'A Canadian event website builder for weddings, parties and galas: free to start, prices in Canadian dollars with no subscription, and pages in English or French.',
    keywords: ['event website builder Canada', 'Canadian event website', 'wedding website Canada', 'event page Canada', 'RSVP website Canada', 'bilingual event website', 'site web événement Canada'],
  },
  eyebrow: 'Made in Canada',
  h1: 'The event website builder made in Canada',
  lead:
    'MyGala is a Canadian company. Build a page for your wedding, party or gala for free, pay in Canadian dollars only if you want the extras, and publish in English or French for guests from coast to coast.',
  occasions: ['Weddings, from Tofino to St. John’s', 'Cottage and lake weekends', 'Birthdays and baby showers', 'Galas and fundraisers', 'Company holiday parties', 'Community and cultural events'],
  themes: ['antique', 'the-day', 'nature', 'forest', 'balloons', 'baby-shower-neutral', 'dinner-gala', 'community', 'white-christmas'],
  templatesTitle: 'Popular templates',
  featuresTitle: 'Features Canadian hosts love',
  blocks: [
    {
      heading: 'Why Canadian hosts choose MyGala',
      bullets: [
        '**Prices in Canadian dollars.** No exchange rate and no surprises on your card. Creating your page, invitations and RSVPs are free; paid features are a one-time payment in CAD, plus applicable tax.',
        '**No subscription.** Pay once for one event page, for 12 months, and only for the events that need it. See [pricing](/pricing).',
        '**English and French.** Publish your page in English, Canadian French or Spanish. Every button, heading, date, the RSVP form and the reminder emails switch language. [Voir MyGala en français](/fr).',
        '**A Canadian company,** building for Canadian events: winter weddings, cottage weekends and Canada Day barbecues included.',
        '**Your own .ca domain** if you like, such as ourwedding.ca, with free HTTPS.',
      ],
    },
    {
      heading: 'Everything in one link',
      bullets: [
        'RSVPs with guest counts, meal choices and allergies, ready for your caterer.',
        'Invitations, save the dates and thank you cards by email, text or WhatsApp, free.',
        'Your schedule, the venue and a map, the registry and the dress code.',
        'Guests’ photos collected with a QR code, and a live slideshow on the screen.',
        'A QR seating chart, song requests, a livestream and reminder emails when you want them.',
      ],
    },
    {
      heading: 'Privacy, the Canadian way',
      paragraphs: [
        'Your page isn’t listed in search engines unless you choose to show it, and you can add a password for invitation-only events. Visitors in Quebec are asked before any analytics or advertising cookies are used.',
      ],
    },
  ],
  featureSlugs: ['invitations', 'event-page-translations', 'find-your-table', 'guest-photo-qr-code', 'custom-domain', 'rsvp-meal-choices'],
  faqs: [
    { q: 'Is MyGala a Canadian company?', a: 'Yes. MyGala is a Canadian web platform for event pages, invitations and RSVPs.' },
    { q: 'Are prices in Canadian dollars?', a: 'Yes. Creating a page is free. Live Party is $49.99 CAD, and single features are $5.99 or $9.99 CAD, one-time per event page, plus applicable tax.' },
    { q: 'Can my event page be in French?', a: 'Yes. Set your page language to Français and everything MyGala writes on the page, from the RSVP form to the dates and reminder emails, appears in French.' },
    { q: 'Can I use a .ca domain?', a: 'Yes. Connect any domain you own, including .ca, with free HTTPS. Custom Domain is $9.99 CAD on its own, or included in Live Party.' },
    { q: 'Is there a monthly fee?', a: 'No. Paid features are a one-time payment for one event page that lasts 12 months. There’s no subscription and no card kept on file.' },
    { q: 'Can guests outside Canada use my page?', a: 'Yes. Guests anywhere can open your page, RSVP and share photos. Only the prices you pay are in Canadian dollars.' },
  ],
  cta: { title: 'Create your Canadian event page', text: 'Free to start, priced in CAD, and ready in English or French.' },
  seeAlso: [
    { path: '/events/weddings', label: 'Wedding websites', text: 'RSVPs, photos, seating and livestream' },
    { path: '/events/celebrations', label: 'Birthday, baby shower and quinceañera pages' },
    { path: '/events/galas', label: 'Gala event websites', text: 'sponsors, meal choices and table lookup' },
    { path: '/fr', label: 'MyGala en français' },
  ],
};

const META = marketingMetadata(PAGE.seo, PATH);
const T = translationsOf(PATH);
export const metadata: Metadata = { ...META, alternates: { ...META.alternates, languages: { 'en-CA': PATH, es: T.es!, 'fr-CA': T.fr! } } };

export default function CanadaPage() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Event website builder in Canada', path: PATH }];
  return <EventTypeView type={PAGE} path={PATH} crumbs={crumbs} />;
}
