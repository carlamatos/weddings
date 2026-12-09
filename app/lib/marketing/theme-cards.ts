import type { EventCategory } from '@/app/ui/themes/types';
import { startQuery } from '@/app/lib/start-intent';

// Showcase copy and sample hero content for each theme, used by the event
// type pages (/events/...). Same wording as the homepage cards.
export type ThemeCard = {
  slug: string;
  name: string;
  category: EventCategory;
  also?: EventCategory[]; // more categories it's shown under
  desc: string;
  sample: { heading: string; eventDate: string; city: string; country: string };
  bg: string;
};

export const THEME_CARDS: ThemeCard[] = [
  // Weddings
  // The premium theme first (app/lib/premium-themes.ts).
  { slug: 'antique', name: 'Antique', category: 'wedding', bg: '#F5EEE1',
    desc: 'Aged paper and antique gold. Your photo in a carved gold frame over a moving paper banner, your RSVP on torn embossed card and an old photo album — with a matching invitation, save the date, thank you card, table signs and menu. A premium keepsake for timeless, romantic weddings.',
    sample: { heading: 'Gabriela & Henry', eventDate: '2027-09-11', city: 'Niagara-on-the-Lake', country: 'ON' } },
  { slug: 'the-day', name: 'The Day', category: 'wedding', bg: '#F6F2E9',
    desc: 'Ivory peonies and a white bouquet with sage-to-evergreen greenery and gold accents. Timeless and refined — built for classic, elegant weddings.',
    sample: { heading: 'Charlotte & James', eventDate: '2027-09-18', city: 'Niagara-on-the-Lake', country: 'ON' } },
  { slug: 'love', name: 'Love', category: 'wedding', bg: '#F6C4C3',
    desc: 'Blush, rose and raspberry with peach and soft greens. Romantic script, arched cards and rising hearts — built for warm, heartfelt weddings.',
    sample: { heading: 'Isabella & Mateo', eventDate: '2027-06-05', city: 'Kelowna', country: 'BC' } },
  { slug: 'nature', name: 'Nature', category: 'wedding', bg: '#2A231E',
    desc: 'Walnut, oak and leaf green with candlelight, coral and daisy-gold accents. Falling leaves and fireflies — built for forest, barn and outdoor weddings.',
    sample: { heading: 'Olivia & Ethan', eventDate: '2027-09-25', city: 'Muskoka', country: 'ON' } },
  { slug: 'wild-flores', name: 'Wild Flowers', category: 'wedding', bg: '#E4D5CC',
    desc: 'Linen and sage green with marigold and lilac. A wildflower frame, pressed lilac and baby’s breath, and pastel blooms that change shape — whimsical and joyful for meadow and garden weddings.',
    sample: { heading: 'Rosa & Mateo', eventDate: '2027-06-12', city: 'Prince Edward County', country: 'ON' } },
  { slug: 'forest', name: 'Forest', category: 'wedding', bg: '#F3F5F0',
    desc: 'Paper white and mist with sage, eucalyptus and forest green. Your photo beside a watercolour eucalyptus invitation and sunlight through the pines — soft and elegant for forest and garden weddings.',
    sample: { heading: 'Madison & Richard', eventDate: '2027-09-25', city: 'Whistler', country: 'BC' } },
  { slug: 'champagne', name: 'Champagne', category: 'wedding', bg: '#FBF7F0',
    desc: 'Ivory, champagne gold and blush. Your names and the date set in gold beside a letterpress RSVP card, fine gold frames and a drift of gold dust — timeless and elegant for classic weddings.',
    sample: { heading: 'Amelia & James', eventDate: '2027-06-19', city: 'Niagara-on-the-Lake', country: 'ON' } },
  { slug: 'western', name: 'Western', category: 'wedding', bg: '#2B1B12',
    desc: 'Saddle leather, canvas and rust with brass-gold accents. Desert buttes at sundown, a nailed-up parchment RSVP and a jukebox playlist — built for ranch, barn and country weddings.',
    sample: { heading: 'Sadie & Wyatt', eventDate: '2027-09-18', city: 'Kamloops', country: 'BC' } },
  { slug: 'terracotta-harvest', name: 'Terracotta Harvest', category: 'wedding', bg: '#F7F1E6',
    desc: 'Warm rust, ochre, and linen. Golden-hour, earthy, and intimate — built for outdoor and orchard weddings.',
    sample: { heading: 'Elena & Marcus', eventDate: '2027-09-25', city: 'Napa', country: 'CA' } },
  { slug: 'midnight-botanical', name: 'Midnight Botanical', category: 'wedding', bg: '#0F1F1A',
    desc: 'Deep emerald and antique gold. Formal and candlelit — built for evening affairs and manor venues.',
    sample: { heading: 'Amelia & Theo', eventDate: '2027-10-16', city: 'Montréal', country: 'QC' } },
  { slug: 'quiet-coastal', name: 'Quiet Coastal', category: 'wedding', bg: '#FFFFFF',
    desc: 'Sage, sand, and chalk. Airy and minimal — built for beach ceremonies and destination weddings.',
    sample: { heading: 'Maya & Sam', eventDate: '2027-07-10', city: 'Tofino', country: 'BC' } },
  { slug: 'vilma', name: 'Vilma', category: 'wedding', bg: '#FFFFFF',
    desc: 'Watercolour washes, steel blue, and amber accents. Soft and romantic — built for garden and manor weddings.',
    sample: { heading: 'Sofia & Daniel', eventDate: '2027-05-29', city: 'Victoria', country: 'BC' } },

  // Celebrations
  { slug: 'alegria', name: 'Alegría', category: 'birthdays', bg: '#FFF8F3',
    desc: 'Blush, lilac, and gold. Romantic and joyful — built for quinceañeras and sweet 16 celebrations.',
    sample: { heading: 'Quinceañera', eventDate: '2027-06-12', city: 'San Antonio', country: 'TX' } },
  { slug: 'fun-party', name: 'Fun Party', category: 'birthdays', bg: '#1A0B2E',
    desc: 'Hot pink, cyan, and neon yellow on a graffiti backdrop. Bold and rebellious — built for sweet 16s and quinceañeras that want to stand out.',
    sample: { heading: 'The Big Sweet 16', eventDate: '2027-08-08', city: 'Miami', country: 'FL' } },
  { slug: 'sprinkles', name: 'Sprinkles', category: 'birthdays', bg: '#FFF8EC',
    desc: 'Strawberry, sunshine, mint and sky on cream with sprinkles, confetti and balloons. Guests RSVP right in the banner — fun for birthdays at every age, from 1 to 100.',
    sample: { heading: 'Birthday Party', eventDate: '2027-05-15', city: 'Calgary', country: 'AB' } },
  { slug: 'balloons', name: 'Balloons', category: 'birthdays', bg: 'linear-gradient(135deg, #FFFDF6 0%, #EAF4FF 100%)',
    desc: 'Bright red, blue, and gold with floating balloons and confetti. Fun and festive — built for birthday parties and kids’ celebrations.',
    sample: { heading: 'Birthday Bash', eventDate: '2026-11-14', city: 'Austin', country: 'TX' } },
  { slug: 'baby-shower-girl', name: 'Girl Baby Shower', category: 'birthdays', bg: '#F5D7DF',
    desc: 'Soft greys and blush pinks with a baby elephant, a flying stork, rising balloons and hearts — built for baby showers welcoming a little girl.',
    sample: { heading: 'Baby Shower', eventDate: '2027-04-17', city: 'Vancouver', country: 'BC' } },
  { slug: 'baby-shower-neutral', name: 'Neutral Baby Shower', category: 'birthdays', bg: '#E3E5E8',
    desc: 'Whitewashed wood, soft blues and lavender with a baby elephant, a swinging crib mobile and little footprints — built for baby showers before the big reveal.',
    sample: { heading: 'Baby Shower', eventDate: '2027-05-22', city: 'Victoria', country: 'BC' } },
  { slug: 'baby-shower-boy', name: 'Boy Baby Shower', category: 'birthdays', bg: '#8DC8F0',
    desc: 'Sky blues and warm caramel with a swimming whale, rising balloons and rolling waves — built for baby showers welcoming a little boy.',
    sample: { heading: 'Baby Shower', eventDate: '2027-06-12', city: 'Calgary', country: 'AB' } },

  // Business events
  { slug: 'summit', name: 'Summit', category: 'business', bg: '#14171C',
    desc: 'Cobalt and ink with a confident, modern edge — built for conferences, galas, and company celebrations.',
    sample: { heading: 'Annual Leadership Summit', eventDate: '2027-04-14', city: 'Austin', country: 'TX' } },
  { slug: 'nexus', name: 'Nexus', category: 'business', bg: '#1D2124',
    desc: 'Charcoal and amber with a teal accent. Professional and innovative — built for team offsites and summits.',
    sample: { heading: 'Nexus Team Offsite 2027', eventDate: '2027-05-20', city: 'Seattle', country: 'WA' } },
  { slug: 'dinner-gala', name: 'Dinner Gala', category: 'business', bg: '#0a1420',
    desc: 'Deep navy and warm gold, sober and refined — built for galas, fundraisers, and formal corporate dinners.',
    sample: { heading: 'The Annual Gala Dinner', eventDate: '2027-03-20', city: 'Toronto', country: 'CA' } },

  // General events
  { slug: 'simple', name: 'Simple', category: 'community', bg: '#FAF8F4',
    desc: 'Ivory, stone and charcoal with clean type and plenty of space. Quiet and timeless, it suits any kind of event — add your own photo or keep it plain.',
    sample: { heading: 'Our Summer Gathering', eventDate: '2027-07-17', city: 'Vancouver', country: 'BC' } },
  { slug: 'blessings', name: 'Blessings', category: 'community', also: ['birthdays'], bg: '#FBF8F1',
    desc: 'Ivory, soft gold and a pale sky, with a dove and olive branch. Gentle and serene — made for baptisms, christenings, first communions and blessings.',
    sample: { heading: 'Lucas’s Baptism', eventDate: '2027-05-16', city: 'Montréal', country: 'QC' } },
  { slug: 'community', name: 'Community Day', category: 'community', bg: '#F6E0BD',
    desc: 'Warm cream and navy with a rainbow of festival bunting. Fun and elegant at once — built for block parties, fairs, and neighborhood celebrations.',
    sample: { heading: 'Maple Street Block Party', eventDate: '2027-06-19', city: 'Portland', country: 'OR' } },
  { slug: 'antique-cars', name: 'Antique Cars', category: 'community', bg: '#57C0B9',
    desc: 'Teal, deep purple, and golden yellow with checkered flags, wire wheels, and a classic car cruising the page — built for antique and classic car shows.',
    sample: { heading: 'Classic Car Show', eventDate: '2027-06-19', city: 'Maple Ridge', country: 'BC' } },
  { slug: 'christmas-party', name: 'Christmas Party', category: 'community', also: ['birthdays'], bg: '#2C3138',
    desc: 'Forest green, bauble red and golden light with falling snow, twinkling string lights and a swinging bauble countdown — cozy and cute for holiday parties.',
    sample: { heading: 'Christmas Party', eventDate: '2026-12-19', city: 'Banff', country: 'AB' } },
  { slug: 'white-christmas', name: 'White Christmas', category: 'community', also: ['birthdays'], bg: '#DAE4F0',
    desc: 'Icy winter blues with gold stars, silver and pine, gold-framed cards and gently falling snow — classic and elegant for holiday celebrations.',
    sample: { heading: 'White Christmas', eventDate: '2026-12-12', city: 'Lake Louise', country: 'AB' } },
  { slug: 'merry', name: 'Merry', category: 'community', also: ['birthdays'], bg: '#101A25',
    desc: 'Midnight navy and snowflake gold with a red satin ribbon. A gold arch under hanging stars, swinging glass baubles and advent-window countdown — elegant for holiday parties.',
    sample: { heading: 'Merry & Bright', eventDate: '2026-12-18', city: 'Toronto', country: 'ON' } },
  { slug: 'gnomes', name: 'Gnomes', category: 'community', also: ['birthdays'], bg: '#F0E5DD',
    desc: 'Watercolour gnomes in hat red, pine and sage with fairy lights, santa hats in the snow, a gnome postcard and polaroids — cozy and cute for holiday parties.',
    sample: { heading: 'Gnome for the Holidays', eventDate: '2026-12-12', city: 'Stratford', country: 'ON' } },
  { slug: 'new-years-eve', name: 'New Year’s Eve', category: 'community', also: ['birthdays'], bg: '#181509',
    desc: 'Espresso, champagne and gold with a sweep of gold sparkles, falling confetti and a countdown to midnight on gold glitter — elegant and festive for New Year’s Eve parties.',
    sample: { heading: 'New Year’s Eve', eventDate: '2026-12-31', city: 'Toronto', country: 'ON' } },
  { slug: 'fireworks', name: 'Fireworks', category: 'community', also: ['birthdays'], bg: '#0E0B14',
    desc: 'Night violet with coral, mint, lilac and champagne gold. Fireworks bursting over sparklers, a countdown beside a midnight clock and an RSVP under a sky of colour — festive for New Year’s Eve and every night worth lighting up.',
    sample: { heading: 'Fireworks', eventDate: '2026-12-31', city: 'Vancouver', country: 'BC' } },
  { slug: 'dia-de-los-muertos', name: 'Día de los Muertos', category: 'community', bg: '#FBB813',
    desc: 'Deep plum and marigold with hot pink and teal, swaying papel picado, falling petals and dancing sugar skulls — joyful and colourful for remembrance celebrations.',
    sample: { heading: 'Día de los Muertos', eventDate: '2026-11-01', city: 'Toronto', country: 'ON' } },
  { slug: 'halloween-party', name: 'Halloween Party', category: 'community', bg: '#1F1D1E',
    desc: 'Midnight charcoal and pumpkin orange with flying bats, dangling spiders, rolling fog and a creeping witch’s hand — scary, but fun.',
    sample: { heading: 'Halloween Party', eventDate: '2026-10-31', city: 'Niagara-on-the-Lake', country: 'ON' } },
];

// Whether a theme is shown under a category: its own, or one it's also under.
export const inCategory = (t: Pick<ThemeCard, 'category' | 'also'>, category: EventCategory): boolean =>
  t.category === category || !!t.also?.includes(category);

export function themeCardsFor(category: EventCategory): ThemeCard[] {
  return THEME_CARDS.filter((t) => inCategory(t, category));
}

// The celebration pages' themes (/party-celebrations, /design-your-party-invitation),
// in their order: birthdays, baby showers, Halloween, Christmas, then New Year's Eve and Fireworks.
export const CELEBRATION_THEMES = [
  'sprinkles', 'balloons', 'fun-party', 'alegria',
  'baby-shower-girl', 'baby-shower-neutral', 'baby-shower-boy',
  'halloween-party', 'dia-de-los-muertos',
  'christmas-party', 'white-christmas', 'merry', 'gnomes',
  'new-years-eve', 'fireworks',
];

// Where a theme's "Start your event page" button goes (the theme demos' top
// bar): the regular sign-up, keeping the theme (and its kind of event, for
// the create form's short list of themes) — app/lib/start-intent.ts.
export function signUpPath(slug: string): string {
  const card = THEME_CARDS.find((t) => t.slug === slug);
  if (!card) return '/register';
  const occasion = card.category === 'wedding' ? 'wedding' : CELEBRATION_THEMES.includes(slug) ? 'celebration' : undefined;
  return `/register${startQuery('website', slug, occasion)}`;
}
