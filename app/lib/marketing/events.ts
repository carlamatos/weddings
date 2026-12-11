import type { EventCategory } from '@/app/ui/themes/types';
import type { ContentBlock, Faq, SeoMeta } from './types';

// The event type pages under /events/<slug>, one per homepage theme
// category. `category` matches the theme registry's categories.

export type EventType = {
  slug: string;
  category: EventCategory;
  name: string; // "Weddings", used in menus and "Learn more about … events"
  learnMoreLabel: string; // homepage link text
  seo: SeoMeta;
  eyebrow: string;
  h1: string;
  lead: string;
  occasions: string[]; // kinds of events this covers
  blocks: ContentBlock[];
  featureSlugs: string[]; // most relevant feature pages
  faqs: Faq[];
  cta: { title: string; text: string };
  parent?: string; // a narrower page under this event type's slug (menus show only top-level types)
  themes?: string[]; // theme slugs to show, in order (else every theme in the category)
  templatesTitle?: string;
  featuresTitle?: string;
  seeAlso?: { path: string; label: string; text?: string }[];
};

export const EVENT_TYPES: EventType[] = [
  {
    slug: 'weddings',
    category: 'wedding',
    name: 'Weddings',
    learnMoreLabel: 'Learn more about wedding events',
    seo: {
      title: 'Wedding Website with RSVP, Photos & Livestream',
      description:
        'A wedding website with RSVP built in: guest counts, meal choices, schedule, map, guest photo QR codes, livestream, registry and reminders. Start free.',
      keywords: ['wedding website with RSVP', 'wedding website', 'wedding website templates', 'wedding RSVP website', 'free wedding website', 'wedding photo sharing QR code', 'wedding livestream page', 'bilingual wedding website'],
    },
    eyebrow: 'Wedding websites',
    h1: 'A wedding website your guests will actually use',
    lead:
      'One link for everything: your story, the ceremony and reception details, RSVPs, the schedule, travel information, your registry, a live stream for faraway family and every photo your guests take.',
    occasions: ['Weddings and elopements', 'Engagement parties', 'Rehearsal dinners', 'Vow renewals', 'Anniversary celebrations', 'Destination weddings'],
    blocks: [
      {
        heading: 'Everything a wedding website needs',
        bullets: [
          'RSVPs with guest counts, attending/declining and notes — exportable to CSV.',
          'Ceremony and reception details with a map and directions.',
          'A schedule for the whole weekend, from the welcome drinks to the brunch.',
          'Your story, a photo gallery and a countdown to the big day.',
          'Travel, hotels and dress code in your own custom sections.',
          'A registry link with your own message about gifts.',
        ],
      },
      {
        heading: 'Made for guests near and far',
        paragraphs: [
          'Stream the ceremony for family who can’t travel, publish the page in English, Spanish or French for bilingual families, and send automatic reminder emails the week before so nobody misses the shuttle.',
          'At the reception, put a QR code on every table so guests can upload their photos straight to your page — then download them all after the honeymoon.',
        ],
      },
    ],
    featureSlugs: ['guest-photo-qr-code', 'livestream', 'event-reminder-emails', 'event-page-translations', 'custom-sections', 'custom-domain'],
    faqs: [
      { q: 'Is a MyGala wedding website free?', a: 'Yes. Free event pages include every theme, RSVPs, the countdown, event details, the event program and guest photos (up to 50). Invitations by email, text and WhatsApp are free too. The registry link, custom sections and potluck are free as well. Live Party is a one-time payment per event that adds the live extras: a photo slideshow for the venue screen, up to 500 guest photos, livestream, song requests, Find Your Table, reminders and a custom domain.' },
      { q: 'Can guests RSVP for their partner or family?', a: 'Yes. The RSVP form asks how many guests are coming, so one person can reply for their whole party.' },
      { q: 'Can I put our registry on the wedding website?', a: 'Yes, free. Add a registry section linking to any store or registry site, with your own message.' },
      { q: 'Can I keep the website after the wedding?', a: 'Yes. Your page stays online as a keepsake. Free pages stay viewable; Live Party features stay on for 12 months from purchase and can be extended.' },
      { q: 'Can I use our own domain name?', a: 'Yes, with Live Party. Connect a domain like sarahandjohn.com and share that on your invitations.' },
    ],
    cta: { title: 'Start your wedding website today', text: 'Pick a wedding theme, add your details and share one link with every guest.' },
  },
  {
    slug: 'celebrations',
    category: 'birthdays',
    name: 'Celebrations',
    learnMoreLabel: 'Learn more about celebration events',
    seo: {
      title: 'Birthday, Baby Shower & Quinceañera Websites',
      description:
        'Make a party page for a birthday, baby shower, quinceañera or sweet 16: RSVP with guest count, countdown, registry, guest photos and reminders. Free.',
      keywords: ['birthday party website', 'baby shower website', 'quinceañera website', 'sweet 16 website', 'party RSVP website', 'online party invitation', 'baby shower registry page'],
    },
    eyebrow: 'Celebration websites',
    h1: 'A party page for every milestone',
    lead:
      'Birthdays, baby showers, quinceañeras, sweet 16s, graduations and retirements — give your celebration its own page with RSVPs, a countdown, the party details and a place for everyone’s photos.',
    occasions: ['Birthday parties and kids’ birthdays', 'Baby showers and gender reveals', 'Quinceañeras and sweet 16s', 'Graduations', 'Retirement parties', 'Anniversaries and family reunions'],
    blocks: [
      {
        heading: 'Everything your party page needs',
        bullets: [
          'An RSVP form with guest count — perfect for kids’ parties where parents reply for the family.',
          'Date, time, venue and a map, plus a countdown that builds excitement.',
          'A schedule for the day: arrival, cake, games, the big reveal.',
          'A registry or wish list link with your message about gifts.',
          'Song requests from guests for the DJ (Live Party).',
        ],
      },
      {
        heading: 'Bilingual parties, sorted',
        paragraphs: [
          'Planning a quinceañera or family party with Spanish-speaking guests? Publish your page in Spanish or French — every button, heading, date and RSVP form switches language, and reminder emails go out in the same language.',
        ],
      },
    ],
    featureSlugs: ['guest-photo-qr-code', 'event-page-translations', 'event-reminder-emails', 'custom-sections', 'event-templates', 'livestream'],
    faqs: [
      { q: 'Can I make a baby shower website with a registry?', a: 'Yes, free. Pick one of the baby shower themes and add a registry section linking to Amazon, Babylist or any store, with your own message.' },
      { q: 'Can I make a quinceañera page in Spanish?', a: 'Yes. Set your page language to Español and everything MyGala writes on the page — headings, buttons, RSVP form and dates — appears in Spanish.' },
      { q: 'How do guests RSVP to a birthday party?', a: 'They open your link, fill in their name, whether they’re coming and how many guests, and you see the reply instantly in your dashboard.' },
      { q: 'Can guests share photos from the party?', a: 'Yes, free for up to 50 photos (up to 500 with Live Party). Print the guest photo QR code and guests upload photos from their phones to your page — no app needed.' },
      { q: 'Is it free to make a party page?', a: 'Yes. Create your page, pick any theme and collect RSVPs free. Upgrade to Live Party only if you want premium features.' },
    ],
    cta: { title: 'Get the party started', text: 'Choose a celebration theme and send your invitation link today.' },
  },
  {
    slug: 'birthdays',
    parent: 'celebrations',
    category: 'birthdays',
    name: 'Birthdays',
    learnMoreLabel: 'Learn more about birthday party pages',
    seo: {
      title: 'Free Birthday Invitation Website with RSVP',
      description:
        'Make a free birthday invitation website: a party page with RSVPs and guest counts, plus a matching invitation to send by email, text or WhatsApp. For kids and adults.',
      keywords: ['free birthday invitation website', 'birthday party website', 'online birthday invitation with RSVP', 'kids birthday party RSVP', 'birthday invitation maker free', '50th birthday party website', 'digital birthday invitation'],
    },
    eyebrow: 'Birthday party websites',
    h1: 'A free birthday invitation website, with RSVPs built in',
    lead:
      'Send a birthday invitation guests can actually reply to. MyGala gives the party its own page with the time, the place and an RSVP button, plus a matching invitation you send by email, text or WhatsApp. It’s free, for a first birthday or a 50th.',
    occasions: ['Kids’ birthday parties', 'First birthdays', 'Sweet 16s and 18ths', '30th, 40th and 50th birthdays', 'Surprise parties', 'Milestone birthdays for grandparents'],
    themes: ['sprinkles', 'balloons', 'fun-party', 'alegria', 'fireworks', 'blessings'],
    templatesTitle: 'Birthday templates',
    featuresTitle: 'Features birthday hosts love',
    blocks: [
      {
        heading: 'What you get, free',
        bullets: [
          '**A party page** with the date, time, address and a map, a countdown, and your own message.',
          '**RSVPs with a guest count,** so a parent can reply “yes, 1 adult and 2 kids” in one go. Every reply shows up in your dashboard.',
          '**A matching invitation** you design in minutes and send by email, text or WhatsApp. See who opened it and who hasn’t replied. Try the [party invitation maker](/design-your-party-invitation).',
          '**A wish list or gift note:** link to a registry, or tell guests “no gifts, please”.',
          '**Guest photos:** a QR code on the cake table, and guests add their photos from their phones. Up to 50 free.',
          '**Questions on the RSVP,** like allergies or which pizza, with [meal choices](/features/rsvp-meal-choices).',
        ],
      },
      {
        heading: 'Kids’ parties, made easier',
        bullets: [
          'Parents reply for the whole family, and you see exactly how many children are coming for the goody bags.',
          'Put drop-off and pick-up times in the schedule, so nobody has to text to ask.',
          'Add a short note for parents: allergies you know about, what to wear for the bouncy castle, where to park.',
        ],
      },
      {
        heading: 'Surprise party?',
        paragraphs: [
          'Your page isn’t listed in search engines unless you choose to, so the guest of honour won’t stumble on it. For extra peace of mind, add a password so only invited guests can open it.',
        ],
      },
      {
        heading: 'Planning a bigger birthday?',
        paragraphs: [
          'For a 40th, 50th or 60th with a DJ, add [song requests](/blog/wedding-song-requests) so guests vote for the songs they want, a [live photo slideshow](/features/live-photo-slideshow) on the TV, and [reminder emails](/features/event-reminder-emails) the week before. Each is sold on its own, or all together with [Live Party](/live-party).',
        ],
      },
    ],
    featureSlugs: ['invitations', 'guest-photo-qr-code', 'rsvp-meal-choices', 'live-photo-slideshow', 'event-reminder-emails', 'event-page-translations'],
    faqs: [
      { q: 'Is there a free birthday invitation website?', a: 'Yes. On MyGala you can make a birthday party page, design a matching invitation and collect RSVPs free. Paid features like the live photo slideshow are optional.' },
      { q: 'How do guests RSVP to a birthday invitation online?', a: 'They tap the link in your invitation, choose whether they’re coming and how many people, and add their name. You see every reply in your dashboard.' },
      { q: 'Can I send the birthday invitation by text or WhatsApp?', a: 'Yes. Send it by email, text or WhatsApp from your dashboard, or copy the link and share it anywhere.' },
      { q: 'Can parents RSVP for their children?', a: 'Yes. One reply covers the whole family, with how many adults and children are coming.' },
      { q: 'Can I make a birthday page in Spanish or French?', a: 'Yes. Set your page language to Español or Français and the buttons, headings, dates and RSVP form switch language.' },
      { q: 'Can I keep it a surprise?', a: 'Your page isn’t listed in search engines unless you choose to show it. Add a password if you want only invited guests to open it.' },
    ],
    cta: { title: 'Send your birthday invitation today', text: 'Pick a birthday theme, add the party details and share one link for RSVPs.' },
  },
  {
    slug: 'baby-showers',
    parent: 'celebrations',
    category: 'birthdays',
    name: 'Baby Showers',
    learnMoreLabel: 'Learn more about baby shower pages',
    seo: {
      title: 'Baby Shower Website with RSVP & Registry',
      description:
        'Make a free baby shower website with RSVP, your registry link, a matching invitation and a place for everyone’s photos. Girl, boy and gender-neutral themes.',
      keywords: ['baby shower website with RSVP', 'baby shower website', 'online baby shower invitation', 'baby shower RSVP', 'baby shower registry page', 'virtual baby shower', 'gender reveal party website'],
    },
    eyebrow: 'Baby shower websites',
    h1: 'A baby shower website with RSVP and your registry, in one link',
    lead:
      'Give your baby shower its own page: the date and place, an RSVP button, your registry, and a matching invitation to send by email, text or WhatsApp. Guests have everything in one link, and you know exactly who’s coming. It’s free.',
    occasions: ['Baby showers', 'Gender reveals', 'Sip and sees', 'Virtual baby showers', 'Co-ed and couples’ showers', 'Sprinkles for a second baby'],
    themes: ['baby-shower-girl', 'baby-shower-neutral', 'baby-shower-boy', 'sprinkles', 'balloons', 'blessings'],
    templatesTitle: 'Baby shower templates',
    featuresTitle: 'Features baby shower hosts love',
    blocks: [
      {
        heading: 'What you get, free',
        bullets: [
          '**An RSVP form** with a guest count, and a question of your own, like dietary needs. You see every reply in your dashboard.',
          '**Your registry,** linked from your page with your own message: Amazon, Babylist, a local shop or anything else.',
          '**A matching invitation** to send by email, text or WhatsApp, and see who opened it and who hasn’t replied.',
          '**The schedule:** arrival, games, opening gifts, the big reveal.',
          '**Guest photos** from everyone’s phones, collected on your page with a QR code. Up to 50 free.',
          '**Girl, boy and gender-neutral themes,** or any other theme you like.',
        ],
      },
      {
        heading: 'Hosting for someone else?',
        paragraphs: [
          'Most baby showers are planned by a friend, a sister or a mother-to-be’s mom. You can build the page, send the invitations and keep track of RSVPs, then share the guest photos with the parents afterwards.',
        ],
      },
      {
        heading: 'Family far away?',
        paragraphs: [
          'Add a [live stream](/features/livestream) so grandparents and friends abroad can watch the gift opening or the reveal, right on your page. And if your family speaks Spanish or French, publish the page in [their language](/features/event-page-translations).',
        ],
      },
    ],
    featureSlugs: ['invitations', 'guest-photo-qr-code', 'livestream', 'rsvp-meal-choices', 'event-page-translations', 'custom-sections'],
    faqs: [
      { q: 'Can I make a baby shower website with RSVP for free?', a: 'Yes. Pick a baby shower theme, add your details and collect RSVPs free on MyGala. You can also design and send a matching invitation free.' },
      { q: 'Can I add my baby registry?', a: 'Yes. Add a registry section with links to Amazon, Babylist or any store, and your own message about gifts.' },
      { q: 'Can I host a virtual baby shower?', a: 'Yes. Add a live stream from YouTube, Zoom or another service, and guests watch on your page. The Live Stream section is $5.99 CAD on its own, or included in Live Party.' },
      { q: 'Can someone else host the page for the parents-to-be?', a: 'Yes. Whoever creates the page manages it, and can share the link and the guest photos with the parents.' },
      { q: 'Do you have gender-neutral baby shower themes?', a: 'Yes. There are girl, boy and gender-neutral baby shower themes, and you can use any other theme too.' },
    ],
    cta: { title: 'Start your baby shower page', text: 'Choose a baby shower theme, add your registry and send your invitation link today.' },
  },
  {
    slug: 'quinceaneras',
    parent: 'celebrations',
    category: 'birthdays',
    name: 'Quinceañeras',
    learnMoreLabel: 'Learn more about quinceañera pages',
    seo: {
      title: 'Quinceañera Website with RSVP, in English and Spanish',
      description:
        'Make a quinceañera website with RSVP, the Mass and party schedule, padrinos, music requests and guest photos, in English or Spanish. Free to start.',
      keywords: ['quinceañera website', 'quinceanera website', 'quinceañera invitation website', 'XV años website', 'quinceañera RSVP', 'quinceañera padrinos page', 'sweet 15 website'],
    },
    eyebrow: 'Quinceañera websites',
    h1: 'A quinceañera website for the whole familia, in English or Spanish',
    lead:
      'Give her quince its own page: the Mass and the reception, an RSVP button, the padrinos who made it possible, and a place for everyone’s photos. Publish it in Spanish, English or French, and send a matching invitation by WhatsApp. It’s free to start.',
    occasions: ['Quinceañeras', 'XV años', 'Sweet 15s', 'Sweet 16s', 'Presentaciones', 'Bat and bar mitzvahs'],
    themes: ['alegria', 'blessings', 'fun-party', 'balloons', 'sprinkles', 'fireworks'],
    templatesTitle: 'Quinceañera templates',
    featuresTitle: 'Features quinceañera families love',
    blocks: [
      {
        heading: 'Everything for the big day',
        bullets: [
          '**The schedule:** Mass or ceremony, photos, the entrance, the waltz, dinner and dancing, each with its time and place, in the [event program](/help/plan-your-event-program).',
          '**RSVPs with a guest count,** so each family replies once. Ask about meals too, with [meal choices](/features/rsvp-meal-choices).',
          '**A matching invitation** to send by WhatsApp, text or email, free. See who opened it and who hasn’t replied.',
          '**Guest photos** from every phone, with a QR code on the tables. Up to 50 free.',
          '**A registry or gift note,** including a “lluvia de sobres” message if you prefer envelopes.',
        ],
      },
      {
        heading: 'In Spanish, English or both',
        paragraphs: [
          'Set your page language to Español and every button, heading, date and the RSVP form switch to Spanish. Abuela reads it in Spanish; her school friends can still follow it. Reminder emails go out in the same language. [Ver en español](/es/pagina-para-quinceanera).',
        ],
      },
      {
        heading: 'Thank your padrinos',
        paragraphs: [
          'Show each padrino and madrina on the page with a photo or logo and what they gave: the dress, the cake, the last doll, the music. It’s a lovely way to thank them in front of everyone. Read [how to thank sponsors and padrinos](/blog/thank-sponsors-at-your-event).',
        ],
      },
      {
        heading: 'For the party',
        bullets: [
          '**Song requests:** guests request and vote for songs, and the DJ follows the list live.',
          '**A live photo slideshow** on the screen at the reception, with guests’ photos as they take them.',
          '**Find Your Table:** a QR sign at the door, and each guest looks up their table on their phone.',
          '**A live stream** for family who can’t travel.',
        ],
        paragraphs: ['Each is sold on its own, or all together with [Live Party](/live-party).'],
      },
    ],
    featureSlugs: ['event-page-translations', 'invitations', 'guest-photo-qr-code', 'find-your-table', 'live-photo-slideshow', 'livestream'],
    faqs: [
      { q: 'Can I make a quinceañera website in Spanish?', a: 'Yes. Set your page language to Español and everything MyGala writes on the page, from the buttons to the RSVP form and the dates, appears in Spanish.' },
      { q: 'Can I send the quinceañera invitation by WhatsApp?', a: 'Yes. Design the invitation free and send it by WhatsApp, text or email, or share the page link anywhere.' },
      { q: 'Can I list the padrinos on the page?', a: 'Yes. The Sponsors section shows each padrino with a photo or logo and a short thank-you. It’s $5.99 CAD on its own, or included in Live Party.' },
      { q: 'Can I show the Mass and the reception separately?', a: 'Yes. Add each part of the day to the event program with its own time and place.' },
      { q: 'Is it free?', a: 'Yes, creating the page, sending invitations and collecting RSVPs are free. Paid features like song requests and the photo slideshow are optional.' },
    ],
    cta: { title: 'Start her quinceañera page', text: 'Pick a theme, choose Spanish or English, and send the invitation by WhatsApp.' },
  },
  {
    slug: 'business-events',
    category: 'business',
    name: 'Business Events',
    learnMoreLabel: 'Learn more about business events',
    seo: {
      title: 'Corporate Event Website Builder: Conferences & Galas',
      description:
        'A corporate event website builder for conferences, galas, fundraisers and company parties: registration, agenda, sponsors, livestream, reminders and your own domain.',
      keywords: ['corporate event website builder', 'business event website', 'conference website template', 'gala event page', 'fundraiser event website', 'corporate event RSVP', 'company party website', 'event sponsors page'],
    },
    eyebrow: 'Business event websites',
    h1: 'A corporate event website builder for conferences, galas and company events',
    lead:
      'Launch a polished event website in an afternoon — no agency, no developer. Collect registrations, publish the agenda, thank your sponsors, stream the keynote and remind attendees automatically.',
    occasions: ['Conferences and summits', 'Galas and fundraisers', 'Team offsites and retreats', 'Product launches', 'Holiday and company parties', 'Awards nights and networking events'],
    blocks: [
      {
        heading: 'Built for organizers',
        bullets: [
          'RSVP and registration with guest counts, exportable to CSV for check-in.',
          'A multi-day agenda in the event program.',
          'A sponsors section with up to 30 logos and descriptions (Live Party).',
          'Custom sections for speakers, venue access, parking and FAQs.',
          'A livestream section for remote attendees (Live Party).',
          'Your own domain, like acmesummit2027.com, with free SSL (Live Party).',
        ],
      },
      {
        heading: 'Less admin, more attendance',
        paragraphs: [
          'Automatic reminder emails go out a month, a week or a day before — with your own note about badges, parking or dress code — to everyone who registered and asked for updates.',
          'Bilingual audience? Publish the page in English, French or Spanish.',
        ],
      },
    ],
    featureSlugs: ['custom-sections', 'livestream', 'event-reminder-emails', 'custom-domain', 'guest-photo-qr-code', 'event-page-translations'],
    faqs: [
      { q: 'Can I list sponsors on my event website?', a: 'Yes. With Live Party, add up to 30 sponsors with a logo or photo and a short description each.' },
      { q: 'Can I export the attendee list?', a: 'Yes. Download your guest list as a CSV file from Guests & RSVPs in your dashboard at any time.' },
      { q: 'Can attendees watch remotely?', a: 'Yes. Add a YouTube, Vimeo, Twitch or Facebook stream to play on your page, or link to Zoom, Teams or Google Meet.' },
      { q: 'Can we use our company’s domain?', a: 'Yes, with Live Party. Point a domain you own at your event page; SSL is set up automatically.' },
      { q: 'Is there a monthly fee?', a: 'No. MyGala Live Party is a one-time payment that unlocks every premium feature for 12 months.' },
    ],
    cta: { title: 'Launch your event site today', text: 'Pick a business theme and publish your agenda, sponsors and registration in one place.' },
  },
  {
    slug: 'galas',
    parent: 'business-events',
    category: 'business',
    name: 'Galas',
    learnMoreLabel: 'Learn more about gala event websites',
    seo: {
      title: 'Gala Event Website for Fundraisers and Award Nights',
      description:
        'A gala event website with RSVP, meal choices, the evening’s program, sponsor logos, table lookup by QR code and a livestream. Elegant themes, no developer needed.',
      keywords: ['gala event website', 'gala website', 'fundraiser event website', 'charity gala page', 'awards night website', 'gala RSVP', 'gala sponsors page', 'gala seating chart QR code'],
    },
    eyebrow: 'Gala event websites',
    h1: 'A gala event website as polished as the evening itself',
    lead:
      'One elegant page for your gala: the evening’s program, RSVPs with meal choices, your sponsors’ logos, and a QR code so guests find their table at the door. Build it in an afternoon, with no agency and no developer.',
    occasions: ['Charity and fundraising galas', 'Awards nights', 'Foundation and hospital galas', 'School and alumni galas', 'Company anniversary dinners', 'Community and cultural galas'],
    themes: ['dinner-gala', 'champagne', 'midnight-botanical', 'summit', 'nexus', 'antique'],
    templatesTitle: 'Gala templates',
    featuresTitle: 'Features gala organizers love',
    blocks: [
      {
        heading: 'Before the gala',
        bullets: [
          '**RSVPs with meal choices:** guests choose beef, fish or vegetarian and note allergies when they reply, and you export the list for the caterer. [Meal choices](/features/rsvp-meal-choices) are free.',
          '**The evening’s program:** reception, dinner, speeches, awards, auction and dancing, with times.',
          '**Invitations** sent by email with open tracking, so you know who hasn’t replied yet.',
          '**Dress code, parking and accessibility** in your own sections.',
          '**Reminder emails** a week and a day before, with your note about valet or coat check.',
        ],
      },
      {
        heading: 'On the night',
        bullets: [
          '**[Find Your Table](/features/find-your-table):** one QR sign at the entrance, and each guest looks up their table on their phone. No crowd at the seating board, and last-minute changes are live.',
          '**A [live photo slideshow](/features/live-photo-slideshow)** on the venue screens, with guests’ photos and messages as the evening goes.',
          '**A [livestream](/features/livestream)** of the speeches or awards for supporters who can’t attend.',
        ],
      },
      {
        heading: 'Recognize your sponsors',
        paragraphs: [
          'Show up to 30 sponsors on your page, each with their logo and a short description. Guests look at the page many times before the evening, so sponsors are seen far more than on a printed program. Ideas: [how to thank sponsors at your gala](/blog/thank-sponsors-at-your-event).',
        ],
      },
      {
        heading: 'Good to know',
        paragraphs: [
          'MyGala doesn’t sell tickets or process donations. Keep your ticketing or donation platform for payments, and use your MyGala page for the details, the RSVPs and the evening itself. Put your gala on your own domain, like foundationgala.org, and add a password for invitation-only events.',
        ],
      },
    ],
    featureSlugs: ['find-your-table', 'rsvp-meal-choices', 'live-photo-slideshow', 'livestream', 'custom-domain', 'event-reminder-emails'],
    faqs: [
      { q: 'What should a gala event website include?', a: 'The date, venue and dress code, the evening’s program, an RSVP with meal choices, your sponsors, and practical details like parking. On the night, a table lookup and a photo slideshow add a lot.' },
      { q: 'Can guests choose their meal when they RSVP?', a: 'Yes, free. Add your meal options and guests choose one for themselves and each person they bring. Export the list for your caterer.' },
      { q: 'Can I show sponsor logos?', a: 'Yes. Add up to 30 sponsors with a logo or photo and a short description. The Sponsors section is $5.99 CAD on its own, or included in Live Party.' },
      { q: 'How do guests find their table at a gala?', a: 'With Find Your Table, guests scan a QR sign at the entrance, type their name and see their table. It’s $9.99 CAD on its own, or included in Live Party.' },
      { q: 'Can I sell tickets on MyGala?', a: 'No. MyGala doesn’t sell tickets or take donations. Use your ticketing or donation platform for payments, and MyGala for the event page, RSVPs and the night itself.' },
      { q: 'Can we use our organization’s domain?', a: 'Yes. Connect a domain you own, with free HTTPS. Custom Domain is $9.99 CAD on its own, or included in Live Party.' },
    ],
    cta: { title: 'Launch your gala website', text: 'Pick an elegant theme, add your program and sponsors, and open RSVPs today.' },
  },
  {
    slug: 'general-events',
    category: 'community',
    name: 'General Events',
    learnMoreLabel: 'Learn more about general events',
    seo: {
      title: 'Community, Holiday & Car Show Event Websites',
      description:
        'A website for any event: block parties, festivals, car shows, holiday and Halloween parties, Día de los Muertos and fundraisers. RSVP, map and more, free.',
      keywords: ['community event website', 'holiday party website', 'Christmas party invitation website', 'Halloween party website', 'car show website', 'block party page', 'festival event page'],
    },
    eyebrow: 'General event websites',
    h1: 'An event page for every gathering',
    lead:
      'Block parties, festivals, car shows, holiday parties, Halloween nights, Día de los Muertos celebrations, club meetups and fundraisers — share one clear link with the date, the place, the plan and an easy RSVP.',
    occasions: ['Block parties and street festivals', 'Car shows and club events', 'Christmas and holiday parties', 'Halloween parties', 'Día de los Muertos and cultural celebrations', 'Fundraisers, fairs and markets'],
    blocks: [
      {
        heading: 'Everything people need to show up',
        bullets: [
          'Date, time, venue and a map with directions.',
          'An RSVP form with guest counts so you can plan food and space.',
          'A program for the day — or the whole weekend.',
          'Custom sections for vendors, routes, parking and rules.',
          'A sponsors section to thank local businesses (Live Party).',
          'Guest photo sharing by QR code at the entrance (free for up to 50 photos).',
        ],
      },
      {
        heading: 'Easy to share in the neighbourhood',
        paragraphs: [
          'One short link works in group chats, flyers, social posts and community newsletters. Add your hashtag to the share section, and print a QR code so people can scan it from a poster.',
        ],
      },
    ],
    featureSlugs: ['guest-photo-qr-code', 'custom-sections', 'event-reminder-emails', 'event-templates', 'event-page-translations', 'livestream'],
    faqs: [
      { q: 'Can I make a page for a public community event?', a: 'Yes. Anyone with the link can view your page and RSVP — share it in group chats, on social media or on flyers.' },
      { q: 'Do people need an account to RSVP?', a: 'No. Guests just open your link and fill in the form. Only you, the host, need an account.' },
      { q: 'Can I add vendors or a car show route?', a: 'Yes, free. Custom sections let you add any information with text and images, like vendor lists, maps or rules.' },
      { q: 'Is there a holiday party theme?', a: 'Yes. Christmas Party, White Christmas, Halloween Party and Día de los Muertos are designed for seasonal celebrations.' },
      { q: 'How much does it cost?', a: 'Creating a page is free. MyGala Live Party is a one-time payment if you want premium features like sponsors and room for up to 500 guest photos.' },
    ],
    cta: { title: 'Bring your community together', text: 'Pick a theme and share your event in minutes — free.' },
  },
];

export function getEventType(slug: string): EventType | undefined {
  return EVENT_TYPES.find((e) => e.slug === slug);
}

export function eventTypeForCategory(category: EventCategory): EventType | undefined {
  return EVENT_TYPES.find((e) => e.category === category);
}
