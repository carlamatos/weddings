import SectionOrder from './SectionOrder';
import { Sec } from './section-layout';
import type { ThemeProps, ThemePreviewProps } from './types';
import { heroEyebrowDefault } from './hero-eyebrow';
import type { Translations } from '@/app/lib/translations';
import { GalleryGrid } from './GallerySection';
import { GuestPhotoSection } from './GuestPhotoSection';
import { SongRequestSection } from './SongRequestSection';
import RsvpForm from './RsvpForm';
import { Reveal } from './Reveal';
import { PreviewTopBar } from './PreviewTopBar';
import { Countdown } from './Countdown';
import { getTranslations, pickByLanguage } from '@/app/lib/translations';
import { eventWhen } from './event-when';
import ShareSection from './ShareSection';
import { SectionText } from './section-text';
import { CustomSectionContent, SponsorGrid } from './PlusSections';
import { LivestreamContent } from './LivestreamSection';
import PotluckForm from './PotluckForm';
import GiftExchangeSection from './GiftExchangeSection';
import { groupEventProgramByDate, formatProgramDate, formatProgramTime } from './event-program-utils';
import type { GalleryImage } from '@/app/lib/definitions';
import { heroTextStyle } from './hero-style';
import HeroButton from './HeroButton';
import PreviewFont from './PreviewFont';
import { MADE_WITH_MYGALA_URL } from './made-with-mygala';

// ─────────────────────────────────────────────────────────
// Champagne — an ivory, champagne-gold and blush wedding theme with the
// Sprinkles layout: the banner holds the couple on the left, set like a
// formal invitation (their names, the date between gold rules, the time and
// place) and the RSVP card on the right, like a letterpress invitation, so
// guests can reply without scrolling. Then where & when with the map, the
// gallery, and the rest. Fine gold rules and frames, a drift of gold dust,
// letterpress cards.
// ─────────────────────────────────────────────────────────

// Ivory and blush moments from the other wedding themes.
const GALLERY_PATHS = [
  '/images/themes/the-day/photo-1.jpeg', '/images/themes/love/photo-1.jpeg', '/images/themes/the-day/photo-2.jpeg', '/images/themes/the-day/photo-4.jpeg',
  '/images/themes/love/photo-5.jpeg', '/images/themes/the-day/photo-6.jpeg', '/images/themes/love/photo-6.jpeg', '/images/themes/the-day/photo-3.jpeg',
];
// The banner's faded backdrop: rings, satin ribbon and baby's breath.
const HERO_BACKDROP = '/images/themes/the-day/photo-6.jpeg';

const DEFAULT_GALLERY_IMAGES: GalleryImage[] = GALLERY_PATHS.map((image_path, i) => ({
  id: `cp-default-${i + 1}`,
  user_page_id: 0,
  image_path,
  image_name: '',
  image_type: 'image/jpeg',
  created_at: '',
}));

// Ivory paper and linen, champagne, three golds, blush and rose, a soft charcoal ink.
const IVORY = '#FBF7F0';
const LINEN = '#F4EDE2';
const CHAMPAGNE = '#EADDC8';
const GOLD_LIGHT = '#DCC495';
const GOLD = '#B8955A';
const GOLD_DEEP = '#8A6A35';
const BLUSH = '#EFD6CE';
const ROSE = '#C48A80';
const INK = '#2B2A30';
const INK_DEEP = '#211F25';

// ─── words ───────────────────────────────────────────────
// The wedding words come from translations.ts; these few are the theme's own.
type Words = { when: string; where: string; online: string; seeDetails: string; joinUs: string };
const WORDS: { en: Words; fr: Words; es: Words } = {
  en: { when: 'When', where: 'Where', online: 'Online', seeDetails: 'Where & when', joinUs: 'Join us' },
  fr: { when: 'Quand', where: 'Où', online: 'En ligne', seeDetails: 'Où et quand', joinUs: 'Rejoignez-nous' },
  es: { when: 'Cuándo', where: 'Dónde', online: 'En línea', seeDetails: 'Dónde y cuándo', joinUs: 'Acompáñanos' },
};

// ─── decorations ─────────────────────────────────────────

// The section rule: a gold hairline with a small diamond and two dots.
function Flourish({ light }: { light?: boolean }) {
  return (
    <svg className={`cp-flourish${light ? ' light' : ''}`} viewBox="0 0 200 16" aria-hidden="true">
      <path d="M0 8 H82 M118 8 H200" />
      <path d="M100 1 L107 8 L100 15 L93 8 Z" className="fill" />
      <circle cx="88" cy="8" r="1.6" className="fill" /><circle cx="112" cy="8" r="1.6" className="fill" />
    </svg>
  );
}

// A slow drift of gold dust: tiny sparks twinkling as they rise.
const DUST: Array<[left: number, top: number, size: number, delay: number, dur: number]> = [
  [6, 70, 3, 0, 9], [14, 30, 2, -3, 11], [22, 84, 4, -6, 10], [31, 12, 2, -2, 12], [44, 64, 3, -8, 9],
  [57, 22, 2, -5, 11], [66, 80, 3, -1, 10], [74, 40, 2, -7, 12], [83, 14, 4, -4, 9], [91, 62, 2, -9, 11], [96, 28, 3, -2, 10],
];
function GoldDust() {
  return (
    <div className="cp-dust" aria-hidden="true">
      {DUST.map(([l, t, s, d, dur], i) => <i key={i} style={{ left: `${l}%`, top: `${t}%`, width: s, height: s, animationDelay: `${d}s`, animationDuration: `${dur}s` }} />)}
    </div>
  );
}

// The couple's names, the "&" set in a gold script.
function Names({ heading }: { heading: string }) {
  const m = heading.match(/^([\s\S]*?)\s+(&|\+)\s+([\s\S]*)$/);
  if (!m) return <>{heading}</>;
  return <>{m[1]} <span className="amp">&amp;</span> {m[3]}</>;
}

// ─── the date, set between gold rules ────────────────────
//   SATURDAY
//  ─── 25 ───
// SEPTEMBER 2027
type DateParts = { weekday: string; day: string; monthYear: string };
function dateParts(eventDate: string | undefined, locale: string): DateParts | null {
  if (!eventDate || !/^\d{4}-\d{2}-\d{2}/.test(eventDate)) return null;
  const d = new Date(eventDate.slice(0, 10) + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return null;
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, o).format(d);
  return { weekday: fmt({ weekday: 'long' }), day: fmt({ day: 'numeric' }), monthYear: `${fmt({ month: 'long' })} ${fmt({ year: 'numeric' })}` };
}

// ─── dashboard card preview ──────────────────────────────

export function HeroPreview({ heading, eventDate, city, country }: ThemePreviewProps) {
  const loc = [city, country].filter(Boolean).join(', ');
  const parts = dateParts(eventDate, 'en-US');
  return (
    <div style={{ position: 'relative', width: '100%', height: 280, background: `radial-gradient(ellipse 60% 70% at 15% 20%, rgba(239,214,206,0.55), transparent 70%), ${IVORY}`, overflow: 'hidden', display: 'grid', gridTemplateColumns: '57% 43%', alignItems: 'center', fontFamily: "'Josefin Sans', system-ui, sans-serif" }}>
      <PreviewFont href="https://fonts.googleapis.com/css2?family=Italiana&family=Mrs+Saint+Delafield&display=swap" />
      <div style={{ position: 'absolute', inset: 8, border: `1px solid ${GOLD_LIGHT}`, pointerEvents: 'none' }} />
      <div style={{ padding: '0 8px 0 18px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 8 }}>
        <div style={{ fontSize: 7, letterSpacing: 2.5, textTransform: 'uppercase', color: GOLD_DEEP }}>Together with their families</div>
        <h2 style={{ margin: 0, fontFamily: "'Italiana', Georgia, serif", fontWeight: 400, fontSize: 'clamp(20px, 3vw, 27px)', lineHeight: 1.05, color: INK }}>{heading || 'Champagne'}</h2>
        {parts && (
          <div style={{ textAlign: 'center', color: INK }}>
            <div style={{ fontSize: 7, letterSpacing: 2, textTransform: 'uppercase' }}>{parts.weekday}</div>
            <div style={{ fontFamily: "'Italiana', serif", fontSize: 26, lineHeight: 1, color: GOLD_DEEP, borderTop: `1px solid ${GOLD}`, borderBottom: `1px solid ${GOLD}`, margin: '3px 0', padding: '1px 8px' }}>{parts.day}</div>
            <div style={{ fontSize: 7, letterSpacing: 2, textTransform: 'uppercase' }}>{parts.monthYear}</div>
          </div>
        )}
        {loc && <p style={{ margin: 0, fontSize: 8, letterSpacing: 2, textTransform: 'uppercase', color: GOLD_DEEP }}>{loc}</p>}
      </div>
      <div style={{ padding: '0 18px 0 4px' }}>
        <div style={{ position: 'relative', background: '#FFFDF9', border: `1px solid ${GOLD_LIGHT}`, boxShadow: '0 14px 26px -16px rgba(43,42,48,0.45)', padding: '16px 12px 12px', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Mrs Saint Delafield', cursive", fontSize: 20, color: GOLD_DEEP, lineHeight: 1 }}>Kindly respond</div>
          <div style={{ fontFamily: "'Italiana', serif", fontSize: 15, letterSpacing: 3, color: INK, margin: '2px 0 8px' }}>RSVP</div>
          {[0, 1].map((i) => <div key={i} style={{ height: 11, borderBottom: `1px solid ${CHAMPAGNE}`, marginBottom: 6 }} />)}
          <div style={{ height: 15, background: INK, marginTop: 4 }} />
        </div>
      </div>
    </div>
  );
}

// ─── styles ──────────────────────────────────────────────

// A fine paper grain (static), laid under the ivory.
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 .05 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>").replace('%2523', '%23')}")`;

const css = `
  .cp {
    --cp-ivory: ${IVORY}; --cp-linen: ${LINEN}; --cp-champagne: ${CHAMPAGNE};
    --cp-gold-light: ${GOLD_LIGHT}; --cp-gold: ${GOLD}; --cp-gold-deep: ${GOLD_DEEP};
    --cp-blush: ${BLUSH}; --cp-rose: ${ROSE}; --cp-ink: ${INK}; --cp-ink-deep: ${INK_DEEP};
    --cp-ink-soft: rgba(43,42,48,0.74);
    --cp-font-display: 'Italiana', 'Bodoni Moda', Didot, Georgia, serif;
    --cp-font-script: 'Mrs Saint Delafield', 'Pinyon Script', cursive;
    --cp-font-sans: 'Josefin Sans', 'Jost', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --cp-ease: cubic-bezier(0.22, 0.61, 0.36, 1);
  }
  .cp * { box-sizing: border-box; }
  .cp { margin: 0; background: ${GRAIN}, var(--cp-ivory); color: var(--cp-ink); font-family: var(--cp-font-sans); font-size: 16px; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
  .cp img { max-width: 100%; }

  /* ─ motion: gold dust twinkling up, a slow shimmer on gold ─ */
  @keyframes cp-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
  @keyframes cp-fade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes cp-rise { 0% { opacity: 0; transform: translateY(0) scale(.6); } 20% { opacity: 1; } 80% { opacity: .9; } 100% { opacity: 0; transform: translateY(-60px) scale(1); } }
  @keyframes cp-shimmer { 0% { background-position: -150% 0; } 60%, 100% { background-position: 250% 0; } }
  @keyframes cp-settle { from { transform: scale(1.08); } to { transform: scale(1); } }


  .cp .cp-dust { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .cp .cp-dust i { position: absolute; border-radius: 50%; background: radial-gradient(circle, #FFF6DD, ${GOLD_LIGHT} 55%, rgba(220,196,149,0) 75%); box-shadow: 0 0 6px rgba(220,196,149,0.8); opacity: 0; animation: cp-rise 10s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .cp *, .cp *::before, .cp *::after { animation: none !important; transition: none !important; }
        .cp .cp-dust { display: none; }
  }

  /* ─ type ─ */
  .cp .eyebrow { font-family: var(--cp-font-sans); font-size: 12px; font-weight: 400; letter-spacing: 5px; text-transform: uppercase; color: var(--cp-gold-deep); margin: 0 0 10px; line-height: 1.6; }
  .cp .eyebrow.on-dark { color: var(--cp-gold-light); }
  .cp .section-title { font-family: var(--cp-font-display); font-weight: 400; font-size: clamp(42px, 5.4vw, 70px); color: var(--cp-ink); margin: 0 0 18px; line-height: 1.08; letter-spacing: 1px; }
  .cp .section-title.on-dark { color: var(--cp-ivory); }
  .cp .cp-flourish { display: block; width: 200px; height: 16px; margin: 0 auto 40px; overflow: visible; }
  .cp .cp-flourish path { fill: none; stroke: var(--cp-gold); stroke-width: 1; }
  .cp .cp-flourish .fill { fill: var(--cp-gold); stroke: none; }
  .cp .cp-flourish.light path { stroke: var(--cp-gold-light); }
  .cp .cp-flourish.light .fill { fill: var(--cp-gold-light); }

  /* ─ layout ─ */
  .cp .wrap { max-width: 740px; margin: 0 auto; position: relative; z-index: 2; }
  .cp .wrap-wide { max-width: 1120px; margin: 0 auto; position: relative; z-index: 2; }
  .cp .section { position: relative; padding: 120px 28px; overflow: hidden; }
  .cp .section-center { text-align: center; }
  .cp .bg-ivory { background: ${GRAIN}, var(--cp-ivory); }
  .cp .bg-linen { background: ${GRAIN}, var(--cp-linen); }
  /* like the banner: ivory, a soft blush glow at the top left, champagne at the bottom right */
  .cp .bg-blush { background: ${GRAIN}, radial-gradient(ellipse 45% 55% at 8% 12%, rgba(239,214,206,0.7), transparent 70%), radial-gradient(ellipse 40% 50% at 96% 92%, rgba(234,221,200,0.9), transparent 70%), var(--cp-ivory); }
  /* sand: a deeper shade of the linen, for the countdown, songs and footer;
     gold accents, ink text */
  .cp .bg-sand { background: ${GRAIN}, radial-gradient(ellipse 60% 70% at 25% 0%, rgba(255,253,249,0.6), transparent 70%), linear-gradient(160deg, #EDE3D3 0%, #E6DAC6 100%); color: var(--cp-ink); }
  .cp .bg-sand .eyebrow.on-dark { color: var(--cp-gold-deep); }
  .cp .bg-sand .section-title.on-dark { color: var(--cp-ink); }
  .cp .bg-sand .cp-flourish.light path { stroke: var(--cp-gold); }
  .cp .bg-sand .cp-flourish.light .fill { fill: var(--cp-gold); }
  .cp .bg-sand .btn-outline.on-dark { color: var(--cp-ink); border-color: var(--cp-gold); background: rgba(255,253,249,0.5); }
  .cp .bg-sand .btn-outline.on-dark:hover { background: var(--cp-gold); border-color: var(--cp-gold); color: #fff; }
  /* a fine gold seam where two sections meet */
  .cp .section + .section::before, .cp .section + .rsvp-band::before { content: ''; position: absolute; top: 0; left: 50%; width: min(420px, 60%); transform: translateX(-50%); height: 1px; background: linear-gradient(90deg, transparent, var(--cp-gold-light), transparent); }
  .cp .bg-sand::before { display: none; }
  @media (max-width: 640px) { .cp .section { padding: 88px 20px; } }

  /* ─ letterpress cards: ivory, a fine double gold frame, a soft lift ─ */
  .cp .card { position: relative; background: #FFFDF9; box-shadow: 0 30px 60px -36px rgba(43,42,48,0.45), 0 2px 6px rgba(43,42,48,0.05); }
  .cp .card::before, .cp .card::after { content: ''; position: absolute; pointer-events: none; z-index: 3; }
  .cp .card::before { inset: 10px; border: 1px solid var(--cp-gold-light); }
  .cp .card::after { inset: 14px; border: 1px solid rgba(220,196,149,0.45); }
  .cp .card > * { position: relative; z-index: 4; }

  /* ─ buttons ─ */
  .cp .btn { font-family: var(--cp-font-sans); font-size: 12px; font-weight: 600; letter-spacing: 3.5px; text-transform: uppercase; padding: 17px 32px 15px; border-radius: 0; border: 1px solid var(--cp-ink); background: var(--cp-ink); color: var(--cp-ivory); cursor: pointer; text-decoration: none; display: inline-block; line-height: 1.2; height: auto; position: relative; overflow: hidden; transition: background 0.5s var(--cp-ease), color 0.5s var(--cp-ease), border-color 0.5s var(--cp-ease), transform 0.5s var(--cp-ease); }
  .cp .btn::after { content: ''; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 35%, rgba(255,246,221,0.35) 50%, transparent 65%) no-repeat; background-size: 60% 100%; background-position: -150% 0; pointer-events: none; }
  .cp .btn:hover { background: var(--cp-gold-deep); border-color: var(--cp-gold-deep); transform: translateY(-2px); }
  .cp .btn:hover::after { animation: cp-shimmer 1.2s ease forwards; }
  .cp .btn:disabled { opacity: 0.7; cursor: default; transform: none; }
  .cp .btn-outline { background: transparent; color: var(--cp-ink); border-color: var(--cp-gold); }
  .cp .btn-outline:hover { background: var(--cp-gold); border-color: var(--cp-gold); color: #fff; }
  .cp .btn-outline.on-dark { color: var(--cp-ivory); border-color: var(--cp-gold-light); }
  .cp .btn-outline.on-dark:hover { background: var(--cp-gold-light); color: var(--cp-ink); }

  /* ─ form fields: letterpress lines ─ */
  .cp input, .cp textarea, .cp select { font-family: var(--cp-font-sans); font-size: 16px; padding: 12px 2px 10px; border: none; border-bottom: 1px solid var(--cp-gold-light); border-radius: 0; outline: none; background: transparent; color: var(--cp-ink); width: 100%; display: block; transition: border-color 0.3s ease, background 0.3s ease; }
  .cp textarea { border: 1px solid var(--cp-gold-light); padding: 12px 14px; }
  .cp input:focus, .cp textarea:focus, .cp select:focus { border-color: var(--cp-gold-deep); background: rgba(234,221,200,0.22); }
  .cp input::placeholder, .cp textarea::placeholder { color: rgba(43,42,48,0.38); }
  .cp label.field-label { font-family: var(--cp-font-sans); font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: var(--cp-gold-deep); display: block; margin-bottom: 2px; font-weight: 600; }
  .cp .radio-label, .cp .check-label { display: flex; align-items: center; gap: 10px; font-size: 15px; color: var(--cp-ink); cursor: pointer; }
  .cp .radio-label input, .cp .check-label input { width: 17px; height: 17px; border: none; padding: 0; accent-color: var(--cp-gold-deep); flex-shrink: 0; background: none; }
  .cp .attend-options { display: flex; gap: 10px 24px; margin-top: 8px; flex-wrap: wrap; }
  .cp .check-hint { font-size: 13px; color: var(--cp-ink-soft); margin: 4px 0 0; }
  .cp .rsvp-error { color: #9A3B2C; font-size: 14px; margin: 0; }
  .cp .rsvp-success { text-align: center; padding: 20px 0 6px; }
  .cp .rsvp-headline { font-family: var(--cp-font-script); font-size: 58px; color: var(--cp-gold-deep); margin: 0 0 6px; font-weight: 400; line-height: 1.1; }
  .cp .rsvp-sub { font-size: 15px; color: var(--cp-ink); margin: 0; }
  .cp .rsvp-form { display: flex; flex-direction: column; gap: 18px; }
  .cp .rsvp-form .btn { width: 100% !important; margin-top: 6px; }

  /* ═════ HERO: the couple on the left, the RSVP card on the right ═════ */
  .cp .hero { position: relative; overflow: hidden; padding: 96px 4vw 120px; background: ${GRAIN}, radial-gradient(ellipse 45% 55% at 8% 12%, rgba(239,214,206,0.7), transparent 70%), radial-gradient(ellipse 40% 50% at 96% 92%, rgba(234,221,200,0.9), transparent 70%), var(--cp-ivory); }
  /* the rings photo, faded right back into the ivory: soft at the edges,
     fainter still behind the names and the RSVP card, so the text reads */
  .cp .hero-backdrop { position: absolute; inset: 0; z-index: 0; pointer-events: none; background: url("${HERO_BACKDROP}") center 42% / cover no-repeat; opacity: 0.3; filter: saturate(0.75) brightness(1.06); animation: cp-backdrop 2.4s var(--cp-ease) both; }
  .cp .hero-backdrop::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse 34% 46% at 28% 52%, rgba(251,247,240,0.82), rgba(251,247,240,0) 75%), radial-gradient(ellipse 30% 55% at 73% 50%, rgba(251,247,240,0.7), rgba(251,247,240,0) 75%), linear-gradient(rgba(251,247,240,0.25), rgba(251,247,240,0.25)); }
  @keyframes cp-backdrop { from { opacity: 0; transform: scale(1.04); } to { opacity: 0.3; transform: scale(1); } }
  /* tablets and phones: the banner is tall (the RSVP form is in it), so the
     photo stays behind the names and date at its own size and fades out
     towards the card */
  @media (max-width: 1000px) {
    .cp .hero-backdrop { bottom: auto; height: 720px; background-position: center 55%; -webkit-mask-image: linear-gradient(#000 55%, transparent); mask-image: linear-gradient(#000 55%, transparent); }
    .cp .hero-backdrop::after { background: radial-gradient(ellipse 60% 34% at 50% 34%, rgba(251,247,240,0.78), rgba(251,247,240,0) 80%), linear-gradient(rgba(251,247,240,0.2), rgba(251,247,240,0.2)); }
  }
  @media (max-width: 560px) { .cp .hero-backdrop { height: 640px; background-position: 58% 55%; } }
  @media (prefers-reduced-motion: reduce) { .cp .hero-backdrop { opacity: 0.3; } }
  /* a fine double gold frame inset round the whole banner */
  .cp .hero::before, .cp .hero::after { content: ''; position: absolute; pointer-events: none; z-index: 1; }
  .cp .hero::before { inset: 22px; border: 1px solid var(--cp-gold-light); }
  .cp .hero::after { inset: 27px; border: 1px solid rgba(220,196,149,0.45); }
  .cp .hero-grid { position: relative; z-index: 2; max-width: 1220px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); gap: clamp(36px, 5vw, 84px); align-items: center; }
  .cp .hero.solo .hero-grid { grid-template-columns: minmax(0, 820px); justify-content: center; }

  /* the couple's side, centred like a formal invitation */
  .cp .hero-couple { text-align: center; }
  .cp .hero-couple > * { animation: cp-in 1.3s var(--cp-ease) both; }
  .cp .hero-eyebrow { animation-delay: 0.2s !important; font-family: var(--cp-font-sans); font-size: 12px; letter-spacing: 5px; text-transform: uppercase; color: var(--cp-gold-deep); margin: 0 0 14px; }
  .cp .hero-name { animation-delay: 0.35s !important; font-family: var(--cp-font-display); font-weight: 400; font-size: clamp(44px, 5vw, 80px); line-height: 1.05; letter-spacing: 1px; color: var(--cp-ink); margin: 0 0 22px; overflow-wrap: anywhere; }
  /* the script "&" reaches well outside its letter box: padding gives the gold
     (painted only inside the box) room for the whole glyph, the margins take it back */
  .cp .hero-name .amp { font-family: var(--cp-font-script); font-size: 0.95em; color: var(--cp-gold); padding: 0.18em 0.3em 0.32em 0.36em; margin: -0.18em -0.22em -0.32em -0.26em; display: inline-block; transform: translateY(0.08em); background: linear-gradient(100deg, var(--cp-gold-deep) 0%, var(--cp-gold) 35%, #F3E3BE 50%, var(--cp-gold) 65%, var(--cp-gold-deep) 100%); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; animation: cp-shimmer 6s ease-in-out 2s infinite; }
  .cp .hero-row { animation-delay: 0.55s !important; display: flex; justify-content: center; }
  .cp .hero-couple .cp-flourish { animation-delay: 0.45s !important; margin-bottom: 34px; }


  .cp .hero-facts { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 18px; min-width: 0; }
  .cp .date { display: flex; flex-direction: column; align-items: center; color: var(--cp-ink); }
  .cp .date-weekday, .cp .date-month { font-size: 12px; letter-spacing: 4.5px; text-transform: uppercase; }
  .cp .date-day { display: flex; align-items: center; gap: 16px; margin: 8px 0 6px; font-family: var(--cp-font-display); font-size: clamp(58px, 5.6vw, 78px); line-height: 1; color: var(--cp-gold-deep); }
  .cp .date-day::before, .cp .date-day::after { content: ''; width: 44px; height: 1px; background: var(--cp-gold); }
  .cp .hero-when { font-family: var(--cp-font-sans); font-size: 14px; font-weight: 600; letter-spacing: 3.5px; text-transform: uppercase; line-height: 1.5; color: var(--cp-gold-deep); margin: 0; }
  .cp .hero-when .hero-date, .cp .hero-place .hero-loc { margin: 0; font: inherit; color: inherit; }
  .cp .hero-place { font-size: 12px; letter-spacing: 3.5px; text-transform: uppercase; color: var(--cp-ink-soft); margin: 0; line-height: 1.8; }
  .cp .hero-actions { animation-delay: 0.75s !important; display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-top: 44px; }
  /* the wrapper round the RSVP (or gift exchange) button: a flex box, so the
     button fills it and matches the others' height */
  .cp .hero-actions > span { display: inline-flex; }
  .cp .hero-actions > span > * { flex: 1 1 auto; }
  .cp .hero-actions .only-phone { display: none; }
  /* desktop: the banner's buttons a touch more compact, so they sit on one line */
  @media (min-width: 1001px) {
    .cp .hero-actions { flex-wrap: nowrap; gap: 10px; }
    .cp .hero-actions .btn { font-size: 11px; letter-spacing: 2.6px; padding: 15px 20px 13px; white-space: nowrap; }
  }
  @media (min-width: 1001px) and (max-width: 1120px) {
    .cp .hero-actions .btn { padding: 15px 15px 13px; letter-spacing: 2.2px; }
  }

  /* the RSVP card, like a letterpress invitation */
  .cp .hero-rsvp { position: relative; animation: cp-in 1.4s var(--cp-ease) 0.4s both; }
  .cp .invite { padding: 54px clamp(24px, 3.4vw, 50px) 44px; }
  .cp .invite-head { text-align: center; margin-bottom: 10px; }
  .cp .invite-head .eyebrow { font-family: var(--cp-font-script); text-transform: none; letter-spacing: 0; font-size: 44px; line-height: 1; color: var(--cp-gold-deep); margin: 0; }
  .cp .invite-head .section-title { font-size: clamp(34px, 3.4vw, 46px); letter-spacing: 8px; margin: 2px 0 14px; }
  .cp .invite-head .cp-flourish { margin-bottom: 28px; }

  @media (max-width: 1000px) {
    .cp .hero { padding: 80px 22px 100px; }
    .cp .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 64px; }
    .cp .hero-couple { text-align: center; }
    .cp .hero-row, .cp .hero-actions { justify-content: center; }
    .cp .hero-facts { flex: 0 1 auto; }
    .cp .hero-actions .only-phone { display: inline-flex; }
    .cp .hero-rsvp { max-width: 600px; width: 100%; margin: 0 auto; }
  }
  @media (max-width: 560px) {
    .cp .hero::before { inset: 12px; } .cp .hero::after { inset: 16px; }
    .cp .hero-name { font-size: clamp(40px, 11vw, 54px); }
    .cp .hero-eyebrow { font-size: 11px; letter-spacing: 3px; }
    .cp .hero-row { flex-direction: column; gap: 46px; }
      .cp .invite { padding: 48px 22px 34px; }
  }

  /* ═════ WHERE & WHEN ═════ */
  .cp .details-grid { display: grid; grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr); gap: 52px; align-items: stretch; margin-top: 6px; }
  .cp .details-grid.single { grid-template-columns: minmax(0, 560px); justify-content: center; }
  .cp .details-cards { display: flex; flex-direction: column; gap: 28px; }
  .cp .fact { padding: 46px 40px 42px; text-align: center; }
  .cp .fact-label { font-family: var(--cp-font-script); font-size: 42px; line-height: 1; color: var(--cp-gold-deep); margin: 0 0 12px; }
  .cp .fact-main { font-family: var(--cp-font-display); font-size: 26px; line-height: 1.25; margin: 0 0 6px; color: var(--cp-ink); }
  .cp .fact-sub { font-size: 12.5px; letter-spacing: 2.5px; text-transform: uppercase; color: var(--cp-ink-soft); margin: 0 0 3px; line-height: 1.8; }
  .cp .fact .btn { margin-top: 22px; }
  .cp .map-frame { position: relative; min-height: 420px; border-radius: 999px 999px 3px 3px; overflow: hidden; outline: 1px solid var(--cp-gold); outline-offset: 10px; box-shadow: 0 34px 60px -34px rgba(43,42,48,0.5); }
  .cp .map-frame iframe { position: absolute; inset: 0; border: 0; width: 100%; height: 100%; display: block; filter: sepia(0.18) saturate(0.85); }
  @media (max-width: 820px) { .cp .details-grid { grid-template-columns: minmax(0, 1fr); gap: 60px; } .cp .map-frame { min-height: 0; aspect-ratio: 4 / 5; max-width: 380px; width: 100%; margin: 0 auto; } }
  @media (max-width: 480px) { .cp .fact { padding: 42px 22px 36px; } }

  /* ═════ GALLERY: portraits in fine gold frames ═════ */
  .cp .cp-gallery > div { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 28px !important; }
  .cp .cp-gallery button[style*="zoom-in"] { aspect-ratio: 4 / 5 !important; outline: 1px solid var(--cp-gold-light); outline-offset: 7px; transition: transform 0.8s var(--cp-ease), box-shadow 0.8s var(--cp-ease) !important; }
  .cp .cp-gallery button[style*="zoom-in"]:nth-child(even) { transform: translateY(28px); }
  .cp .cp-gallery button[style*="zoom-in"]:hover { box-shadow: 0 30px 50px -30px rgba(43,42,48,0.55); }
  .cp .cp-gallery button[style*="zoom-in"]:hover img { transform: scale(1.05); }
  .cp .gallery-lightbox { background: rgba(251,247,240,0.97) !important; animation: cp-fade 0.4s ease both; }
  .cp .gallery-lightbox-img { outline: 1px solid var(--cp-gold); outline-offset: 10px; border-radius: 0 !important; }
  .cp .gallery-lightbox-btn { background: var(--cp-ink) !important; color: var(--cp-ivory) !important; border-radius: 0 !important; }
  .cp .gallery-lightbox-count { color: var(--cp-gold-deep) !important; font-family: var(--cp-font-sans) !important; letter-spacing: 3px !important; }
  @media (max-width: 760px) { .cp .cp-gallery > div { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 22px !important; } .cp .cp-gallery { padding-bottom: 28px; } }

  /* ═════ STORY ═════ */
  .cp .story-text { font-family: var(--cp-font-sans); font-size: clamp(17px, 1.6vw, 19px); line-height: 1.95; font-weight: 300; color: var(--cp-ink-soft); margin: 0 auto; max-width: 620px; text-align: left; }
  .cp .story-text::first-letter { font-family: var(--cp-font-display); font-size: 4.2em; float: left; line-height: 0.82; margin: 0.06em 0.12em 0 0; color: var(--cp-gold-deep); }

  /* ═════ COUNTDOWN: sand, gold numbers in ivory arches ═════ */
  .cp .countdown-shell { position: relative; overflow: hidden; padding: 130px 20px; text-align: center; }
  .cp .countdown-wrap { position: relative; z-index: 2; }
  .cp .countdown-heading { font-family: var(--cp-font-display); font-weight: 400; font-size: clamp(42px, 5.4vw, 70px); color: var(--cp-ink); margin: 0 0 50px; line-height: 1.08; letter-spacing: 1px; }
  .cp .countdown-row { display: flex; justify-content: center; gap: clamp(12px, 2.6vw, 30px); }
  .cp .countdown-block { width: clamp(80px, 11vw, 128px); aspect-ratio: 3 / 4; border-radius: 999px 999px 2px 2px; border: 1px solid var(--cp-gold); background: rgba(255,253,249,0.55); display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; transition: border-color 0.6s ease, transform 0.6s var(--cp-ease); }
  .cp .countdown-block::after { content: ''; position: absolute; inset: 5px; border-radius: inherit; border: 1px solid rgba(220,196,149,0.55); }
  .cp .countdown-block:hover { border-color: var(--cp-gold-deep); background: rgba(255,253,249,0.8); transform: translateY(-4px); }
  .cp .countdown-value { font-family: var(--cp-font-display); font-size: clamp(36px, 5vw, 60px); color: var(--cp-gold-deep); line-height: 1; margin-top: 10px; }
  .cp .countdown-label { font-size: 10px; letter-spacing: 3.5px; text-transform: uppercase; color: var(--cp-ink-soft); margin-top: 8px; }
  @media (max-width: 480px) { .cp .countdown-row { gap: 8px; } .cp .countdown-block { width: 72px; } .cp .countdown-value { font-size: 30px; } .cp .countdown-label { font-size: 8px; letter-spacing: 1.5px; } }

  /* ═════ PROGRAM: a gold line, a diamond at each moment ═════ */
  .cp .schedule-day { margin: 0 auto 44px; max-width: 680px; }
  .cp .schedule-day:last-child { margin-bottom: 0; }
  .cp .schedule-day-title { font-family: var(--cp-font-script); font-size: 46px; line-height: 1; color: var(--cp-gold-deep); margin: 0 0 14px; }
  .cp .tl-list { position: relative; }
  .cp .tl-list::before { content: ''; position: absolute; top: 8px; bottom: 8px; left: 50%; width: 1px; background: linear-gradient(to bottom, transparent, var(--cp-gold) 12%, var(--cp-gold) 88%, transparent); }
  .cp .tl-row { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 46px minmax(0, 1fr); align-items: center; padding: 15px 0; }
  .cp .tl-mark { grid-column: 2; display: flex; justify-content: center; }
  .cp .tl-mark span { width: 11px; height: 11px; transform: rotate(45deg); background: var(--cp-ivory); border: 1px solid var(--cp-gold); transition: background 0.5s ease, transform 0.6s var(--cp-ease); }
  .cp .tl-row:hover .tl-mark span { background: var(--cp-gold); transform: rotate(225deg); }
  .cp .tl-time { grid-column: 1; text-align: right; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: var(--cp-gold-deep); margin: 0; }
  .cp .tl-body { grid-column: 3; text-align: left; }
  .cp .tl-body .name { font-family: var(--cp-font-display); font-size: 25px; color: var(--cp-ink); margin: 0; line-height: 1.2; }
  .cp .tl-body .loc { font-size: 13.5px; color: var(--cp-ink-soft); margin: 3px 0 0; }
  @media (max-width: 600px) {
    .cp .tl-list::before { left: 18px; }
    .cp .tl-row { grid-template-columns: 36px minmax(0, 1fr); grid-template-rows: auto auto; row-gap: 3px; }
    .cp .tl-mark { grid-column: 1; grid-row: 1 / span 2; }
    .cp .tl-time, .cp .tl-body { grid-column: 2; text-align: left; }
  }

  /* ═════ forms below the banner (Potluck, Gift exchange), registry ═════ */
  .cp .form-card { max-width: 580px; margin: 0 auto; padding: 62px clamp(22px, 4vw, 48px) 40px; }
  .cp .form-card > .center { text-align: center; }
  .cp .registry-card { max-width: 760px; margin: 0 auto; padding: 70px clamp(24px, 5vw, 64px) 62px; text-align: center; overflow: hidden; }
  .cp .registry-title { font-family: var(--cp-font-display); font-size: clamp(42px, 5vw, 60px); color: var(--cp-ink); margin: 0 0 16px; line-height: 1.1; }
  .cp .registry-description { font-size: 16px; font-weight: 300; color: var(--cp-ink-soft); margin: 0 auto 30px; line-height: 1.9; max-width: 520px; }
  .cp .registry-button { display: inline-block; font-family: var(--cp-font-sans); font-size: 12px; font-weight: 600; letter-spacing: 3.5px; text-transform: uppercase; padding: 17px 32px 15px; background: var(--cp-ink); color: var(--cp-ivory); text-decoration: none; transition: background 0.5s var(--cp-ease), transform 0.5s var(--cp-ease); }
  .cp .registry-button:hover { background: var(--cp-gold-deep); transform: translateY(-2px); }

  /* ═════ SONGS: sand ═════ */
  .cp .song-section .song-list { background: #FFFDF9; color: var(--cp-ink); padding: 6px 26px; max-width: 580px; margin: 0 auto; text-align: left; outline: 1px solid var(--cp-gold-light); outline-offset: 8px; }
  .cp .song-section .song-row { border-bottom: 1px solid var(--cp-champagne); padding: 13px 0; }
  .cp .song-section .song-row:last-child { border-bottom: none; }
  .cp .song-section .song-row .title { font-family: var(--cp-font-display); font-size: 20px; color: var(--cp-ink); }
  .cp .song-section .song-row .artist { color: var(--cp-ink-soft); }
  .cp .song-section input { color: var(--cp-ink); }

  /* ═════ SHARE ═════ */
  .cp .share-wrap { position: relative; overflow: hidden; }
  .cp .share-band { position: relative; z-index: 2; padding: 120px 24px; text-align: center; }
  .cp .share-row { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
  .cp .share-hashtag { font-family: var(--cp-font-display); font-weight: 100; font-size: clamp(32px, 5.6vw, 64px); color: var(--cp-ink); margin: 0 0 32px; line-height: 1.1; overflow-wrap: anywhere; letter-spacing: 1px; }
  .cp .share-band .eyebrow.on-dark { color: var(--cp-gold-deep); }
  .cp .share-band .btn-outline.on-dark { color: var(--cp-ink); border-color: var(--cp-gold-deep); background: rgba(255,253,249,0.6); }
  .cp .share-band .btn-outline.on-dark:hover { background: var(--cp-ink); border-color: var(--cp-ink); color: var(--cp-ivory); }

  /* ═════ FOOTER: sand, a gold rule, a script sign-off ═════ */
  .cp .footer { position: relative; overflow: hidden; padding: 130px 24px 64px; text-align: center; background: ${GRAIN}, radial-gradient(ellipse 60% 70% at 25% 0%, rgba(255,253,249,0.6), transparent 70%), linear-gradient(160deg, #EDE3D3 0%, #E6DAC6 100%); color: var(--cp-ink); }
  .cp .footer > *:not(.cp-dust) { position: relative; z-index: 2; }
  .cp .footer p { font-size: 15px; color: rgba(43,42,48,0.85); margin: 0 0 4px; }
  .cp .footer a { color: var(--cp-gold-deep); text-decoration: none; }
  .cp .footer-signoff { font-family: var(--cp-font-script) !important; font-size: clamp(52px, 7vw, 82px) !important; color: var(--cp-gold-deep) !important; margin: 34px 0 0 !important; line-height: 1.15; }
  .cp .footer-credit { font-size: 11px !important; letter-spacing: 1px; color: rgba(43,42,48,0.55) !important; margin-top: 40px !important; }
`;

export default function Champagne({
  heading,
  description,
  eventDate,
  eventTime,
  eventEndDate,
  eventEndTime,
  location,
  city,
  country,
  streetAddress,
  postalCode,
  formattedAddress,
  placeId,
  url,
  userEmail,
  userPhone,
  mapsKey,
  registryDescription,
  registryButtonText,
  registryButtonLink,
  galleryImages,
  userPageId,
  galleryToken,
  editSlots,
  heroEyebrow,
  venueName,
  language,
  isPaid,
  guestPhotos,
  guestPhotosHasMore,
  guestSongs,
  guestSongsHasMore,
  heroStyle,
  eventProgram,
  showEventProgram,
  showSongRequests,
  showGuestPhotos,
  showRsvp,
  showShare,
  shareHashtag,
  shareUrl,
  sectionText,
  sectionTextPageId,
  customSections,
  sponsors,
  livestream,
  potluck,
  giftExchange,
  isLoggedIn,
  demo,
}: ThemeProps) {
  const t: Translations = getTranslations(language);
  const w = pickByLanguage(WORDS, language);
  const isPreview = !!editSlots;
  // Forms are shown but can't be submitted in the editor or a showcase preview.
  const formsDisabled = isPreview || !!demo;
  const sectionTextCtx = { values: sectionText, pageId: sectionTextPageId };
  const parts = dateParts(eventDate, t.dateLocale);
  const place = [venueName, city].filter(Boolean).join(' · ') || [city, country].filter(Boolean).join(', ');

  const when = eventWhen({ eventDate, eventTime, eventEndDate, eventEndTime }, t.dateLocale);
  const formattedTime = when.time;

  const mapSrc = placeId && mapsKey
    ? `https://www.google.com/maps/embed/v1/place?key=${mapsKey}&q=place_id:${placeId}`
    : formattedAddress && mapsKey
    ? `https://www.google.com/maps/embed/v1/place?key=${mapsKey}&q=${encodeURIComponent(formattedAddress)}`
    : null;

  const mapsUrl = placeId
    ? `https://www.google.com/maps?q=place_id:${placeId}`
    : formattedAddress
    ? `https://www.google.com/maps?q=${encodeURIComponent(formattedAddress)}`
    : null;

  const showVenue = location === 'address';
  const showVirtual = location === 'virtual' && url;
  const rsvpOn = showRsvp !== false;
  const textStyle: React.CSSProperties = { fontFamily: 'var(--cp-font-sans)', fontSize: 17, fontWeight: 300, lineHeight: 1.9, color: 'var(--cp-ink-soft)' };
  const gallery = galleryImages?.length ? galleryImages : demo ? DEFAULT_GALLERY_IMAGES : [];

  // The RSVP card, in the banner (or on its own when the banner is hidden).
  const rsvpCard = rsvpOn ? (
    <div id="rsvp" className="hero-rsvp">
      <div className="card invite">
        <div className="invite-head">
          <SectionText ctx={sectionTextCtx} k="rsvp.eyebrow" className="eyebrow" fallback={t.kindlyRespond} />
          <SectionText ctx={sectionTextCtx} k="rsvp.title" as="h2" className="section-title" fallback={t.rsvp} />
          <Flourish />
        </div>
        <RsvpForm userPageId={userPageId} translations={t} disabled={formsDisabled} />
      </div>
    </div>
  ) : null;

  return (
    <div className="cp">
      {/* Each theme loads its own Google Fonts, only when it's rendered. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Italiana&family=Josefin+Sans:wght@300;400;600&family=Mrs+Saint+Delafield&display=swap" />
      <style>{css}</style>
      {demo && <PreviewTopBar isLoggedIn={isLoggedIn} backToThemes />}

      {/* HERO — the couple on the left, the RSVP card on the right */}
      {/* Hidden banner: the RSVP card it holds stays, as a section of its own. */}
      <Sec unit="banner" whenHidden={rsvpCard && <section className="section"><div style={{ maxWidth: 600, margin: '0 auto' }}>{rsvpCard}</div></section>}>
      <header className={`hero${rsvpOn ? '' : ' solo'}`}>
        <div className="hero-backdrop" aria-hidden="true" />
        <GoldDust />
        <div className="hero-grid">
          <div className="hero-couple">
            {editSlots?.heroEyebrow ?? <p className="hero-eyebrow" style={{ whiteSpace: 'pre-line', ...heroTextStyle(heroStyle?.text.eyebrow, heroStyle?.size?.eyebrow, heroStyle?.font?.eyebrow) }}>{heroEyebrow || heroEyebrowDefault('champagne', language)}</p>}
            {editSlots?.heroName ?? <h1 className="hero-name" style={{ whiteSpace: 'pre-line', ...heroTextStyle(heroStyle?.text.name, heroStyle?.size?.name, heroStyle?.font?.name) }}><Names heading={heading} /></h1>}

            <Flourish />

            <div className="hero-row">
              <div className="hero-facts">
                {parts && (
                  <div className="date">
                    <span className="date-weekday">{parts.weekday}</span>
                    <span className="date-day">{parts.day}</span>
                    <span className="date-month">{parts.monthYear}</span>
                  </div>
                )}
                {/* In the editor the line opens the date and place editor. */}
                {editSlots?.heroDate ? (
                  eventDate ? <div className="hero-place">{editSlots.heroDate}</div> : null
                ) : (
                  <>
                    {formattedTime && <p className="hero-when"><span className="hero-date" style={heroTextStyle(heroStyle?.text.date, heroStyle?.size?.date, heroStyle?.font?.date)}>{formattedTime}</span></p>}
                    {showVenue && place && <p className="hero-place"><span className="hero-loc">{place}</span></p>}
                    {showVirtual && <p className="hero-place"><span className="hero-loc">{w.online}</span></p>}
                  </>
                )}
              </div>
            </div>

            <div className="hero-actions">
              {(rsvpOn || giftExchange) && (
                <span className={rsvpOn ? 'only-phone' : undefined}>
                  <HeroButton id="rsvp" href={rsvpOn ? '#rsvp' : '#gift-exchange'} className="btn" label={rsvpOn ? t.rsvpBtn : t.giftLabel} heroStyle={heroStyle} editPageId={editSlots?.heroEditPageId} giftExchangeInstead={!rsvpOn} />
                </span>
              )}
              {(showVenue || showVirtual) && <a className="btn btn-outline" href="#details">{w.seeDetails}</a>}
              {description && <HeroButton id="story" href="#story" className="btn btn-outline" label={t.ourStoryBtn} heroStyle={heroStyle} editPageId={editSlots?.heroEditPageId} />}
              {galleryToken && showGuestPhotos !== false && <HeroButton id="photos" href="#photos" className="btn btn-outline" label={t.shareYourPhoto} heroStyle={heroStyle} editPageId={editSlots?.heroEditPageId} />}
            </div>
          </div>

          {rsvpCard}
        </div>
      </header>
      </Sec>

      <SectionOrder>
      <Sec unit="details">
      {/* WHERE & WHEN — letterpress cards beside the map in an arch */}
      {(showVenue || showVirtual) && (
        <section id="details" className="section bg-linen section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="details.eyebrow" className="eyebrow" fallback={t.theDetails} />
            <SectionText ctx={sectionTextCtx} k="details.title" as="h2" className="section-title" fallback={t.dateAndLocation} />
            <Flourish />
            <div className={`details-grid${mapSrc && showVenue ? '' : ' single'}`}>
              <div className="details-cards">
                {(when.date || formattedTime) && (
                  <div className="card fact">
                    <p className="fact-label">{w.when}</p>
                    {when.date && <p className="fact-main">{when.date}</p>}
                    {formattedTime && <p className="fact-sub">{formattedTime}</p>}
                  </div>
                )}
                <div className="card fact">
                  <p className="fact-label">{w.where}</p>
                  {showVenue && (
                    <>
                      {venueName && <p className="fact-main">{venueName}</p>}
                      {streetAddress && <p className="fact-sub">{streetAddress}</p>}
                      {city && <p className="fact-sub">{[city, postalCode, country].filter(Boolean).join(', ')}</p>}
                      {mapsUrl && <a className="btn btn-outline" href={mapsUrl} target="_blank" rel="noopener noreferrer">{t.getDirections}</a>}
                    </>
                  )}
                  {showVirtual && (
                    <>
                      <p className="fact-main">{t.virtualEvent}</p>
                      <a className="btn" href={url} target="_blank" rel="noopener noreferrer">{t.joinOnline}</a>
                    </>
                  )}
                </div>
              </div>
              {mapSrc && showVenue && (
                <div className="map-frame">
                  <iframe title="Venue map" src={mapSrc} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
                </div>
              )}
            </div>
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="gallery">
      {/* GALLERY — portraits in fine gold frames. Hidden on a live page until
          there are some; theme previews show sample photos. */}
      {(editSlots?.gallery || gallery.length > 0) && (
        <section className="section bg-ivory section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="gallery.eyebrow" className="eyebrow" fallback={t.memoriesSoFar} />
            <SectionText ctx={sectionTextCtx} k="gallery.title" as="h2" className="section-title" fallback={t.ourMoments} />
            <Flourish />
            {editSlots?.gallery ?? <div className="cp-gallery"><GalleryGrid images={gallery} /></div>}
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="story">
      {/* STORY — a drop cap in gold */}
      {(
        <section id="story" className="section bg-blush section-center">
          <Reveal className="wrap">
            <SectionText ctx={sectionTextCtx} k="story.eyebrow" className="eyebrow" fallback={t.ourStoryLabel} />
            <SectionText ctx={sectionTextCtx} k="story.title" as="h2" className="section-title" fallback={t.howWeGotHere} />
            <Flourish />
            {editSlots?.description ?? <p data-story-text className="story-text" style={{ whiteSpace: 'pre-line' }}>{description}</p>}
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="countdown">
      {/* COUNTDOWN — sand, gold numbers in ivory arches, gold dust */}
      {eventDate && (
        <section className="countdown-shell bg-sand">
          <GoldDust />
          <Countdown
            eventDate={eventDate}
            eventTime={eventTime}
            eyebrow={t.countingDown}
            heading={t.untilWeSayIDo}
            todayHeading={t.todayIsTheDay}
            unitLabels={{ days: t.days, hours: t.hours, mins: t.mins, secs: t.secs }}
            sectionText={sectionTextCtx}
          />
        </section>
      )}
      </Sec>

      <Sec unit="program">
      {/* EVENT PROGRAM — a gold line, a diamond at each moment */}
      {showEventProgram !== false && eventProgram && eventProgram.length > 0 && (
        <section className="section bg-ivory section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="program.eyebrow" className="eyebrow" fallback={t.theSchedule} />
            <SectionText ctx={sectionTextCtx} k="program.title" as="h2" className="section-title" fallback={t.eventProgram} />
            <Flourish />
            {groupEventProgramByDate(eventProgram).map((group) => (
              <div className="schedule-day" key={group.date}>
                <p className="schedule-day-title">{formatProgramDate(group.date, t.dateLocale)}</p>
                <div className="tl-list">
                  {group.items.map((item) => (
                    <div className="tl-row" key={item.id}>
                      <p className="tl-time">{formatProgramTime(item, t.dateLocale)}</p>
                      <span className="tl-mark" aria-hidden="true"><span /></span>
                      <div className="tl-body">
                        <p className="name">{item.name}</p>
                        {item.location && <p className="loc">{item.location}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="livestream">
      {/* LIVE STREAM (Plus) */}
      {isPaid && livestream && (
        <section id="livestream" className="section bg-linen section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="livestream.eyebrow" className="eyebrow" fallback={t.livestreamLabel} />
            <SectionText ctx={sectionTextCtx} k="livestream.title" as="h2" className="section-title" fallback={t.watchLive} />
            <Flourish />
            <LivestreamContent livestream={livestream} labels={{ watchLive: t.watchLive, openStream: t.openStream }} buttonClassName="registry-button" textStyle={{ color: 'var(--cp-ink-soft)' }} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="custom">
      {/* CUSTOM SECTIONS (Plus) */}
      {customSections?.map((section, i) => (
        <section key={`custom-${section.position}`} className={`section section-center ${i % 2 ? 'bg-linen' : 'bg-ivory'}`}>
          <Reveal className="wrap">
            <Flourish />
            <CustomSectionContent section={section} titleClassName="section-title" textStyle={textStyle} />
          </Reveal>
        </section>
      ))}
      </Sec>

      <Sec unit="potluck">
      {/* POTLUCK (Plus, off by default) */}
      {potluck && (
        <section id="potluck" className="section bg-blush">
          <Reveal className="card form-card">
            <div className="center">
              <SectionText ctx={sectionTextCtx} k="potluck.eyebrow" className="eyebrow" fallback={t.potluckLabel} />
              <SectionText ctx={sectionTextCtx} k="potluck.title" as="h2" className="section-title" fallback={t.potluckTitle} />
              <Flourish />
            </div>
            <PotluckForm potluck={potluck} translations={t} disabled={formsDisabled} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="gift">
      {/* GIFT EXCHANGE (Plus, off by default) */}
      {giftExchange && (
        <section id="gift-exchange" className="section bg-linen">
          <Reveal className="card form-card">
            <div className="center">
              <SectionText ctx={sectionTextCtx} k="gift.eyebrow" className="eyebrow" fallback={t.giftLabel} />
              <SectionText ctx={sectionTextCtx} k="gift.title" as="h2" className="section-title" fallback={t.giftTitle} />
              <Flourish />
            </div>
            <GiftExchangeSection giftExchange={giftExchange} translations={t} disabled={formsDisabled} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="registry">
      {/* REGISTRY — a letterpress card */}
      {(registryDescription || registryButtonLink) && (
        <section className="section bg-linen">
          <Reveal className="card registry-card">
            <p className="registry-title">{t.registry}</p>
            <Flourish />
            {registryDescription && <p className="registry-description" style={{ whiteSpace: 'pre-line' }}>{registryDescription}</p>}
            {registryButtonLink && (
              <a href={registryButtonLink} target="_blank" rel="noopener noreferrer" className="registry-button">
                {registryButtonText || t.viewRegistry}
              </a>
            )}
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="sponsors">
      {/* SPONSORS (Plus) */}
      {isPaid && sponsors && sponsors.length > 0 && (
        <section className="section bg-ivory section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="sponsors.eyebrow" className="eyebrow" fallback={t.sponsorsLabel} />
            <SectionText ctx={sectionTextCtx} k="sponsors.title" as="h2" className="section-title" fallback={t.ourSponsors} />
            <Flourish />
            <SponsorGrid sponsors={sponsors} cardStyle={{ borderRadius: 0, border: `1px solid ${GOLD_LIGHT}`, background: '#FFFDF9' }} textStyle={{ color: 'var(--cp-ink-soft)' }} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="photos">
      {/* GUEST PHOTOS */}
      {galleryToken && showGuestPhotos !== false && (
        <section id="photos" className="section bg-ivory section-center">
          <Reveal className="wrap">
            <SectionText ctx={sectionTextCtx} k="photos.eyebrow" className="eyebrow" fallback={t.guestPhotos} />
            <SectionText ctx={sectionTextCtx} k="photos.title" as="h2" className="section-title" fallback={t.shareYourPhoto} />
            <Flourish />
            <GuestPhotoSection
              userPageId={galleryToken}
              initialPhotos={guestPhotos ?? []}
              initialHasMore={guestPhotosHasMore ?? false}
              labels={{ shareYourPhoto: t.shareYourPhoto, loadMore: t.loadMore, beFirstToShare: t.beFirstToShare, photoUploaded: t.photoUploaded, photoUploadError: t.photoUploadError, uploading: t.sending }}
              btnClassName="btn"
              disabled={formsDisabled}
            />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="songs">
      {/* SONG REQUESTS — sand */}
      {isPaid && galleryToken && showSongRequests !== false && (
        <section className="section bg-sand song-section section-center">
          <GoldDust />
          <Reveal className="wrap">
            <SectionText ctx={sectionTextCtx} k="songs.eyebrow" className="eyebrow on-dark" fallback={t.buildOurPlaylist} />
            <SectionText ctx={sectionTextCtx} k="songs.title" as="h2" className="section-title on-dark" fallback={t.songRequests} />
            <Flourish light />
            <SongRequestSection
              userPageId={galleryToken}
              initialSongs={guestSongs ?? []}
              initialHasMore={guestSongsHasMore ?? false}
              labels={{ yourName: t.yourName, songTitle: t.songTitle, artistLabel: t.artistLabel, addSong: t.addSong, songAdded: t.songAdded, songAddError: t.songAddError, noSongsYet: t.noSongsYet, requestedBy: t.requestedBy, loadMore: t.loadMore, sending: t.sending }}
              btnClassName="btn btn-outline on-dark"
              disabled={formsDisabled}
            />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="share">
      {/* SHARE / HASHTAG — ivory with a touch of blush, like the banner */}
      {showShare !== false && shareUrl && (
        <div className="share-wrap bg-blush">
          <ShareSection url={shareUrl} title={heading} hashtag={shareHashtag} t={t} eyebrowClassName="eyebrow on-dark" buttonClassName="btn btn-outline on-dark" sectionText={sectionTextCtx} />
        </div>
      )}
      </Sec>
      </SectionOrder>

      {/* FOOTER — sand, a gold rule, a script sign-off */}
      <footer className="footer bg-sand">
        <GoldDust />
        <Flourish light />
        <SectionText ctx={sectionTextCtx} k="footer.eyebrow" className="eyebrow on-dark" fallback={t.questions} />
        <SectionText ctx={sectionTextCtx} k="footer.title" as="h2" className="section-title on-dark" style={{ marginBottom: 10 }} fallback={t.getInTouch} />
        {editSlots?.footerContact ?? (
          <>
            {heading && <p style={{ marginTop: 18 }}>{heading}</p>}
            {userEmail && <p><a href={`mailto:${userEmail}`}>{userEmail}</a></p>}
            {userPhone && <p><a href={`tel:${userPhone}`}>{userPhone}</a></p>}
          </>
        )}
        <SectionText ctx={sectionTextCtx} k="footer.signoff" className="footer-signoff" fallback={`${t.withLove}, ${heading || t.theCouple}`} />
        <p className="footer-credit">{t.madeWithMygala.split('mygala')[0]}<a href={MADE_WITH_MYGALA_URL} target="_blank" rel="nofollow noopener noreferrer" style={{ color: 'inherit' }}>mygala</a></p>
      </footer>
    </div>
  );
}
