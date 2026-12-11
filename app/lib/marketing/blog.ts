import type { StartOccasion } from '@/app/lib/start-intent';
import type { Faq, SeoMeta } from './types';

// Blog articles for the marketing site (/blog and /blog/[slug]). Newest
// first: the blog index lists them in this order. A post with its own
// `path` is a guide with its own page (e.g. /how-to-create-a-wedding-website)
// instead of /blog/[slug]; it's still listed on the blog.
//
// Text in paragraphs, lists and notes may use two bits of markup:
// [link text](/path) for a link and **bold** for emphasis.

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'checklist'; items: string[] } // shown as tick boxes
  | { type: 'note'; text: string } // a highlighted tip
  | { type: 'image'; src: string; alt: string; caption?: string }
  // A MyGala screenshot, shown whole and zoomable; narrow for tall ones.
  | { type: 'screenshot'; src: string; alt: string; caption: string; width: number; height: number; narrow?: boolean }
  // A one-line "Try it free" sign-up link; occasion starts sign-up with that occasion's themes.
  | { type: 'try'; text: string; occasion?: StartOccasion }
  | { type: 'templates'; slugs: string[] } // live theme previews
  | { type: 'palette-tool' } // the wedding colour palette generator
  | { type: 'tool'; tool: 'budget' | 'rsvp' | 'guests' } // the budget, RSVP deadline and guest count tools
  | { type: 'cta'; title: string; text: string; button: string }; // sign-up box

export type ArticleSection = { heading?: string; id?: string; blocks: ArticleBlock[] };

export type BlogPost = {
  slug: string;
  path?: string; // its own page, in place of /blog/[slug]
  seo: SeoMeta;
  eyebrow: string;
  title: string; // the article's <h1>
  lead: string;
  summary: string; // card text on the blog index
  cardImage: string; // card photo on the blog index
  cardAlt?: string; // its alt text when shared (else the title)
  // An interactive tool on the page, described to search engines as a free web app.
  app?: { name: string; description: string; category?: string };
  published: string; // YYYY-MM-DD
  readMinutes: number;
  sections: ArticleSection[];
  faqs?: Faq[];
  related: string[]; // feature slugs
  cta: { title: string; text: string };
};

const WEDDINGS = '/events/weddings';
const CELEBRATIONS = '/events/celebrations';

// The free planning tools, so each tool's page links to the others.
export const FREE_TOOLS = [
  { path: '/wedding-budget-calculator', name: 'Wedding budget calculator', text: 'Split your budget across every part of your wedding, with your must-haves.' },
  { path: '/guest-count-planner', name: 'Guest count planner', text: 'See how many of the people you invite will likely come, and if they fit your venue.' },
  { path: '/rsvp-deadline-calculator', name: 'RSVP deadline calculator', text: 'Get your RSVP deadline and when to send save the dates, invitations and reminders.' },
  { path: '/wedding-colour-palette', name: 'Wedding colour palette generator', text: 'Pick a style and a colour you love, and get a matching palette.' },
];

function MORE_TOOLS(except: string): ArticleSection {
  return {
    heading: 'More free planning tools',
    blocks: [
      { type: 'list', items: FREE_TOOLS.filter((t) => t.path !== except).map((t) => `**[${t.name}](${t.path}):** ${t.text}`).concat('**[All free tools](/tools)**') },
    ],
  };
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-to-livestream-a-wedding',
    seo: {
      title: 'How to Livestream a Wedding for Guests Who Can’t Be There',
      description:
        'How to livestream your wedding ceremony with YouTube, Zoom, Vimeo or Facebook, what you need on the day, and how to put the stream on your wedding website.',
      keywords: ['how to livestream a wedding', 'wedding livestream', 'stream wedding ceremony online', 'wedding live stream for family', 'YouTube wedding livestream', 'Zoom wedding', 'virtual wedding guests'],
    },
    eyebrow: 'Livestream',
    title: 'How to livestream a wedding for guests who can’t be there',
    lead:
      'A grandparent who can’t travel, friends overseas, a cousin with a newborn: some people you love won’t make it to your wedding. A livestream lets them watch the ceremony as it happens. Here’s how to choose a service, what you need on the day, and how to put the stream on your wedding website so guests find it easily.',
    summary: 'Choose a streaming service, set up on the day, and put the stream on your wedding website.',
    cardImage: '/images/blog/livestream-how-it-works.jpg',
    cardAlt: 'A camera streams the ceremony to YouTube, Vimeo or Zoom, and remote guests watch it live on the couple’s event page',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/livestream-how-it-works.svg', alt: 'A camera streams the ceremony to a service like YouTube, Vimeo or Zoom; you paste its link into MyGala, and remote guests watch the live video on your event page', caption: 'Stream with the service you like, and guests watch on the page they already know.' },
          { type: 'p', text: 'A wedding livestream doesn’t need a production crew. Most couples stream the ceremony from one phone or camera, and a friend keeps an eye on it. What matters most is that remote guests know where to watch and when to tune in.' },
        ],
      },
      {
        heading: 'Choose a streaming service',
        id: 'services',
        blocks: [
          { type: 'h3', text: 'YouTube Live' },
          { type: 'p', text: 'Free, works on any device, and guests don’t need an account. Set the stream to **Unlisted** so only people with the link can find it. **Good to know:** live streaming on a new channel can take up to 24 hours to switch on, and going live from the YouTube phone app needs a channel with some subscribers (50 at the time of writing). With a new channel, go live from a laptop with a webcam instead, and set it all up a week ahead.' },
          { type: 'h3', text: 'Zoom or Google Meet' },
          { type: 'p', text: 'Best when you want remote guests to be seen and heard, for example to wave hello after the ceremony. Guests need the meeting link, and some may need to install the app. Free plans have time limits, so check yours before the day.' },
          { type: 'h3', text: 'Vimeo, Facebook Live or Twitch' },
          { type: 'p', text: 'Also fine. Facebook only works if the video is public, which most couples don’t want. Vimeo is a good choice if you already have an account.' },
          { type: 'note', text: 'Not sure? Choose YouTube Live, unlisted. It’s free, the video plays right on your wedding website, and guests can watch the recording afterwards.' },
        ],
      },
      {
        heading: 'What you need on the day',
        id: 'on-the-day',
        blocks: [
          {
            type: 'checklist',
            items: [
              '**A phone, webcam or camera on a tripod**, pointed at where you’ll stand, at chest height, in landscape.',
              '**Good sound.** The phone’s microphone picks up the room, not your vows. Ask your officiant or DJ if you can take sound from their microphone, or put a small clip-on mic on the officiant.',
              '**Internet.** Test the venue Wi-Fi from the exact spot. If it’s weak, use a phone with a strong data signal, and plug it into a charger.',
              '**A friend in charge.** Someone who starts the stream, watches the chat, and isn’t also a bridesmaid.',
              '**A test run.** Stream for five minutes from the venue a few days before, and watch it from another phone.',
            ],
          },
        ],
      },
      {
        heading: 'Put the stream on your wedding website',
        id: 'on-your-page',
        blocks: [
          { type: 'p', text: 'Remote guests shouldn’t have to dig through emails for a link on the day. Put the stream on your event page, the same page they used to RSVP. With MyGala’s [Live Stream](/features/livestream) section:' },
          {
            type: 'list',
            items: [
              '**YouTube, Vimeo, Twitch and Facebook play on your page.** Guests press play without leaving your wedding website.',
              '**Zoom, Google Meet, Teams and others get a “Watch live” button** that opens the call, because those services don’t allow their calls inside other websites.',
              '**Add a message above the player,** for example “The ceremony starts at 3:30 PM Eastern”, so guests in other time zones know when to tune in.',
              '**Paste the link early.** YouTube and most services give you the link when you schedule the stream, so it can be on your page weeks ahead.',
              '**Switch it off afterwards,** or leave it on so guests can watch the recording.',
            ],
          },
          {
            type: 'checklist',
            items: [
              'Schedule your stream on YouTube, Zoom or another service and copy its link.',
              'In your MyGala dashboard, choose **Live Stream** and paste the link.',
              'Choose **Video player on the page** or **A Watch live button**, and add your message.',
              'Click **Save live stream**, then **Preview page** to check it.',
            ],
          },
          { type: 'note', text: 'Remind remote guests the day before. Mention the stream and the start time in your reminder email’s note, with your page link.' },
          { type: 'try', text: 'Create a free wedding website and add your live stream', occasion: 'wedding' },
        ],
      },
      {
        heading: 'What it costs',
        id: 'cost',
        blocks: [
          { type: 'p', text: 'Streaming on YouTube is free. On MyGala, the Live Stream section is **$5.99 CAD on its own**, or included in [MyGala Live Party](/live-party) ($49.99 CAD) with reminder emails, the photo slideshow, Find Your Table and every other paid feature. Both are one-time payments for one event page, for 12 months.' },
          { type: 'p', text: 'Step-by-step help: [How do I livestream my event?](/help/livestream-your-event)' },
        ],
      },
    ],
    faqs: [
      { q: 'What is the easiest way to livestream a wedding?', a: 'Use YouTube Live with the stream set to Unlisted, from one camera or laptop on a tripod. Put the link on your wedding website so remote guests know where to watch.' },
      { q: 'Can I livestream my wedding on Zoom?', a: 'Yes. Zoom is a good choice when you want remote guests to be seen and heard. On MyGala, a Zoom link shows as a “Watch live” button that opens the meeting.' },
      { q: 'Does MyGala stream the video?', a: 'No. You stream with YouTube, Zoom, Vimeo, Facebook or another service, and MyGala shows that stream on your event page.' },
      { q: 'How do I keep my wedding livestream private?', a: 'Set a YouTube stream to Unlisted so it can’t be found by search, and share the link only on your wedding website. For more privacy, add a password to your page, so only guests can open it.' },
      { q: 'Can guests watch the livestream later?', a: 'With YouTube and Vimeo, the recording stays at the same link after the stream ends, so it keeps playing on your page until you switch the section off.' },
      { q: 'How much does the Live Stream section cost?', a: 'It’s $5.99 CAD on its own, or included in MyGala Live Party ($49.99 CAD). Both are one-time payments for one event page, for 12 months.' },
    ],
    related: ['livestream', 'event-reminder-emails', 'password-protection', 'live-photo-slideshow'],
    cta: { title: 'Bring everyone to your ceremony', text: 'Create your free wedding website and add your live stream in a minute.' },
  },
  {
    slug: 'wedding-website-password',
    seo: {
      title: 'Should Your Wedding Website Have a Password?',
      description:
        'What a password on your wedding website protects and what it doesn’t, when it’s worth it, and how guests get in without any fuss.',
      keywords: ['wedding website password', 'should my wedding website be private', 'password protected wedding website', 'private wedding website', 'wedding website privacy', 'hide wedding website from Google'],
    },
    eyebrow: 'Privacy',
    title: 'Should your wedding website have a password?',
    lead:
      'Your wedding website has your names, the date, the venue and maybe your home town. Most couples share the link with no password and it’s fine. For some, a password is worth the extra step. Here’s what a password protects, what it doesn’t, and how to make it painless for guests.',
    summary: 'What a wedding website password protects, what it doesn’t, and how guests get in.',
    cardImage: '/images/blog/wedding-website-password.jpg',
    cardAlt: 'The password printed on the invitation, a private-page screen on a phone, and the wedding page opening',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/wedding-website-password.svg', alt: 'The password is printed on the invitation next to the link; guests type it once on a private-page screen, and the wedding page opens', caption: 'Print the password next to the link, and guests type it once.' },
        ],
      },
      {
        heading: 'Without a password, who can see your page?',
        id: 'without',
        blocks: [
          { type: 'p', text: 'Anyone with the link. On MyGala, a new page isn’t listed in search engines unless you choose to show it, so strangers rarely stumble on it. But a link travels: it gets forwarded, posted in a group chat, or shared by a guest on social media, and the preview shows your names and photo.' },
        ],
      },
      {
        heading: 'When a password is worth it',
        id: 'when',
        blocks: [
          {
            type: 'list',
            items: [
              '**Your wedding is at a private home,** or your page shows your address.',
              '**You’re public figures,** or one of you works with the public and wants to keep personal life separate.',
              '**You’re keeping the guest list small** and don’t want people who weren’t invited to see the details.',
              '**Your page has family photos or children’s photos** you’d rather keep to the people who know you.',
              '**You’ve had a link shared too widely before,** for example for a birthday or a past event.',
            ],
          },
          { type: 'p', text: 'If none of these apply, you probably don’t need one. A password is one more thing for guests to type, and older guests sometimes find it confusing.' },
        ],
      },
      {
        heading: 'What a password protects, and what it doesn’t',
        id: 'what-it-protects',
        blocks: [
          { type: 'h3', text: 'It protects' },
          {
            type: 'list',
            items: [
              '**Everything on your page:** the details, the venue, your story and your photos.',
              '**Everything guests can do there:** RSVP, share photos, request songs, look up their table and join the potluck. All of it needs the password.',
              '**Search results and link previews.** A locked page is kept out of search engines, and a shared link shows a general “You’re invited, private event” card instead of your names and photo.',
            ],
          },
          { type: 'h3', text: 'It doesn’t protect' },
          {
            type: 'list',
            items: [
              '**What guests pass on.** A guest can forward the link and the password together, or take a screenshot. A password keeps out strangers, not determined guests.',
              '**What you post elsewhere.** If your venue and date are on social media, the password doesn’t hide them.',
              '**Your invitations.** An invitation you email or text shows the card with your date and venue, as a paper invitation would.',
            ],
          },
          { type: 'note', text: 'Think of a password as a front door lock, not a vault. It stops the wrong people from wandering in, which is all most couples need.' },
        ],
      },
      {
        heading: 'How guests get in',
        id: 'how-guests-get-in',
        blocks: [
          {
            type: 'list',
            items: [
              '**Put the password next to the link.** When you send invitations from MyGala, the password is included on them for you, so guests have both together.',
              '**Guests type it once.** The page then stays open on that phone or computer for 30 days.',
              '**No accounts, no emails.** Guests only type the password, nothing else.',
              '**Changing it signs everyone out.** If it gets shared too widely, pick a new one, and everyone needs the new password next time.',
            ],
          },
          { type: 'p', text: 'Choose something easy to type and say out loud: a word that means something to you both, like **lilac** or **maple2027**. Avoid characters that look alike, such as **0** and **O**.' },
          {
            type: 'checklist',
            items: [
              'In your MyGala dashboard, choose **Password**.',
              'Type a password (at least 4 characters) and switch protection on.',
              'Send your invitations. The password is included next to your link.',
            ],
          },
          { type: 'try', text: 'Create a free wedding website', occasion: 'wedding' },
        ],
      },
      {
        heading: 'What it costs',
        id: 'cost',
        blocks: [
          { type: 'p', text: 'On MyGala, Password Protection is **$9.99 CAD on its own**, or included in [MyGala Live Party](/live-party) ($49.99 CAD) with every other paid feature. Both are one-time payments for one event page, for 12 months. It works on your own domain too.' },
          { type: 'p', text: 'Step-by-step help: [Can I make my page private?](/help/protect-your-page-with-a-password)' },
        ],
      },
    ],
    faqs: [
      { q: 'Should my wedding website be password protected?', a: 'Only if you need it: for example if your wedding is at a private home, your page shows your address, or you want to keep the details to invited guests. Otherwise, a page that isn’t listed in search engines is private enough for most couples.' },
      { q: 'Can people find my wedding website on Google?', a: 'On MyGala, not unless you choose to show your page in search. A password-protected page is always kept out of search engines.' },
      { q: 'Do guests need to make an account?', a: 'No. Guests only type the password you shared. There’s no sign-up and no email.' },
      { q: 'Do guests have to type the password every time?', a: 'No. Once they enter it, the page stays open on that device for 30 days, unless you change the password.' },
      { q: 'How do I give guests the password?', a: 'Put it next to your link on your invitations. Invitations sent from MyGala include it for you.' },
      { q: 'How much does password protection cost?', a: 'On MyGala it’s $9.99 CAD on its own, or included in MyGala Live Party ($49.99 CAD). Both are one-time payments for one event page, for 12 months.' },
    ],
    related: ['password-protection', 'custom-domain', 'invitations', 'livestream'],
    cta: { title: 'Share your wedding only with your guests', text: 'Create your free wedding website, and add a password when you’re ready.' },
  },
  {
    slug: 'wedding-reminder-emails',
    seo: {
      title: 'Wedding Reminder Emails: What to Send and When',
      description:
        'A simple timeline for wedding emails: save the dates, invitations, RSVP nudges, reminders a week and a day before, and thank you cards, with what to write in each.',
      keywords: ['wedding reminder email', 'when to send wedding reminders', 'wedding email timeline', 'RSVP reminder wording', 'wedding guest reminder', 'when to send wedding invitations', 'wedding day before reminder'],
    },
    eyebrow: 'Guests',
    title: 'Wedding reminder emails: what to send and when',
    lead:
      'Between the save the date and the thank you card, your guests hear from you five or six times. Send too little and people forget to RSVP or show up at the wrong time. Send too much and they stop reading. Here’s a simple timeline, what to put in each message, and which ones can go out on their own.',
    summary: 'A timeline of wedding emails, from save the date to thank you, and what to write in each.',
    cardImage: '/images/blog/wedding-email-timeline.jpg',
    cardAlt: 'A timeline: save the date, invitation, RSVP deadline, a nudge, reminders a week and a day before, and a thank you card',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/wedding-email-timeline.svg', alt: 'Save the date 6 to 8 months before, invitation 6 to 8 weeks before, RSVP deadline 3 to 4 weeks before, a nudge to guests with no reply, reminders a week and a day before, and a thank you card within 3 months after the wedding', caption: 'The whole timeline at a glance. Add a few weeks to each for a destination wedding.' },
        ],
      },
      {
        heading: 'The timeline',
        id: 'timeline',
        blocks: [
          { type: 'h3', text: '1. Save the date: 6 to 8 months before' },
          { type: 'p', text: 'Just the essentials: your names, the date and the city, and “invitation to follow”. For a destination wedding or a holiday weekend, send it 8 to 12 months ahead so guests can book travel.' },
          { type: 'h3', text: '2. Invitation: 6 to 8 weeks before' },
          { type: 'p', text: 'The full details and how to RSVP, with your deadline. Three months ahead for a destination wedding.' },
          { type: 'h3', text: '3. RSVP deadline: 3 to 4 weeks before' },
          { type: 'p', text: 'Early enough to give your caterer final numbers and finish the seating chart. Not sure which date? Try the free [RSVP deadline calculator](/rsvp-deadline-calculator).' },
          { type: 'h3', text: '4. A nudge for guests who haven’t replied' },
          { type: 'p', text: 'A few days before the deadline, a short, friendly note to only the guests you haven’t heard from. Keep it light: “We’d love to know if you can make it. Please reply by Friday.”' },
          { type: 'h3', text: '5. Reminder: 1 week before' },
          { type: 'p', text: 'The practical things guests need now: start time, address, parking, the dress code, the weather plan, and the livestream link for anyone watching from home.' },
          { type: 'h3', text: '6. Reminder: 1 day before' },
          { type: 'p', text: 'Short and warm: the time, the address and “see you tomorrow”. This is the one most guests actually open on the day.' },
          { type: 'h3', text: '7. Thank you card: within 3 months after' },
          { type: 'p', text: 'Thank guests for coming and for their gift. Add a link to the photos guests shared, so they can relive the day.' },
        ],
      },
      {
        heading: 'What to write in a reminder',
        id: 'what-to-write',
        blocks: [
          { type: 'p', text: 'Guests skim. Put the most useful line first, and keep the rest short.' },
          {
            type: 'list',
            items: [
              '**When:** “The ceremony starts at 3:00 PM sharp. Please arrive by 2:30.”',
              '**Where:** the venue’s name and address, and which entrance if it’s not obvious.',
              '**Getting there:** parking, shuttles, or the closest subway station.',
              '**What to bring or wear:** “The ceremony is outdoors on grass: block heels and a warm layer.”',
              '**One link** back to your wedding website for everything else.',
            ],
          },
          { type: 'note', text: 'Don’t repeat your whole invitation. A reminder that’s five lines long gets read; one that’s fifty lines long doesn’t.' },
        ],
      },
      {
        heading: 'How to send them with MyGala',
        id: 'with-mygala',
        blocks: [
          { type: 'h3', text: 'Save the dates, invitations and thank you cards' },
          { type: 'p', text: 'Design them in **Invitations**: choose a save the date, an invitation or a thank you card, change the words, and send by email, text or WhatsApp. You can send now or schedule them for later. To nudge guests who haven’t replied, filter by **No reply yet** and email them again. This is all free.' },
          { type: 'h3', text: 'Reminders before the event' },
          { type: 'p', text: 'With [Event Reminders](/features/event-reminder-emails), you pick when reminders go out (1 month, 3 weeks, 2 weeks, 1 week, 3 days or 1 day before), write one note, and MyGala sends each one on the right day:' },
          {
            type: 'list',
            items: [
              '**Only guests who said yes** and asked for updates get them. Guests who declined don’t.',
              '**Each email has the date, time and venue,** your note, and a button back to your page.',
              '**In your page’s language:** English, French or Spanish.',
              '**If your date changes,** the reminders still to come move with it.',
              '**Every reminder has a one-click unsubscribe link.**',
            ],
          },
          {
            type: 'checklist',
            items: [
              'Collect RSVPs on your MyGala page. Guests who leave **receive event updates** ticked join your reminder list.',
              'Choose **Reminders** in your dashboard and tick when they should go out.',
              'Write your note (parking, dress code, livestream time) and check the preview.',
              'Save. Each reminder goes out on its own.',
            ],
          },
          { type: 'try', text: 'Create a free wedding website and send your invitations', occasion: 'wedding' },
        ],
      },
      {
        heading: 'What it costs',
        id: 'cost',
        blocks: [
          { type: 'p', text: 'Sending save the dates, invitations and thank you cards is free on MyGala. Automatic reminders are **$9.99 CAD on their own**, or included in [MyGala Live Party](/live-party) ($49.99 CAD) with every other paid feature. Both are one-time payments for one event page, for 12 months.' },
          { type: 'p', text: 'Step-by-step help: [How do I send reminder emails?](/help/send-reminder-emails) and [How do I send my invitations?](/help/send-invitations)' },
        ],
      },
    ],
    faqs: [
      { q: 'When should I send a wedding reminder?', a: 'One week before and one day before work best. The week-before reminder covers travel, parking and dress code; the day-before one is a short “see you tomorrow” with the time and address.' },
      { q: 'How do I remind guests to RSVP without being rude?', a: 'Send a short, friendly note a few days before your deadline, only to guests who haven’t replied. On MyGala, filter your guests by “No reply yet” and email them again.' },
      { q: 'When should wedding invitations go out?', a: 'Six to eight weeks before the wedding, with save the dates six to eight months before. For a destination wedding, add a few months to each.' },
      { q: 'Who receives MyGala’s automatic reminders?', a: 'Guests who RSVP’d yes with an email address and left “receive event updates” ticked. Guests who declined don’t get them.' },
      { q: 'Can reminders be in French or Spanish?', a: 'Yes. Reminders are sent in your page’s language: English, French or Spanish.' },
      { q: 'How much do reminder emails cost?', a: 'Invitations, save the dates and thank you cards are free. Automatic reminders are $9.99 CAD on their own, or included in MyGala Live Party ($49.99 CAD), one-time for 12 months.' },
    ],
    related: ['event-reminder-emails', 'invitations', 'rsvp-timeline-reminders', 'livestream'],
    cta: { title: 'Let reminders go out on their own', text: 'Create your free wedding website, collect RSVPs, and send every message from one place.' },
  },
  {
    slug: 'wedding-website-custom-domain',
    seo: {
      title: 'How to Use Your Own Domain for Your Wedding Website',
      description:
        'How to give your wedding website its own address, like anaandleo.com: choosing a name, buying it, the two DNS records to add, and what it costs.',
      keywords: ['wedding website custom domain', 'wedding website domain name', 'how to connect a domain to a wedding website', 'wedding domain ideas', 'buy a domain for wedding website', 'wedding website URL'],
    },
    eyebrow: 'Your address',
    title: 'How to use your own domain for your wedding website',
    lead:
      'A wedding website at anaandleo.com is easier to remember, easier to say out loud and looks lovely on a paper invitation. Setting one up takes about fifteen minutes and costs less than a box of envelopes. Here’s how to pick a good name, buy it, and connect it.',
    summary: 'Pick a domain name, buy it, add two DNS records, and your wedding website has its own address.',
    cardImage: '/images/blog/custom-domain-how-it-works.jpg',
    cardAlt: 'Buy a domain like anaandleo.com, add two DNS records, and the wedding website opens at that address',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/custom-domain-how-it-works.svg', alt: 'Buy a domain like anaandleo.com at any registrar, add an A record and a CNAME record from your dashboard, and guests see your wedding website at your own address with HTTPS', caption: 'Three steps, and most of the waiting is done by the internet.' },
        ],
      },
      {
        heading: 'Do you need your own domain?',
        id: 'do-you-need-one',
        blocks: [
          { type: 'p', text: 'No. Your MyGala page already has a link like **mygala.ca/ana-and-leo**, and it works perfectly. A domain of your own is a nice extra when:' },
          {
            type: 'list',
            items: [
              '**You’re printing invitations,** and guests will type the address instead of tapping a link.',
              '**Guests will hear it** in a speech or a phone call, and need to remember it.',
              '**You want it to feel like yours,** with your names and nothing else.',
            ],
          },
        ],
      },
      {
        heading: 'Choosing a good name',
        id: 'choosing',
        blocks: [
          {
            type: 'list',
            items: [
              '**Your names:** anaandleo.com, ana-leo.com, or leoandana.com if that’s taken.',
              '**Your future name:** thegarcias.com or garciawedding.com.',
              '**Add the year** if your names are taken: anaandleo2027.com.',
              '**Avoid** hyphens if you can, and numbers that sound like words (“4” for “for”), because they’re hard to say out loud.',
              '**.com is easiest to remember.** .ca, .love or .wedding work too, but guests may type .com by habit.',
            ],
          },
          { type: 'note', text: 'Read the name aloud to a friend and ask them to type it. If they get it right the first time, it’s a good name.' },
        ],
      },
      {
        heading: 'Buy the domain',
        id: 'buy',
        blocks: [
          { type: 'p', text: 'Buy it at any domain registrar, such as Namecheap, GoDaddy, Cloudflare or a Canadian registrar. Most names cost about **$10 to $20 a year**. You own it, not MyGala, and you can keep it as long as you renew it, for example to share photos after the wedding.' },
          { type: 'p', text: 'Skip the extras the registrar offers at checkout (email hosting, website builders, SEO packages). You only need the domain itself.' },
        ],
      },
      {
        heading: 'Connect it to your wedding website',
        id: 'connect',
        blocks: [
          { type: 'p', text: 'Connecting a domain means telling it where your website lives. You do this with two **DNS records**, little lines of settings at your registrar. MyGala shows you exactly what to type.' },
          {
            type: 'checklist',
            items: [
              'In your MyGala dashboard, choose **Domain** and type your domain.',
              'At your registrar, open the **DNS settings** for your domain.',
              'Add an **A record** for **@** with the IP address shown in MyGala.',
              'Add a **CNAME record** for **www** with the address shown in MyGala.',
              'Wait for **Active** in your dashboard. Most domains are ready within an hour, but it can take up to 48 hours.',
            ],
          },
          { type: 'p', text: 'Once it’s active, your page opens at your domain with HTTPS (the padlock in the address bar), at no extra cost. Your share links, link previews and table QR codes switch to your domain, and your mygala.ca link keeps working too.' },
          { type: 'note', text: 'If your registrar already has records for @ or www (often a “parked” page), delete those first, or your domain will keep showing the registrar’s page.' },
          { type: 'try', text: 'Create a free wedding website', occasion: 'wedding' },
        ],
      },
      {
        heading: 'What it costs',
        id: 'cost',
        blocks: [
          { type: 'p', text: 'The domain itself is about $10 to $20 a year from your registrar. On MyGala, connecting it is **$9.99 CAD on its own**, or included in [MyGala Live Party](/live-party) ($49.99 CAD) with every other paid feature. Both are one-time payments for one event page, for 12 months. If they end, your page stays online at its mygala.ca address.' },
          { type: 'p', text: 'Step-by-step help: [Can I use my own domain?](/help/use-your-own-domain)' },
        ],
      },
    ],
    faqs: [
      { q: 'How do I get a custom domain for my wedding website?', a: 'Buy a domain at any registrar, then add the two DNS records your wedding website gives you: an A record for @ and a CNAME record for www. On MyGala, your dashboard shows both and tells you when the domain is active.' },
      { q: 'How much does a wedding website domain cost?', a: 'Usually $10 to $20 a year at a registrar. Connecting it on MyGala is $9.99 CAD on its own, or included in MyGala Live Party ($49.99 CAD).' },
      { q: 'Do I have to buy the domain from MyGala?', a: 'No. Buy it from any registrar. You keep full ownership of it.' },
      { q: 'How long does it take for my domain to work?', a: 'Usually minutes to an hour after you add the DNS records, but DNS changes can take up to 48 hours.' },
      { q: 'Is HTTPS included?', a: 'Yes. MyGala sets up a free SSL certificate for your domain once the records are verified.' },
      { q: 'What happens to my mygala.ca link?', a: 'It keeps working. Guests who already have it can still use it.' },
    ],
    related: ['custom-domain', 'password-protection', 'invitations', 'event-templates'],
    cta: { title: 'Give your wedding its own address', text: 'Create your free wedding website, then connect your domain in minutes.' },
  },
  {
    slug: 'thank-sponsors-at-your-event',
    seo: {
      title: 'How to Thank Sponsors at Your Gala, Quinceañera or Fundraiser',
      description:
        'Ways to thank the sponsors and padrinos of your gala, quinceañera or fundraiser: before, during and after the event, with ideas for your event page.',
      keywords: ['how to thank sponsors at an event', 'quinceañera padrinos', 'thank you to sponsors', 'gala sponsors recognition', 'fundraiser sponsor thank you', 'sponsor logos on event website', 'event sponsors page'],
    },
    eyebrow: 'Sponsors',
    title: 'How to thank sponsors at your gala, quinceañera or fundraiser',
    lead:
      'Behind many big celebrations are people who chipped in: padrinos who gave the cake or the dress at a quinceañera, local businesses who sponsored a gala, a company that covered the bar at a fundraiser. Thanking them well, and in public, means a lot to them. Here’s how to do it before, during and after your event.',
    summary: 'Ways to thank sponsors and padrinos before, during and after your event, including on your event page.',
    cardImage: '/images/blog/sponsors-section.jpg',
    cardAlt: 'An event page section titled Our sponsors with four cards: a bakery logo, a photo of an aunt and uncle, a florist logo and a DJ logo',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/sponsors-section.svg', alt: 'An event page section titled Our sponsors with four cards: a bakery logo, a photo of an aunt and uncle who gave the dress, a florist logo and a DJ logo, each with a short thank-you', caption: 'A logo or a photo for each sponsor, and a line about what they gave.' },
          { type: 'p', text: 'Sponsors and padrinos give because they care about you or your cause. What they want in return is simple: to be seen, and to feel appreciated. The good news is that it costs very little to do both.' },
        ],
      },
      {
        heading: 'Who counts as a sponsor?',
        id: 'who',
        blocks: [
          {
            type: 'list',
            items: [
              '**At a quinceañera:** padrinos and madrinas who give the dress, the cake, the last doll, the tiara, the music or the photographer.',
              '**At a wedding:** padrinos in many Latin American and Filipino traditions, or family who covered part of the day.',
              '**At a gala or fundraiser:** businesses who sponsor a table, donate auction prizes or cover the venue.',
              '**At a school or community event:** local shops, the parents’ committee, a church or a club.',
            ],
          },
        ],
      },
      {
        heading: 'Before the event',
        id: 'before',
        blocks: [
          {
            type: 'list',
            items: [
              '**Put them on your event page.** Guests look at it many times before the day, so sponsors are seen far more than on a printed program.',
              '**Say what they gave.** “Panadería Sol, for the cake” means more than a logo on its own.',
              '**Ask before you post.** Some family padrinos prefer not to be named. Businesses usually want their logo, so ask for a good copy.',
            ],
          },
        ],
      },
      {
        heading: 'At the event',
        id: 'during',
        blocks: [
          {
            type: 'list',
            items: [
              '**A thank-you in the speeches.** Name each sponsor, or each group, out loud. At a quinceañera, padrinos are often called up during the ceremony or the presentation.',
              '**Signs where their gift is.** A small card by the cake or the flowers: “The cake, with love from Panadería Sol.”',
              '**A sponsor slide on the screen.** If there’s a screen at the venue, show your sponsors’ logos between the speeches.',
              '**A seat of honour** for family padrinos.',
            ],
          },
        ],
      },
      {
        heading: 'After the event',
        id: 'after',
        blocks: [
          {
            type: 'list',
            items: [
              '**A personal thank you card** within a few weeks, ideally with a photo of their gift at the party.',
              '**Keep them on your page** for a while after, so guests who look back at the photos see them too.',
              '**Tag them** when you share photos, if they’re a business and they’d like it.',
            ],
          },
          { type: 'note', text: 'For a business sponsor, a short note with the number of guests and a photo of their logo at the event is the best thank-you you can send. It helps them justify sponsoring again next year.' },
        ],
      },
      {
        heading: 'Add a sponsors section to your event page',
        id: 'on-your-page',
        blocks: [
          { type: 'p', text: 'MyGala’s **Sponsors** section shows each sponsor on its own card, on the same page guests use to RSVP:' },
          {
            type: 'list',
            items: [
              '**A logo or a photo** for each sponsor, with a short description of up to 280 characters.',
              '**Logos with a see-through background** can sit on a colour you choose; photos can fill the whole space.',
              '**Up to 30 sponsors,** in the order you choose.',
              '**Your own title,** like “Nuestros padrinos” or “Thank you to our sponsors”. The page can be in English, Spanish or French.',
            ],
          },
          {
            type: 'checklist',
            items: [
              'In your MyGala dashboard, choose **Sponsors** and click **Add a sponsor**.',
              'Upload their logo or a photo, and write what they gave.',
              'Put them in order with the arrows, and switch the section on.',
              'Open your page to check it, and rename the section in the page editor if you like.',
            ],
          },
          { type: 'try', text: 'Create a free event page for your celebration', occasion: 'celebration' },
        ],
      },
      {
        heading: 'What it costs',
        id: 'cost',
        blocks: [
          { type: 'p', text: 'Creating your event page is free. The Sponsors section is **$5.99 CAD on its own**, or included in [MyGala Live Party](/live-party) ($49.99 CAD) with the photo slideshow, song requests and every other paid feature. Both are one-time payments for one event page, for 12 months.' },
          { type: 'p', text: 'Step-by-step help: [How do I thank sponsors on my page?](/help/add-sponsors)' },
        ],
      },
    ],
    faqs: [
      { q: 'How do you thank sponsors at an event?', a: 'Name them on your event page before the day, thank them in the speeches, put small signs by what they gave, and send a personal thank you card afterwards, ideally with a photo.' },
      { q: 'What do padrinos do at a quinceañera?', a: 'Padrinos and madrinas are family and friends who give or pay for part of the celebration, such as the dress, the cake, the tiara, the last doll or the music. They’re often thanked by name during the celebration.' },
      { q: 'Should I ask before listing a sponsor?', a: 'Yes. Businesses usually want their logo shown, so ask them for a good copy. Some family padrinos prefer not to be named in public.' },
      { q: 'How many sponsors can I add on MyGala?', a: 'Up to 30, each with a logo or photo and a short description.' },
      { q: 'Can my sponsors section be in Spanish?', a: 'Yes. Your event page can be in English, Spanish or French, and you can give the section your own title, like “Nuestros padrinos”.' },
      { q: 'How much does the Sponsors section cost?', a: 'It’s $5.99 CAD on its own, or included in MyGala Live Party ($49.99 CAD). Both are one-time payments for one event page, for 12 months.' },
    ],
    related: ['live-photo-slideshow', 'custom-sections', 'invitations', 'event-page-translations'],
    cta: { title: 'Give your sponsors the thank-you they deserve', text: 'Create your free event page and add your sponsors in a few minutes.' },
  },
  {
    slug: 'qr-code-seating-chart',
    seo: {
      title: 'QR Code Seating Chart: How Guests Find Their Table',
      description:
        'How a QR code seating chart works at a wedding or gala, how it compares with escort cards and a printed board, and how to set one up in minutes.',
      keywords: ['QR code seating chart', 'how do guests find their table at a wedding', 'digital seating chart', 'wedding seating chart alternative', 'escort card alternative', 'seating chart QR code wedding', 'find your table'],
    },
    eyebrow: 'Seating',
    title: 'QR code seating charts: how guests find their table',
    lead:
      'A seating chart has one job: get every guest to the right table quickly. A QR code seating chart does it with one small sign at the door. Guests scan it, type their name and see their table on their own phone. Here’s how it works, how it compares with escort cards and a printed board, and how to set one up.',
    summary: 'How a QR code seating chart works, why it beats a printed board, and how to set one up in minutes.',
    cardImage: '/images/blog/find-your-table-how-it-works.jpg',
    cardAlt: 'A guest scans a QR sign, types their name on their phone and sees their table, Table 4',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/find-your-table-how-it-works.svg', alt: 'Three steps: a guest scans the QR sign at the entrance, types their name on their phone, and sees their table, Table 4', caption: 'Scan, type a name, see the table. That’s the whole thing for your guests.' },
          { type: 'p', text: 'At most receptions, the seating chart is a big printed board on an easel by the door. It looks lovely, but as guests arrive, a crowd forms around it while everyone hunts for their own name. And if a guest cancels or two tables swap the night before, the board is already printed.' },
        ],
      },
      {
        heading: 'Three ways to tell guests where to sit',
        id: 'options',
        blocks: [
          { type: 'h3', text: 'A printed seating board' },
          { type: 'p', text: 'One large board with every table and its guests. **Good:** it’s a nice piece of décor, and one print does it. **Less good:** guests crowd around it, names are hard to find on a long list, and any change means a reprint or a handwritten correction.' },
          { type: 'h3', text: 'Escort cards' },
          { type: 'p', text: 'A small card for each guest with their name and table, laid out alphabetically. **Good:** each guest picks up their own card. **Less good:** one card per guest to print, sort and lay out, and a guest whose card is missing or misplaced holds up the line.' },
          { type: 'h3', text: 'A QR code seating chart' },
          { type: 'p', text: 'One small sign with a QR code. Guests scan it with their phone camera, type their name and see their table. **Good:** no crowd, nothing to reprint, and every change is live. **Less good:** it needs a phone, so keep one copy of the list with your coordinator for the odd guest without one.' },
          { type: 'image', src: '/images/blog/printed-vs-qr-seating-chart.svg', alt: 'Left: guests crowd around a printed seating chart with a Reprint note. Right: a small QR sign, and each guest looks up their table on their own phone', caption: 'Same job, very different line at the door.' },
        ],
      },
      {
        heading: 'Why couples and hosts switch to a QR seating chart',
        id: 'advantages',
        blocks: [
          {
            type: 'list',
            items: [
              '**No crowd at the door.** Everyone looks up their table at the same time, on their own phone, so the line keeps moving.',
              '**Changes right up to the last minute.** Move a guest the morning of the wedding and the sign already shows the new table. There’s nothing to reprint.',
              '**Private.** Guests see only the names that match what they type, never the whole plan, so nobody is reading who sits where.',
              '**Easy to read.** The table appears in large letters on the guest’s own phone, which helps anyone who struggles with small print on a board.',
              '**Forgiving.** Accents and capital letters don’t matter, and part of a name works: “ana m” finds Ana Martínez.',
              '**Less to print.** One small sign (or four table cards) replaces a large board or a stack of escort cards.',
            ],
          },
          { type: 'note', text: 'Love the look of a seating board? Keep a decorative one with just the table names, and let the QR code do the finding.' },
        ],
      },
      {
        heading: 'How to set up a QR code seating chart with MyGala',
        id: 'how-to',
        blocks: [
          { type: 'p', text: 'MyGala’s [Find Your Table](/features/find-your-table) works with the guest list on your event page, so guests look up the same names you invited.' },
          {
            type: 'checklist',
            items: [
              'Add your guests in **Guests & RSVPs**: import a spreadsheet or your contacts, or add them one by one.',
              'Open **Find Your Table** and create your tables: how many seats, round or long, and a number or a name like “Sunflower”.',
              'Drag guests onto their tables. Prefer a list? Type each guest’s table, or paste your chart straight from Excel or Google Sheets.',
              'Switch on **Let guests look up their table** and print the QR sign: one large sign, or four smaller cards per page.',
              'Scan it with your own phone, look up a guest or two, then put it at the entrance, the welcome table or the bar.',
            ],
          },
          { type: 'screenshot', src: '/images/features/find-your-table-seating-map.webp', alt: 'The Find Your Table seating map in the MyGala dashboard: guests not seated yet on the left, and round tables filling up as guests are dragged onto them', caption: 'The seating map: drag guests from “Not seated” onto a table and watch the seats fill up.', width: 1920, height: 911 },
          { type: 'p', text: 'Plus-ones and children sit with the guest who invited them, so you seat each invitation once. If two guests share a name, they’re asked for their full name. The lookup page follows your event’s language (English, French or Spanish), and if your page has a password, guests enter it first.' },
          { type: 'try', text: 'Create a free event page and start seating your guests', occasion: 'wedding' },
        ],
      },
      {
        heading: 'What it costs',
        id: 'cost',
        blocks: [
          { type: 'p', text: 'You can build your guest list and seat everyone for free. Letting guests look up their table needs **Find Your Table, $9.99 CAD on its own**, or [MyGala Live Party](/live-party) ($49.99 CAD), which includes it along with the photo slideshow, song requests and every other paid feature. Either way it’s one payment for one event page, for 12 months, with no subscription. If you start with Find Your Table and upgrade later, what you paid comes off Live Party.' },
          { type: 'p', text: 'Step-by-step help: [How do guests find their table?](/help/seat-your-guests)' },
        ],
      },
    ],
    faqs: [
      { q: 'How do guests find their table at a wedding?', a: 'Usually with a printed seating board, escort cards, or a QR code seating chart. With a QR chart, guests scan a sign at the entrance with their phone camera, type their name and see their table.' },
      { q: 'Do guests need an app to use a QR code seating chart?', a: 'Not with MyGala. Guests scan the code with their phone’s camera and the page opens in their browser. There’s nothing to install and no account to create.' },
      { q: 'Can guests see where everyone else is sitting?', a: 'No. Guests see only the names that match what they type, with their tables. If too many names match, nobody is shown until they type their full name.' },
      { q: 'What if I change a table after printing the sign?', a: 'Nothing to do. The sign opens the latest seating, so you can move guests right up until they arrive.' },
      { q: 'What about guests without a smartphone?', a: 'Keep one printed copy of your list with your coordinator or at the welcome table. Most guests will use their phones, and the few who don’t can simply ask.' },
      { q: 'How much does a QR code seating chart cost on MyGala?', a: 'Find Your Table is $9.99 CAD on its own, or included in MyGala Live Party ($49.99 CAD). Both are one-time payments for one event page, for 12 months. Seating your guests is free; only the guest lookup needs it.' },
    ],
    related: ['find-your-table', 'invitations', 'guest-photo-qr-code', 'live-photo-slideshow'],
    cta: { title: 'Skip the seating chart board', text: 'Create your free event page, seat your guests in minutes, and put one QR sign at the door.' },
  },
  {
    slug: 'how-to-show-guest-photos-on-a-screen',
    seo: {
      title: 'How to Show Guests’ Photos on a TV at Your Wedding or Party',
      description:
        'Put the photos your guests take on a TV or projector during the party: how a live photo slideshow works, your options, and how to set one up in minutes.',
      keywords: ['how to show guest photos on a TV at a wedding', 'live photo slideshow', 'wedding photo slideshow on screen', 'guest photo slideshow', 'party photo wall projector', 'real-time photo slideshow event', 'QR code photo sharing'],
    },
    eyebrow: 'Guest photos',
    title: 'How to show your guests’ photos on a screen at your event',
    lead:
      'Your guests take hundreds of photos at your event, and most of them stay on their phones. A live photo slideshow puts them on the big screen while the party is still going: a guest takes a photo, shares it, and a few seconds later the whole room sees it. Here’s how it works and how to set one up.',
    summary: 'How a live photo slideshow works, your options, and how to put guests’ photos on a TV in minutes.',
    cardImage: '/images/blog/photo-slideshow-how-it-works.jpg',
    cardAlt: 'A guest shares a photo from their phone and it plays seconds later on a TV, marked Just shared',
    published: '2026-12-10',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/photo-slideshow-how-it-works.svg', alt: 'A guest scans the QR card on their table and shares a photo from their phone. Seconds later it plays on the TV, marked Just shared, with a guest’s message in the corner', caption: 'A photo from the dance floor, on the screen a few seconds later.' },
          { type: 'p', text: 'A live slideshow does two things at once. It gives the room something to watch during dinner and between speeches, and it gets guests sharing their photos with you, because they want to see them on the screen. By the end of the night, you have the photos from every phone in the room.' },
        ],
      },
      {
        heading: 'Your options',
        id: 'options',
        blocks: [
          { type: 'h3', text: 'A slideshow you make before the event' },
          { type: 'p', text: 'Photos of the two of you, or of the guest of honour, put together ahead of time. Lovely, but it can’t show anything from the day itself.' },
          { type: 'h3', text: 'A shared album cast to a TV' },
          { type: 'p', text: 'Guests add photos to a shared phone album, and someone plays it on the TV. It can work, but guests need the right app or account, and new photos don’t always appear until someone restarts the slideshow.' },
          { type: 'h3', text: 'A photo booth service' },
          { type: 'p', text: 'Great fun, but it’s priced per event, it only shows the booth’s own photos, and it needs space and staff.' },
          { type: 'h3', text: 'A live slideshow from your event page' },
          { type: 'p', text: 'Guests share from their own phones, with no app, and new photos play on the screen within seconds. This is what MyGala’s [live photo slideshow](/features/live-photo-slideshow) does.' },
        ],
      },
      {
        heading: 'How the MyGala slideshow works',
        id: 'how-it-works',
        blocks: [
          {
            type: 'list',
            items: [
              '**Guests share from their phones.** They scan a QR card on the tables (or the QR code in the corner of the screen) and upload photos from their browser. No app, no account.',
              '**New photos come up next.** Each new photo is marked **Just shared**, then joins the loop. The slideshow checks for new ones every few seconds.',
              '**Messages from the guest wall.** Guests can leave a short message too, and messages rotate in the corner of the screen over the photos.',
              '**Every photo looks right.** Portrait photos from phones sit on a soft blurred copy of themselves, so nothing is awkwardly cropped.',
              '**You stay in control.** Delete a photo in your dashboard and it leaves the screen within seconds.',
            ],
          },
          { type: 'screenshot', src: '/images/features/live-photo-slideshow.webp', alt: 'The MyGala live photo slideshow playing a wedding photo full screen, with the couple’s names in the corner and a QR code inviting guests to share their photos', caption: 'On the venue screen: each photo fills the screen, and the QR code invites everyone to add theirs.', width: 1600, height: 900 },
        ],
      },
      {
        heading: 'How to set it up at your venue',
        id: 'how-to',
        blocks: [
          { type: 'image', src: '/images/blog/photo-slideshow-setup.svg', alt: 'Open the slideshow link on a laptop connected to the TV by HDMI, press F to fill the screen, and let it loop all night', caption: 'A laptop and an HDMI cable is all it takes. A smart TV’s browser works too.' },
          {
            type: 'checklist',
            items: [
              'Switch on **Guest Photos** on your event page and print the QR table cards.',
              'Choose **Photo Slideshow** in your dashboard and copy the link.',
              'On the laptop connected to the TV or projector (or in a smart TV’s web browser), open the link and press **F** to fill the screen.',
              'Leave it running. Pause, go back or skip with the space bar and arrow keys, and choose 5, 8 or 12 seconds per photo.',
            ],
          },
          { type: 'note', text: 'Before the day, test it on the venue’s Wi-Fi, plug the laptop into power, and ask your DJ or MC to mention the QR cards once. That one announcement makes a big difference.' },
          { type: 'try', text: 'Create a free event page and switch on Guest Photos', occasion: 'wedding' },
        ],
      },
      {
        heading: 'What it costs',
        id: 'cost',
        blocks: [
          { type: 'p', text: 'Guest Photos is free on every MyGala page, for up to 50 photos. The live slideshow and the message wall are **$9.99 CAD on their own**, or included in [MyGala Live Party](/live-party) ($49.99 CAD), which also raises the photo limit to 500 and adds a memories page with everyone’s photos and messages after the event. Both are one-time payments for one event page, for 12 months.' },
          { type: 'p', text: 'You can open the slideshow and try it before paying. Only you can see it until your page has the slideshow. Step-by-step help: [How do I show guests’ photos on a screen?](/help/show-a-photo-slideshow)' },
        ],
      },
    ],
    faqs: [
      { q: 'How do I show guest photos on a TV at my wedding?', a: 'Use a live photo slideshow. With MyGala, guests share photos from their phones by scanning a QR code, and you open the slideshow link on a laptop connected to the TV or in the TV’s own browser. New photos appear within seconds.' },
      { q: 'Do guests need to download an app?', a: 'No. Guests scan the QR code with their phone camera and upload from the browser, with no app and no account.' },
      { q: 'What do I need at the venue?', a: 'A screen, an internet connection, and either a laptop with an HDMI cable or a smart TV with a web browser.' },
      { q: 'Can I remove a photo during the party?', a: 'Yes. Delete it in Guest Photos in your dashboard and it leaves the slideshow within seconds, without restarting it.' },
      { q: 'How many photos can it show?', a: 'Every photo on your Guest Photo Wall: up to 50 on a free page, or up to 500 with MyGala Live Party.' },
      { q: 'How much does the live photo slideshow cost?', a: 'The slideshow and message wall are $9.99 CAD on their own, or included in MyGala Live Party ($49.99 CAD). Both are one-time payments for one event page, for 12 months.' },
    ],
    related: ['live-photo-slideshow', 'guest-photo-qr-code', 'find-your-table', 'livestream'],
    cta: { title: 'Put your guests’ photos on the big screen', text: 'Create your free event page, switch on Guest Photos, and play them live at your party.' },
  },
  {
    slug: 'wedding-song-requests',
    seo: {
      title: 'How to Collect Song Requests From Wedding Guests',
      description:
        'How to collect song requests from your wedding or party guests, let them vote, and give your DJ a live list sorted by the songs people want most.',
      keywords: ['wedding song requests', 'how to collect song requests from guests', 'song request list for DJ', 'party song requests online', 'wedding playlist from guests', 'guest song voting', 'DJ request list'],
    },
    eyebrow: 'Music',
    title: 'How to collect song requests from your guests (and get them to your DJ)',
    lead:
      'Nothing fills a dance floor like a song people asked for. The trick is collecting requests in a way your DJ can actually use: one list, with the favourites at the top, that keeps up during the party. Here’s how to do it, from a free question on your RSVP to a live request list your DJ can follow.',
    summary: 'Collect song requests from guests, let them vote, and give your DJ a live list sorted by votes.',
    cardImage: '/images/blog/song-requests-how-it-works.jpg',
    cardAlt: 'Guests request songs on their phones, vote with hearts, and the DJ sees a queue sorted by votes',
    published: '2026-12-10',
    readMinutes: 5,
    sections: [
      {
        blocks: [
          { type: 'image', src: '/images/blog/song-requests-how-it-works.svg', alt: 'Guests request songs on the event page, everyone votes with hearts, and the DJ sees a private queue sorted by votes with a Played button', caption: 'Guests request, everyone votes, and your DJ plays the favourites.' },
          { type: 'p', text: 'Asking guests for songs makes them feel part of the night, and it tells your DJ what this crowd actually likes. The hard part is the list: requests on napkins, in text messages and shouted at the booth are hard to keep track of.' },
        ],
      },
      {
        heading: 'Ways to collect song requests',
        id: 'options',
        blocks: [
          { type: 'h3', text: 'Cards on the tables' },
          { type: 'p', text: 'Classic and charming, but someone has to collect the cards and carry them to the DJ, and there’s no way to see which songs many guests want.' },
          { type: 'h3', text: 'A question on your RSVP' },
          { type: 'p', text: 'Ask “What song will get you on the dance floor?” when guests reply. On MyGala this is **free**: switch on the song question in **Guests & RSVPs**, and every answer lands in your Song Requests list to pass to your DJ.' },
          { type: 'h3', text: 'A live request list on your event page' },
          { type: 'p', text: 'Guests request songs on your page before and during the party, vote for each other’s picks, and your DJ follows the list live. This is MyGala’s **Song Requests**.' },
        ],
      },
      {
        heading: 'How Song Requests works',
        id: 'how-it-works',
        blocks: [
          {
            type: 'list',
            items: [
              '**Guests request.** On your event page, guests type a song and artist, with suggestions as they type, and add their name.',
              '**Everyone votes.** Guests tap a heart on the songs they want to hear. Each guest gets one vote per song, so the favourites rise to the top.',
              '**Your DJ gets a live queue.** Send your DJ a private link. It shows every request sorted by votes and refreshes every few seconds, on a tablet, phone or laptop.',
              '**Played songs move down.** Your DJ taps **Played** and the song drops to the bottom, so the list always shows what’s next.',
              '**You see everything.** Every request is in your dashboard, and you can remove any you’d rather not hear.',
            ],
          },
          { type: 'note', text: 'Got a “please don’t play” list? Give it to your DJ with the link. They see every request and decide what fits the moment.' },
        ],
      },
      {
        heading: 'How to set it up',
        id: 'how-to',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Choose **Song Requests** in your dashboard and switch the section on.',
              'Share your event page. Guests can request and vote any time before the party, and during it.',
              'Copy the **DJ link** from Song Requests and send it to your DJ or band.',
              'On the night, your DJ opens the link and plays the favourites.',
            ],
          },
          { type: 'try', text: 'Create a free event page with a song question on your RSVP', occasion: 'wedding' },
        ],
      },
      {
        heading: 'What it costs',
        id: 'cost',
        blocks: [
          { type: 'p', text: 'The song question on your RSVP is free. The song request section with votes and the DJ link is **$5.99 CAD on its own**, or included in [MyGala Live Party](/live-party) ($49.99 CAD), with the photo slideshow, Find Your Table and every other paid feature. Both are one-time payments for one event page, for 12 months. With Live Party, the most-voted songs also appear on your memories page after the event.' },
          { type: 'p', text: 'Step-by-step help: [Can guests request songs?](/help/take-song-requests)' },
        ],
      },
    ],
    faqs: [
      { q: 'How do I collect song requests from wedding guests?', a: 'Ask for a song on your RSVP, put request cards on the tables, or use a live request list on your event page. With MyGala Song Requests, guests request and vote on your page and your DJ follows a live list sorted by votes.' },
      { q: 'Is there a free way to collect song requests?', a: 'Yes. On MyGala, switch on the song question in Guests & RSVPs: guests suggest a song when they RSVP, and you see every answer in your dashboard to pass to your DJ.' },
      { q: 'Does my DJ need an account or an app?', a: 'No. Your DJ opens a private link in any browser. It shows every request sorted by votes and refreshes on its own.' },
      { q: 'Can guests vote more than once?', a: 'Each guest gets one vote per song, so the list reflects what the room really wants.' },
      { q: 'Can I remove a song request?', a: 'Yes. Delete any request in Song Requests in your dashboard.' },
      { q: 'How much does Song Requests cost?', a: 'The RSVP song question is free. The song request section with votes and the DJ link is $5.99 CAD on its own, or included in MyGala Live Party ($49.99 CAD). Both are one-time payments for one event page, for 12 months.' },
    ],
    related: ['live-photo-slideshow', 'find-your-table', 'invitations', 'guest-photo-qr-code'],
    cta: { title: 'Fill your dance floor', text: 'Create your free event page, ask guests for a song when they RSVP, and give your DJ a live request list.' },
  },
  {
    slug: 'how-to-plan-a-birthday-party-in-canada',
    seo: {
      title: 'How to Plan a Birthday Party in Canada (Checklist)',
      description:
        'How to plan a birthday party in Canada: a 6-week checklist, a simple budget, toonie parties, allergies, and where to buy cheap party supplies.',
      keywords: ['how to plan a birthday party', 'birthday party checklist', 'birthday party planning checklist', 'where to buy party supplies in Canada', 'cheap birthday party supplies Canada', 'party supplies Canada', 'kids birthday party', 'toonie party', 'birthday party budget', 'birthday invitations'],
    },
    eyebrow: 'Birthday planning',
    title: 'How to plan a birthday party in Canada',
    lead:
      'A great birthday party is mostly about timing: book the space early, invite at the right moment, order the cake on time and buy supplies where they cost the least. This guide walks you through all of it, from six weeks out to the last candle, with Canadian tips most party guides leave out.',
    summary: 'A 6-week birthday checklist, a simple budget, toonie parties, allergies, and where to buy party supplies in Canada for less.',
    cardImage: '/images/themes/balloons/celebration-1.jpeg',
    cardAlt: 'Children in party hats around a birthday table with cake and balloons',
    published: '2026-12-01',
    readMinutes: 9,
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Whether it’s a first birthday, a sleepover, a sweet 16 or a 70th with the whole family (see more [party and celebration ideas](/party-celebrations)), the steps are the same. Start at the top of the checklist and work down; if you have less time, move through the early steps faster rather than skipping them.' },
        ],
      },
      {
        heading: 'The birthday party checklist',
        id: 'checklist',
        blocks: [
          { type: 'h3', text: '6 weeks before' },
          {
            type: 'checklist',
            items: [
              'Set your budget and a rough guest count',
              'Pick a date and a start and end time; for young children, 1½ to 2 hours is plenty',
              'Book the venue or party room, especially for weekends, holidays and the winter months',
              'Choose a theme, if you want one',
              'Book any entertainer, bouncy castle or activity that needs a reservation',
            ],
          },
          { type: 'h3', text: '3 to 4 weeks before' },
          {
            type: 'checklist',
            items: [
              `Send invitations with an RSVP date about a week before the party; a free [birthday page](${CELEBRATIONS}) collects replies for you`,
              'Ask about allergies and dietary needs on the RSVP',
              'Start buying non-perishable supplies: tableware, decorations, favours',
              'Order helium balloons, if you want them (see the helium tip below)',
            ],
          },
          { type: 'h3', text: '1 week before' },
          {
            type: 'checklist',
            items: [
              'Order the cake (Costco needs at least a day’s notice; bakeries often want more)',
              'Follow up with guests who haven’t replied',
              'Plan the food and write a shopping list for the final headcount',
              'Plan the schedule: arrival, activity, food, cake, gifts or games, goodbye',
              'Ask a friend or family member to help on the day',
            ],
          },
          { type: 'h3', text: 'The day before and the day of' },
          {
            type: 'checklist',
            items: [
              'Buy fresh food, ice and drinks',
              'Fill the loot bags and set up decorations the night before',
              'Charge your phone or camera; pack candles, a lighter and a cake knife',
              'Put out a garbage bag and a recycling bag before guests arrive',
              'Send a reminder with the address, parking and what to bring',
            ],
          },
          { type: 'image', src: '/images/themes/balloons/celebration-5.jpeg', alt: 'A grandmother and family gathered round a boy as he blows out the candles on his birthday cake', caption: 'The same steps work for a first birthday or a 70th.' },
        ],
      },
      {
        heading: 'Guests and invitations',
        id: 'invitations',
        blocks: [
          { type: 'p', text: '**How many to invite.** For young children, a popular rule of thumb is the child’s age plus one: five guests for a four-year-old. It keeps the party calm and the budget small. For a whole-class party, check whether the school asks you to invite everyone if invitations are handed out there.' },
          { type: 'p', text: '**When to send invitations.** Three to four weeks ahead gives families time to plan, and an RSVP date about a week before the party lets you order the cake and buy food for the right number. You can [design a birthday invitation](/design-your-party-invitation) for free and send it by text or email.' },
          { type: 'p', text: '**What to include.** The date, start and end time, address and parking, what to wear or bring (swimsuit, warm clothes for an outdoor winter party), whether parents should stay, gift wishes or a toonie party, and how to RSVP.' },
          { type: 'note', text: `A free [birthday page](${CELEBRATIONS}) holds all of this in one link you can text or email to parents. Guests RSVP from their phone, tell you about allergies, and get an automatic reminder before the party.` },
          { type: 'templates', slugs: ['sprinkles', 'balloons', 'fun-party', 'alegria'] },
        ],
      },
      {
        heading: 'A simple birthday budget',
        id: 'budget',
        blocks: [
          { type: 'p', text: 'Start with a total, divide it by your guest count to get a per-guest amount, then split it roughly like this:' },
          {
            type: 'list',
            items: [
              '**Food, drinks and cake:** about 35 to 40 per cent',
              '**Venue or activity:** about 25 to 30 per cent (close to nothing for a party at home or in a park)',
              '**Decorations and tableware:** about 15 per cent',
              '**Favours or loot bags:** about 10 per cent',
              '**A buffer for the extras you forget:** about 10 per cent',
            ],
          },
          { type: 'p', text: 'Remember that prices on the shelf are before tax. Depending on your province, GST, HST or provincial sales tax adds 5 to 15 per cent at the till, which matters on a big order.' },
        ],
      },
      {
        heading: 'Where to buy birthday party supplies in Canada',
        id: 'supplies',
        blocks: [
          { type: 'p', text: 'Most hosts save the most by mixing stores: basics from the dollar store, themed pieces from a party store, the cake from a warehouse club and the candy from a bulk store. Prices and offers change often, so check current ones before you go.' },
          { type: 'h3', text: 'Dollarama: the cheapest basics' },
          { type: 'p', text: 'For plates, cups, napkins, plastic tablecloths, balloons, streamers, gift bags and small favours, Dollarama is hard to beat: most party supplies are priced between about $1.25 and $5, and a bag of latex balloons costs around $1.50. Shop a week or two ahead, since popular colours and themes sell out, and buy a few extra plates and cups.' },
          { type: 'h3', text: 'Party City Canada: themes, balloons and Canadian Tire Money' },
          { type: 'p', text: 'Party City closed its U.S. stores, but the Canadian stores weren’t part of that: Party City in Canada is owned by Canadian Tire and is still open, and many Canadian Tire stores carry Party City supplies too. It’s the place for licensed character themes, number balloons and larger decorations.' },
          {
            type: 'list',
            items: [
              '**Collect Canadian Tire Money:** show your Triangle Rewards card or app at checkout.',
              '**Watch for Triangle bonus days**, when larger purchases earn a promo card or extra CT Money.',
              '**Keep your receipt:** Party City Canada takes returns and exchanges within 90 days with the original receipt, handy for unopened packs you didn’t need.',
            ],
          },
          { type: 'image', src: '/images/themes/balloons/celebration-4.jpeg', alt: 'Children cheering at a party table under a ceiling of colourful balloons and streamers', caption: 'Mix stores: basics from the dollar store, themed pieces from a party store.' },
          { type: 'h3', text: 'Costco: a big cake for less' },
          { type: 'p', text: 'A Costco sheet cake feeds a crowd for much less than most bakeries. In Canada, you order in person at the warehouse bakery on a paper form: app and phone ordering aren’t available here. Give at least 24 hours’ notice, more for a Saturday party, and confirm the price and pickup time at your warehouse. You need a Costco membership, or a member to pick it up for you.' },
          { type: 'h3', text: 'Bulk Barn: candy for loot bags' },
          { type: 'p', text: 'For loot bags and candy tables, buy exactly the amount you need from the bins. Bulk Barn’s reusable container program lets you bring your own clean jars or containers: the cashier weighs them empty so you only pay for what’s inside. Plastic and paper bags don’t count as reusable containers, and anything scooped into your container is final sale. If you forget your containers, they sell empty jars.' },
          { type: 'h3', text: 'Michaels: decorations and DIY' },
          { type: 'p', text: 'Michaels carries thousands of party supplies and balloons in dozens of themes, plus everything for DIY banners and centrepieces. Get coupons from the Michaels app or emails rather than in store, and read the limits: usually one coupon per item. Rewards members also get a birthday discount, which is worth using if your own birthday month lines up with the shopping.' },
          { type: 'h3', text: 'Order online early' },
          { type: 'p', text: 'Amazon.ca and Walmart.ca are useful for specific themed packs and personalised banners, but don’t leave online orders to the last week, especially in November and December, when deliveries slow down.' },
          { type: 'note', text: '**The helium tip.** A global helium shortage has pushed helium prices up sharply since spring 2026, and some Canadian balloon shops paused helium balloons altogether. If helium balloons matter to you, order early and confirm a few days before. Otherwise, an air-filled balloon garland or arch is cheaper, can be made days ahead, and lasts far longer than helium latex balloons, which usually float for less than a day.' },
          { type: 'h3', text: 'Five more ways to spend less' },
          {
            type: 'list',
            items: [
              '**Buy decorations you can reuse:** a fabric banner, a “Happy Birthday” sign and a set of tablecloths last for years of parties.',
              '**Check Buy Nothing groups and Facebook Marketplace** for decorations, backdrops and costumes from parties that just happened.',
              '**Book a community centre party room:** many municipal recreation centres rent rooms for much less than private venues; book early for winter weekends.',
              '**Make one dish the star** (pizza, tacos, a build-your-own sundae bar) instead of a long menu.',
              '**Skip the loot bags,** or make one small, useful favour: a book, a craft kit, or seeds to plant.',
            ],
          },
        ],
      },
      {
        heading: 'The Canadian toonie party',
        id: 'toonie-party',
        blocks: [
          { type: 'p', text: 'A toonie party is a Canadian alternative to wrapped gifts: guests bring one or two $2 coins instead of a present. Often one toonie goes towards something the birthday child really wants, and the other to a charity the child chooses. Parents spend less, there’s less to wrap and less waste, and the child learns a little about saving and giving. In the U.S. it’s sometimes called a fiver party.' },
          { type: 'p', text: 'Put it on the invitation in a friendly way, for example: “No gifts, please! It’s a toonie party: if you’d like, bring two toonies, one for Maya’s new bike and one for the local animal shelter.” Talk it over with your child beforehand, since younger kids can miss the fun of unwrapping.' },
          { type: 'image', src: '/images/themes/balloons/celebration-3.jpeg', alt: 'Children in fun party glasses at a table with wrapped presents and balloons', caption: 'A toonie party swaps wrapped gifts for two $2 coins.' },
        ],
      },
      {
        heading: 'Food, allergies and the cake',
        id: 'food',
        blocks: [
          { type: 'p', text: 'Many Canadian schools and daycares ask families to keep snacks nut-free, so plan for it from the start. Ask about allergies on the RSVP, read labels (bakery cakes and bulk candy can contain or be made near nuts), and label each dish at the party. Have one allergy-friendly treat ready so no child is left out when the cake comes out.' },
          { type: 'p', text: 'Plan about two slices of pizza or one main portion per young child, a little more for teens, and set out water before the juice.' },
          { type: 'image', src: '/images/themes/balloons/celebration-6.jpeg', alt: 'Children in party hats reaching for pizza at a birthday table', caption: 'One simple main dish keeps the party relaxed.' },
          { type: 'try', text: 'Create a free birthday page with RSVPs and allergy questions', occasion: 'celebration' },
        ],
      },
    ],
    faqs: [
      { q: 'How far ahead should I send birthday invitations?', a: 'Three to four weeks before the party, with an RSVP date about a week before it. That gives families time to plan and gives you an accurate headcount for the cake and food.' },
      { q: 'How many children should I invite to a birthday party?', a: 'A popular rule of thumb for young children is the child’s age plus one, so five guests for a four-year-old. Older children often do well with a small group of close friends.' },
      { q: 'What is a toonie party?', a: 'A Canadian birthday tradition where guests bring one or two $2 coins (toonies) instead of a wrapped gift. Often one goes towards something the birthday child wants and one to a charity the child picks.' },
      { q: 'Where can I buy cheap birthday party supplies in Canada?', a: 'Dollarama for basics like plates, cups and balloons (most party supplies are about $1.25 to $5), Party City Canada for themes and number balloons (earning Canadian Tire Money), Bulk Barn for loot-bag candy, and Costco for an inexpensive sheet cake.' },
      { q: 'How far ahead do I need to order a Costco birthday cake in Canada?', a: 'At least 24 hours ahead, in person at the warehouse bakery on a paper form; app and phone ordering aren’t available in Canada. For a weekend party, order a few days before and confirm the pickup time.' },
      { q: 'Is Party City still open in Canada?', a: 'Yes. Party City’s U.S. stores closed, but the Canadian stores are owned by Canadian Tire and weren’t part of that closure. Many Canadian Tire stores also carry Party City supplies.' },
    ],
    related: ['invitations', 'event-templates', 'rsvp-meal-choices', 'event-reminder-emails', 'guest-photo-qr-code', 'live-photo-slideshow'],
    cta: { title: 'Create your free birthday page', text: 'Pick a birthday theme, add the date, time and address, ask about allergies and collect RSVPs, all in one link to send to every guest.' },
  },
  {
    slug: 'wedding-budget-calculator',
    path: '/wedding-budget-calculator',
    seo: {
      title: 'Wedding Budget Calculator: How to Split Your Budget',
      description:
        'Free wedding budget calculator: enter your total and guest count, pick your must-haves and see what to spend on the venue, food, photos, flowers and more.',
      keywords: ['wedding budget calculator', 'wedding budget breakdown', 'how to budget for a wedding', 'wedding budget percentages', 'average wedding cost per guest', 'wedding budget planner', 'wedding cost calculator'],
    },
    eyebrow: 'Wedding budget',
    title: 'Wedding budget calculator',
    lead:
      'Enter your total budget and your guest count, and the calculator splits it across every part of your wedding the way most couples do. Pick up to three must-haves to give them more, or skip what you don’t need. Then read on for how to set your number, where the money really goes and how to save.',
    summary: 'Split your budget across the venue, food, photos, flowers and more, with your must-haves, plus how to set your number and where to save.',
    cardImage: '/images/guides/free-tools/wedding-budget-calculator.jpg',
    cardAlt: 'The MyGala wedding budget calculator showing a 30,000 dollar budget for 100 guests split into food and drink, venue, photography and other categories',
    app: {
      name: 'Wedding budget calculator',
      description: 'Enter a total wedding budget and guest count, choose up to three must-haves and anything to skip, and get the amount for each category, the cost per guest and a buffer for surprises.',
      category: 'FinanceApplication',
    },
    published: '2026-11-07',
    readMinutes: 8,
    sections: [
      {
        heading: 'Wedding budget calculator',
        blocks: [
          { type: 'tool', tool: 'budget' },
          { type: 'note', text: 'Copy the link and send it to your partner or whoever is helping to pay. It opens with your exact numbers.' },
        ],
      },
      {
        heading: 'How to set your wedding budget',
        blocks: [
          { type: 'p', text: 'Start with what you have, not with what weddings cost. Three numbers decide your budget:' },
          {
            type: 'list',
            items: [
              '**What you’ve saved** and can spend without touching your emergency fund.',
              '**What you can save** each month between now and the wedding.',
              '**What family will give,** if anyone offers. Ask early, and ask whether it’s a set amount or for something specific, like the dress or the bar.',
            ],
          },
          { type: 'p', text: 'Add them up and that’s your total. Then decide your guest count, because it shapes everything else: food, drinks, chairs, tables, invitations, favours and often the venue are all priced per person.' },
          { type: 'h3', text: 'The cost per guest' },
          { type: 'p', text: 'Divide your budget by your guest count to see what each guest can cost, all in. The calculator shows this number at the top. If it looks low for the kind of wedding you want, you have two levers: a bigger budget or a shorter guest list. Cutting 20 guests usually saves more than any other change.' },
          { type: 'note', text: 'Not sure how many people will come? The [guest count planner](/guest-count-planner) estimates it group by group, so you can budget for the guests who will actually be there.' },
        ],
      },
      {
        heading: 'Where the money goes: a typical wedding budget breakdown',
        blocks: [
          { type: 'p', text: 'These are the shares the calculator starts from, based on what couples in Canada, the US and the UK report spending. Your wedding will be different, but they’re a good first draft.' },
          {
            type: 'list',
            items: [
              '**Food and drink: about 28%.** The biggest line, and it grows with every guest. Bar packages, service staff and gratuities are part of it.',
              '**Venue and rentals: about 18%.** Some venues include tables, chairs and linens; others charge for each one.',
              '**Photography and video: about 12%.** The photos are what you keep. Many couples make this a must-have.',
              '**Attire and beauty: about 8%.** Dress or suit, alterations, shoes, hair and makeup.',
              '**Flowers and decor: about 8%.** Centrepieces add up fast, because there’s one on every table.',
              '**Music and entertainment: about 6%.** A DJ or band, plus ceremony music.',
              '**Planner or coordinator: about 3%.** Even a day-of coordinator takes a lot off your plate.',
              '**Rings, cake, stationery, transport, favours and the officiant: about 12% together.**',
              '**A buffer for surprises: 5%.** Taxes, delivery fees, overtime and the things everyone forgets.',
            ],
          },
          { type: 'h3', text: 'Don’t forget taxes and tips' },
          { type: 'p', text: 'Quotes often leave out sales tax, service charges (often 15 to 22% for catering) and tips for vendors. Ask for every quote “all in”, or the buffer will be gone before the wedding day.' },
        ],
      },
      {
        heading: '9 ways to save on your wedding',
        blocks: [
          {
            type: 'list',
            items: [
              '**Invite fewer people.** Every guest you don’t invite saves the full cost per guest.',
              '**Choose a Friday, a Sunday or the off-season.** Venues often charge much less outside Saturdays from May to October.',
              '**Pick a venue that includes the basics,** like tables, chairs, linens and setup, so you don’t rent them separately.',
              '**Serve a smart menu.** Family-style or stations can cost less than plated dinners, and a limited bar (beer, wine and one signature drink) costs less than a full one.',
              '**Use in-season flowers and more greenery.** Ask your florist what’s at its best on your date.',
              '**Move ceremony flowers to the reception,** so they’re paid for once.',
              '**Go digital for save the dates and invitations.** No printing or postage, and guests RSVP in one tap. A [wedding website](/wedding-website) holds every detail in one link.',
              '**Book a photographer for fewer hours.** Most of the key moments happen in six or seven.',
              '**Skip what your guests won’t miss.** Favours, extra welcome signs and chair covers are easy to drop.',
            ],
          },
          { type: 'try', occasion: 'wedding', text: 'Create your free wedding website and invitations' },
        ],
      },
      {
        heading: 'Your wedding budget checklist',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Agree on a total with your partner and anyone contributing',
              'Draft your guest list and work out your cost per guest',
              'Pick your three must-haves',
              'Put 5% aside for surprises',
              'Ask every vendor for an all-in quote with taxes and service charges',
              'Track deposits and due dates in one place',
              'Review the budget each month and move money between categories as quotes come in',
            ],
          },
        ],
      },
      MORE_TOOLS('/wedding-budget-calculator'),
    ],
    faqs: [
      { q: 'How should I split my wedding budget?', a: 'A common split is about 28% for food and drink, 18% for the venue and rentals, 12% for photography and video, 8% each for attire and flowers, 6% for music, and the rest for rings, the planner, cake, stationery, transport, favours and the officiant, with 5% kept as a buffer. The calculator on this page adjusts the split for your must-haves.' },
      { q: 'What is the biggest wedding expense?', a: 'Food and drink, followed by the venue. Together they usually take close to half of the budget, and both grow with the guest count.' },
      { q: 'How much does a wedding cost per guest?', a: 'It depends on where and how you celebrate. Divide your total budget by your guest count to see your own number. The calculator shows it, along with what you can spend on food and drink per guest.' },
      { q: 'How much should we keep as a buffer?', a: 'About 5% of your total. It covers taxes, service charges, delivery fees, overtime and last-minute extras, which almost every wedding has.' },
      { q: 'What can we cut from a wedding budget?', a: 'The guest list saves the most. After that: an off-peak date, a venue that includes rentals, a limited bar, in-season flowers, digital invitations and skipping favours.' },
      { q: 'Who pays for the wedding?', a: 'There’s no fixed rule any more. Many couples pay for most of it themselves, and families often contribute a set amount or pay for something specific. Talk about it early so everyone knows what to expect.' },
    ],
    related: ['invitations', 'event-templates', 'event-reminder-emails', 'find-your-table', 'guest-photo-qr-code', 'custom-domain'],
    cta: { title: 'Save on invitations and the guest list', text: 'Send beautiful digital invitations, collect RSVPs and keep every detail on one free wedding website.' },
  },
  {
    slug: 'rsvp-deadline-calculator',
    path: '/rsvp-deadline-calculator',
    seo: {
      title: 'RSVP Deadline Calculator: When Should RSVPs Be Due?',
      description:
        'Free RSVP deadline calculator: get your RSVP deadline from your event date, plus when to send save the dates, invitations and reminders.',
      keywords: ['rsvp deadline calculator', 'when should rsvp be due', 'rsvp deadline wedding', 'how far in advance to send wedding invitations', 'rsvp date', 'when to send invitations', 'rsvp by date'],
    },
    eyebrow: 'RSVPs',
    title: 'RSVP deadline calculator',
    lead:
      'Pick your event date and tell the calculator when your caterer or venue needs the final numbers. It sets your RSVP deadline, with time to chase late replies, and works out when to send save the dates, invitations and reminders. Copy the wording for your invitation or add every date to your calendar.',
    summary: 'Get your RSVP deadline and when to send save the dates, invitations and reminders, with a calendar of every date.',
    cardImage: '/images/guides/free-tools/rsvp-deadline-calculator.jpg',
    cardAlt: 'The MyGala RSVP deadline calculator showing an RSVP deadline and a timeline from save the dates to the wedding day',
    app: {
      name: 'RSVP deadline calculator',
      description: 'Enter an event date, the type of event and when the caterer needs final numbers, and get the RSVP deadline, the dates to send save the dates, invitations and reminders, invitation wording and a calendar file.',
      category: 'UtilitiesApplication',
    },
    published: '2026-11-07',
    readMinutes: 6,
    sections: [
      {
        heading: 'RSVP deadline calculator',
        blocks: [
          { type: 'tool', tool: 'rsvp' },
          { type: 'note', text: '“Add these dates to my calendar” downloads a file that works with Google Calendar, Apple Calendar and Outlook.' },
        ],
      },
      {
        heading: 'When should RSVPs be due?',
        blocks: [
          { type: 'p', text: '**For most weddings, 3 to 4 weeks before the date.** For parties, 1 to 2 weeks. The right deadline isn’t about the wedding day, though; it’s about the day your caterer and venue need your final numbers. Work back from that:' },
          {
            type: 'list',
            items: [
              '**Find out when the final count is due.** Most caterers ask 7 to 14 days before; destination venues and hotels can ask for 3 weeks or more. It’s in your contract.',
              '**Give yourself a week before that.** Some guests always miss the deadline, and you’ll need a few days to call them, then place everyone on your seating chart.',
              '**Avoid weekend deadlines.** A Friday or a weekday is easier to remember, and you can start following up the next day.',
            ],
          },
          { type: 'note', text: 'The calculator does this for you, and moves a deadline that lands on a weekend back to the Friday before.' },
        ],
      },
      {
        heading: 'When to send invitations',
        blocks: [
          { type: 'p', text: 'Guests need about four weeks to answer. Send invitations early enough that they have it:' },
          {
            type: 'list',
            items: [
              '**Weddings:** invitations 6 to 8 weeks before, save the dates 6 to 8 months before.',
              '**Destination weddings:** invitations about 12 weeks before, save the dates 9 to 12 months before, so guests can book travel.',
              '**Parties and celebrations:** invitations 3 to 4 weeks before. Save the dates are optional.',
              '**Galas and corporate events:** invitations about 6 weeks before, save the dates about 3 months before.',
            ],
          },
          { type: 'p', text: 'Sending around a holiday? Add a week or two, because people are busy and travelling.' },
        ],
      },
      {
        heading: 'How to word your RSVP deadline',
        blocks: [
          { type: 'p', text: 'Keep it short and put it where guests can’t miss it: on the invitation, the RSVP card and your event page. A few ways to say it:' },
          {
            type: 'list',
            items: [
              '“Kindly reply by Friday, May 7”',
              '“Please RSVP by May 7 so we can save you a seat”',
              '“The favour of a reply is requested by the seventh of May” (formal)',
              '“Let us know by May 7!” (casual)',
            ],
          },
          { type: 'p', text: 'Including the day of the week makes the date easier to remember. If you ask for meal choices or allergies, say so next to the deadline.' },
        ],
      },
      {
        heading: 'Getting late RSVPs in',
        blocks: [
          { type: 'p', text: 'Expect 10 to 20% of guests to miss the deadline. That’s normal, and it’s why the deadline comes a week before your final count. To get answers faster:' },
          {
            type: 'list',
            items: [
              '**Make replying easy.** An online RSVP takes guests seconds, from any phone, without stamps or envelopes.',
              '**Send a reminder a week before the deadline.** On MyGala, [reminder emails](/features/event-reminder-emails) can go out on their own.',
              '**Then follow up personally.** A text or call the day after the deadline gets an answer almost every time.',
              '**Count a non-answer as a no** only after you’ve tried to reach them, and let them know.',
            ],
          },
          { type: 'try', text: 'Collect RSVPs online for free' },
        ],
      },
      MORE_TOOLS('/rsvp-deadline-calculator'),
    ],
    faqs: [
      { q: 'How long before a wedding should the RSVP deadline be?', a: 'About 3 to 4 weeks before the wedding, or one week before your caterer and venue need the final count. That leaves time to follow up with late guests and finish the seating chart.' },
      { q: 'How far in advance should I send wedding invitations?', a: '6 to 8 weeks before the wedding, so guests have about four weeks to reply before the RSVP deadline. For a destination wedding, send them about 12 weeks before.' },
      { q: 'When should the RSVP deadline be for a party?', a: 'About 1 to 2 weeks before, depending on when your venue or caterer needs numbers. Send the invitations 3 to 4 weeks before the party.' },
      { q: 'What if guests don’t RSVP by the deadline?', a: 'Contact them personally the day after the deadline, with a text, call or email. Most people simply forgot. Planning the deadline a week before your final count gives you time to do this.' },
      { q: 'Should the RSVP deadline be on a weekend?', a: 'It’s better on a weekday, often a Friday. People remember it more easily, and you can follow up with late guests on the next working day.' },
      { q: 'Can guests RSVP online?', a: 'Yes. With an event page or wedding website on MyGala, guests RSVP from any phone or computer, without an app or an account, and you see every reply and the head count in one place.' },
    ],
    related: ['invitations', 'event-reminder-emails', 'find-your-table', 'event-templates', 'custom-sections', 'password-protection'],
    cta: { title: 'Collect every RSVP in one place', text: 'Send invitations with an RSVP button, remind guests automatically and see your head count at a glance. It’s free to start.' },
  },
  {
    slug: 'guest-count-planner',
    path: '/guest-count-planner',
    seo: {
      title: 'Guest Count Planner: How Many Guests Will Actually Come?',
      description:
        'Free guest count planner: see how many invited guests will likely come, whether they fit your venue, and how many tables and meals you need.',
      keywords: ['guest count calculator', 'how many wedding guests will come', 'wedding guest list calculator', 'wedding attendance rate', 'how many people to invite to a wedding', 'what percentage of wedding guests attend', 'guest list planner'],
    },
    eyebrow: 'Guest list',
    title: 'Guest count planner',
    lead:
      'Not everyone you invite will come, and how many say yes depends on who they are and how far they travel. Enter how many people you’ll invite from each group, and the planner estimates how many will be there, checks it against your venue and works out tables and catering. Then read on for how to build your guest list.',
    summary: 'See how many invited guests will likely come, whether they fit your venue, and how many tables and how much catering you need.',
    cardImage: '/images/guides/free-tools/guest-count-planner.jpg',
    cardAlt: 'The MyGala guest count planner estimating how many of the invited guests will come, with a venue capacity meter',
    app: {
      name: 'Guest count planner',
      description: 'Enter how many people are invited from each group (family, friends, coworkers, plus-ones, children) and how far they travel, and get the expected number of guests with a likely range, room left at the venue, tables needed and the catering cost.',
      category: 'UtilitiesApplication',
    },
    published: '2026-11-07',
    readMinutes: 6,
    sections: [
      {
        heading: 'Guest count planner',
        blocks: [
          { type: 'tool', tool: 'guests' },
          { type: 'note', text: 'Plan for the high end of the range. If more people come than expected, you’ll still have a seat and a meal for everyone.' },
        ],
      },
      {
        heading: 'What percentage of guests actually come?',
        blocks: [
          { type: 'p', text: 'For a local wedding, **about 75 to 85% of the people you invite** usually say yes. The number varies a lot by group, which is why the planner asks for each one:' },
          {
            type: 'list',
            items: [
              '**Immediate family: about 95%.** They’ll be there.',
              '**Close friends: about 90%.**',
              '**Extended family: about 80%.**',
              '**Other friends: about 75%.**',
              '**Your parents’ friends: about 70%.**',
              '**Coworkers: about 60%.**',
            ],
          },
          { type: 'h3', text: 'Travel changes everything' },
          { type: 'p', text: 'When guests have to fly or book a hotel, fewer can come. With about half your guests travelling, expect around 10% fewer yeses; for a destination wedding, often only 50 to 70% attend. Immediate family is the exception, because they come almost whatever the distance.' },
          { type: 'p', text: 'Dates matter too. Holiday weekends, the middle of winter and short notice all lower the numbers, while a Saturday in summer with plenty of notice raises them.' },
        ],
      },
      {
        heading: 'How to build your guest list',
        blocks: [
          {
            type: 'list',
            items: [
              '**Start with your number.** Your budget and your venue set a limit. Divide your budget by your cost per guest, and check the venue’s capacity. The [wedding budget calculator](/wedding-budget-calculator) shows your cost per guest.',
              '**Write everyone down first,** then sort them into groups: must-invite, would like to invite, and nice to have.',
              '**Split the list fairly.** A common way is half for the couple and a quarter for each family, or a third each.',
              '**Set rules and keep them.** For example: no coworkers you don’t see outside work, plus-ones only for guests in a relationship, or no children except family. Rules make hard conversations easier.',
              '**Use an A-list and a B-list.** Send the B-list invitations as no’s come in, at least 6 weeks before the wedding so it doesn’t look like an afterthought.',
            ],
          },
          { type: 'note', text: 'Count each person, not each invitation. A family of four is four guests, four meals and four chairs.' },
        ],
      },
      {
        heading: 'Tables, chairs and catering',
        blocks: [
          { type: 'p', text: 'Round tables usually seat 8 or 10. The planner divides your likely high end by the table size, so you don’t run out of seats. Remember the extra tables: a head or sweetheart table, a kids’ table and a table for vendors’ meals if your contract includes them.' },
          { type: 'p', text: 'Caterers charge for the final count you give them, even if fewer people come. That’s why a firm [RSVP deadline](/rsvp-deadline-calculator) matters: it turns your estimate into a real number before the final count is due.' },
          { type: 'try', text: 'Track your guest list and RSVPs for free' },
        ],
      },
      MORE_TOOLS('/guest-count-planner'),
    ],
    faqs: [
      { q: 'What percentage of invited wedding guests attend?', a: 'For a local wedding, usually about 75 to 85%. Family and close friends come more often than coworkers and distant acquaintances, and fewer people come when they have to travel. For a destination wedding, 50 to 70% is common.' },
      { q: 'How many people should I invite to get 100 guests?', a: 'For a local wedding, about 120 to 130 invitations. For a destination wedding, closer to 150. The planner on this page gives you a more precise number based on who you invite.' },
      { q: 'Should I plan for everyone I invite?', a: 'Plan your venue for the high end of the likely range, not for everyone. If your venue can only fit the number you invite, it’s safest to invite no more than it holds.' },
      { q: 'Do plus-ones and children count as guests?', a: 'Yes. Count every person who will need a seat and a meal. Children may get a cheaper meal, but they still need a chair.' },
      { q: 'How many guests usually don’t RSVP?', a: 'About 10 to 20% miss the deadline. Most of them will answer when you follow up with a text or a call.' },
      { q: 'How can I keep track of who’s coming?', a: 'Collect RSVPs online. On MyGala, guests reply on your event page or wedding website, and you see every answer, the number of people in each party and the total head count in one place.' },
    ],
    related: ['invitations', 'find-your-table', 'event-reminder-emails', 'event-templates', 'password-protection', 'guest-photo-qr-code'],
    cta: { title: 'Turn your guest list into replies', text: 'Send invitations, collect RSVPs with the number in each party and see your real head count. It’s free to start.' },
  },
  {
    slug: 'wedding-colour-palette',
    path: '/wedding-colour-palette',
    seo: {
      title: 'Wedding Colour Palette Generator and Guide',
      description:
        'Build your wedding colour palette: pick one of 20 styles and a colour you love, and get matching colours. Plus, how many colours to use and which ones cost more.',
      keywords: ['wedding colour palette', 'wedding color palette', 'wedding color palette generator', 'wedding colours', 'how to choose wedding colors', 'wedding color schemes', 'how many wedding colors'],
    },
    eyebrow: 'Wedding colours',
    title: 'How to choose your wedding colour palette',
    lead:
      'Not sure where to begin? Answer three quick questions, pick a style and one colour you love, and the generator below builds the rest of your palette. Then read on for what to think about first, how many colours to use and which ones cost more.',
    summary: 'A palette generator with 20 wedding styles, plus what to consider, how many colours to use and which ones cost more.',
    cardImage: '/images/guides/wedding-colour-palette/palette-generator.jpg',
    cardAlt: 'A wedding colour palette in dusty rose, peach and sage shown on an invitation for Emma and Liam and on five bridesmaid dresses',
    app: {
      name: 'Wedding colour palette generator',
      description: 'Pick a wedding style and a main colour, and get a matching palette: a second colour, an accent, greenery, a neutral and a metal, previewed on an invitation and bridesmaid dresses.',
    },
    published: '2026-10-26',
    readMinutes: 9,
    sections: [
      {
        heading: 'Wedding colour palette generator',
        blocks: [
          { type: 'palette-tool' },
          { type: 'note', text: 'Copy the link to your palette and send it to your partner, your wedding party or your florist. It opens with your exact colours.' },
        ],
      },
      {
        heading: 'Before you choose: 8 things to consider',
        blocks: [
          { type: 'p', text: 'Your colours will show up in your flowers, your wedding party, your invitations and every photo, so it’s worth a little thought first. Start with the things you can’t change, then add what you love.' },
          { type: 'h3', text: '1. Your venue' },
          { type: 'p', text: 'Your venue already has colours: the carpet, walls, chairs, curtains and the view. Look at photos of other weddings there and build around what you can’t change. A ballroom with a patterned red carpet will fight a pastel palette, while a garden or a white tent goes with almost anything.' },
          { type: 'h3', text: '2. The season' },
          { type: 'p', text: 'Each season suggests its own colours: pastels in spring, brights and blues in summer, warm oranges and burgundy in fall, deep tones, silver and evergreen in winter. You can go against the season, but flowers that are in season in your colours are easier to find and usually cost less.' },
          { type: 'h3', text: '3. The time of day and the light' },
          { type: 'p', text: 'Daylight shows colours as they are. In the evening, under warm lights and candles, blues and purples look darker and greys can look muddy, while warm colours glow. If most of your wedding happens after dark, look at your colours under warm light before you decide.' },
          { type: 'h3', text: '4. The feel you want' },
          { type: 'p', text: 'Soft, muted colours feel romantic and relaxed. Deep colours feel formal and dramatic. Bright colours feel fun. Decide on the mood first, and the colours become easier to choose.' },
          { type: 'h3', text: '5. Your wedding party' },
          { type: 'p', text: 'Your wedding party will wear your colours in almost every photo. Mid-tones like dusty blue, sage, mauve and dusty rose suit most skin tones, while very pale shades and neon brights suit fewer people. Many bridesmaid dress brands offer the same colours across all their styles, so check that your shade exists before you fall in love with it.' },
          { type: 'h3', text: '6. How it will look in photos' },
          { type: 'p', text: 'Your photos last the longest. Very pale palettes can disappear in bright sun, neon colours can look harsh, and very dark ones lose detail at night. Mid-tones with one deeper colour photograph well almost anywhere. Trendy colours can date your photos faster than classic ones.' },
          { type: 'h3', text: '7. Your budget' },
          { type: 'p', text: 'Some colours take more effort to get right, especially in flowers and rentals. See [which colours cost more](#colours-and-budget) below.' },
          { type: 'h3', text: '8. What it means to you' },
          { type: 'p', text: 'Your colours can tell a story: the flowers from your first date, the place you got engaged, your heritage or your home team. Colours also carry meaning in many cultures. Red is lucky at Chinese and Indian weddings, for example, while white is a colour of mourning in some traditions. If your families come from different backgrounds, it’s worth asking.' },
        ],
      },
      {
        heading: 'How many colours should a wedding palette have?',
        blocks: [
          { type: 'p', text: '**Three to five.** Most wedding palettes have:' },
          {
            type: 'list',
            items: [
              '**One or two main colours,** the ones guests see the most: the wedding party, the flowers, the invitations.',
              '**One accent,** used in small touches: ribbons, boutonnières, the cake, signage.',
              '**A neutral,** like ivory, white, cream or grey, for linens, paper and backdrops.',
            ],
          },
          { type: 'p', text: 'Greenery and metals like gold, brass or silver don’t usually count as colours. They go with everything and tie the palette together.' },
          { type: 'h3', text: 'The 60-30-10 rule' },
          { type: 'p', text: 'Designers often split a room into about 60% of one colour, 30% of a second and 10% of an accent. At a wedding, that usually means mostly neutral linens and paper, your main colour in the flowers and the wedding party, and your accent in the details. The bar under your palette in the generator shows the same idea.' },
          { type: 'p', text: 'Two colours can look simple and elegant. More than five usually looks busy, unless that’s the point, like a wildflower or rainbow wedding.' },
        ],
      },
      {
        heading: 'Which wedding colours cost more (and which cost less)?',
        id: 'colours-and-budget',
        blocks: [
          { type: 'p', text: 'No colour is expensive on its own, but some need more specialty items, or more searching, to get right. These are the places where your colours affect your budget the most.' },
          { type: 'h3', text: 'Flowers' },
          { type: 'p', text: 'White, ivory and blush flowers are the easiest to find all year, and greenery fills a lot of space for little money. True blue flowers are rare (delphinium, hydrangea and cornflower are the main ones), so blue palettes often bring in the blue with ribbons and linens instead. Very dark blooms, like deep burgundy or near-black, are limited and often cost more, and so do dyed or painted flowers. Ask your florist which flowers in your colours will be in season on your date: local, in-season flowers almost always cost less than imported ones.' },
          { type: 'h3', text: 'Linens and rentals' },
          { type: 'p', text: 'Rental companies stock white, ivory and black in large quantities, so they’re usually the cheapest. Specialty colours, velvet, sequins and prints are rarer and often cost more to rent. A common trick: keep the tablecloths neutral and add your colours with napkins and runners.' },
          { type: 'h3', text: 'Invitations and stationery' },
          { type: 'p', text: 'Printing in colour costs about the same as printing in black, but metallic foil, letterpress, coloured envelopes and coloured ink add to the cost of every piece. A digital [invitation](/features/invitations) and a wedding website show your full palette at no extra cost, so you can save the foil for a few printed pieces.' },
          { type: 'h3', text: 'Wedding party attire' },
          { type: 'p', text: 'Dresses in a brand’s standard colours cost the least. Custom dyes, or matching one exact shade across different brands, cost more and take longer. Asking your wedding party to wear any dress in your colour family (any shade of green, for example) is easier on their budgets and looks lovely in photos.' },
          { type: 'h3', text: 'The cake' },
          { type: 'p', text: 'Coloured icing, hand-painted details and sugar flowers add hours of work. A white or neutral cake decorated with a few flowers in your colours is usually the budget-friendly choice.' },
          { type: 'note', text: '**The cheapest colours are the ones your venue already has.** Green gardens, dark wood, white walls or a lake view are free décor: build your palette around them and you’ll need less of everything else.' },
        ],
      },
      {
        heading: 'How to use your palette',
        blocks: [
          { type: 'p', text: 'Once you have your palette, here’s where your colours will show up:' },
          {
            type: 'list',
            items: [
              'Save the dates, invitations and your wedding website',
              'Wedding party attire, ties and pocket squares',
              'Flowers and greenery',
              'Linens, napkins and table runners',
              'The cake and the dessert table',
              'Signs, menus and place cards',
              'Candles and lighting',
            ],
          },
          { type: 'h3', text: 'Share the same colour codes' },
          { type: 'p', text: 'Every colour in the generator has a six-character code, like #C99A93. Send the codes to your florist, stationer and planner along with a picture of your palette, so everyone works from the same colours.' },
          { type: 'h3', text: 'Look at real swatches' },
          { type: 'p', text: 'Screens show colours differently. Before you order dresses or linens, get fabric swatches and look at them together, in daylight and under warm light.' },
          { type: 'h3', text: 'Coordinate, don’t match' },
          { type: 'p', text: 'Not everything has to be the exact same shade. A few shades of one colour, like blush, dusty rose and mauve, look richer than a perfect match, and they’re much easier to find.' },
          { type: 'h3', text: 'Tell your guests' },
          { type: 'p', text: 'If you’d like guests to wear your colours, or to avoid them, say so next to the dress code on your wedding website. Here’s [how to create a wedding website](/how-to-create-a-wedding-website) in about 20 minutes.' },
        ],
      },
      {
        heading: 'Popular wedding colour palettes by season',
        blocks: [
          {
            type: 'list',
            items: [
              '**Spring:** blush and sage, lilac and butter yellow, dusty blue and peach.',
              '**Summer:** coral and sea blue, cornflower and buttercup, cobalt and lemon.',
              '**Fall:** burnt orange and burgundy, terracotta and dusty pink, forest green and rust.',
              '**Winter:** burgundy and gold, navy and silver, emerald and champagne.',
            ],
          },
          { type: 'p', text: 'Want to see one of these? Pick the matching style in the [generator](#palette-tool) and choose the colour as your main colour.' },
        ],
      },
      {
        heading: 'Your colour palette checklist',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Look at photos of your venue in the season you’re getting married',
              'Pick a style and one main colour you love',
              'Add a second colour, an accent and a neutral',
              'Look at fabric swatches in daylight and under warm light',
              'Ask your florist which flowers in your colours are in season',
              'Share your palette with your partner, wedding party and vendors',
              'Use your colours on your save the dates, invitations and wedding website',
            ],
          },
        ],
      },
      MORE_TOOLS('/wedding-colour-palette'),
    ],
    faqs: [
      { q: 'How many colours should a wedding have?', a: 'Three to five: one or two main colours, an accent and a neutral like ivory or white. Greenery and metals like gold or silver don’t usually count as colours.' },
      { q: 'How do I choose my wedding colours?', a: 'Start with what you can’t change, your venue and the season. Then pick a style and one colour you love, and build around it with a second colour, an accent and a neutral. The generator on this page does that for you.' },
      { q: 'What are the most timeless wedding colours?', a: 'Ivory, white, blush, champagne, greenery and gold have been popular for decades, and navy, burgundy and emerald are classic deeper colours. They suit most venues and seasons and won’t date your photos.' },
      { q: 'When should we choose our wedding colours?', a: 'After you book your venue and set your date, usually 9 to 12 months before the wedding. Choose them before you book your florist or order invitations and dresses.' },
      { q: 'Which wedding colours are the most budget-friendly?', a: 'White, ivory and greenery, plus colours that are in season on your date. Rental linens in white, ivory and black are the most common and usually the cheapest, and digital invitations show any colour at no extra cost.' },
      { q: 'Can guests wear our wedding colours?', a: 'Some couples love it, and others prefer guests to avoid them so the wedding party stands out. Either way, let guests know with your dress code on your wedding website.' },
    ],
    related: ['invitations', 'event-templates', 'custom-sections', 'guest-photo-qr-code', 'event-reminder-emails', 'custom-domain'],
    cta: { title: 'Bring your colours to life', text: 'Choose a template for your invitation and wedding website, set its colours to match your palette and share it with your guests. It’s free to start.' },
  },
  {
    slug: 'how-to-create-a-wedding-website',
    path: '/how-to-create-a-wedding-website',
    seo: {
      title: 'How to Create a Wedding Website: A Step-by-Step Guide',
      description:
        'How to create a wedding website in four steps, with screenshots: pick a template, add your date and venue, set up RSVPs and share your link. Free to start on MyGala.',
      keywords: ['how to create a wedding website', 'create a wedding website', 'how to create a wedding website for free', 'wedding website step by step', 'wedding website with RSVP', 'free wedding website'],
    },
    eyebrow: 'Step-by-step guide',
    title: 'How to create a wedding website',
    lead:
      'You can create a wedding website in about 20 minutes. This guide walks through the four steps on MyGala, with a screenshot of each one: pick a template, add your date and venue, set up RSVPs and share your link.',
    summary: 'The four steps, with screenshots: pick a template, add your date and venue, set up RSVPs and share your link.',
    cardImage: '/images/guides/how-to-create-a-wedding-website/step-2-what-guests-see.webp',
    published: '2026-10-25',
    readMinutes: 6,
    sections: [
      {
        blocks: [
          { type: 'p', text: 'We’ll follow one couple, Emma and Liam, as they make their page. Before you start, have your names, your wedding date and the venue’s address handy. Your guest list can come later.' },
        ],
      },
      {
        heading: 'Step 1: Pick a template',
        blocks: [
          { type: 'p', text: 'Every wedding website starts from a template. MyGala has 8 wedding designs, from ivory peonies to a candlelit forest, and each one comes with a [matching invitation](/features/invitations). Every template has the same features, so choose on looks alone. You can switch to another design at any time without losing your details.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-1-choose-a-template.webp', width: 1600, height: 1000, alt: 'The MyGala theme gallery filtered to Weddings, showing The Day, Love and Nature, each with its invitation and website side by side and a Choose button', caption: 'The theme gallery: each wedding design shows its invitation and its website side by side.' },
          { type: 'p', text: 'Next, add your names and the date, and choose your web address. MyGala suggests a few from your names, such as **mygala.ca/emma-and-liam**. As you type, you see your invitation and your website update in the preview.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-1-names-date-address.webp', width: 1600, height: 1000, alt: 'The MyGala setup screen with the event name Emma & Liam, the date June 12, 2027, a choice of page addresses, and live previews of the invitation and website', caption: 'Your names, the date and your web address, with a live preview of your invitation and website.' },
          { type: 'try', occasion: 'wedding', text: 'Pick your template and see your names on it' },
        ],
      },
      {
        heading: 'Step 2: Add your date, venue and directions',
        blocks: [
          { type: 'p', text: 'Your page opens in the editor. Click any text, button or photo on it to change it. A short checklist on the left suggests what to do next, starting with the time and place.' },
          { type: 'p', text: 'Add the start and end time, then the venue’s name and address. Start typing the address and pick it from the list: that also sets the city and country on your banner, and gives guests a **Get directions** link to the map.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-2-date-and-location.webp', width: 1000, height: 1202, narrow: true, alt: 'The Edit the date & location dialog in MyGala with the date June 12, 2027, a 4:00 PM start and 11:00 PM end, and the venue Casa Loma at 1 Austin Terrace, Toronto', caption: 'The date and location editor: the time, the venue and its address.' },
          { type: 'p', text: 'Here’s what guests see on their phone: your names and date on the banner, then the ceremony details with the venue, the address and directions.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-2-what-guests-see.webp', width: 1600, height: 1150, alt: 'Two phones showing Emma and Liam’s wedding website: the banner with their names, date and RSVP button, and the Date & location section for Casa Loma with a Get directions link', caption: 'What guests see: the banner, then the date, venue and directions.' },
          { type: 'note', text: 'Got a ceremony, cocktail hour and dinner? Add each one to your **event program** so guests know when and where to be all day.' },
          { type: 'try', occasion: 'wedding', text: 'Add your venue and see it on your page' },
        ],
      },
      {
        heading: 'Step 3: Set up RSVPs',
        blocks: [
          { type: 'p', text: 'RSVPs are switched on from the start. Guests fill in a short form on your website: their name and email, whether they’re coming, how many people are in their party, and a note for you, which is a handy place for meal requests and allergies.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-3-rsvp-form.webp', width: 1000, height: 1150, narrow: true, alt: 'The RSVP form on a phone, with fields for full name, email, phone, will you attend, number of guests and a note for the couple, and a Send RSVP button', caption: 'The RSVP form guests fill in on your website.' },
          { type: 'p', text: 'Every reply lands on your RSVP page, with the number attending, the number declining and the total head count. You can also:' },
          {
            type: 'list',
            items: [
              '**Get an email** each time someone replies or changes their reply.',
              '**Accept replies only from guests on your guest list,** so a forwarded link can’t add extra guests.',
              '**Export every reply to a spreadsheet** to send final numbers to your caterer.',
            ],
          },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-3-rsvp-replies.webp', width: 1600, height: 1000, alt: 'The MyGala RSVP page showing 5 attending, 1 declining and 10 total guests, with each reply listed by name, status, guest count and note', caption: 'Every reply in one place, with the head count and each guest’s note.' },
          { type: 'note', text: 'Set your RSVP deadline about 3 to 4 weeks before the wedding, so you have time to give final numbers to your caterer and venue. The [RSVP deadline calculator](/rsvp-deadline-calculator) works out the exact date for you.' },
          { type: 'try', occasion: 'wedding', text: 'Turn on RSVPs for your wedding' },
        ],
      },
      {
        heading: 'Step 4: Share your link',
        blocks: [
          { type: 'p', text: 'When your page is ready, click **Share** at the top of the editor. Copy your link, or send it straight to WhatsApp, Facebook, email or a text message. Guests just open the link: they don’t need an app or an account.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-4-share-your-link.webp', width: 1600, height: 1000, alt: 'The MyGala Share menu open over Emma and Liam’s page, with a Copy link button and options for WhatsApp, Facebook, X, LinkedIn, Telegram, Email and Text message', caption: 'The Share menu: copy your link or send it by WhatsApp, email or text.' },
          { type: 'p', text: 'For something more formal, design an [invitation](/features/invitations) that matches your website. Change the wording, fonts and colours, then send it by email, text message or WhatsApp, or print it. A QR code on the invitation takes guests straight to your RSVP form.' },
          { type: 'screenshot', src: '/images/guides/how-to-create-a-wedding-website/step-4-matching-invitation.webp', width: 1600, height: 1000, alt: 'The MyGala invitation designer with Emma and Liam’s details, editable wording, and a preview of the matching invitation with a QR code', caption: 'The invitation designer: an invitation that matches your website, with a QR code for RSVPs.' },
          { type: 'try', occasion: 'wedding', text: 'Create your wedding website and share it today' },
        ],
      },
      {
        heading: 'Before you share it',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Open your page on your phone the way a guest would',
              'Check the date, the times and the venue’s address',
              'Send yourself a test RSVP to make sure it reaches you',
              'Add your welcome message and a banner photo you love',
              'Put the link on your save the dates and invitations',
            ],
          },
          { type: 'note', text: 'Not sure what else to put on your page? See [what to include on a wedding website](/blog/how-to-make-a-wedding-website), from the schedule to the registry and travel details.' },
        ],
      },
    ],
    faqs: [
      { q: 'Can I create a wedding website for free?', a: 'Yes. On MyGala you can create and share a wedding website for free, with every template, RSVPs, the guest list, the countdown, the date and venue details and the schedule. Invitations by email, text and WhatsApp are free too. The registry section is free too. MyGala Live Party, a one-time payment per wedding website, adds extras like the photo slideshow, reminders and your own domain.' },
      { q: 'How long does it take to create a wedding website?', a: 'About 20 minutes for the essentials: pick a template, add your names, date and venue, and turn on RSVPs. You can keep adding details, photos and the schedule as your plans come together.' },
      { q: 'Can I change my template later?', a: 'Yes. You can switch to another design at any time, and your names, date, venue, RSVPs and other details stay as they are.' },
      { q: 'Do guests need an app or an account to RSVP?', a: 'No. Guests open your link in any browser on their phone or computer and fill in the RSVP form. Nothing to download and no account to create.' },
      { q: 'Can guests RSVP for their whole family?', a: 'Yes. The RSVP form asks how many people are in each guest’s party, so one person can reply for everyone, and your RSVP page shows the total head count.' },
    ],
    related: ['event-templates', 'invitations', 'event-reminder-emails', 'guest-photo-qr-code', 'custom-sections', 'custom-domain'],
    cta: { title: 'Create your wedding website', text: 'Pick a template, add your date and venue, turn on RSVPs and share one link with every guest. It’s free to start.' },
  },
  {
    slug: 'wedding-planning-checklist',
    seo: {
      title: 'The Complete Wedding Planning Checklist',
      description:
        'A month-by-month wedding planning checklist, from the first budget conversation 12+ months out to the thank-you notes, with tips to keep it all on track.',
      keywords: ['wedding planning checklist', 'wedding checklist', 'wedding planning timeline', 'how to plan a wedding', 'wedding to-do list', 'month by month wedding checklist'],
    },
    eyebrow: 'Wedding planning',
    title: 'The Complete Wedding Planning Checklist',
    lead:
      'Most weddings take 12 to 18 months to plan, and the couples who enjoy that stretch are usually the ones who break it into small, timed steps. This checklist walks you from the first budget conversation to the thank-you notes, grouped by how far out each task should happen.',
    summary: 'From the first budget conversation to the thank-you notes: every wedding planning task, grouped by how far out it should happen.',
    cardImage: '/images/themes/the-day/arch.jpeg',
    published: '2026-10-15',
    readMinutes: 8,
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Treat the timeline as a guide, not a rulebook. If you’re planning in six months, start at the top anyway and work through the earlier sections quickly. Popular venues and vendors book first, so those come before anything decorative.' },
        ],
      },
      {
        heading: '12+ months before: lay the foundation',
        blocks: [
          { type: 'p', text: 'Every later decision depends on three numbers: your budget, your guest count and your date. Settle those first. The free [wedding budget calculator](/wedding-budget-calculator) splits your budget across every category, and the [guest count planner](/guest-count-planner) estimates how many of the people you invite will come.' },
          {
            type: 'checklist',
            items: [
              'Talk through your vision together: size, style, season, formal or relaxed',
              'Set a total budget and agree who is contributing what',
              'Draft a rough guest list to get a working headcount',
              'Decide whether you’ll use a wedding planner or day-of coordinator',
              'Choose two or three possible dates',
              'Tour venues and book your ceremony and reception spaces',
              'Start a shared spreadsheet or planning tool for budget, guests and vendors',
              'Ask your wedding party',
              'Look into wedding insurance',
            ],
          },
          { type: 'image', src: '/images/themes/the-day/arch.jpeg', alt: 'A floral ceremony arch facing rows of white chairs on a garden lawn' },
          { type: 'p', text: 'Once the venue is signed, your date is real. Everything else books around it.' },
        ],
      },
      {
        heading: '9 to 12 months before: book the big vendors',
        blocks: [
          { type: 'p', text: 'The vendors who can only work one wedding per day fill their calendars first. Secure them now.' },
          {
            type: 'checklist',
            items: [
              'Book your photographer and videographer',
              'Book your caterer, if the venue doesn’t provide one',
              'Book your band or DJ',
              'Start shopping for wedding attire; gowns can take 6 to 9 months to arrive',
              'Choose your wedding colours with our [colour palette generator](/wedding-colour-palette)',
              `Create a [wedding website](${WEDDINGS}) with your date, venue, travel details and FAQs`,
              'Reserve hotel room blocks for out-of-town guests',
              'Book an engagement photo session, if you want one',
              'Send save the dates, especially for destination or holiday weddings',
            ],
          },
          { type: 'note', text: `A [wedding website](${WEDDINGS}) saves you dozens of repeat questions later. Share the link on your save the dates so guests know where to look.` },
        ],
      },
      {
        heading: '6 to 9 months before: shape the look and feel',
        blocks: [
          { type: 'p', text: 'With the major pieces booked, this stretch is about style and guest experience.' },
          {
            type: 'checklist',
            items: [
              'Book your officiant and talk through the ceremony structure',
              'Hire a florist and decide on bouquets, centrepieces and ceremony flowers',
              'Choose wedding party attire and share ordering deadlines',
              `Set up your gift registry and add it to your [website](${WEDDINGS})`,
              'Book hair and makeup artists and schedule trials',
              'Plan the rehearsal dinner and book its venue',
              'Start planning your honeymoon and check passport expiry dates',
              'Book any extras: photo booth, lighting, lawn games, a videographer if not done yet',
            ],
          },
          { type: 'image', src: '/images/themes/love/photo-1.jpeg', alt: 'A bride holding a bouquet of blush and cream roses', caption: 'Bouquets, centrepieces and ceremony flowers are decided in this stretch.' },
        ],
      },
      {
        heading: '3 to 6 months before: lock in the details',
        blocks: [
          { type: 'p', text: 'This is when the smaller, practical pieces fall into place.' },
          {
            type: 'checklist',
            items: [
              'Order invitations and other stationery: programs, menus, place cards',
              'Finalize the guest list and collect mailing addresses',
              'Choose and order wedding rings, allowing time for sizing or engraving',
              'Hold a tasting and order your cake or desserts',
              'Book rentals: tables, chairs, linens, tents, tableware',
              'Arrange transportation for the couple, wedding party and guests if needed',
              'Check marriage licence requirements where you’re marrying, including wait periods and ID',
              'Buy shoes and accessories and schedule your first dress fitting',
              'Choose ceremony readings and start writing vows if you’re writing your own',
            ],
          },
          { type: 'image', src: '/images/themes/the-day/photo-1.jpeg', alt: 'Two wedding rings resting in an open palm', caption: 'Order rings early enough to allow for sizing or engraving.' },
        ],
      },
      {
        heading: '1 to 3 months before: invitations out, plans firm up',
        blocks: [
          { type: 'p', text: 'Invitations usually go out 6 to 8 weeks ahead, with an RSVP deadline about 3 to 4 weeks before the wedding. The [RSVP deadline calculator](/rsvp-deadline-calculator) works out your exact dates.' },
          {
            type: 'checklist',
            items: [
              'Mail invitations and set your RSVP deadline',
              'Draft a day-of timeline with your planner, venue and photographer',
              'Give your photographer a shot list of must-have family groupings',
              'Send your DJ or band your must-play and do-not-play songs',
              'Buy gifts for your wedding party and parents',
              'Have your final hair and makeup trial',
              'Apply for your marriage licence within its valid window',
              'Plan any welcome bags for out-of-town guests',
              'Follow up with guests who haven’t RSVP’d',
            ],
          },
          { type: 'image', src: '/images/themes/nature/rsvp.jpeg', alt: 'A flat lay of wedding shoes, a bow tie, rings and a card reading “Our Wedding” beside cream roses', caption: 'Invitations go out 6 to 8 weeks before the day.' },
        ],
      },
      {
        heading: 'The final weeks: confirm everything',
        blocks: [
          { type: 'p', text: 'The goal now is to hand off as much as possible so you can be present on the day.' },
          { type: 'h3', text: '2 to 4 weeks before' },
          {
            type: 'checklist',
            items: [
              'Give final headcount to your caterer and venue',
              'Create the seating chart and order escort or place cards',
              'Confirm arrival times, addresses and contacts with every vendor',
              'Have your final dress or suit fitting',
              'Break in your wedding shoes',
              'Prepare tip and final-payment envelopes, labelled by vendor',
            ],
          },
          { type: 'h3', text: 'The week of' },
          {
            type: 'checklist',
            items: [
              'Share the day-of timeline with your wedding party and vendors',
              'Assign a point person to handle vendor questions on the day',
              'Pack an emergency kit: safety pins, stain remover, pain relievers, phone charger',
              'Pack for your honeymoon',
              'Attend the rehearsal and rehearsal dinner',
              'Get a good night’s sleep before the big day',
            ],
          },
          { type: 'image', src: '/images/themes/midnight-botanical/wedding_reception.jpg', alt: 'A reception table set with white plates, menus and a centrepiece of white flowers and greenery', caption: 'Final headcount, seating chart and place cards come together in the last weeks.' },
        ],
      },
      {
        heading: 'After the wedding',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Return rentals and borrowed items',
              'Send thank-you notes within about three months',
              'File your signed marriage licence, if your officiant doesn’t',
              'Update your name on ID and accounts, if you’re changing it',
              'Leave reviews for the vendors you loved',
              'Preserve your dress and bouquet, if you’d like to keep them',
            ],
          },
        ],
      },
      {
        heading: 'A few tips to make it easier',
        blocks: [
          { type: 'p', text: '**Keep everything in one place.** A single shared document or planning tool for guests, budget, contracts and deadlines prevents the scramble of searching through emails.' },
          { type: 'p', text: '**Add a 10 to 15 percent buffer to your budget.** Small costs like postage, tips, alterations and last-minute rentals add up fast.' },
          { type: 'p', text: '**Delegate early.** Give trusted friends or family specific jobs, so the day runs without needing you to manage it.' },
          { type: 'image', src: '/images/themes/midnight-botanical/wedding_toast.png', alt: 'A couple and their guests raising glasses of champagne in a toast' },
          { type: 'p', text: 'Most of all, protect a little time for each other. The checklist exists to serve the day, not the other way around.' },
        ],
      },
    ],
    related: ['event-templates', 'invitations', 'event-reminder-emails', 'guest-photo-qr-code', 'livestream', 'custom-domain'],
    cta: { title: 'Put your guest details in one place', text: 'Create a free wedding website for your date, venue, schedule and RSVPs, and share one link with every guest.' },
  },
  {
    slug: 'how-to-make-a-wedding-website',
    seo: {
      title: 'What to Include on a Wedding Website: The Complete Checklist',
      description:
        'What to include on a wedding website: the essentials every guest looks for (date, venue, schedule, RSVP), the extras they’ll thank you for, and a checklist to tick off.',
      keywords: ['what to include on a wedding website', 'what to put on a wedding website', 'wedding website checklist', 'wedding website ideas', 'wedding website sections', 'wedding website templates'],
    },
    eyebrow: 'Wedding websites',
    title: 'What to include on a wedding website',
    lead:
      'A wedding website is the one link your guests come back to from the save the date to the morning after. Here’s everything it should include, so guests never have to text you for the address again.',
    summary: 'The essentials every guest looks for, the extras they’ll thank you for, and a checklist to tick off.',
    cardImage: '/images/themes/love/aisle.jpeg',
    published: '2026-08-20',
    readMinutes: 7,
    sections: [
      {
        heading: 'Why you need a wedding website',
        blocks: [
          { type: 'p', text: 'Paper invitations have room for the date, the venue and an RSVP card. Your guests need much more than that: where to stay, what to wear, when the shuttle leaves, whether kids are invited and where to find the registry. A [wedding website](/events/weddings) puts all of it in one place, and you can update it any time without reprinting anything.' },
          { type: 'p', text: 'It saves you time too. Instead of answering the same questions by text, you send a link. Instead of tracking RSVPs across emails and phone calls, every reply lands in one guest list.' },
          { type: 'note', text: 'Haven’t made yours yet? Our [step-by-step guide to creating a wedding website](/how-to-create-a-wedding-website) walks through it with screenshots, from picking a template to sharing your link.' },
          { type: 'image', src: '/images/themes/love/aisle.jpeg', alt: 'A seaside ceremony aisle lined with chairs and gold flower stands, leading to a floral arch by the ocean', caption: 'Destination or local, guests need the same details in one place.' },
        ],
      },
      {
        heading: 'The essentials every wedding website should include',
        blocks: [
          { type: 'p', text: 'These are the sections guests look for first. Each one is included free on every MyGala [wedding website](/events/weddings).' },
          {
            type: 'list',
            items: [
              '**Your names, date and a welcome message.** The banner is the first thing guests see, so use a photo you love and a line or two about your story.',
              '**A countdown** to the big day, which guests (and you) will check more often than you’d think.',
              '**Ceremony and reception details,** with the time, venue, address and a map with directions.',
              '**The schedule.** An event program for the day, or for the whole weekend from the welcome drinks to the farewell brunch.',
              '**An RSVP form** with guest counts, so one person can reply for their whole party. Replies arrive in your guest list, which you can export to a spreadsheet. You can also import your guest list from a spreadsheet or your contacts.',
              '**A photo gallery** of your engagement photos or favourite moments together.',
              '**Your language.** Show the page in English, French or Spanish with [translations](/features/event-page-translations), so every family can read it.',
            ],
          },
          { type: 'image', src: '/images/themes/nature/photo-1.jpeg', alt: 'An outdoor forest ceremony with draped fabric arch, string lights, candles and wooden chairs', caption: 'Add the venue with a map, so guests can find a ceremony even in the woods.' },
        ],
      },
      {
        heading: 'The extras guests will thank you for',
        blocks: [
          { type: 'p', text: 'These features make the weeks before the wedding, and the day itself, easier for everyone. The first three are free on every page; the others come with MyGala Live Party, a one-time payment per wedding website, or one at a time on their own.' },
          {
            type: 'list',
            items: [
              '**Travel, hotels, dress code and FAQs** in [custom sections](/features/custom-sections) written your way.',
              '**A registry section** that links to any store or registry site, with your own message about gifts.',
              '**[Invitations](/features/invitations)** that match your website, sent by email, text or WhatsApp, with a one-tap RSVP.',
              '**[Reminder emails](/features/event-reminder-emails)** that go out automatically a month, a week or a day before.',
              '**[Guest photo QR codes](/features/guest-photo-qr-code)** for the reception tables, so guests can upload their photos to your page with no app (free for up to 50 photos).',
              '**A [livestream](/features/livestream)** of the ceremony for family who can’t travel, plus song requests for the DJ.',
              '**[Password protection](/features/password-protection),** if you’d like only invited guests to see the page.',
            ],
          },
          { type: 'cta', title: 'Start your wedding website today', text: 'Every template, RSVPs, the schedule and the countdown are free. Add Live Party only when you need it.', button: 'Create your wedding website' },
        ],
      },
      {
        heading: 'A design that matches your wedding',
        blocks: [
          { type: 'p', text: 'The design sets the mood before guests read a word. Choose one that suits your venue and style, from classic ivory florals to a candlelit forest or a breezy beach ceremony. On MyGala every [wedding template](/features/event-templates) includes every feature, so you choose on looks alone, and you can switch designs at any time without losing your details. Still deciding on your colours? Try our [wedding colour palette generator](/wedding-colour-palette).' },
          { type: 'templates', slugs: ['the-day', 'love', 'nature', 'quiet-coastal', 'midnight-botanical', 'vilma'] },
          { type: 'p', text: 'Open any template above for a full live preview of how your page will look to guests.' },
          { type: 'cta', title: 'Create your wedding website', text: 'Pick a template, add your names and date, and your page is ready to share. It’s free to start.', button: 'Create your wedding website' },
        ],
      },
      {
        heading: 'A web address that’s easy to type',
        blocks: [
          { type: 'p', text: 'Your web address is what goes on your save the dates and invitations, so keep it short and easy to type. Every MyGala page gets a free address like **mygala.ca/emma-and-liam**. If you’d like your own, such as emmaandliam.com, you can connect a [custom domain](/features/custom-domain) with Live Party.' },
        ],
      },
      {
        heading: 'Check it, then share the link',
        blocks: [
          { type: 'p', text: 'Before you share, open your page on your phone the way a guest would. Check the date, the times and the addresses, and send a test RSVP to make sure it reaches you.' },
          { type: 'p', text: 'Then share the link everywhere: on your save the dates and invitations, in your group chats and by email. Set your RSVP deadline about 3 to 4 weeks before the wedding so you have time to give final numbers to your caterer.' },
          { type: 'image', src: '/images/themes/midnight-botanical/wedding_venue.jpg', alt: 'A garden ceremony with pink drapes over a wooden arch and white chairs on the lawn' },
        ],
      },
      {
        heading: 'Your wedding website checklist',
        blocks: [
          {
            type: 'checklist',
            items: [
              'Choose a template that matches your wedding',
              'Pick a short web address, or connect your own domain',
              'Add your names, date, banner photo and welcome message',
              'Add the ceremony and reception details with the map',
              'Add the schedule for the day or the weekend',
              'Turn on RSVPs and import your guest list',
              'Add travel, hotel, dress code and registry details',
              'Choose your page’s language',
              'Preview it on your phone and send a test RSVP',
              'Share the link on your save the dates and invitations',
            ],
          },
          { type: 'note', text: 'Planning the rest of the wedding too? Our [complete wedding planning checklist](/blog/wedding-planning-checklist) covers every task from 12 months out to the thank-you notes.' },
        ],
      },
    ],
    faqs: [
      { q: 'How much does a wedding website cost?', a: 'A MyGala wedding website is free to create and share, with every template, RSVPs, the guest list, the countdown, event details and the schedule. Invitations by email, text and WhatsApp are free too. MyGala Live Party is a one-time payment per wedding website (not a subscription) that adds features like the photo slideshow, reminders, livestream, a custom domain and room for up to 500 guest photos (free pages get 50).' },
      { q: 'What should the first section of a wedding website say?', a: 'Your names, the date and the city, with a photo you love and a line or two of welcome. Guests should see at a glance whose wedding it is and when, with an RSVP button close by.' },
      { q: 'When should our wedding website go live?', a: 'Ideally before your save the dates go out, about 8 to 12 months before the wedding, so you can put the link on them. Start with the date and location, and add the rest as you book it.' },
      { q: 'Can we keep our wedding website after the wedding?', a: 'Yes. Your page stays online as a keepsake after the wedding.' },
    ],
    related: ['event-templates', 'invitations', 'guest-photo-qr-code', 'event-reminder-emails', 'custom-sections', 'custom-domain'],
    cta: { title: 'Create your wedding website', text: 'Pick a wedding template, add your details and share one link with every guest. It’s free to start.' },
  },
];

// Only the posts that live under /blog/[slug].
export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug && !p.path);
}

export function postPath(post: BlogPost): string {
  return post.path ?? `/blog/${post.slug}`;
}

// "October 15, 2026" — parsed as a calendar date so no time zone shifts it.
export function formatPostDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

// Markup removed: "[text](/path)" becomes "text", "**bold**" becomes "bold".
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
}

// Every word of an article, for the site search.
export function postText(post: BlogPost): string[] {
  return post.sections.flatMap((s) => [
    s.heading ?? '',
    ...s.blocks.flatMap((b) => {
      switch (b.type) {
        case 'p': case 'h3': case 'note': return [plainText(b.text)];
        case 'list': case 'checklist': return b.items.map(plainText);
        case 'image': return [b.alt, b.caption ?? ''];
        case 'screenshot': return [b.alt, b.caption];
        case 'cta': return [b.title, b.text];
        default: return [];
      }
    }),
  ]);
}
