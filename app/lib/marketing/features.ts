import type { ContentBlock, Faq, Screenshot, SeoMeta, Step, Video } from './types';

// The feature pages under /features/<slug>. Order here is the order of the
// Features menu and the /features index. Facts (limits, plans, services)
// mirror the product — update both together.

export type Feature = {
  slug: string;
  navLabel: string; // menu + cards
  plan: 'Free' | 'Live Party';
  seo: SeoMeta;
  eyebrow: string;
  h1: string;
  lead: string; // hero paragraph
  summary: string; // one-liner for cards and the /features index
  highlights: { title: string; text: string }[];
  video?: Video; // under the highlights
  screenshot?: Screenshot; // under the highlights (and the video)
  blocks: ContentBlock[];
  steps: Step[];
  faqs: Faq[];
  cta: { title: string; text: string };
  // Where the sign-up buttons start (app/lib/start-intent.ts) and what they say;
  // unset = a plain "Create your free event page".
  signup?: { query: string; label: string };
  related: string[]; // other feature slugs
};

export const FEATURES: Feature[] = [
  {
    slug: 'invitations',
    navLabel: 'Invitations',
    plan: 'Free',
    seo: {
      title: 'Online Invitations by Email, Text & WhatsApp',
      description:
        'Design an invitation that matches your event page, then send it to your guest list by email, text message or WhatsApp — with a personal note for each guest.',
      keywords: ['online invitations', 'send invitations by email', 'text message invitations', 'whatsapp invitations', 'digital party invitations', 'printable invitations'],
    },
    eyebrow: 'Invitations',
    h1: 'Design your invitation, then send it to every guest',
    lead:
      'Create an invitation that matches your event page’s theme — fonts, wording, colours and a background photo — then print it, save it as a PDF, or send it straight to your guest list by email, text message or WhatsApp. Every invitation links to your page, so guests RSVP in one tap.',
    summary: 'Design a matching invitation, save the date and thank you card, and send them by email, text or WhatsApp.',
    highlights: [
      { title: 'Matches your page', text: 'The first design uses your theme’s colours and fonts. Change anything, or reset to the theme style in one click.' },
      { title: 'Email, text or WhatsApp', text: 'Email the designed invitation to the guests you tick, or send a ready-made text from your own phone.' },
      { title: 'A note for each guest', text: 'Add a personal message for one guest — it appears only in their invitation.' },
    ],
    blocks: [
      {
        heading: 'Design it in minutes',
        paragraphs: [
          'The invitation designer shows a live 5×7 preview as you work. Your event’s name, date, time and place come straight from your page, so they’re always correct.',
        ],
        bullets: [
          'Choose from 14 fonts for the event name and the text.',
          'Write your own wording: the line above the name, your message and the closing.',
          'Pick text and accent colours, a background colour, or upload a photo with an optional colour wash.',
          'Add a QR code that opens your event page, for printed invitations.',
          'Print it or save it as a PDF at 5×7 inches.',
        ],
      },
      {
        heading: 'A save the date and a thank you card to match',
        paragraphs: [
          'The same design makes all three cards. In the first step, choose **Invitation**, **Save the date** or **Thank you card**: the preview and the wording change to match. A save the date shows your event’s name, date and place with “Invitation to follow”. A thank you card carries your own message and a button to your photos.',
          'Send each one the same way as the invitation, by email, text or WhatsApp, and see who received it in your guest list.',
        ],
      },
      {
        heading: 'Send it by email',
        paragraphs: [
          'Tick the guests you want to invite — everyone, or just the ones who haven’t been invited yet — and MyGala emails each of them your invitation as you designed it, with an RSVP button that opens your page. Send yourself a test first to see it in your own inbox.',
          'Each email greets the guest by name, comes from “Your name via MyGala”, and replies go straight to your own email address. Guests can unsubscribe from your event’s emails with one click.',
        ],
      },
      {
        heading: 'Or send it from your phone',
        paragraphs: [
          'Next to each guest’s phone number, tap Text or WhatsApp: your phone opens a ready-made message with their name, your event details, their personal note and your RSVP link. Press send, and it comes from your own number, so guests know it’s you. Copy puts the same message on your clipboard for any other app.',
          'Your guest list shows who was emailed or texted, and when.',
        ],
      },
      {
        heading: 'Start with your guest list',
        paragraphs: [
          'The guest list is free on every plan: import guests from a spreadsheet (CSV), your phone’s contacts or a contacts file (.vcf), or add them one by one. Guests appear as Invited in Guests & RSVPs and switch to Attending or Declining when they reply.',
        ],
      },
    ],
    steps: [
      { title: 'Build your guest list', text: 'In your dashboard, open Guests & RSVPs and import or add your guests.', dashboard: '/dashboard/guest-list', linkLabel: 'Open Guests & RSVPs' },
      { title: 'Design your invitation', text: 'Open Invite and, under Send personal invitations, choose an invitation, save the date or thank you card, then adjust the wording, fonts, colours and background. Save your design.', dashboard: '/dashboard/invitations', linkLabel: 'Open Invite' },
      { title: 'Send yourself a test', text: 'Click “Send me a test” to see the email in your own inbox.' },
      { title: 'Send it to your guests', text: 'Tick guests and click Email, or tap Text or WhatsApp next to a guest’s phone number.' },
      { title: 'Watch the RSVPs come in', text: 'Replies appear in Guests & RSVPs as guests answer on your page.' },
    ],
    faqs: [
      { q: 'Is the guest list free?', a: 'Yes. Building and importing your guest list is free on every plan, and so are designing and sending invitations.' },
      { q: 'Who do the invitation emails come from?', a: 'From “Your name via MyGala”. When a guest replies, the reply goes to your own email address.' },
      { q: 'Does MyGala send text messages for me?', a: 'No — text and WhatsApp invitations open a ready-made message on your own phone, and you press send. They come from your number, so there’s no cost per message and guests recognise you.' },
      { q: 'How many guests can I email at once?', a: 'Up to 1,000 guests per send. Guests without an email address, or who unsubscribed, are skipped.' },
      { q: 'Can I print the invitation?', a: 'Yes. Print it or save it as a PDF at 5×7 inches, with an optional QR code that opens your event page.' },
      { q: 'What languages are the emails in?', a: 'The email’s greeting and buttons follow your page’s language — English, Spanish or French. Your own wording appears exactly as you wrote it.' },
    ],
    cta: { title: 'Invite everyone in one afternoon', text: 'Create your event page, add your guest list, and send invitations that match your page.' },
    related: ['event-reminder-emails', 'event-templates', 'guest-photo-qr-code'],
  },

  {
    slug: 'guest-photo-qr-code',
    navLabel: 'Guest Photo QR Code',
    plan: 'Free',
    seo: {
      title: 'Guest Photo Upload QR Code for Events',
      description:
        'Print a QR code for your tables so guests upload photos from their phones — no app, no account. Free for up to 50 photos; collect them on one page and download them all.',
      keywords: ['guest photo upload QR code', 'event photo sharing QR code', 'QR code table cards', 'collect guest photos', 'wedding photo QR code', 'party photo sharing', 'event photo wall'],
    },
    eyebrow: 'Guest photo QR code',
    h1: 'Collect every guest’s photos with one QR code on the table',
    lead:
      'Your guests take hundreds of photos at your event — and most of them never reach you. Print a MyGala QR code, place it on the tables, and guests upload their photos straight from their phone camera to your event page. No app to install, no account to create — and it’s free for up to 50 photos.',
    summary: 'Printable table cards that open your event’s photo upload page — no app, no sign-up for guests.',
    highlights: [
      { title: 'No app, no sign-up', text: 'Guests scan with their phone camera and upload in the browser. Nothing to install, nothing to remember.' },
      { title: 'Ready-to-print cards', text: 'Print four table cards per page or one large sign for the entrance or photo booth. Add your own title and message.' },
      { title: 'Every photo in one place', text: 'Photos appear on your event page’s Guest Photo Wall, and you can download all of them at once.' },
    ],
    video: {
      src: '/videos/features/guest-photo-qr-code.mp4',
      poster: '/videos/features/guest-photo-qr-code.jpg',
      title: 'How the MyGala guest photo QR code works',
      description:
        'Switch on Guest Photos in your MyGala dashboard and print QR table cards. Guests scan the code with their phone camera and upload photos to your event page with no app or account, and you download every photo in one click.',
      caption: 'Switch on Guest Photos, print the QR cards, and guests upload from their phones. Every photo lands in your dashboard.',
      width: 1920,
      height: 1080,
      duration: 'PT35S',
      uploadDate: '2026-11-02',
    },
    blocks: [
      {
        heading: 'How the guest photo QR code works',
        paragraphs: [
          'Every MyGala event page can have a Guest Photo Wall: a section where guests can share photos and browse everyone else’s. It’s free for up to 50 photos, and MyGala Live Party raises that to 500. The QR code is a shortcut to it. When a guest scans the code, their phone opens your event page and jumps straight to the upload button.',
          'Guests can pick several photos at once from their camera roll. MyGala resizes large photos on the guest’s phone before uploading, so it works even on slow venue Wi-Fi, and the photos show up on the wall right away.',
        ],
      },
      {
        heading: 'Made for any kind of event',
        bullets: [
          'Weddings and engagement parties — a card on every reception table.',
          'Birthdays, quinceañeras, sweet 16s and baby showers — one sign by the cake.',
          'Conferences, galas and company parties — on each table and at registration.',
          'Community fairs, car shows and holiday parties — at the entrance and the main stage.',
        ],
      },
      {
        heading: 'What you can customize',
        bullets: [
          'The title on the card — your event name is filled in for you.',
          'A short message, such as “Share your photos with us!”',
          'The layout: 4 table cards per page (cut along the dashed lines) or 1 large sign per page.',
          'Prefer to design your own? Download the QR code as a high-resolution PNG and add it to your own signs or programs.',
        ],
        paragraphs: [
          'If your page uses your own domain, the QR code uses it too, so the address printed under the code matches the one on your invitations.',
        ],
      },
      {
        heading: 'Keep control of the photos',
        bullets: [
          'Up to 50 guest photos free, or up to 500 with Live Party.',
          'Delete any photo from your dashboard at any time.',
          'Download every photo in one click to keep after the event.',
          'Hide the Guest Photo Wall whenever you like — for example, until the event starts.',
        ],
      },
    ],
    steps: [
      { title: 'Open Guest Photos', text: 'In your dashboard, choose Guest Photos in the left menu and switch the section on. Free pages hold up to 50 photos; Live Party pages up to 500.', dashboard: '/dashboard/guest-photos', linkLabel: 'Open Guest Photos' },
      { title: 'Customize your card', text: 'Under “QR code for your tables”, edit the title and message, then pick 4 table cards or 1 large sign.' },
      { title: 'Print or download', text: 'Click Print QR code, or Download PNG to use the code in your own design. Test it with your phone before printing a full batch.' },
      { title: 'Place the cards and collect', text: 'Put a card on every table. After the event, download all the photos from the same Guest Photos screen.' },
    ],
    faqs: [
      { q: 'Do guests need to download an app to upload photos?', a: 'No. The QR code opens your event page in the phone’s web browser. Guests tap the upload button and choose photos — no app and no account.' },
      { q: 'Does the QR code work with iPhone and Android?', a: 'Yes. Any recent iPhone or Android phone can scan a QR code with the built-in camera app.' },
      { q: 'Is the guest photo wall free?', a: 'Yes. Every event page can collect up to 50 guest photos for free, QR code included. Upgrade the page to MyGala Live Party — a one-time payment, no subscription — to collect up to 500.' },
      { q: 'How many photos can guests upload?', a: 'Up to 50 photos on a free event page and up to 500 on a Live Party page. Guests can select several photos at once, and your dashboard shows how many you’ve used.' },
      { q: 'Can I remove a photo a guest uploaded?', a: 'Yes. You can delete any photo from the Guest Photos screen in your dashboard, and it disappears from your page.' },
      { q: 'How do I get all the photos after the event?', a: 'Open Guest Photos in your dashboard and use the download button to save every photo at once.' },
      { q: 'Can I use the QR code on my own signs or programs?', a: 'Yes. Download it as a high-resolution PNG and place it in any design. It always points to your event page’s photo section.' },
      { q: 'What happens if I print the QR code and then change my page?', a: 'The code points to your event page address, so changing themes, text or photos doesn’t affect it. Only changing the page address or removing your custom domain would.' },
    ],
    cta: { title: 'Never miss a guest’s photo again', text: 'Create your free event page, switch on Guest Photos and print your table cards in minutes. Need room for more than 50 photos? Upgrade to Live Party.' },
    related: ['livestream', 'custom-sections', 'custom-domain'],
  },

  {
    slug: 'find-your-table',
    navLabel: 'Find Your Table',
    plan: 'Live Party',
    seo: {
      title: 'Find Your Table: QR Code Seating Chart for Weddings & Events',
      description:
        'Skip the printed seating chart. Guests scan a QR sign at the entrance, type their name and see their table. Update tables any time. $9.99 CAD on its own, or included in Live Party.',
      keywords: ['find your table', 'QR code seating chart', 'digital seating chart', 'wedding seating chart QR code', 'online seating chart for guests', 'table assignment lookup', 'escort card alternative'],
    },
    eyebrow: 'Find your table',
    h1: 'A seating chart guests look up on their phone',
    lead:
      'No more printing a seating chart, reprinting it when someone cancels, or a crowd squinting at an easel by the door. Give each guest a table in your dashboard, put one QR sign at the entrance, and guests scan it, type their name and see their table.',
    summary: 'Guests scan a QR sign, type their name and see their table — no seating chart to print.',
    screenshot: {
      src: '/images/features/find-your-table-seating-map.webp',
      alt: 'The Find Your Table seating map in the MyGala dashboard: guests not seated yet on the left, and round tables with their seats filling up as guests are dragged onto them',
      caption: 'The seating map: drag guests from “Not seated” onto a table, and watch the seats fill up.',
      width: 1920,
      height: 911,
    },
    video: {
      src: '/videos/features/find-your-table.mp4',
      poster: '/videos/features/find-your-table.jpg',
      title: 'How Find Your Table works in MyGala',
      description:
        'Add your tables in the MyGala dashboard and drag your guests onto them, or paste your seating chart from a spreadsheet. Switch it on and print the QR sign: guests scan it, type their name and see their table, and changes show up right away with nothing to reprint.',
      caption: 'Seat your guests in the dashboard, print the QR sign, and guests look up their own table.',
      width: 1920,
      height: 1080,
      duration: 'PT42S',
      uploadDate: '2026-11-06',
    },
    highlights: [
      { title: 'A drag-and-drop seating map', text: 'Add your tables, then drag guests onto them. Seats fill in as you go, so you always see where there’s room.' },
      { title: 'Nothing to reprint', text: 'Move a guest the night before and the change is live straight away. Your sign never goes out of date.' },
      { title: 'Each guest sees their own table', text: 'Guests type their name and see only their table, never the whole seating plan.' },
    ],
    blocks: [
      {
        heading: 'How it works',
        paragraphs: [
          'Open Find Your Table in your dashboard and set up your tables on the seating map: how many, how many seats, round or long, and a number or a name like “Sunflower” or “The Rockies”. Then drag your guests onto them. Each table shows its seats filling up, so you can see at a glance where there’s room. Anyone in a guest’s party sits with them, so you seat each invitation once.',
          'When you’re ready, switch it on and print the QR sign. Guests scan it with their phone camera and a simple page opens on your event’s address. They type their name, tap Find my table, and their table appears in large letters.',
        ],
      },
      {
        heading: 'Seat everyone in minutes',
        bullets: [
          'Drag and drop guests from “Not seated” onto a table, or from one table to another. On a phone, tap a guest and then tap their table.',
          'Prefer a list? Type each guest’s table, or select several guests and seat them in one go.',
          'Already planned it in a spreadsheet? Copy the name and table columns and paste them in. MyGala matches the names to your guest list and lists any it couldn’t find.',
          'See how many people are at each table, and who hasn’t been seated yet.',
          'Rename a table and everyone at it moves with it.',
          'Hide guests who can’t come, so you only seat the ones who are.',
        ],
      },
      {
        heading: 'Friendly for every guest',
        paragraphs: [
          'Guests don’t need an app or an account, and they don’t need to type their name perfectly. Accents and capital letters don’t matter, and part of a name works: “ana m” finds Ana Martínez. If several guests share a name, they’re asked for their full name. The page follows your event’s language: English, French or Spanish.',
        ],
      },
      {
        heading: 'Private by design',
        bullets: [
          'Guests only see the names that match what they type, with their tables.',
          'When too many guests match a search, nobody is shown and the guest is asked for their full name, so the plan can’t be read letter by letter.',
          'If your page is password protected, guests enter the password before they can look anything up.',
          'The page is hidden from search engines.',
        ],
      },
      {
        heading: 'Great for',
        bullets: [
          'Wedding receptions: replace escort cards and the big seating chart board.',
          'Galas, fundraisers and award dinners with assigned tables.',
          'Bar and bat mitzvahs, quinceañeras and milestone birthdays.',
          'Company dinners and conference banquets.',
        ],
      },
    ],
    steps: [
      { title: 'Get Find Your Table or Live Party', text: 'Get Find Your Table on its own for $9.99 CAD, or with every other feature in MyGala Live Party: either way a one-time payment per event, with no subscription. You can seat your guests before paying; only the guest lookup needs it.' },
      { title: 'Add your guests', text: 'Guests look up their table by the name on your guest list. Import them from a spreadsheet or your contacts, or add them one by one.', dashboard: '/dashboard/guest-list', linkLabel: 'Open Guests & RSVPs' },
      { title: 'Seat them', text: 'In Find Your Table, create your tables and drag your guests onto them, or use the List to type tables or paste your chart from a spreadsheet.', dashboard: '/dashboard/seating', linkLabel: 'Open Find Your Table' },
      { title: 'Switch it on and print the sign', text: 'Turn on “Let guests look up their table”, then print the QR sign (one large sign, or four smaller cards per page) or download the code as a PNG for your own design.' },
      { title: 'Test it, then put it at the entrance', text: 'Scan the sign with your phone and look up a guest or two. Put the sign at the entrance, the welcome table or the bar.' },
    ],
    faqs: [
      { q: 'Do guests need an app?', a: 'No. Guests scan the QR code with their phone camera, and the page opens in their browser. There’s nothing to install and no account to create.' },
      { q: 'Can guests see the whole seating chart?', a: 'No. Guests only see the guests whose names match what they type, with their tables. If too many guests match, nobody is shown until they type their full name.' },
      { q: 'What if I change a table after printing the sign?', a: 'That’s the point. The sign always opens the latest seating, so you can move guests right up to the moment they arrive, with nothing to reprint.' },
      { q: 'What about plus-ones and children?', a: 'They sit with the guest who invited them. A plus-one who looks up their own name won’t find it, so the page suggests trying the name of the person they came with. You can also add plus-ones to your guest list by name and give them a table.' },
      { q: 'Can I use table names instead of numbers?', a: 'Yes. A table can be anything up to 60 characters: “Table 12”, “Sunflower”, “Head table” or “The Rockies”.' },
      { q: 'Can I paste my seating chart from Excel or Google Sheets?', a: 'Yes. Copy the guest name and table columns and paste them in. MyGala matches each name to your guest list and lists any it couldn’t find, so you can add them.' },
      { q: 'Does it work with my own domain and a password-protected page?', a: 'Yes. With a custom domain, the sign uses your own address, such as yournames.com/table. If your page is password protected, guests enter the password first.' },
      { q: 'How much does it cost?', a: 'Find Your Table is $9.99 CAD (plus applicable tax) on its own, a one-time payment for one event page that lasts 12 months, with no subscription. It’s also included in MyGala Live Party, and if you upgrade to Live Party later, the $9.99 comes off. On a free page you can still seat all your guests; the lookup turns on as soon as you buy it.' },
    ],
    cta: { title: 'Skip the seating chart this time', text: 'Create your event page, add your guests and seat them in minutes. Get Find Your Table for $9.99, or Live Party, to put the QR sign at the door.' },
    related: ['guest-photo-qr-code', 'invitations', 'password-protection'],
  },

  {
    slug: 'livestream',
    navLabel: 'Livestream',
    plan: 'Live Party',
    seo: {
      title: 'Livestream Your Event on Your Event Page',
      description:
        'Add a livestream to your event page: embed YouTube, Vimeo, Twitch or Facebook video, or link to Zoom and Google Meet so remote guests can watch live.',
      keywords: ['event livestream page', 'embed livestream on event website', 'wedding livestream link', 'virtual event guests', 'stream event online', 'YouTube live event page', 'Zoom event link'],
    },
    eyebrow: 'Livestream section',
    h1: 'Bring remote guests into the room with a live stream on your event page',
    lead:
      'Not everyone can travel to your event. Add a Live Stream section to your MyGala page and guests who can’t be there in person can watch along from anywhere — right on the same page they used to RSVP.',
    summary: 'Embed a YouTube, Vimeo, Twitch or Facebook stream, or link to Zoom and Google Meet.',
    highlights: [
      { title: 'Plays on your page', text: 'YouTube, Vimeo, Twitch and Facebook videos play inside your event page — guests don’t have to leave.' },
      { title: 'Works with any service', text: 'Zoom, Google Meet, Instagram Live or any other link shows as a clear “Watch live” button.' },
      { title: 'One place for everything', text: 'Guests find the schedule, the venue and the stream in one link they already have.' },
    ],
    blocks: [
      {
        heading: 'How the livestream section works',
        paragraphs: [
          'You stream with whatever service you already use. In your dashboard, paste the link to the stream — or the embed code the service gives you — and MyGala adds a Live Stream section to your event page, right after your date and location.',
          'When the link comes from a service that allows embedding, the video plays inside your page. For everything else, guests see a “Watch live” button that opens the stream in a new tab. You can also choose to always show the button instead of the player.',
        ],
      },
      {
        heading: 'Supported streaming services',
        bullets: [
          'YouTube — videos, YouTube Live links and channel live links play on your page.',
          'Vimeo — videos and Vimeo live events play on your page.',
          'Twitch — channels and past broadcasts play on your page.',
          'Facebook — public Facebook videos and live videos play on your page.',
          'Zoom, Google Meet, Microsoft Teams, Instagram Live and any other https link — shown as a “Watch live” button.',
        ],
      },
      {
        heading: 'Ideas for every occasion',
        bullets: [
          'Weddings: stream the ceremony for grandparents and friends overseas.',
          'Memorials and celebrations of life: let family join from afar.',
          'Conferences and town halls: share the keynote with remote attendees.',
          'Graduations, recitals, religious ceremonies and community events.',
        ],
      },
      {
        heading: 'Tell guests when to tune in',
        paragraphs: [
          'Add an optional message above the player — for example, “The ceremony streams live from 3:30 PM Pacific” — and change the button label if you like. The section’s heading is translated automatically into the language of your page, and you can rename it in the page editor.',
        ],
      },
    ],
    steps: [
      { title: 'Set up your stream', text: 'Schedule your stream on YouTube, Vimeo, Twitch, Facebook, Zoom or another service and copy its link or embed code.' },
      { title: 'Open Live Stream', text: 'In your dashboard, choose Live Stream in the left menu.', dashboard: '/dashboard/livestream', linkLabel: 'Open Live Stream' },
      { title: 'Paste the link', text: 'Paste the link or embed code, choose “Video player on the page” or “A Watch live button”, and add an optional message.' },
      { title: 'Save and check your page', text: 'Click Save live stream, then open your page with Preview page to see exactly what guests will see.' },
      { title: 'Share it', text: 'Guests already have your page link. Send a reminder email before the event so remote guests know when to join.' },
    ],
    faqs: [
      { q: 'Does MyGala stream the video?', a: 'No. You stream with a service like YouTube, Vimeo, Twitch, Facebook or Zoom, and MyGala shows that stream on your event page.' },
      { q: 'Can I embed a Zoom or Google Meet call on my page?', a: 'Zoom and Google Meet don’t allow their calls to be embedded in other websites, so MyGala shows a “Watch live” button that opens the call in a new tab.' },
      { q: 'Can I paste an iframe embed code?', a: 'Yes. Paste the embed code from YouTube, Vimeo or Facebook and MyGala keeps only the video address from it.' },
      { q: 'Should I paste the link before the stream starts?', a: 'Yes. Most services give you the link when you schedule the stream. Add it ahead of time so it’s on your page when guests arrive.' },
      { q: 'Can I hide the live stream section?', a: 'Yes. Switch the section off in your dashboard at any time — for example, after the event — without deleting the link.' },
      { q: 'Is the livestream section available on the free plan?', a: 'The Live Stream section is $5.99 CAD on its own, or part of MyGala Live Party, which unlocks every paid feature. Either way it’s a one-time payment for 12 months.' },
    ],
    cta: { title: 'Let everyone be part of the day', text: 'Create your event page and add your live stream in under a minute.' },
    related: ['event-reminder-emails', 'event-page-translations', 'guest-photo-qr-code'],
  },

  {
    slug: 'live-photo-slideshow',
    navLabel: 'Live Photo Slideshow',
    plan: 'Live Party',
    seo: {
      title: 'Live Photo Slideshow of Guest Photos for Your Event',
      description:
        'Play your guests’ photos full screen on a TV or projector. New photos appear seconds after they’re shared, with a QR code so everyone can add theirs. No app.',
      keywords: ['live photo slideshow', 'wedding photo slideshow on TV', 'guest photo slideshow', 'event photo wall projector', 'real-time photo slideshow', 'QR code photo slideshow', 'party photo screen'],
    },
    eyebrow: 'Live photo slideshow',
    h1: 'A live slideshow of your guests’ photos on the big screen',
    lead:
      'Put the photos your guests are taking on a TV or projector while the party is still going. The MyGala slideshow plays every photo shared to your event page and adds new ones within seconds, with a QR code in the corner so the rest of the room can join in. Open one link in any browser: there’s nothing to install.',
    summary: 'Guests’ photos play full screen on a TV or projector, with new ones added as they’re shared.',
    highlights: [
      { title: 'New photos in seconds', text: 'A photo a guest shares shows up next on the screen, marked “Just shared”, then joins the loop.' },
      { title: 'Just a link', text: 'Open it on the laptop plugged into the projector or in a smart TV’s browser. No app, no extra hardware.' },
      { title: 'A QR code on screen', text: 'The corner of the slideshow shows your photo QR code, so guests who see it can add their own photos.' },
    ],
    screenshot: {
      src: '/images/features/live-photo-slideshow.webp',
      alt: 'The MyGala live photo slideshow playing a wedding photo full screen, with the couple’s names in the corner and a QR code inviting guests to share their photos',
      caption: 'The slideshow on a venue screen: each photo fills the screen, and the QR code invites everyone to add theirs.',
      width: 1600,
      height: 900,
    },
    blocks: [
      {
        heading: 'How the live photo slideshow works',
        paragraphs: [
          'Guests share photos on your event page’s Guest Photo Wall, from the page itself or by scanning your guest photo QR code. The slideshow shows those same photos, one at a time, with a soft crossfade between them. It checks for new photos every few seconds, so a photo taken on the dance floor is on the screen a moment later.',
          'Photos keep their shape: portrait shots from phones sit on a blurred copy of themselves instead of being cropped. Once every photo has been shown, the slideshow starts again from the beginning, with the new ones included.',
        ],
      },
      {
        heading: 'Where to use it',
        bullets: [
          'Wedding receptions — on the projector during dinner, or a TV by the bar.',
          'Birthday parties, anniversaries and reunions — on the living-room TV.',
          'Galas, conferences and company parties — on the screens between talks.',
          'Graduations, showers and holiday parties — anywhere guests gather.',
        ],
      },
      {
        heading: 'Made to run all night',
        bullets: [
          'Fills the screen with one key (F), and the controls hide when the mouse is still.',
          'Keeps the screen awake while it plays.',
          'Pause, go back or skip with the space bar and arrow keys.',
          'Choose how long each photo stays on screen: 5, 8 or 12 seconds.',
          'Delete a photo in your dashboard and it leaves the slideshow within seconds.',
        ],
        paragraphs: [
          'If your page is password protected, so is the slideshow. If your page uses your own domain, the slideshow link and its QR code use it too.',
        ],
      },
    ],
    steps: [
      { title: 'Switch on Guest Photos', text: 'The slideshow plays the photos guests share on your page. Turn on Guest Photos and print your QR table cards.', dashboard: '/dashboard/guest-photos', linkLabel: 'Open Guest Photos' },
      { title: 'Open the slideshow', text: 'Choose Photo Slideshow in the left menu, then click Open the slideshow or copy its link.', dashboard: '/dashboard/slideshow', linkLabel: 'Open Photo Slideshow' },
      { title: 'Put it on the screen', text: 'Open the link on the computer connected to the TV or projector, or in a smart TV’s browser, and press F to fill the screen.' },
      { title: 'Let it play', text: 'Leave it running. New photos come up next as guests share them, and the slideshow loops through all of them.' },
    ],
    faqs: [
      { q: 'How do I show guest photos on a TV at my wedding?', a: 'Switch on Guest Photos on your MyGala page, then open the Photo Slideshow link on a laptop connected to the TV or projector, or in the TV’s own web browser. Press F to fill the screen. It plays every guest photo and adds new ones as they arrive.' },
      { q: 'How quickly do new photos appear?', a: 'Within a few seconds. The slideshow checks for new photos regularly and shows each new one next, marked “Just shared”, before going back to the loop.' },
      { q: 'Do I need an app or special equipment?', a: 'No. The slideshow is a web page. Any computer, tablet or smart TV with a browser and an internet connection can play it.' },
      { q: 'Do guests need an app to add photos?', a: 'No. Guests scan the QR code on the screen or on your table cards with their phone camera and upload photos from the browser, with no app and no account.' },
      { q: 'Can I remove a photo from the slideshow?', a: 'Yes. Delete it in Guest Photos in your dashboard and it leaves the slideshow within seconds, without restarting it.' },
      { q: 'How many photos can the slideshow play?', a: 'Every photo on your Guest Photo Wall — up to 500 with MyGala Live Party.' },
      { q: 'Is the photo slideshow free?', a: 'The slideshow and message wall are $9.99 CAD on their own, or part of MyGala Live Party: a one-time payment with no subscription. You can open it and try it before upgrading; only you can see it until your page is on Live Party.' },
      { q: 'Can people outside the venue open the slideshow?', a: 'The slideshow link shows the same photos as your Guest Photo Wall. If your page has a password, the slideshow asks for it too.' },
    ],
    cta: { title: 'Put the party on the big screen', text: 'Create your event page, switch on Guest Photos, and open the slideshow on any TV or projector.' },
    related: ['guest-photo-qr-code', 'find-your-table', 'livestream'],
  },

  {
    slug: 'event-page-translations',
    navLabel: 'Translations (EN · ES · FR)',
    plan: 'Free',
    seo: {
      title: 'Event Pages in English, Spanish & French',
      description:
        'Publish your event page in English, Spanish or French. Buttons, headings, the RSVP form, dates and reminder emails switch language. Free on every plan.',
      keywords: ['Spanish event website', 'French event website', 'bilingual wedding website', 'multilingual event page', 'event RSVP in Spanish', 'quinceañera website Spanish', 'site web événement français'],
    },
    eyebrow: 'Event page translations',
    h1: 'Your event page in English, Spanish or French',
    lead:
      'Your guests should feel at home on your event page. Choose English, Spanish (Español) or French (Français) and MyGala translates every part of the page it writes — headings, buttons, the RSVP form, dates and countdown — and sends reminder emails in the same language.',
    summary: 'Switch every heading, button, RSVP form, date and reminder email to Spanish or French.',
    highlights: [
      { title: 'Three languages', text: 'English, Spanish and French, with dates and times written the way each language writes them.' },
      { title: 'One click to switch', text: 'Change the language from your dashboard at any time. Your own content stays exactly as you wrote it.' },
      { title: 'Free on every plan', text: 'Translations are included on the free plan and on Live Party.' },
    ],
    video: {
      src: '/videos/features/change-language.mp4',
      poster: '/videos/features/change-language.jpg',
      title: 'How to change your event page’s language in MyGala',
      description:
        'Open your event in the MyGala dashboard, tap the menu and choose a language: English, Español or Français. Headings, buttons, the RSVP form, dates, the countdown and reminder emails switch right away, and your own text stays as you wrote it.',
      caption: 'Tap the menu, find Language and pick Español or Français. Your own words stay as you wrote them.',
      width: 1920,
      height: 1080,
      duration: 'PT39S',
      uploadDate: '2026-11-06',
    },
    blocks: [
      {
        heading: 'What gets translated',
        bullets: [
          'Section headings: details, schedule, RSVP, gallery, photos, registry, sponsors and more.',
          'Buttons and links, such as “RSVP”, “Get directions” and “Watch live”.',
          'The RSVP form: labels, attending and declining options, guest count and confirmation messages.',
          'Dates, times and the countdown (days, hours, minutes, seconds).',
          'Reminder emails to guests (Live Party), including the subject line and unsubscribe link.',
        ],
      },
      {
        heading: 'What stays as you wrote it',
        paragraphs: [
          'Your own words — the event name, description, schedule items, custom sections and messages — are shown exactly as you typed them. Write them in the language of your guests, or in two languages side by side for a bilingual crowd.',
          'Want different wording for a heading? Click it in the page editor and type your own. Custom headings are kept even if you switch themes.',
        ],
      },
      {
        heading: 'Perfect for bilingual families and international events',
        bullets: [
          'Quinceañeras, baptisms and family celebrations with Spanish-speaking guests.',
          'Weddings where the families speak different languages.',
          'Canadian events that need a French version.',
          'Conferences and community events with international attendees.',
        ],
      },
    ],
    steps: [
      { title: 'Open your page editor', text: 'Log in and open Edit Page for your event.', dashboard: '/dashboard/edit', linkLabel: 'Open the page editor' },
      { title: 'Pick a language', text: 'Use the language menu in the top bar of the dashboard (on a phone, tap the menu button and find Language) and choose English, Español or Français.' },
      { title: 'Write your own text in that language', text: 'Update your description, schedule and any custom sections so everything matches.' },
      { title: 'Preview and share', text: 'Click Preview page to check the result, then share your link as usual.' },
    ],
    faqs: [
      { q: 'Which languages are available?', a: 'English, Spanish (Español) and French (Français).' },
      { q: 'Is the translation automatic for my own text?', a: 'No. MyGala translates everything it writes on the page. Your own text — like your description and schedule — is shown exactly as you typed it, so you stay in control of the wording.' },
      { q: 'Can guests switch the language themselves?', a: 'Each event page is shown in one language that you choose. For mixed audiences, many hosts write their own text in both languages.' },
      { q: 'Are reminder emails translated too?', a: 'Yes. Reminder emails are sent in the language of your event page.' },
      { q: 'Does changing the language affect my RSVPs?', a: 'No. Your guest list, RSVPs, photos and settings stay the same. Only the page’s built-in wording changes.' },
      { q: 'Is it free?', a: 'Yes. Translations are included on every plan, including the free plan.' },
    ],
    cta: { title: 'Welcome every guest in their language', text: 'Create your free event page and choose English, Spanish or French.' },
    related: ['event-reminder-emails', 'event-templates', 'custom-sections'],
  },

  {
    slug: 'event-reminder-emails',
    navLabel: 'Email Reminders',
    plan: 'Live Party',
    seo: {
      title: 'Automatic Event Reminder Emails for Guests',
      description:
        'Send automatic reminder emails to guests a month, a week or a day before your event, with your own note. No spreadsheets, no copy-pasting addresses.',
      keywords: ['event reminder emails', 'automatic guest reminders', 'RSVP reminder email', 'wedding reminder email', 'party reminder email', 'event email reminders before event'],
    },
    eyebrow: 'Email reminders',
    h1: 'Automatic reminder emails, so no guest forgets your event',
    lead:
      'Choose when reminders go out — from a month before to the day before — write a personal note once, and MyGala emails every guest who asked for updates. Each email includes the date, time, venue and a link back to your event page.',
    summary: 'Email guests automatically before the event — a month, a week or a day ahead.',
    highlights: [
      { title: 'Set it once', text: 'Pick your timings and write your note. MyGala sends each reminder on the right day, automatically.' },
      { title: 'Only to guests who opted in', text: 'Guests choose to receive updates when they RSVP. Everyone can unsubscribe with one click.' },
      { title: 'In your page’s language', text: 'Reminders are sent in English, Spanish or French to match your event page.' },
    ],
    blocks: [
      {
        heading: 'How reminder emails work',
        paragraphs: [
          'When guests RSVP on your event page, they can tick “receive event updates” — it’s ticked by default. Those guests are your reminder list. You choose one or more timings in your dashboard, and MyGala sends each reminder on the right day, counted back from your event date.',
          'Guests who declined don’t get reminders, and each guest receives each reminder only once, even if they RSVP’d more than once with the same email.',
        ],
      },
      {
        heading: 'Choose when reminders are sent',
        bullets: ['1 month in advance', '3 weeks in advance', '2 weeks in advance', '1 week in advance', '3 days in advance', '1 day in advance'],
        paragraphs: ['Pick as many as you like. Popular choices are one week and one day before.'],
      },
      {
        heading: 'What guests receive',
        bullets: [
          'A subject line like “Reminder: Maple Street Block Party is next week”, in your page’s language.',
          'Your personal note — directions, parking, what to bring, dress code or anything else.',
          'The event date, time and venue.',
          'A button back to your event page, and a one-click unsubscribe link.',
        ],
        paragraphs: ['Your dashboard shows a preview of the email, how many guests will receive it, and which reminders have already been sent.'],
      },
    ],
    steps: [
      { title: 'Collect RSVPs with emails', text: 'Guests who RSVP on your page with an email address and leave “receive event updates” ticked join your reminder list.' },
      { title: 'Open Reminders', text: 'In your dashboard, choose Reminders in the left menu.', dashboard: '/dashboard/reminders', linkLabel: 'Open Reminders' },
      { title: 'Pick your timings', text: 'Tick when reminders should go out — from 1 month to 1 day before the event.' },
      { title: 'Write your note', text: 'Add a personal message (up to 1,000 characters) and check the email preview.' },
      { title: 'Save — and relax', text: 'MyGala sends each reminder automatically on the right day. Make sure your event date is set on your page.' },
    ],
    faqs: [
      { q: 'Who receives the reminder emails?', a: 'Guests who RSVP’d on your page with an email address, kept “receive event updates” ticked, and didn’t decline.' },
      { q: 'Can I send a reminder right now?', a: 'Reminders are scheduled: you choose how long before the event each one goes out, and MyGala sends it on that day.' },
      { q: 'What if I change my event date?', a: 'Reminders follow the date on your page. Update the date and the remaining reminders move with it.' },
      { q: 'Can guests stop receiving reminders?', a: 'Yes. Every reminder includes a one-click unsubscribe link.' },
      { q: 'Which email address are reminders sent from?', a: 'Reminders are sent by MyGala from no-reply@mygala.ca, with your event name and note in the email.' },
      { q: 'Are reminders included in the free plan?', a: 'Event reminders are $9.99 CAD on their own, or part of MyGala Live Party. Either way it’s a one-time payment, with no monthly subscription.' },
    ],
    cta: { title: 'Fewer no-shows, zero chasing', text: 'Create your event page, collect RSVPs, and let reminders go out on their own.' },
    related: ['event-page-translations', 'livestream', 'custom-sections'],
  },

  {
    slug: 'rsvp-meal-choices',
    navLabel: 'Meal Choices on the RSVP',
    plan: 'Free',
    seo: {
      title: 'RSVP Meal Choices and Dietary Needs for Your Event',
      description:
        'Ask each guest to choose a meal and note allergies when they RSVP. See the count per meal, then copy it for your caterer or download a CSV. Free with your page.',
      keywords: ['RSVP meal choice', 'wedding RSVP meal options', 'RSVP with dietary restrictions', 'meal selection for wedding guests', 'catering meal count', 'allergy question on RSVP', 'online RSVP with menu choice'],
    },
    eyebrow: 'Meal choices',
    h1: 'Meal choices and dietary needs, right on your RSVP',
    lead:
      'Your caterer needs to know how many chicken, how many fish and who can’t eat nuts — and chasing guests for it is nobody’s favourite job. Switch on meal choices and your MyGala RSVP form asks each guest coming for their meal and any allergies, in the same reply. You get the totals, ready for the caterer.',
    summary: 'Each guest picks a meal and notes allergies when they RSVP; you get the counts for your caterer.',
    highlights: [
      { title: 'One meal per person', text: 'A party of four gets four rows, so each person, kids included, picks their own meal.' },
      { title: 'Allergies with the reply', text: 'Next to each meal, guests note allergies or dietary needs: vegan, gluten-free, no shellfish.' },
      { title: 'Counts for the caterer', text: 'See how many of each meal, copy the list for your caterer, or download it as a CSV.' },
    ],
    screenshot: {
      src: '/images/features/rsvp-meal-choices.webp',
      alt: 'A MyGala RSVP form with meal choices on: the guest picks roasted salmon, and the second guest in the party picks mushroom risotto and notes a nut allergy',
      caption: 'The RSVP form with meal choices on: one row per person, each with a meal and any allergies.',
      width: 733,
      height: 1036,
    },
    blocks: [
      {
        heading: 'How meal choices work',
        paragraphs: [
          'Meal choices are off until you switch them on, so they only appear on events with a seated meal. Once they’re on, the RSVP form shows a row for each person coming: the guest and everyone in their party. Each row has a menu to choose a meal and a box for allergies or dietary needs.',
          'Choosing a meal is optional for guests. Anyone who isn’t sure yet can still reply, and their meal shows as “not chosen” in your dashboard so you know who to ask.',
        ],
      },
      {
        heading: 'Your menu, your words',
        bullets: [
          'Start with chicken, fish, vegetarian and a kids’ meal, or write your own.',
          'Offer up to 8 meals, each with a name of up to 40 characters, like “Braised short rib” or “Mushroom risotto (V)”.',
          'Write the meals in your page’s language: English, French or Spanish.',
          'Renaming a meal later doesn’t change what guests already chose.',
        ],
      },
      {
        heading: 'Everything your caterer asks for',
        bullets: [
          'A count for each meal, updated as replies come in.',
          'Every allergy and dietary note, with the guest’s name.',
          'Copy for the caterer: a ready-to-paste list for an email.',
          'Download CSV: one line per person, for a spreadsheet.',
          'A meal column on your RSVP list, and on each table in Find Your Table, so the caterer knows what goes where.',
        ],
      },
    ],
    steps: [
      { title: 'Open Guests & RSVPs', text: 'In your dashboard, choose Guests & RSVPs in the left menu and, under RSVP form settings, tick “Ask guests to choose a meal”.', dashboard: '/dashboard/guest-list', linkLabel: 'Open Guests & RSVPs' },
      { title: 'Write your menu', text: 'Edit the meals guests choose from, then click Save meals.' },
      { title: 'Share your page', text: 'Guests choose a meal for each person coming when they RSVP, and note any allergies.' },
      { title: 'Send the counts', text: 'Under “Meals for your caterer”, click Copy for the caterer or Download CSV.' },
    ],
    faqs: [
      { q: 'How do I add meal choices to my wedding RSVP?', a: 'In your MyGala dashboard, open RSVP and tick “Ask guests to choose a meal”. Edit the meal names, save, and your RSVP form asks each guest coming for a meal and any dietary needs.' },
      { q: 'Do guests have to choose a meal?', a: 'No. The meal is optional on the form, so guests can reply even if they haven’t decided. Your dashboard shows who hasn’t chosen yet.' },
      { q: 'Can each person in a party choose their own meal?', a: 'Yes. A guest replying for four people gets four rows, one per person, each with its own meal and dietary note.' },
      { q: 'How many meal options can I offer?', a: 'Up to 8, such as a meat, a fish, a vegetarian and a kids’ meal.' },
      { q: 'How do I give the meal count to my caterer?', a: 'Open Guests & RSVPs in your dashboard. Under “Meals for your caterer”, see the count per meal and every allergy, then copy the list into an email or download it as a CSV.' },
      { q: 'Is the RSVP meal choice free?', a: 'Yes. Meal choices and dietary needs are part of the free RSVP on every MyGala event page.' },
      { q: 'Can I see meals on my seating chart?', a: 'Yes. Seat guests in Find Your Table and each table shows its meals, so the caterer knows what to serve where.' },
    ],
    cta: { title: 'Get the meal count without the chasing', text: 'Create your free event page, switch on meal choices, and let the RSVPs do the work.' },
    related: ['invitations', 'find-your-table', 'event-reminder-emails'],
  },

  {
    slug: 'wedding-budget-tracker',
    navLabel: 'Budget Tracker',
    plan: 'Free',
    seo: {
      title: 'Free Wedding Budget Tracker with Payment Reminders',
      description:
        'Track your wedding budget online: estimates against what you’ve spent, deposits and payments due, and an email before each due date. Free with your event page.',
      keywords: ['wedding budget tracker', 'free wedding budget tracker', 'wedding budget planner online', 'track wedding expenses', 'wedding vendor payment reminders', 'event budget tracker', 'wedding deposit tracker'],
    },
    eyebrow: 'Budget tracker',
    h1: 'Track your wedding budget, deposits and payments in one place',
    lead:
      'Plan your budget with the free wedding budget calculator, click “Save to my MyGala”, and it becomes a tracker in your dashboard. Compare each estimate with what you’ve actually spent, keep track of deposits and payments still to make, and get an email before each one is due.',
    summary: 'Estimates against what you’ve spent, with deposits due and an email before each payment.',
    highlights: [
      { title: 'Estimate against actual', text: 'See at a glance where you’re over, where you’re under, and what’s left of your total.' },
      { title: 'Deposits and payments due', text: 'Note the next payment for each vendor and its due date, then mark it paid.' },
      { title: 'Reminders before they’re due', text: 'We email you a week before each payment is due, and again on the day.' },
    ],
    screenshot: {
      src: '/images/features/wedding-budget-tracker.webp',
      alt: 'The MyGala budget tracker: the total budget, amount spent and what’s left at the top, the payments due with Mark as paid buttons, and each category with its estimate, amount spent and next payment',
      caption: 'The budget tracker: what you’ve spent, the payments coming up, and every category against its estimate.',
      width: 1200,
      height: 1040,
    },
    blocks: [
      {
        heading: 'From calculator to tracker in one click',
        paragraphs: [
          'The free wedding budget calculator splits your total across venue, catering, photography, attire and every other category, with room for your must-haves. When the split looks right, click “Save to my MyGala”. Your plan is saved to your event page, and each category becomes a line you can track.',
          'Already have a budget saved? Saving a new plan from the calculator updates the estimates and keeps what you’ve spent, your payments and your notes. You can also start a budget from scratch in your dashboard.',
        ],
      },
      {
        heading: 'What you can track',
        bullets: [
          'An estimate and the amount spent for each category, with the difference.',
          'The next payment for each vendor: a deposit or a balance, with its due date.',
          'A note under each category for the vendor’s name, contract or phone number.',
          'Your own categories, up to 40 in all.',
          'Totals at the top: your budget, what you’ve spent, and what’s still due.',
        ],
      },
      {
        heading: 'Never miss a vendor payment',
        paragraphs: [
          'Deposits and balances are easy to lose track of when you have a dozen vendors. Give a payment a due date and MyGala emails you a week before and on the day. Mark it as paid and the reminders stop. Everything saves as you type.',
        ],
      },
    ],
    steps: [
      { title: 'Plan your budget', text: 'Open the free wedding budget calculator, enter your total and adjust the split.' },
      { title: 'Save to your MyGala', text: 'Click Save to my MyGala. Sign up for free if you’re new, then choose your event page.' },
      { title: 'Track as you go', text: 'Choose Budget in the left menu. Update estimates as quotes come in and enter what you spend.', dashboard: '/dashboard/budget', linkLabel: 'Open Budget' },
      { title: 'Add payments due', text: 'Enter each deposit or balance with its due date, and click Mark as paid when it’s done.' },
    ],
    faqs: [
      { q: 'Is the wedding budget tracker free?', a: 'Yes. The budget tracker and payment reminders are free with every MyGala event page, as is the wedding budget calculator.' },
      { q: 'How do I save my budget from the calculator?', a: 'Click “Save to my MyGala” under the calculator. If you’re signed in, choose your event page and save. If you’re new, sign up for free and your plan is waiting for you in the dashboard.' },
      { q: 'Will I get reminders for vendor payments?', a: 'Yes. Give a payment a due date and MyGala emails you a week before it’s due and on the day, until you mark it paid.' },
      { q: 'Can I add my own categories?', a: 'Yes. Click Add a category for anything the calculator doesn’t cover, up to 40 categories, and rename or remove any of them.' },
      { q: 'What happens if I save a new plan from the calculator?', a: 'The estimates change to match the new plan, and everything else stays: what you’ve spent, your payments, due dates and notes.' },
      { q: 'Can I use the budget tracker for other events?', a: 'Yes. It works for any MyGala event page: birthdays, showers, galas and company parties.' },
      { q: 'Who can see my budget?', a: 'Only you. The budget lives in your dashboard and never appears on your event page.' },
    ],
    cta: { title: 'Know where every dollar goes', text: 'Plan your budget with the free calculator, save it to MyGala, and track every payment until the big day.' },
    related: ['rsvp-timeline-reminders', 'rsvp-meal-choices', 'invitations'],
  },

  {
    slug: 'rsvp-timeline-reminders',
    navLabel: 'RSVP Timeline',
    plan: 'Free',
    seo: {
      title: 'RSVP Timeline with Email Reminders for Your Event',
      description:
        'Save your RSVP dates from the free calculator and get an email on each one: save the dates, invitations, the RSVP deadline and the final count for your caterer.',
      keywords: ['RSVP timeline', 'wedding RSVP timeline', 'when to send wedding invitations', 'RSVP deadline reminder', 'wedding planning timeline', 'final headcount reminder', 'wedding invitation timeline'],
    },
    eyebrow: 'RSVP timeline',
    h1: 'Your RSVP dates, with a reminder on each one',
    lead:
      'The free RSVP deadline calculator works out when to send save the dates and invitations, when to set the RSVP deadline and when your caterer needs the final count. Click “Save to my MyGala” and those dates become a timeline in your dashboard, with an email on the morning of each step.',
    summary: 'Every RSVP date from the free calculator, with an email reminder on the morning of each step.',
    highlights: [
      { title: 'Every date worked out', text: 'Save the dates, invitations, a nudge for late replies, the RSVP deadline and the final count.' },
      { title: 'An email on the day', text: 'A short reminder on the morning of each step, with a link to the screen where it’s done.' },
      { title: 'Moves with your event', text: 'Change your event date and the timeline offers to move every step with it.' },
    ],
    screenshot: {
      src: '/images/features/rsvp-timeline-reminders.webp',
      alt: 'The MyGala RSVP timeline: the RSVP deadline and next step at the top, then dated steps from sending save the dates and invitations to the final count for the caterer, each with a link to the screen where it’s done',
      caption: 'The timeline: every date from save the dates to the final count, with a reminder email on each one.',
      width: 900,
      height: 1072,
    },
    blocks: [
      {
        heading: 'From calculator to timeline',
        paragraphs: [
          'Enter your event date and the kind of event in the RSVP deadline calculator, and it lays out every date that matters: when to send save the dates, when to send invitations, when to remind guests who haven’t replied, the RSVP deadline, when to finish your seating chart, and when to give the final count to your caterer and venue.',
          'Click “Save to my MyGala” and the dates are saved to your event page as a timeline. New to MyGala? Sign up for free and the plan is waiting for you in your dashboard.',
        ],
      },
      {
        heading: 'Reminders that point to the next step',
        bullets: [
          'One short email on the morning of each date — never more than one a day.',
          'Each step links to the screen where it’s done: invitations, reminder emails, RSVPs or seating.',
          'Tick a step off when it’s done and its reminder isn’t sent.',
          'Turn the emails off at any time with “Email me on each date”.',
        ],
      },
      {
        heading: 'Plan the guest count too',
        paragraphs: [
          'Not sure how many will come? The free guest count planner estimates how many of your invited guests will say yes. Save it to MyGala as well, and it sits in Guests & RSVPs next to your real replies.',
        ],
      },
    ],
    steps: [
      { title: 'Work out your dates', text: 'Open the free RSVP deadline calculator and enter your event date.' },
      { title: 'Save to your MyGala', text: 'Click Save to my MyGala, choose your event page and click Save.' },
      { title: 'Check your timeline', text: 'Choose Timeline in the left menu. Leave “Email me on each date” ticked to get the reminders.', dashboard: '/dashboard/timeline', linkLabel: 'Open Timeline' },
      { title: 'Tick off each step', text: 'Mark each step done as you go. Its reminder won’t be sent.' },
    ],
    faqs: [
      { q: 'When should I send wedding invitations?', a: 'Send invitations about eight weeks before the wedding (twelve for a destination wedding), and save the dates about six months ahead (nine for a destination wedding). The free RSVP deadline calculator works out the exact dates for your event.' },
      { q: 'When should the RSVP deadline be?', a: 'A few days before your caterer or venue needs the final count, which is usually one to three weeks before the event. That leaves time to chase late replies. The calculator works it out from the date your caterer gives you.' },
      { q: 'How do I get reminders for my RSVP dates?', a: 'Click “Save to my MyGala” under the RSVP deadline calculator and save the dates to your event page. MyGala emails you on the morning of each step.' },
      { q: 'Is the RSVP timeline free?', a: 'Yes. The calculator, the timeline and the reminder emails are free with every MyGala event page.' },
      { q: 'What if my event date changes?', a: 'Change the date on your event page and the timeline offers to move every step with it.' },
      { q: 'Can I stop the reminder emails?', a: 'Yes. Untick “Email me on each date” on the Timeline screen, or tick off a step to skip just its reminder.' },
    ],
    cta: { title: 'Never miss an RSVP date', text: 'Work out your dates with the free calculator, save them to MyGala, and get a reminder on each one.' },
    related: ['wedding-budget-tracker', 'event-reminder-emails', 'invitations'],
  },

  {
    slug: 'event-templates',
    navLabel: 'Templates for Every Occasion',
    plan: 'Free',
    seo: {
      title: 'Event Website Templates for Every Occasion',
      description:
        'Choose from 21 event website templates for weddings, birthdays, baby showers, quinceañeras, conferences, galas and holiday parties. Switch anytime, free.',
      keywords: ['event website templates', 'party website template', 'wedding website template', 'birthday invitation website', 'baby shower website', 'conference website template', 'holiday party website'],
    },
    eyebrow: 'Templates for every occasion',
    h1: 'An event website template for every occasion',
    lead:
      'Weddings, birthdays, baby showers, quinceañeras, conferences, galas, holiday parties, car shows and neighbourhood festivals — MyGala has a designed template for each, with the same complete set of tools behind every one.',
    summary: '30 designed themes for weddings, celebrations, business and general events.',
    highlights: [
      { title: 'Designed for the occasion', text: 'Each theme has its own colours, fonts and animations made for a specific kind of event.' },
      { title: 'Same tools in every theme', text: 'RSVP, countdown, schedule, map, gallery and every Live Party feature work in every template.' },
      { title: 'Switch anytime', text: 'Change themes in one click. Your text, photos, RSVPs and settings stay put.' },
    ],
    video: {
      src: '/videos/features/change-theme.mp4',
      poster: '/videos/features/change-theme.jpg',
      title: 'How to change your theme in the MyGala dashboard',
      description:
        'Open your event in the MyGala dashboard and tap Themes. Filter the gallery by type of event, tap a picture to see the whole page, and tap Choose: your page switches right away, and your names, dates, text and photos stay.',
      caption: 'Tap Themes, pick one from the gallery, and tap Choose. Only the look changes.',
      width: 1920,
      height: 1080,
      duration: 'PT42S',
      uploadDate: '2026-11-04',
    },
    blocks: [
      {
        heading: 'Templates by type of event',
        bullets: [
          'Weddings: The Day, Love, Terracotta Harvest, Midnight Botanical, Quiet Coastal and Vilma.',
          'Celebrations: Alegría, Fun Party, Balloons, and Girl, Boy and Neutral Baby Shower.',
          'Business events: Summit, Nexus and Dinner Gala.',
          'General events: Community Day, Antique Cars, Christmas Party, White Christmas, Día de los Muertos and Halloween Party.',
        ],
      },
      {
        heading: 'Everything every template includes',
        bullets: [
          'A full-width banner — upload your own photo, or keep the theme’s artwork.',
          'Event details with date, time, venue, address and a map with directions.',
          'A live countdown to your event.',
          'An RSVP form with guest count, plus a guest list you can export to CSV.',
          'An event program for one day or several.',
          'A photo gallery, a guest photo wall for up to 50 photos, and a share section for social media.',
          'Live Party features such as the photo slideshow, live stream, sponsors and room for up to 500 guest photos.',
        ],
      },
      {
        heading: 'Edit right on the page',
        paragraphs: [
          'The page editor shows your page exactly as guests will see it. Click a heading, a date or the description to edit it in place, and switch sections on or off from the dashboard menu.',
        ],
      },
    ],
    steps: [
      { title: 'Browse the templates', text: 'Open any theme from the homepage to see a full live preview with sample content.' },
      { title: 'Create your page', text: 'Sign up free, choose your type of event and a theme, and fill in the basics.', dashboard: '/dashboard/setup', linkLabel: 'Start your page' },
      { title: 'Make it yours', text: 'Upload a banner photo, write your description and add your schedule in the page editor.' },
      { title: 'Change your mind anytime', text: 'Use the theme menu at the top of the dashboard to try a different look — nothing is lost.', dashboard: '/dashboard/edit', linkLabel: 'Open the page editor' },
    ],
    faqs: [
      { q: 'Are all templates free?', a: 'Yes. Every theme is available on the free plan. Live Party unlocks extra features, not extra themes.' },
      { q: 'Can I use a wedding theme for a different kind of event?', a: 'Yes. Categories are suggestions — any theme works for any event, and every theme has the same features.' },
      { q: 'Will I lose my content if I switch themes?', a: 'No. Your text, photos, guest list and settings stay the same. Only the design changes.' },
      { q: 'Can I use my own photo in the banner?', a: 'Yes. Upload a photo for the top banner, or keep the theme’s default artwork.' },
      { q: 'Do the templates work on phones?', a: 'Yes. Every theme is designed to look good on phones, tablets and computers — most guests will open your link on their phone.' },
    ],
    cta: { title: 'Find the look that fits your event', text: 'Pick a template, add your details, and share your page today — free.' },
    related: ['custom-sections', 'event-page-translations', 'custom-domain'],
  },

  {
    slug: 'custom-sections',
    navLabel: 'Custom Sections',
    plan: 'Free',
    seo: {
      title: 'Custom Sections & Sponsors for Event Pages',
      description:
        'Add your own sections to your event page — travel, dress code, parking, menus, speakers — plus sponsors and a gift registry, with text and images.',
      keywords: ['custom event page sections', 'event website sponsors section', 'event FAQ section', 'wedding travel information page', 'event dress code', 'gift registry link', 'event sponsors page'],
    },
    eyebrow: 'Custom sections',
    h1: 'Add the information your guests actually ask about',
    lead:
      'Every event has its own questions: where to park, which hotel to book, what to wear, who’s speaking, who’s sponsoring. Custom sections let you add your own titled sections of text and images to your event page — plus dedicated Sponsors and Registry sections.',
    summary: 'Add up to three sections of your own, plus Sponsors and Registry.',
    highlights: [
      { title: 'Your own sections', text: 'Up to three custom sections, each with a title and any mix of text and images.' },
      { title: 'Sponsors', text: 'Thank up to 30 sponsors with their logo or a photo, shown whole or filling the card, and a short description.' },
      { title: 'Registry', text: 'Link to your gift registry or wish list, with your own message about gifts.' },
    ],
    blocks: [
      {
        heading: 'How custom sections work',
        paragraphs: [
          'Each custom section has an optional title and a stack of up to 20 blocks — paragraphs of text or images — in the order you choose. Custom sections appear on your page right after the date and location, where guests look for practical details.',
          'Sections that are empty don’t show, and you can hide all custom sections with one switch while you work on them.',
        ],
      },
      {
        heading: 'Ideas for custom sections',
        bullets: [
          'Travel & accommodation: hotels, room blocks, airport and shuttle details.',
          'Dress code and what to bring.',
          'Parking, accessibility and venue entrances.',
          'Menu, dietary options and kids’ activities.',
          'Speakers, performers or the band line-up.',
          'Vendor booths, exhibitors or the car show route.',
          'Our story, the wedding party or the honoree’s highlights.',
        ],
      },
      {
        heading: 'Sponsors section',
        paragraphs: [
          'Perfect for galas, fundraisers, conferences, school events and community fairs. Add each sponsor’s logo or photo with a short description of up to 280 characters, choose a background colour for transparent logos, and drag them into order. Up to 30 sponsors per page.',
        ],
      },
      {
        heading: 'Registry section',
        paragraphs: [
          'Add a link to your registry or wish list — Amazon, Babylist, a store or your own page — with your own button label and a message, such as “Your presence is the best gift” or details about a fund. Great for weddings, baby showers and birthdays.',
        ],
      },
    ],
    steps: [
      { title: 'Open Custom Sections', text: 'In your dashboard, choose Custom Sections in the left menu.', dashboard: '/dashboard/custom-sections', linkLabel: 'Open Custom Sections' },
      { title: 'Add a title and blocks', text: 'Give the section a title, then add text and image blocks and put them in order.' },
      { title: 'Add sponsors or a registry', text: 'Use the Sponsors and Registry screens in the same menu for those sections.', dashboard: '/dashboard/sponsors', linkLabel: 'Open Sponsors' },
      { title: 'Preview and publish', text: 'Save, then click Preview page to see your new sections on your event page.' },
    ],
    faqs: [
      { q: 'How many custom sections can I add?', a: 'Up to three custom sections, each with up to 20 text or image blocks, plus the Sponsors and Registry sections.' },
      { q: 'Where do custom sections appear on my page?', a: 'Right after your date and location. Sponsors appear after the gallery, and the registry has its own section.' },
      { q: 'Can I add images to a custom section?', a: 'Yes. Upload images and place them between paragraphs in any order.' },
      { q: 'Can I hide a section temporarily?', a: 'Yes. Each section type has a show/hide switch, so you can prepare content before revealing it.' },
      { q: 'Are custom sections included in the free plan?', a: 'Yes. Custom sections and the registry are free on every page. Sponsors are $5.99 CAD on their own, or part of MyGala Live Party: a one-time payment.' },
    ],
    cta: { title: 'Answer guests’ questions before they ask', text: 'Create your event page and add the sections your event needs.' },
    related: ['event-templates', 'guest-photo-qr-code', 'custom-domain'],
  },

  {
    slug: 'potluck',
    navLabel: 'Potluck Sign-up',
    plan: 'Free',
    seo: {
      title: 'Potluck Sign-up Sheet on Your Event Page',
      description:
        'Let guests sign up for what they’re bringing right on your event page. See every dish in one list, show it to guests if you like, and export it to CSV.',
      keywords: ['potluck sign up sheet', 'online potluck sign up', 'potluck organizer', 'what to bring list party', 'potluck form for event'],
    },
    eyebrow: 'Potluck',
    h1: 'A potluck sign-up right on your event page',
    lead:
      'No more ten desserts and no salad. Add a Potluck section to your event page and guests tell you what they’re bringing when they visit. You see every entry in your dashboard — and you can choose to show the list to guests so they can fill the gaps.',
    summary: 'Guests sign up for what they’re bringing, right on your page.',
    highlights: [
      { title: 'Right after the RSVP', text: 'The sign-up sits on your event page, so guests reply and pick a dish in one visit.' },
      { title: 'Show the list, or keep it private', text: 'Let guests see what others are bringing, or keep the entries for your eyes only.' },
      { title: 'Easy changes', text: 'Guests update their entry by sending the form again with the same email.' },
    ],
    blocks: [
      {
        heading: 'How it works',
        paragraphs: [
          'Guests enter their name, email and what they’re bringing, with an optional note — “gluten-free”, “needs an oven”, “bringing serving spoons”. If they change their mind, they send the form again with the same email and their entry is updated instead of duplicated.',
          'The section appears on your page right after the RSVP form, in your theme’s style and your page’s language.',
        ],
      },
      {
        heading: 'Share the list — or don’t',
        paragraphs: [
          'Turn on “Show everyone’s entries on your page” and guests see a list of what others are bringing, so they can choose something different. Only first names and last initials are shown — never email addresses.',
          'Leave it off and only you see the entries, in your dashboard.',
        ],
      },
      {
        heading: 'Great for',
        bullets: [
          'Thanksgiving, Friendsgiving and holiday dinners',
          'Baby showers, birthday parties and family reunions',
          'Office lunches, school events and community gatherings',
        ],
      },
    ],
    steps: [
      { title: 'Open Potluck', text: 'In your dashboard, choose Potluck in the left menu and switch the section on.', dashboard: '/dashboard/potluck', linkLabel: 'Open Potluck' },
      { title: 'Decide who sees the list', text: 'Turn on “Show everyone’s entries on your page” if guests should see what others are bringing.' },
      { title: 'Share your page', text: 'Guests sign up when they RSVP. Entries appear in your dashboard as they come in.' },
      { title: 'Export the list', text: 'Download every entry as a CSV for your shopping list or seating plan.' },
    ],
    faqs: [
      { q: 'Do guests need an account?', a: 'No. Guests just fill in the form on your event page with their name, email and what they’re bringing.' },
      { q: 'Can guests change what they’re bringing?', a: 'Yes. Sending the form again with the same email updates their entry.' },
      { q: 'Will other guests see email addresses?', a: 'Never. If you show the list on your page, it shows first names and last initials only.' },
      { q: 'Can I remove an entry?', a: 'Yes. Remove any entry from the Potluck screen in your dashboard.' },
      { q: 'Is the potluck section on by default?', a: 'No. It stays off until you switch it on, so it only appears on events that need it.' },
    ],
    cta: { title: 'Plan the menu without the group chat', text: 'Create your free event page and switch on the Potluck section.' },
    related: ['invitations', 'custom-sections', 'event-reminder-emails'],
  },

  {
    slug: 'gift-exchange',
    navLabel: 'Gift Exchange (Secret Santa)',
    plan: 'Free',
    // Free since 2026-11: signing up starts a Secret Santa straight away.
    signup: { query: '?start=secret-santa&occasion=christmas', label: 'Create your free Secret Santa' },
    seo: {
      title: 'Secret Santa Generator & Gift Exchange for Your Event',
      description:
        'Free online Secret Santa: people sign up with gift ideas, names are drawn fairly (nobody gets themselves, couples kept apart), everyone is told privately, and reminders go out before the exchange.',
      keywords: ['free secret santa generator', 'secret santa generator', 'online secret santa', 'gift exchange organizer', 'secret santa draw', 'secret santa with exclusions', 'office gift exchange', 'anonymous secret santa messages'],
    },
    eyebrow: 'Gift exchange',
    h1: 'A Secret Santa that runs itself',
    lead:
      'Add a Gift Exchange to your event page and guests sign up with their gift ideas. When everyone’s in, draw names with one click — nobody gets their own name, couples can be kept apart — and each person finds out privately who they’re buying for, by email, text or WhatsApp.',
    summary: 'Free: people sign up, names are drawn fairly, and everyone is told privately.',
    highlights: [
      { title: 'A fair draw', text: 'Nobody draws themselves, everyone gives and receives one gift, and no two people draw each other.' },
      { title: 'Couples kept apart', text: 'Mark couples (or anyone) who shouldn’t draw each other, and the draw respects it.' },
      { title: 'Private results', text: 'Each person only sees their own match — even you, the organizer, so you can play too.' },
      { title: 'Anonymous questions', text: 'Santas can ask their giftee about sizes or allergies, and anyone can write to their Santa, without names being revealed.' },
      { title: 'Reminders, done for you', text: 'Set the exchange date and everyone gets a reminder a week before and the day before.' },
    ],
    video: {
      src: '/videos/features/gift-exchange.mp4',
      poster: '/videos/features/gift-exchange.jpg',
      title: 'How the MyGala Gift Exchange (Secret Santa) works',
      description:
        'Switch on the Gift Exchange in your MyGala dashboard and set the budget, date and a note. Guests join from your event page with gift ideas, you keep couples apart and draw names in one click, and everyone finds out privately by email who they’re buying for.',
      caption: 'Switch it on, guests join with gift ideas, draw names in one click, and everyone finds out privately.',
      width: 1920,
      height: 1080,
      duration: 'PT47S',
      uploadDate: '2026-11-03',
    },
    blocks: [
      {
        heading: 'How it works',
        paragraphs: [
          'Switch on the Gift Exchange and a sign-up appears on your event page, right after the RSVP. Guests enter their name and email, an optional phone number, and gift ideas for whoever draws them. Sending the form again with the same email updates their entry. You can also add people yourself — from your guest list or one by one.',
          'Set a budget, when gifts will be exchanged and a note for everyone. They appear in the section and in each person’s Secret Santa message.',
        ],
      },
      {
        heading: 'A draw you can trust',
        paragraphs: [
          'When everyone’s in (at least three people), click Draw names. MyGala places everyone in one random circle and each person gives to the next — so nobody gets their own name, everyone gives and receives exactly one gift, and no two people end up buying for each other.',
        ],
        bullets: [
          'Keep couples, siblings or anyone else apart: they won’t draw each other, either way round.',
          'If your keep-apart rules make a draw impossible, MyGala tells you instead of quietly breaking one.',
          'Changed your mind? Draw again, or clear the draw to reopen sign-ups.',
        ],
      },
      {
        heading: 'Telling everyone — without spoiling it',
        paragraphs: [
          'Click Email everyone and each person gets an email naming who they’re buying for, with that person’s gift ideas, the budget, the date and your note. Replies come straight to you.',
          'For guests you’d rather text, tap Text or WhatsApp next to their phone number: your phone opens a ready-made message with their own private link. The message doesn’t name anyone, so you can play along without seeing who has whom. A “Told” column shows who has been emailed or texted.',
        ],
      },
      {
        heading: 'Questions, kept anonymous',
        paragraphs: [
          'Each person’s private page lets them ask the person they drew a question (“What size are you?”) or write to their own Secret Santa. Messages arrive by email, and the Santa’s name is never shown.',
          'Set the exchange date and MyGala emails everyone a reminder a week before and the day before, with a link back to their match.',
        ],
      },
      {
        heading: 'Great for',
        bullets: [
          'Christmas and holiday parties',
          'Office and team gift exchanges',
          'Family gatherings, friend groups and clubs',
        ],
      },
    ],
    steps: [
      { title: 'Create your Secret Santa', text: 'Sign up free and choose Create your free Secret Santa, or switch on Gift Exchange on any event page you already have.' },
      { title: 'Open Gift Exchange', text: 'In your dashboard, choose Gift Exchange in the left menu, switch the section on and add the budget, date and a note.', dashboard: '/dashboard/gift-exchange', linkLabel: 'Open Gift Exchange' },
      { title: 'Gather participants', text: 'Share your page so guests can sign up, or add people from your guest list. Add any couples to Keep apart.' },
      { title: 'Draw names', text: 'Once at least three people have joined, click Draw names.' },
      { title: 'Let everyone know', text: 'Click Email everyone, or send each person their private link by text or WhatsApp from your phone.' },
    ],
    faqs: [
      { q: 'Can someone draw their own name?', a: 'Never. Everyone is placed in one circle and gives to the next person, so nobody can get themselves.' },
      { q: 'Can I stop couples from drawing each other?', a: 'Yes. Add them under Keep apart and they won’t draw each other in either direction. For a family, add each pair.' },
      { q: 'Can I take part if I’m the organizer?', a: 'Yes. Messages and private links only show each person their own match, and your dashboard never shows who has whom. If someone loses their link, send it again from the dashboard without seeing it.' },
      { q: 'Is it free?', a: 'Yes. The Secret Santa is free on every MyGala page: the sign-up, the draw, the emails, the anonymous messages and the reminders.' },
      { q: 'Can participants ask questions anonymously?', a: 'Yes. From their private link, a Santa can ask the person they drew a question, and anyone can write to their own Santa. Messages arrive by email and the Santa’s name is never shown.' },
      { q: 'Do guests need an account?', a: 'No. Guests sign up on your event page with their name and email, and open their result from an email or a private link.' },
      { q: 'Can guests change their gift ideas after the draw?', a: 'Yes. Sign-ups close once names are drawn, but participants can still update their gift ideas with the same email — the person buying for them sees the latest ideas when they open their link.' },
      { q: 'How many people can take part?', a: 'At least 3 and up to 200 people per event.' },
      { q: 'What languages are the messages in?', a: 'The section and the messages follow your page’s language — English, Spanish or French.' },
    ],
    cta: { title: 'Make your gift exchange effortless', text: 'Create your free Secret Santa in a minute, then share the link so everyone can join.' },
    related: ['potluck', 'invitations', 'event-reminder-emails'],
  },

  {
    slug: 'password-protection',
    navLabel: 'Password Protection',
    plan: 'Live Party',
    seo: {
      title: 'Password-Protected Event Website',
      description:
        'Make your event page private: guests enter a password you share to open it, RSVP or share photos. Hidden from search engines while it’s locked.',
      keywords: ['password protected event website', 'private wedding website', 'private event page', 'password protect party page', 'private RSVP page'],
    },
    eyebrow: 'Password protection',
    h1: 'Keep your event page private',
    lead:
      'Turn on password protection and your event page asks for a password before it shows anything. Share the password with your guests along with the link — only they can see the details, RSVP, share photos or join the potluck.',
    summary: 'Only guests with the password can open your page.',
    highlights: [
      { title: 'One password for everyone', text: 'Set a password, share it with your link, and guests enter it once on each device.' },
      { title: 'Hidden from search', text: 'A locked page is kept out of search engines, and link previews show only a general “You’re invited — private event” card.' },
      { title: 'Change it anytime', text: 'A new password asks everyone to enter it again. Turn protection off whenever you like.' },
    ],
    blocks: [
      {
        heading: 'What guests see',
        paragraphs: [
          'Visitors see a simple password screen in your page’s language instead of your event. After entering the right password, the page opens and stays open on that device for 30 days.',
          'Everything on the page is protected — not just the view. RSVPs, guest photo uploads, song requests and potluck entries also need the password.',
        ],
      },
      {
        heading: 'Private by design',
        bullets: [
          'Locked pages are marked “no index”, so search engines don’t list them.',
          'Link previews on social apps show a general “You’re invited — private event” card instead of your details and photo.',
          'Changing the password signs every guest out, so old passwords stop working right away.',
          'You always see your own page when you’re signed in.',
        ],
      },
      {
        heading: 'When to use it',
        bullets: [
          'Weddings and family events you don’t want strangers to find.',
          'Events at a private home address.',
          'Company and members-only events.',
        ],
      },
    ],
    steps: [
      { title: 'Get Password Protection or Live Party', text: 'Password protection is $9.99 CAD on its own, or part of MyGala Live Party. Either way it’s a one-time payment, with no subscription.' },
      { title: 'Open Password', text: 'In your dashboard, choose Password in the left menu.', dashboard: '/dashboard/password', linkLabel: 'Open Password' },
      { title: 'Set a password', text: 'Choose a password that’s easy to share and type — at least 4 characters — and switch protection on.' },
      { title: 'Share it with your link', text: 'Add the password to your invitations, next to your page’s link.' },
    ],
    faqs: [
      { q: 'Do guests need an account?', a: 'No. Guests only enter the password you shared — no sign-up, no email.' },
      { q: 'Do guests have to enter the password every time?', a: 'No. Once entered, the page stays open on that device for 30 days, unless you change the password.' },
      { q: 'Can people find my page on Google?', a: 'Not while it’s locked. Password-protected pages are marked so search engines don’t list them.' },
      { q: 'What happens if I change the password?', a: 'Everyone is asked for the new password the next time they open your page.' },
      { q: 'Does it work with my custom domain?', a: 'Yes. Protection applies to your page at its mygala.ca address and on your own domain.' },
    ],
    cta: { title: 'Share your event only with your guests', text: 'Create your event page, get Password Protection on its own or with Live Party, and switch it on.' },
    related: ['custom-domain', 'invitations', 'guest-photo-qr-code'],
  },

  {
    slug: 'custom-domain',
    navLabel: 'Custom Domain',
    plan: 'Live Party',
    seo: {
      title: 'Custom Domain for Your Event Website',
      description:
        'Connect your own domain, like smithreunion.com, to your event page. Step-by-step DNS setup, free SSL, and your MyGala link keeps working.',
      keywords: ['custom domain event website', 'wedding website custom domain', 'event page own domain', 'connect domain to event website', 'event website DNS setup'],
    },
    eyebrow: 'Custom domain',
    h1: 'Put your event on your own domain',
    lead:
      'Make your event easy to remember and type: connect a domain like smithreunion.com or acmesummit2027.com to your MyGala page. Guests see your domain in the address bar, the page is secured with a free SSL certificate, and your MyGala link keeps working too.',
    summary: 'Connect a domain like yourevent.com to your page, with free SSL.',
    highlights: [
      { title: 'Your name, your link', text: 'A short, memorable address for invitations, signs and QR codes.' },
      { title: 'Free SSL', text: 'Your domain is secured with HTTPS automatically once it’s connected.' },
      { title: 'Any registrar', text: 'Buy your domain anywhere — Namecheap, GoDaddy, Cloudflare, Google-hosted or your local registrar.' },
    ],
    blocks: [
      {
        heading: 'How custom domains work',
        paragraphs: [
          'You buy a domain from any domain registrar, then point it at MyGala by adding two DNS records in your registrar’s settings. MyGala checks the records, issues an SSL certificate, and from then on anyone who visits your domain sees your event page.',
          'Your share links, social previews and table QR codes switch to your domain automatically once it’s active.',
        ],
      },
      {
        heading: 'The DNS records you’ll add',
        bullets: [
          'An A record for the root domain (@) pointing to the IP address shown in your dashboard.',
          'A CNAME record for www pointing to the address shown in your dashboard.',
          'Adding both is recommended, so the domain works with and without “www”.',
        ],
        paragraphs: ['DNS changes usually take minutes, but can take up to 48 hours. Your dashboard shows “Pending DNS” until the domain is verified, then “Active”.'],
      },
      {
        heading: 'Choosing a good event domain',
        bullets: [
          'Keep it short and easy to spell out loud: names, year, or event name.',
          'Avoid hyphens and numbers that sound like words (“4” vs “for”).',
          'A .com is easiest for guests to remember; country domains like .ca work too.',
        ],
      },
    ],
    steps: [
      { title: 'Buy a domain', text: 'Register a domain at any registrar. Many cost about $10–20 per year.' },
      { title: 'Open Domain', text: 'In your dashboard, choose Domain in the left menu and enter your domain.', dashboard: '/dashboard/domain', linkLabel: 'Open Domain settings' },
      { title: 'Add the DNS records', text: 'At your registrar, add the A and CNAME records shown in your dashboard.' },
      { title: 'Wait for “Active”', text: 'MyGala verifies the records and turns on SSL. Most domains are ready within an hour.' },
      { title: 'Share your new link', text: 'Use your domain on invitations, signs and QR codes. Your MyGala link keeps working too.' },
    ],
    faqs: [
      { q: 'Do I have to buy the domain from MyGala?', a: 'No. Buy it from any registrar you like — you keep full ownership of your domain.' },
      { q: 'How long does it take for my domain to work?', a: 'Usually minutes to an hour after you add the DNS records, but DNS changes can take up to 48 hours.' },
      { q: 'Is HTTPS included?', a: 'Yes. MyGala issues a free SSL certificate for your domain once the DNS records are verified.' },
      { q: 'Will my MyGala link stop working?', a: 'No. Your mygala.ca link keeps working, and share links switch to your domain once it’s active.' },
      { q: 'Can I use a subdomain like party.mydomain.com?', a: 'The dashboard is set up for a root domain and its www version. Contact us if you need a different setup.' },
      { q: 'What happens to my domain when my 12 months end?', a: 'Your page stays live at its mygala.ca address. Get Custom Domain again, on its own ($9.99 CAD) or with Live Party, to bring your domain back.' },
    ],
    cta: { title: 'Give your event its own address', text: 'Create your page, get Custom Domain on its own ($9.99 CAD) or with Live Party, and connect your domain in minutes.' },
    related: ['guest-photo-qr-code', 'event-templates', 'custom-sections'],
  },
];

export function getFeature(slug: string): Feature | undefined {
  return FEATURES.find((f) => f.slug === slug);
}
