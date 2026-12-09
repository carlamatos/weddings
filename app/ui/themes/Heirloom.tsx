import SectionOrder from './SectionOrder';
import { Sec } from './section-layout';
import type { ThemeProps, ThemePreviewProps } from './types';
import { heroEyebrowDefault } from './hero-eyebrow';
import type { Translations } from '@/app/lib/translations';
import { GallerySlider } from './GallerySlider';
import { GuestPhotoSection } from './GuestPhotoSection';
import { SongRequestSection } from './SongRequestSection';
import RsvpForm from './RsvpForm';
import { Reveal } from './Reveal';
import { FitInFrame } from './fit-in-frame';
import { PreviewTopBar } from './PreviewTopBar';
import { Countdown } from './Countdown';
import { getTranslations, pickByLanguage } from '@/app/lib/translations';
import { eventWhen } from './event-when';
import ShareSection from './ShareSection';
import { SectionText } from './section-text';
import { DEMO_WEDDING_PARTY, partyInitials } from '@/app/lib/wedding-party';
import { InkCentered } from './ink-centered';
import { CustomSectionContent, SponsorGrid } from './PlusSections';
import { LivestreamContent } from './LivestreamSection';
import PotluckForm from './PotluckForm';
import GiftExchangeSection from './GiftExchangeSection';
import { groupEventProgramByDate, formatProgramDate, formatProgramTime } from './event-program-utils';
import type { GalleryImage } from '@/app/lib/definitions';
import { heroTextStyle } from './hero-style';
import { heroMediaStyle } from './hero-media';
import { HeroOverlay } from './hero-overlay';
import { HERO_DEFAULTS } from './hero-defaults';
import { previewImage } from './preview-image';
import HeroButton from './HeroButton';
import PreviewFont from './PreviewFont';
import { MADE_WITH_MYGALA_URL } from './made-with-mygala';

// ─────────────────────────────────────────────────────────
// Antique (slug 'antique'; this file keeps its first name, Heirloom) — the first premium wedding theme (app/lib/premium-themes.ts).
// An antique keepsake: aged paper, antique gold and sepia ink. Its carved
// frame, embossed paper cards, telephone and gramophone photos are
// MyGala's own (made with Gemini). No stock licence limits selling it. The
// banner holds the couple's photo in a carved gold oval frame over a film
// of embossed paper with light passing over it (Gemini too), their names
// beside it like an engraved invitation. Then the RSVP on an embossed card
// beside an old wall telephone, the map in the same gold frame, the story
// on an embossed card, the gallery as an old photo album (cream mats, photo
// corners) in a slider, the countdown under a gold divider, and a script sign-off.
// ─────────────────────────────────────────────────────────

const IMG = '/images/themes/heirloom';

// Old-album moments from the other wedding themes (the vintage car first).
const GALLERY_PATHS = [
  '/images/themes/love/photo-2.jpeg', '/images/themes/the-day/photo-6.jpeg', '/images/themes/love/photo-4.jpeg', '/images/themes/the-day/photo-2.jpeg',
  '/images/themes/the-day/photo-1.jpeg', '/images/themes/love/photo-1.jpeg', '/images/themes/the-day/photo-4.jpeg', '/images/themes/the-day/photo-3.jpeg',
];
const DEFAULT_GALLERY_IMAGES: GalleryImage[] = GALLERY_PATHS.map((image_path, i) => ({
  id: `hl-default-${i + 1}`,
  user_page_id: 0,
  image_path,
  image_name: '',
  image_type: 'image/jpeg',
  created_at: '',
}));

// Aged paper and parchment, three antique golds, sepia ink, mahogany.
const PAPER = '#F5EEE1';
const PARCHMENT = '#ECE0CA';
const CREAM = '#FBF7EF';
const GOLD_LIGHT = '#D9C08C';
const GOLD = '#B08D4F';
const GOLD_DEEP = '#7D5E2B';
const INK = '#33281F';
const MAHOGANY = '#2B1A13';
const MAHOGANY_2 = '#47291D';

// ─── words ───────────────────────────────────────────────
type Words = { when: string; where: string; online: string; seeDetails: string; ringUs: string; kept: string; partyEyebrow: string; partyTitle: string; partyAdd: string };
const WORDS: { en: Words; fr: Words; es: Words } = {
  en: { when: 'When', where: 'Where', online: 'Online', seeDetails: 'Where & when', ringUs: 'We would be delighted to hear from you', kept: 'To be kept and treasured', partyEyebrow: 'Standing beside us', partyTitle: 'Our wedding party', partyAdd: 'Add your wedding party' },
  fr: { when: 'Quand', where: 'Où', online: 'En ligne', seeDetails: 'Où et quand', ringUs: 'Nous serions ravis d’avoir de vos nouvelles', kept: 'À garder précieusement', partyEyebrow: 'À nos côtés', partyTitle: 'Notre cortège nuptial', partyAdd: 'Ajouter votre cortège nuptial' },
  es: { when: 'Cuándo', where: 'Dónde', online: 'En línea', seeDetails: 'Dónde y cuándo', ringUs: 'Nos encantará saber de ti', kept: 'Para guardar con cariño', partyEyebrow: 'A nuestro lado', partyTitle: 'Nuestro cortejo nupcial', partyAdd: 'Agregar tu cortejo nupcial' },
};

// ─── decorations ─────────────────────────────────────────

// The section rule: the gold acanthus divider (Gemini), under each heading.
function Flourish({ light }: { light?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={`hl-flourish${light ? ' light' : ''}`} src={`${IMG}/divider.webp`} alt="" aria-hidden="true" width={900} height={123} loading="lazy" decoding="async" />;
}

// The couple's names, the "&" set in a gold script.
// Set like an engraved invitation: each name on its own line, the "&" between them.
function Names({ heading }: { heading: string }) {
  const m = heading.match(/^([\s\S]*?)\s+(&|\+)\s+([\s\S]*)$/);
  if (!m) return <>{heading}</>;
  return <><span className="name">{m[1]}</span> <span className="amp">&amp;</span> <span className="name">{m[3]}</span></>;
}

// ─── the date ────────────────────────────────────────────
type DateParts = { weekday: string; day: string; monthYear: string };
function dateParts(eventDate: string | undefined, locale: string): DateParts | null {
  if (!eventDate || !/^\d{4}-\d{2}-\d{2}/.test(eventDate)) return null;
  const d = new Date(eventDate.slice(0, 10) + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return null;
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, o).format(d);
  return { weekday: fmt({ weekday: 'long' }), day: fmt({ day: 'numeric' }), monthYear: `${fmt({ month: 'long' })} ${fmt({ year: 'numeric' })}` };
}

function isVideoUrl(url: string) { return /\.(mp4|mov|webm|ogv)(\?|$)/i.test(url); }

// ─── dashboard card preview ──────────────────────────────

export function HeroPreview({ heading, eventDate, city, country, bannerImage }: ThemePreviewProps) {
  const loc = [city, country].filter(Boolean).join(', ');
  const parts = dateParts(eventDate, 'en-US');
  return (
    <div style={{ position: 'relative', width: '100%', height: 280, background: bannerImage && !isVideoUrl(bannerImage) ? `linear-gradient(rgba(245,238,225,0.55), rgba(245,238,225,0.55)), url(${bannerImage}) center / cover` : `linear-gradient(rgba(245,238,225,0.7), rgba(245,238,225,0.7)), url(${IMG}/paper-light-tile.webp) center / cover, ${PAPER}`, overflow: 'hidden', display: 'grid', gridTemplateColumns: '46% 54%', alignItems: 'center', fontFamily: "'EB Garamond', Georgia, serif" }}>
      <PreviewFont href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400&family=Cormorant+Garamond:wght@300;400&family=Pinyon+Script&display=swap" />
      <div style={{ position: 'relative', width: 165, height: 220, justifySelf: 'center' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...previewImage(HERO_DEFAULTS.antique)} alt="" style={{ position: 'absolute', top: '27.2%', left: '26.8%', width: '46.4%', height: '47.9%', objectFit: 'cover', borderRadius: '50%' }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${IMG}/frame.webp`} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </div>
      <div style={{ padding: '0 18px 0 4px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div style={{ fontFamily: "'Cinzel', serif", fontSize: 7, letterSpacing: 2.5, textTransform: 'uppercase', color: GOLD_DEEP }}>Together with their families</div>
        <h2 style={{ margin: 0, fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 300, fontSize: 'clamp(22px, 3vw, 30px)', lineHeight: 1.05, color: INK }}>{heading || 'Antique'}</h2>
        <div style={{ width: 70, height: 1, background: GOLD, margin: '2px 0' }} />
        {parts && (
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: 8, letterSpacing: 2, textTransform: 'uppercase', color: INK }}>
            {parts.weekday} · <span style={{ color: GOLD_DEEP }}>{parts.day}</span> · {parts.monthYear}
          </div>
        )}
        {loc && <p style={{ margin: 0, fontSize: 9, letterSpacing: 2, textTransform: 'uppercase', color: GOLD_DEEP }}>{loc}</p>}
        <div style={{ fontFamily: "'Pinyon Script', cursive", fontSize: 18, color: GOLD_DEEP, marginTop: 4 }}>Kindly respond</div>
      </div>
    </div>
  );
}

// ─── styles ──────────────────────────────────────────────

// The light aged paper (a small, repeating photo: cheap to paint, unlike a
// drawn texture), a touch of wash so text reads.
const PAPER_BG = (pos: string, wash = 0.62) => `linear-gradient(rgba(245,238,225,${wash * 0.4}), rgba(245,238,225,${wash * 0.4})), url(${IMG}/paper-light-tile.webp) ${pos} / 100% auto repeat-y, ${PAPER}`;

const css = `
  .hl {
    --hl-paper: ${PAPER}; --hl-parchment: ${PARCHMENT}; --hl-cream: ${CREAM};
    --hl-gold-light: ${GOLD_LIGHT}; --hl-gold: ${GOLD}; --hl-gold-deep: ${GOLD_DEEP};
    --hl-ink: ${INK}; --hl-ink-soft: rgba(51,40,31,0.78);
    --hl-mahogany: ${MAHOGANY}; --hl-mahogany-2: ${MAHOGANY_2};
    --hl-font-display: 'Cormorant Garamond', 'Cormorant', Garamond, Georgia, serif;
    --hl-font-script: 'Pinyon Script', 'Mrs Saint Delafield', cursive;
    --hl-font-caps: 'Cinzel', 'Trajan Pro', Georgia, serif;
    --hl-font-body: 'EB Garamond', Garamond, Georgia, serif;
    --hl-ease: cubic-bezier(0.22, 0.61, 0.36, 1);
    --hl-gold-metal: linear-gradient(100deg, ${GOLD_DEEP} 0%, ${GOLD} 30%, #F1E0B4 48%, ${GOLD} 66%, ${GOLD_DEEP} 100%);
  }
  .hl * { box-sizing: border-box; }
  .hl { margin: 0; background: ${PAPER_BG('center top')}; color: var(--hl-ink); font-family: var(--hl-font-body); font-size: 18px; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
  .hl img { max-width: 100%; }

  /* ─ motion ─ */
  @keyframes hl-in { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
  @keyframes hl-fade { from { opacity: 0; } to { opacity: 1; } }
  @keyframes hl-shimmer { 0% { background-position: -150% 0; } 60%, 100% { background-position: 250% 0; } }
  @keyframes hl-frame-in { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: none; } }


  @media (prefers-reduced-motion: reduce) {
    .hl *, .hl *::before, .hl *::after { animation: none !important; transition: none !important; }
  }

  /* ─ type ─ */
  .hl .eyebrow { font-family: var(--hl-font-caps); font-size: 12px; font-weight: 400; letter-spacing: 5px; text-transform: uppercase; color: var(--hl-gold-deep); margin: 0 0 12px; line-height: 1.6; }
  .hl .eyebrow.on-dark { color: var(--hl-gold-light); }
  .hl .section-title { font-family: var(--hl-font-display); font-weight: 300; font-size: clamp(44px, 5.6vw, 74px); color: var(--hl-ink); margin: 0 0 16px; line-height: 1.05; letter-spacing: 0.5px; }
  .hl .section-title.on-dark { color: var(--hl-cream); }
  .hl .hl-flourish { display: block; width: min(360px, 78%); height: auto; aspect-ratio: 900 / 123; margin: 0 auto 44px; filter: drop-shadow(0 1px 1px rgba(51,40,31,0.18)); }
  .hl .hl-flourish.light { filter: brightness(1.12) drop-shadow(0 1px 2px rgba(0,0,0,0.3)); }

  /* ─ layout ─ */
  .hl .wrap { max-width: 760px; margin: 0 auto; position: relative; z-index: 2; }
  .hl .wrap-wide { max-width: 1140px; margin: 0 auto; position: relative; z-index: 2; }
  .hl .section { position: relative; padding: 124px 28px; overflow: hidden; }
  .hl .section-center { text-align: center; }
  .hl .bg-paper { background: ${PAPER_BG('center 30%')}; }
  /* a lighter, natural aged paper (Gemini): one continuous sheet behind every section between the
     banner and the footer, repeated down the page as the paper and its mirror image, so no seam shows */
  .hl .hl-pages { position: relative; background: url(${IMG}/paper-light-tile.webp) center top / 100% auto repeat-y, #F8F3EA; }
  /* and the sheet starts from the banner's fade colour, so its texture comes in gradually: no line at the seam */
  .hl .hl-pages::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 160px; z-index: 0; pointer-events: none; background: linear-gradient(to bottom, rgb(248,239,225), rgba(248,239,225,0)); }
  /* each section stays see-through, but keeps a (clear) background layer of its own: the editor's
     "Change background" finds a section by its background, so it colours that section, not the sheet */
  .hl .hl-pages :is(.bg-paper, .bg-paper-2, .bg-parchment, .bg-light-paper) { background: linear-gradient(transparent, transparent); }
  @media (max-width: 700px) { .hl .hl-pages { background-size: 180% auto; } }
  .hl .bg-paper-2 { background: ${PAPER_BG('left 70%', 0.55)}; }
  .hl .bg-parchment { background: linear-gradient(rgba(236,224,202,0.45), rgba(236,224,202,0.45)), url(${IMG}/paper-light-tile.webp) center top / 100% auto repeat-y, ${PARCHMENT}; }
  .hl .bg-dark { background: radial-gradient(ellipse 70% 80% at 50% 0%, rgba(176,141,79,0.18), transparent 70%), linear-gradient(170deg, var(--hl-mahogany-2), var(--hl-mahogany)); color: var(--hl-cream); }
  /* an engraved gold seam where two light sections meet */
  .hl .section + .section:not(.bg-dark)::before { content: ''; position: absolute; top: 0; left: 50%; width: min(460px, 64%); transform: translateX(-50%); height: 1px; background: linear-gradient(90deg, transparent, var(--hl-gold), transparent); opacity: 0.7; }
  @media (max-width: 640px) { .hl .section { padding: 92px 20px; } }

  /* ─ cards: cream stock, a fine gold double rule ─ */
  .hl .card { position: relative; background: var(--hl-cream); box-shadow: 0 34px 60px -38px rgba(51,40,31,0.55), 0 2px 8px rgba(51,40,31,0.06); }
  .hl .card::before, .hl .card::after { content: ''; position: absolute; pointer-events: none; z-index: 3; }
  .hl .card::before { inset: 12px; border: 1px solid var(--hl-gold-light); }
  .hl .card::after { inset: 16px; border: 1px solid rgba(217,192,140,0.45); }
  .hl .card > * { position: relative; z-index: 4; }

  /* ─ buttons ─ */
  .hl .btn { font-family: var(--hl-font-caps); font-size: 12px; font-weight: 500; letter-spacing: 3.5px; text-transform: uppercase; padding: 17px 32px 15px; border-radius: 0; border: 1px solid var(--hl-ink); background: var(--hl-ink); color: var(--hl-cream); cursor: pointer; text-decoration: none; display: inline-block; line-height: 1.2; height: auto; position: relative; overflow: hidden; transition: background 0.5s var(--hl-ease), color 0.5s var(--hl-ease), border-color 0.5s var(--hl-ease), transform 0.5s var(--hl-ease); }
  .hl .btn::after { content: ''; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 35%, rgba(241,224,180,0.4) 50%, transparent 65%) no-repeat; background-size: 60% 100%; background-position: -150% 0; pointer-events: none; }
  .hl .btn:hover { background: var(--hl-gold-deep); border-color: var(--hl-gold-deep); transform: translateY(-2px); }
  .hl .btn:hover::after { animation: hl-shimmer 1.2s ease forwards; }
  .hl .btn:disabled { opacity: 0.7; cursor: default; transform: none; }
  .hl .btn-outline { background: rgba(251,247,239,0.55); color: var(--hl-ink); border-color: var(--hl-gold); }
  .hl .btn-outline:hover { background: var(--hl-gold); border-color: var(--hl-gold); color: #fff; }
  .hl .btn-outline.on-dark { background: transparent; color: var(--hl-cream); border-color: var(--hl-gold-light); }
  .hl .btn-outline.on-dark:hover { background: var(--hl-gold-light); color: var(--hl-ink); }

  /* ─ form fields: ruled lines on cream stock ─ */
  .hl input, .hl textarea, .hl select { font-family: var(--hl-font-body); font-size: 17px; padding: 12px 2px 10px; border: none; border-bottom: 1px solid var(--hl-gold-light); border-radius: 0; outline: none; background: transparent; color: var(--hl-ink); width: 100%; display: block; transition: border-color 0.3s ease, background 0.3s ease; }
  .hl textarea { border: 1px solid var(--hl-gold-light); padding: 12px 14px; }
  .hl input:focus, .hl textarea:focus, .hl select:focus { border-color: var(--hl-gold-deep); background: rgba(236,224,202,0.3); }
  .hl input::placeholder, .hl textarea::placeholder { color: rgba(51,40,31,0.4); font-style: italic; }
  .hl label.field-label { font-family: var(--hl-font-caps); font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: var(--hl-gold-deep); display: block; margin-bottom: 2px; font-weight: 500; }
  .hl .radio-label, .hl .check-label { display: flex; align-items: center; gap: 10px; font-size: 17px; color: var(--hl-ink); cursor: pointer; }
  .hl .radio-label input, .hl .check-label input { width: 17px; height: 17px; border: none; padding: 0; accent-color: var(--hl-gold-deep); flex-shrink: 0; background: none; }
  .hl .attend-options { display: flex; gap: 10px 24px; margin-top: 8px; flex-wrap: wrap; }
  .hl .check-hint { font-size: 14px; color: var(--hl-ink-soft); margin: 4px 0 0; }
  .hl .rsvp-error { color: #8E3626; font-size: 15px; margin: 0; }
  .hl .rsvp-success { text-align: center; padding: 20px 0 6px; }
  .hl .rsvp-headline { font-family: var(--hl-font-script); font-size: 60px; color: var(--hl-gold-deep); margin: 0 0 6px; font-weight: 400; line-height: 1.1; }
  .hl .rsvp-sub { font-size: 17px; color: var(--hl-ink); margin: 0; }
  .hl .rsvp-form { display: flex; flex-direction: column; gap: 18px; }
  .hl .rsvp-form .btn { width: 100% !important; margin-top: 6px; }

  /* ═════ HERO: the framed portrait and flowers beside the names ═════ */
  .hl .hero { position: relative; overflow: hidden; min-height: min(100svh, 980px); display: flex; align-items: center; padding: 90px 5vw 150px; background: url(${IMG}/paper-wave.jpg) center / cover, ${PAPER}; }
  /* the banner's foot fades into the lighter paper of the sections below (its top colour, 248 239 225), so the two papers blend with no line between them */
  .hl .hero-fade { position: absolute; left: 0; right: 0; bottom: 0; height: clamp(140px, 20vh, 240px); z-index: 1; pointer-events: none;
    background: linear-gradient(to bottom, rgba(248,239,225,0) 0%, rgba(248,239,225,0.18) 28%, rgba(248,239,225,0.55) 58%, rgba(248,239,225,0.88) 82%, rgb(248,239,225) 100%); }
  /* the embossed paper with a soft wave of light passing over it (a still of it when motion is reduced) */
  .hl .hero-film { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0; pointer-events: none; }
  @media (prefers-reduced-motion: reduce) { .hl .hero-film { display: none; } }
  .hl .hero-veil { position: absolute; inset: 0; z-index: 0; pointer-events: none; background: radial-gradient(ellipse 42% 62% at 70% 50%, rgba(251,247,239,0.82), rgba(251,247,239,0) 78%), linear-gradient(rgba(245,238,225,0.18), rgba(245,238,225,0.32)); }
  /* a fine gold double frame inset round the banner */
  .hl .hero-grid { position: relative; z-index: 2; width: 100%; max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr); gap: clamp(24px, 4vw, 64px); align-items: center; }

  .hl .portrait { position: relative; width: min(100%, 640px); aspect-ratio: 3 / 4; margin: 0 auto; animation: hl-frame-in 1.6s var(--hl-ease) both; }
  /* the oval window in the frame (measured on frame.webp: 28.1% / 25.8% / 27.7% / 27.7%), a hair larger so no gap shows */
  .hl .portrait-photo { position: absolute; top: 27.2%; bottom: 24.9%; left: 26.8%; right: 26.8%; z-index: 1; }
  .hl .portrait-photo > :is(img, video, div), .hl .portrait-photo > span > :is(img, video, div[aria-hidden="true"]) { clip-path: ellipse(50% 50% at 50% 50%); }
  .hl .portrait-photo .portrait-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 30%; }
  .hl .portrait-photo > .theme-photo-controls { clip-path: none; }
  /* the owner's banner, over the paper film (no z-index: its Change banner button rises above the names) */
  .hl .hero-custom { position: absolute; inset: 0; }
  .hl .hero-custom .theme-banner-overlay { z-index: 6; }
  /* the banner's background can be reached between the portrait and the names */
  .hl .hero-grid { pointer-events: none; }
  .hl .hero-grid > * { pointer-events: auto; }
  .hl .portrait-photo::after { content: ''; position: absolute; inset: 0; border-radius: 50%; box-shadow: inset 0 0 40px rgba(51,40,31,0.35); pointer-events: none; z-index: 2; }
  .hl .portrait-frame { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 3; pointer-events: none; filter: drop-shadow(0 22px 24px rgba(51,40,31,0.4)); }


  .hl .hero-text { text-align: center; }
  .hl .hero-text > * { animation: hl-in 1.3s var(--hl-ease) both; }
  .hl .hero-eyebrow { animation-delay: 0.3s !important; font-family: var(--hl-font-caps); font-size: 13px; letter-spacing: 6px; text-transform: uppercase; color: var(--hl-gold-deep); margin: 0 0 16px; }
  .hl .hero-name { animation-delay: 0.45s !important; font-family: var(--hl-font-display); font-weight: 300; font-size: clamp(52px, 6vw, 96px); line-height: 1; letter-spacing: 0.5px; color: var(--hl-ink); margin: 0 0 26px; overflow-wrap: anywhere; }
  /* each name on its own line, a classic italic "&" in gold centred between them */
  .hl .hero-name .name { display: block; }
  .hl .hero-name .amp { display: block; font-family: var(--hl-font-display); font-style: italic; font-weight: 400; font-size: 0.6em; line-height: 1; color: var(--hl-gold); margin: 0.06em 0 0.1em; text-shadow: 0 1px 0 rgba(255,250,235,0.6); }
  .hl .hero-text .hl-flourish { animation-delay: 0.6s !important; margin-bottom: 30px; }
  .hl .date { animation-delay: 0.7s !important; display: flex; align-items: center; justify-content: center; gap: 18px; color: var(--hl-ink); margin-bottom: 14px; }
  .hl .date-side { font-family: var(--hl-font-caps); font-size: 13px; letter-spacing: 4px; text-transform: uppercase; padding: 9px 0; border-top: 1px solid var(--hl-gold); border-bottom: 1px solid var(--hl-gold); min-width: 132px; }
  .hl .date-day { font-family: var(--hl-font-display); font-weight: 400; font-size: clamp(64px, 6vw, 86px); line-height: 0.9; color: var(--hl-gold-deep); }
  .hl .hero-when { animation-delay: 0.8s !important; font-family: var(--hl-font-caps); font-size: 13px; letter-spacing: 3.5px; text-transform: uppercase; line-height: 1.6; color: var(--hl-gold-deep); margin: 0 0 4px; }
  .hl .hero-when .hero-date, .hl .hero-place .hero-loc { margin: 0; font: inherit; color: inherit; }
  .hl .hero-place { animation-delay: 0.85s !important; font-family: var(--hl-font-body); font-style: italic; font-size: 19px; color: var(--hl-ink-soft); margin: 0; line-height: 1.6; }
  .hl .hero-actions { animation-delay: 1s !important; display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; margin-top: 40px; }
  .hl .hero-actions > span { display: inline-flex; }
  .hl .hero-actions > span > * { flex: 1 1 auto; }
  @media (min-width: 1001px) { .hl .hero-actions .btn { font-size: 11px; letter-spacing: 2.8px; padding: 16px 22px 14px; } }

  @media (max-width: 1000px) {
    .hl .hero { padding: 64px 12px 120px; min-height: 0; }
    .hl .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 54px; }
    .hl .portrait { width: min(100%, 500px); }
    .hl .hero-veil { background: radial-gradient(ellipse 80% 40% at 50% 72%, rgba(251,247,239,0.85), rgba(251,247,239,0) 80%), linear-gradient(rgba(245,238,225,0.2), rgba(245,238,225,0.35)); }
  }
  @media (max-width: 560px) {
    .hl .hero-name { font-size: clamp(46px, 13vw, 60px); }
    .hl .hero-eyebrow { font-size: 11px; letter-spacing: 3.5px; }
    .hl .date { gap: 12px; } .hl .date-side { min-width: 0; font-size: 11px; letter-spacing: 2.5px; padding: 7px 0; }
  }

  /* ═════ RSVP: the card beside a vintage telephone ═════ */
  .hl .rsvp-grid { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: clamp(36px, 5vw, 72px); align-items: center; max-width: 1140px; margin: 0 auto; position: relative; z-index: 2; }
  .hl .rsvp-grid.solo { grid-template-columns: minmax(0, 620px); justify-content: center; }
  .hl .keepsake { position: relative; padding: 14px; background: var(--hl-cream); box-shadow: 0 34px 60px -34px rgba(51,40,31,0.6); transform: rotate(-1.6deg); }
  .hl .keepsake::before { content: ''; position: absolute; inset: 6px; border: 1px solid var(--hl-gold-light); pointer-events: none; z-index: 2; }
  .hl .keepsake img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 45%; }
  .hl .keepsake-caption { font-family: var(--hl-font-script); font-size: 30px; color: var(--hl-gold-deep); text-align: center; margin: 12px 0 2px; line-height: 1.2; }
  /* the RSVP card: a tall embossed paper card (paper-card-rsvp-torn.webp: the Gemini card cut to its
     border, its side rails lengthened), scaled to the form, the border right at the card's edges.
     The form sits inside the border, clear of the carved corners, on a soft lighter wash. */
  /* torn, aged edges (paper-card-rsvp-torn.webp has them in its transparency): the shadow follows them */
  .hl .invite { padding: 13% 13% 27%; background: none; box-shadow: none; }
  /* the paper (and its shadow) as a layer under the form, so typing in the form never repaints the shadow */
  .hl .invite::before { content: ''; display: block; position: absolute; inset: 0; z-index: 0; pointer-events: none; border: none; background: url(${IMG}/paper-card-rsvp-torn.webp) center / 100% 100% no-repeat; filter: drop-shadow(0 18px 22px rgba(51,40,31,0.3)) drop-shadow(0 2px 3px rgba(51,40,31,0.18)); }
  /* the wash fades all the way out before its own edges (closest-side), so no line shows where it ends */
  .hl .invite::after { content: ''; display: block; position: absolute; inset: 3% 4% 6%; z-index: 0; pointer-events: none; border: none; background: radial-gradient(closest-side, rgba(255,252,246,0.62) 0%, rgba(255,252,246,0.5) 45%, rgba(255,252,246,0.22) 75%, rgba(255,252,246,0) 100%); }
  /* the form's words: darker ink, a little larger, so they stand out on the paper */
  .hl .invite label.field-label { color: #5A4120; font-size: 12px; font-weight: 600; letter-spacing: 2.6px; margin-bottom: 4px; }
  .hl .invite input, .hl .invite textarea, .hl .invite select { color: #241B14; font-size: 18px; border-color: #A9884E; }
  .hl .invite textarea { background: rgba(255,252,246,0.55); }
  .hl .invite input::placeholder, .hl .invite textarea::placeholder { color: rgba(51,40,31,0.58); }
  .hl .invite .radio-label, .hl .invite .check-label { color: #241B14; font-size: 18px; }
  .hl .invite .check-hint { color: #3E3125; font-size: 15px; }
  .hl .invite .rsvp-party-size button { border-color: #8A6A30 !important; color: #3E2E18 !important; }
  .hl .invite-head { text-align: center; margin-bottom: 8px; }
  .hl .invite-head .eyebrow { font-family: var(--hl-font-script); text-transform: none; letter-spacing: 0; font-size: 46px; line-height: 1; color: var(--hl-gold-deep); margin: 0; }
  .hl .invite-head .section-title { font-family: var(--hl-font-caps); font-weight: 400; font-size: clamp(30px, 3.2vw, 42px); letter-spacing: 10px; margin: 4px 0 14px; }
  .hl .invite-head .hl-flourish { margin-bottom: 28px; }
  @media (max-width: 860px) {
    .hl .rsvp-grid { grid-template-columns: minmax(0, 1fr); }
    .hl .keepsake { max-width: 360px; margin: 0 auto; width: 100%; }
  }

  /* ═════ WHERE & WHEN: cards, the map in the gold oval frame ═════ */
  .hl .details-grid { display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr); gap: 52px; align-items: center; margin-top: 6px; }
  .hl .details-grid.single { grid-template-columns: minmax(0, 560px); justify-content: center; }
  .hl .details-cards { display: flex; flex-direction: column; gap: 28px; }
  .hl .fact { padding: 50px 40px 44px; text-align: center; }
  .hl .fact-label { font-family: var(--hl-font-script); font-size: 46px; line-height: 1; color: var(--hl-gold-deep); margin: 0 0 12px; }
  .hl .fact-main { font-family: var(--hl-font-display); font-size: 30px; font-weight: 400; line-height: 1.2; margin: 0 0 6px; color: var(--hl-ink); }
  .hl .fact-sub { font-family: var(--hl-font-caps); font-size: 12px; letter-spacing: 2.5px; text-transform: uppercase; color: var(--hl-ink-soft); margin: 0 0 3px; line-height: 1.9; }
  .hl .fact .btn { margin-top: 22px; }
  .hl .map-portrait { position: relative; width: min(100%, 480px); aspect-ratio: 3 / 4; margin: 0 auto; }
  .hl .map-portrait .map-window { position: absolute; top: 27.2%; bottom: 24.9%; left: 26.8%; right: 26.8%; clip-path: ellipse(50% 50% at 50% 50%); background: var(--hl-parchment); }
  .hl .map-portrait iframe { position: absolute; inset: 0; border: 0; width: 100%; height: 100%; display: block; }
  .hl .map-portrait .portrait-frame { z-index: 3; }
  @media (max-width: 820px) { .hl .details-grid { grid-template-columns: minmax(0, 1fr); gap: 48px; } .hl .map-portrait { width: min(100%, 420px); } }
  @media (max-width: 480px) { .hl .fact { padding: 46px 24px 38px; } }

  /* ═════ GALLERY: an old photo album — cream mats, photo corners ═════ */
  .hl .hl-album { position: relative; z-index: 2; margin: 0 -28px; color: var(--hl-gold-deep); }
  /* Room below the photos, so their shadows fade out instead of being cut off by the strip */
  .hl .hl-album .gs-track { padding-top: 34px; padding-bottom: 96px; margin-bottom: -50px; }
  .hl .hl-album .gs-slide { padding: 14px 14px 40px; background: var(--hl-cream); box-shadow: 0 1px 2px rgba(51,40,31,0.10), 0 6px 14px -4px rgba(51,40,31,0.12), 0 22px 44px -14px rgba(51,40,31,0.22); transition: transform 0.8s var(--hl-ease), opacity 0.8s ease, rotate 0.8s var(--hl-ease), box-shadow 0.8s var(--hl-ease); }
  .hl .hl-album .gs-slide:nth-child(odd) { rotate: -1.2deg; }
  .hl .hl-album .gs-slide:nth-child(even) { rotate: 1.4deg; }
  .hl .hl-album .gs-slide.is-active { rotate: 0deg; box-shadow: 0 1px 2px rgba(51,40,31,0.10), 0 10px 22px -6px rgba(51,40,31,0.14), 0 36px 64px -18px rgba(51,40,31,0.28); }
  .hl .hl-album .gs-slide::before, .hl .hl-album .gs-slide::after { content: ''; position: absolute; width: 28px; height: 28px; z-index: 3; background: linear-gradient(135deg, var(--hl-mahogany-2) 50%, transparent 50%); filter: drop-shadow(1px 1px 0 rgba(217,192,140,0.6)); }
  .hl .hl-album .gs-slide::before { top: 5px; left: 5px; }
  .hl .hl-album .gs-slide::after { bottom: 31px; right: 5px; transform: rotate(180deg); }
  .hl .hl-album .gs-arrow { border-color: rgba(125,94,43,0.55); color: var(--hl-gold-deep); border-radius: 50%; transition: background 0.3s, color 0.3s; }
  .hl .hl-album .gs-arrow:hover { background: var(--hl-ink); border-color: var(--hl-ink); color: var(--hl-cream); }
  .hl .hl-album .gs-count { font-family: var(--hl-font-caps); font-size: 13px; letter-spacing: 3px; }
  .hl .hl-album .gs-count-sep { color: var(--hl-gold); margin: 0 4px; }
  .hl .gallery-lightbox { background: rgba(245,238,225,0.97) !important; animation: hl-fade 0.4s ease both; }
  .hl .gallery-lightbox-img { outline: 1px solid var(--hl-gold); outline-offset: 10px; border-radius: 0 !important; }
  .hl .gallery-lightbox-btn { background: var(--hl-ink) !important; color: var(--hl-cream) !important; border-radius: 0 !important; }
  .hl .gallery-lightbox-count { color: var(--hl-gold-deep) !important; font-family: var(--hl-font-caps) !important; letter-spacing: 3px !important; }
  @media (max-width: 700px) { .hl .hl-album .gs-slide { padding: 10px 10px 30px; } .hl .hl-album .gs-slide::after { bottom: 21px; } }
  @media (max-width: 640px) { .hl .hl-album { margin: 0 -20px; } }

  /* ═════ WEDDING PARTY: oval cameos on cream mounts, a gold ring inside ═════ */
  .hl .party-grid { list-style: none; margin: 0 auto; padding: 0; max-width: 1080px; display: flex; flex-wrap: wrap; justify-content: center; gap: 56px clamp(24px, 3.5vw, 48px); }
  .hl .party-member { flex: 0 1 220px; text-align: center; }
  .hl .party-cameo { position: relative; width: 176px; aspect-ratio: 4 / 5; margin: 0 auto 24px; padding: 9px; border-radius: 50%; background: var(--hl-cream); box-shadow: 0 26px 40px -26px rgba(51,40,31,0.55), 0 1px 3px rgba(51,40,31,0.14); transition: transform 0.7s var(--hl-ease); }
  .hl .party-cameo::after { content: ''; position: absolute; inset: 4px; border-radius: 50%; border: 1px solid var(--hl-gold); pointer-events: none; }
  .hl .party-member:hover .party-cameo { transform: translateY(-5px); }
  .hl .party-cameo img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; border-radius: 50%; }
  .hl .party-initials { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; border-radius: 50%; background: radial-gradient(ellipse at 50% 40%, #FBF7EF, #EFE3CC); font-family: var(--hl-font-script); font-size: 54px; line-height: 1; color: var(--hl-gold-deep); box-shadow: inset 0 0 0 1px rgba(176,141,79,0.35); }
  /* the letters are centred by their strokes (InkCentered): Pinyon Script leans and swashes past its letter boxes */
  .hl .party-role { font-family: var(--hl-font-caps); font-size: 11.5px; letter-spacing: 3.5px; text-transform: uppercase; color: var(--hl-gold-deep); margin: 0 0 8px; }
  .hl .party-name { font-family: var(--hl-font-display); font-size: 28px; line-height: 1.15; color: var(--hl-ink); margin: 0 0 10px; }
  .hl .party-note { font-family: var(--hl-font-body); font-style: italic; font-size: 16.5px; line-height: 1.55; color: var(--hl-ink-soft); margin: 0 auto; max-width: 240px; }
  .hl .party-add { margin-top: 8px; }
  @media (max-width: 560px) { .hl .party-grid { gap: 44px 18px; } .hl .party-member { flex-basis: calc(50% - 9px); } .hl .party-cameo { width: min(100%, 140px); } .hl .party-name { font-size: 22px; } .hl .party-note { font-size: 14.5px; } .hl .party-initials { font-size: 40px; } }

  /* ═════ STORY: a letter on aged paper ═════ */
  /* the story, written on the embossed paper card (the wide one; the tall one on phones) */
  /* the card keeps the paper's own shape (4 : 3; 3 : 4 on phones), so its carvings are never stretched.
     The words stay in its padding: FitInFrame makes them smaller only when the story is longer than the
     room there, and only past that lets the card grow (--frame-top / --frame-bottom: the padding's
     share of the height, kept as it grows). */
  .hl .letter { position: relative; max-width: 940px; margin: 0 auto; aspect-ratio: 4 / 3; display: flex; flex-direction: column; justify-content: center; padding: 9% 13% 8.5%; --frame-top: 0.12; --frame-bottom: 0.113; background: url(${IMG}/paper-card-wide.webp) center / 100% 100% no-repeat; box-shadow: 0 34px 60px -38px rgba(51,40,31,0.55); }
  .hl .letter .eyebrow { margin-bottom: 6px; }
  .hl .letter .section-title { font-size: clamp(34px, 4.4vw, 56px); margin-bottom: 10px; }
  .hl .letter .hl-flourish { width: min(300px, 60%); margin-bottom: 22px; }
  .hl .letter .story-text { font-size: clamp(16px, 1.55vw, 19px); line-height: 1.75; }
  @media (max-width: 700px) { .hl .letter { aspect-ratio: 3 / 4; padding: 16% 13% 14%; --frame-top: 0.12; --frame-bottom: 0.105; background-image: url(${IMG}/paper-card.webp); } .hl .letter .section-title { font-size: 30px; } .hl .letter .hl-flourish { margin-bottom: 14px; } .hl .letter .story-text { font-size: 15px; line-height: 1.55; } .hl .letter .story-text::first-letter { font-size: 3.6em; } }
  .hl .story-text { font-family: var(--hl-font-body); font-size: clamp(18px, 1.7vw, 21px); line-height: 1.9; color: var(--hl-ink-soft); margin: 0 auto; max-width: 640px; text-align: left; }
  .hl .story-text::first-letter { font-family: var(--hl-font-display); font-size: 4.6em; float: left; line-height: 0.78; margin: 0.08em 0.12em 0 0; color: var(--hl-gold-deep); }

  /* ═════ COUNTDOWN: mahogany, the gold divider, gold oval medallions ═════ */
  .hl .countdown-shell { position: relative; overflow: hidden; padding: 140px 20px; text-align: center; }
  .hl .countdown-wrap { position: relative; z-index: 2; }
  .hl .countdown-shell .eyebrow { color: var(--hl-gold-light); }
  .hl .countdown-heading { font-family: var(--hl-font-display); font-weight: 300; font-size: clamp(44px, 5.6vw, 74px); color: var(--hl-cream); margin: 0 0 26px; line-height: 1.05; }
  .hl .countdown-wrap .hl-flourish { margin-bottom: 50px; }
  .hl .countdown-row { display: flex; justify-content: center; gap: clamp(12px, 2.6vw, 32px); }
  .hl .countdown-block { width: clamp(84px, 11vw, 130px); aspect-ratio: 4 / 5; border-radius: 50%; border: 1px solid var(--hl-gold); background: radial-gradient(ellipse at 50% 30%, rgba(176,141,79,0.18), rgba(43,26,19,0.4)); display: flex; flex-direction: column; align-items: center; justify-content: center; position: relative; transition: transform 0.6s var(--hl-ease), border-color 0.6s ease; }
  .hl .countdown-block::after { content: ''; position: absolute; inset: 5px; border-radius: 50%; border: 1px solid rgba(217,192,140,0.45); }
  .hl .countdown-block:hover { transform: translateY(-4px); border-color: var(--hl-gold-light); }
  .hl .countdown-value { font-family: var(--hl-font-display); font-size: clamp(38px, 5vw, 62px); line-height: 1; background: var(--hl-gold-metal); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
  .hl .countdown-label { font-family: var(--hl-font-caps); font-size: 10px; letter-spacing: 3.5px; text-transform: uppercase; color: rgba(251,247,239,0.78); margin-top: 8px; }
  @media (max-width: 480px) { .hl .countdown-row { gap: 8px; } .hl .countdown-block { width: 74px; } .hl .countdown-value { font-size: 32px; } .hl .countdown-label { font-size: 8px; letter-spacing: 1.5px; } }

  /* ═════ PROGRAM: an engraved gold line, a medallion at each moment ═════ */
  .hl .schedule-day { margin: 0 auto 44px; max-width: 700px; }
  .hl .schedule-day:last-child { margin-bottom: 0; }
  .hl .schedule-day-title { font-family: var(--hl-font-script); font-size: 48px; line-height: 1; color: var(--hl-gold-deep); margin: 0 0 16px; }
  .hl .tl-list { position: relative; }
  .hl .tl-list::before { content: ''; position: absolute; top: 8px; bottom: 8px; left: 50%; width: 1px; background: linear-gradient(to bottom, transparent, var(--hl-gold) 12%, var(--hl-gold) 88%, transparent); }
  .hl .tl-row { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 50px minmax(0, 1fr); align-items: center; padding: 16px 0; }
  .hl .tl-mark { grid-column: 2; display: flex; justify-content: center; }
  .hl .tl-mark span { width: 14px; height: 17px; border-radius: 50%; background: var(--hl-paper); border: 1px solid var(--hl-gold); box-shadow: 0 0 0 3px var(--hl-paper); transition: background 0.5s ease; }
  .hl .tl-row:hover .tl-mark span { background: var(--hl-gold); }
  .hl .tl-time { grid-column: 1; text-align: right; font-family: var(--hl-font-caps); font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: var(--hl-gold-deep); margin: 0; }
  .hl .tl-body { grid-column: 3; text-align: left; }
  .hl .tl-body .name { font-family: var(--hl-font-display); font-size: 27px; font-weight: 400; color: var(--hl-ink); margin: 0; line-height: 1.2; }
  .hl .tl-body .loc { font-style: italic; font-size: 16px; color: var(--hl-ink-soft); margin: 3px 0 0; }
  @media (max-width: 600px) {
    .hl .tl-list::before { left: 18px; }
    .hl .tl-row { grid-template-columns: 36px minmax(0, 1fr); grid-template-rows: auto auto; row-gap: 3px; }
    .hl .tl-mark { grid-column: 1; grid-row: 1 / span 2; }
    .hl .tl-time, .hl .tl-body { grid-column: 2; text-align: left; }
  }

  /* ═════ forms below (Potluck, Gift exchange), registry ═════ */
  .hl .form-card { max-width: 600px; margin: 0 auto; padding: 66px clamp(24px, 4vw, 52px) 44px; }
  .hl .form-card > .center { text-align: center; }
  .hl .registry-card { max-width: 760px; margin: 0 auto; padding: 76px clamp(26px, 5vw, 66px) 64px; text-align: center; }
  .hl .registry-title { font-family: var(--hl-font-display); font-weight: 300; font-size: clamp(44px, 5vw, 62px); color: var(--hl-ink); margin: 0 0 16px; line-height: 1.1; }
  .hl .registry-description { font-size: 18px; color: var(--hl-ink-soft); margin: 0 auto 30px; line-height: 1.9; max-width: 520px; }
  .hl .registry-button { display: inline-block; font-family: var(--hl-font-caps); font-size: 12px; font-weight: 500; letter-spacing: 3.5px; text-transform: uppercase; padding: 17px 32px 15px; background: var(--hl-ink); color: var(--hl-cream); text-decoration: none; transition: background 0.5s var(--hl-ease), transform 0.5s var(--hl-ease); }
  .hl .registry-button:hover { background: var(--hl-gold-deep); transform: translateY(-2px); }

  /* ═════ SONGS: the gramophone beside the list ═════ */
  .hl .songs-grid { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: clamp(32px, 5vw, 64px); align-items: center; max-width: 1080px; margin: 0 auto; position: relative; z-index: 2; text-align: left; }
  .hl .songs-grid .keepsake { transform: rotate(1.4deg); }
  .hl .songs-grid .keepsake img { aspect-ratio: 4 / 5; object-position: 50% 40%; }
  .hl .song-section .song-list { background: var(--hl-cream); color: var(--hl-ink); padding: 6px 26px; margin: 0 auto; text-align: left; outline: 1px solid var(--hl-gold-light); outline-offset: 8px; }
  .hl .song-section .song-row { border-bottom: 1px solid var(--hl-parchment); padding: 13px 0; }
  .hl .song-section .song-row:last-child { border-bottom: none; }
  .hl .song-section .song-row .title { font-family: var(--hl-font-display); font-size: 22px; color: var(--hl-ink); }
  .hl .song-section .song-row .artist { color: var(--hl-ink-soft); font-style: italic; }
  @media (max-width: 860px) { .hl .songs-grid { grid-template-columns: minmax(0, 1fr); text-align: center; } .hl .songs-grid .keepsake { max-width: 360px; margin: 0 auto; width: 100%; } }

  /* ═════ SHARE ═════ */
  .hl .share-wrap { position: relative; overflow: hidden; }
  .hl .share-band { position: relative; z-index: 2; padding: 124px 24px; text-align: center; }
  .hl .share-row { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
  .hl .share-hashtag { font-family: var(--hl-font-display); font-weight: 300; font-size: clamp(34px, 5.6vw, 66px); color: var(--hl-ink); margin: 0 0 32px; line-height: 1.1; overflow-wrap: anywhere; }
  .hl .share-band .eyebrow.on-dark { color: var(--hl-gold-deep); }
  .hl .share-band .btn-outline.on-dark { color: var(--hl-ink); border-color: var(--hl-gold-deep); background: rgba(251,247,239,0.6); }
  .hl .share-band .btn-outline.on-dark:hover { background: var(--hl-ink); border-color: var(--hl-ink); color: var(--hl-cream); }

  /* ═════ FOOTER: mahogany, a script sign-off ═════ */
  .hl .footer { position: relative; overflow: hidden; padding: 120px 24px 64px; text-align: center; }
  .hl .footer > * { position: relative; z-index: 2; }
  .hl .footer p { font-size: 17px; color: rgba(251,247,239,0.85); margin: 0 0 4px; }
  .hl .footer a { color: var(--hl-gold-light); text-decoration: none; }
  .hl .footer-kept { font-family: var(--hl-font-caps) !important; font-size: 11px !important; letter-spacing: 5px; text-transform: uppercase; color: var(--hl-gold-light) !important; margin: 24px 0 0 !important; }
  .hl .footer-signoff { font-family: var(--hl-font-script) !important; font-size: clamp(54px, 7vw, 86px) !important; color: var(--hl-gold-light) !important; margin: 26px 0 0 !important; line-height: 1.15; }
  .hl .footer-credit { font-size: 12px !important; letter-spacing: 1px; color: rgba(251,247,239,0.5) !important; margin-top: 44px !important; }
`;

export default function Heirloom({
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
  bannerImage,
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
  heroObjectFit = 'cover',
  heroObjectPosition,
  heroOverlay,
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
  themePhotos,
  weddingParty,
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
  const portraitSrc = themePhotos?.portrait || HERO_DEFAULTS.antique;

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
  const textStyle: React.CSSProperties = { fontFamily: 'var(--hl-font-body)', fontSize: 18, lineHeight: 1.9, color: 'var(--hl-ink-soft)' };
  const gallery = galleryImages?.length ? galleryImages : demo ? DEFAULT_GALLERY_IMAGES : [];
  // The wedding party: the owner's, or sample people on the theme preview.
  const party = weddingParty?.length ? weddingParty : demo ? DEMO_WEDDING_PARTY : [];

  return (
    <div className="hl">
      {/* Each theme loads its own Google Fonts, only when it's rendered. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Pinyon+Script&display=swap" />
      <style>{css}</style>
      {demo && <PreviewTopBar isLoggedIn={isLoggedIn} backToThemes />}

      {/* HERO — the couple's photo in the carved gold frame (its own field),
          the names beside it; behind, the page's banner if the owner picked
          one, else the embossed paper film */}
      <Sec unit="banner">
      <header className="hero">
        {/* AV1 where the browser plays it (sharper and lighter), H.264 everywhere else (older iPhones and Macs) */}
        <video className="hero-film" poster={`${IMG}/paper-wave.jpg`} autoPlay muted loop playsInline aria-hidden="true">
          <source src={`${IMG}/paper-wave-av1.mp4`} type='video/mp4; codecs="av01.0.05M.08"' />
          <source src={`${IMG}/paper-wave.mp4`} type="video/mp4" />
        </video>
        {/* The page's banner, when the owner picked one: over the paper film */}
        {editSlots?.heroBg ? (
          <div className="hero-custom">{editSlots.heroBg}</div>
        ) : bannerImage ? (
          <div className="hero-custom" aria-hidden="true">
            {isVideoUrl(bannerImage)
              ? <video className="hero-bg" src={bannerImage} autoPlay muted loop playsInline style={heroMediaStyle(heroObjectFit, heroObjectPosition)} />
              // eslint-disable-next-line @next/next/no-img-element
              : <img className="hero-bg" src={bannerImage} alt="" fetchPriority="high" style={heroMediaStyle(heroObjectFit, heroObjectPosition)} />}
            <HeroOverlay overlay={heroOverlay} />
          </div>
        ) : null}
        <div className="hero-veil" aria-hidden="true" />
        <div className="hero-fade" aria-hidden="true" />
        <div className="hero-grid">
          <div className="portrait">
            <div className="portrait-photo">
              {/* the couple's photo: its own field (app/lib/theme-photos.ts), not the banner */}
              {editSlots?.portraitPhoto ?? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="portrait-img" src={portraitSrc} alt="" fetchPriority="high" style={themePhotos?.portraitPos ? { objectPosition: themePhotos.portraitPos } : undefined} />
              )}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="portrait-frame" src={`${IMG}/frame.webp`} alt="" aria-hidden="true" fetchPriority="high" />
          </div>

          <div className="hero-text">
            {editSlots?.heroEyebrow ?? <p className="hero-eyebrow" style={{ whiteSpace: 'pre-line', ...heroTextStyle(heroStyle?.text.eyebrow, heroStyle?.size?.eyebrow, heroStyle?.font?.eyebrow) }}>{heroEyebrow || heroEyebrowDefault('antique', language)}</p>}
            {editSlots?.heroName ?? <h1 className="hero-name" style={{ whiteSpace: 'pre-line', ...heroTextStyle(heroStyle?.text.name, heroStyle?.size?.name, heroStyle?.font?.name) }}><Names heading={heading} /></h1>}
            <Flourish />
            {parts && (
              <div className="date">
                <span className="date-side">{parts.weekday}</span>
                <span className="date-day">{parts.day}</span>
                <span className="date-side">{parts.monthYear}</span>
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
            <div className="hero-actions">
              {(rsvpOn || giftExchange) && (
                <span>
                  <HeroButton id="rsvp" href={rsvpOn ? '#rsvp' : '#gift-exchange'} className="btn" label={rsvpOn ? t.rsvpBtn : t.giftLabel} heroStyle={heroStyle} editPageId={editSlots?.heroEditPageId} giftExchangeInstead={!rsvpOn} />
                </span>
              )}
              {(showVenue || showVirtual) && <a className="btn btn-outline" href="#details">{w.seeDetails}</a>}
              {description && <HeroButton id="story" href="#story" className="btn btn-outline" label={t.ourStoryBtn} heroStyle={heroStyle} editPageId={editSlots?.heroEditPageId} />}
              {galleryToken && showGuestPhotos !== false && <HeroButton id="photos" href="#photos" className="btn btn-outline" label={t.shareYourPhoto} heroStyle={heroStyle} editPageId={editSlots?.heroEditPageId} />}
            </div>
          </div>
        </div>
      </header>
      </Sec>

      {/* Every section between the banner and the footer on one continuous sheet of paper. */}
      <div className="hl-pages">
      <SectionOrder>
      <Sec unit="rsvp">
      {/* RSVP — the card beside a vintage telephone */}
      {rsvpOn && (
        <section id="rsvp" className="section bg-paper-2">
          <Reveal className="rsvp-grid">
            <figure className="keepsake" style={{ margin: 0 }}>
              {editSlots?.rsvpPhoto ?? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={themePhotos?.rsvp || `${IMG}/telephone.webp`} alt="" loading="lazy" decoding="async" style={themePhotos?.rsvpPos ? { objectPosition: themePhotos.rsvpPos } : undefined} />
              )}
              <figcaption className="keepsake-caption">{w.ringUs}</figcaption>
            </figure>
            <div className="card invite">
              <div className="invite-head">
                <SectionText ctx={sectionTextCtx} k="rsvp.eyebrow" className="eyebrow" fallback={t.kindlyRespond} />
                <SectionText ctx={sectionTextCtx} k="rsvp.title" as="h2" className="section-title" fallback={t.rsvp} />
                <Flourish />
              </div>
              <RsvpForm userPageId={userPageId} translations={t} disabled={formsDisabled} />
            </div>
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="details">
      {/* WHERE & WHEN — engraved cards beside the map in the gold frame */}
      {(showVenue || showVirtual) && (
        <section id="details" className="section bg-parchment section-center">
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
                <div className="map-portrait">
                  <div className="map-window">
                    <iframe title="Venue map" src={mapSrc} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="portrait-frame" src={`${IMG}/frame.webp`} alt="" aria-hidden="true" loading="lazy" decoding="async" />
                </div>
              )}
            </div>
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="story">
      {/* STORY — a letter on aged paper */}
      {(
        <section id="story" className="section bg-light-paper section-center">
          <Reveal className="letter">
            {/* the words kept inside the carved frame, made smaller when the story is long */}
            <FitInFrame>
              <SectionText ctx={sectionTextCtx} k="story.eyebrow" className="eyebrow" fallback={t.ourStoryLabel} />
              <SectionText ctx={sectionTextCtx} k="story.title" as="h2" className="section-title" fallback={t.howWeGotHere} />
              <Flourish />
              {editSlots?.description ?? <p data-story-text className="story-text" style={{ whiteSpace: 'pre-line' }}>{description}</p>}
            </FitInFrame>
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="party">
      {/* WEDDING PARTY — each in an oval cameo on a cream mount, a gold ring
          inside; their initials in script when there's no photo. Hidden on a
          live page until there's someone; the editor offers to add them. */}
      {(party.length > 0 || sectionTextPageId) && (
        <section id="wedding-party" className="section bg-paper section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="party.eyebrow" className="eyebrow" fallback={w.partyEyebrow} />
            <SectionText ctx={sectionTextCtx} k="party.title" as="h2" className="section-title" fallback={w.partyTitle} />
            <Flourish />
            {party.length > 0 ? (
              <ul className="party-grid">
                {party.map((m, i) => (
                  <li key={i} className="party-member">
                    <div className="party-cameo">
                      {m.photo
                        // eslint-disable-next-line @next/next/no-img-element
                        ? <img src={m.photo} alt={m.name} loading="lazy" decoding="async" />
                        : <span className="party-initials" aria-hidden="true"><InkCentered text={partyInitials(m.name)} /></span>}
                    </div>
                    {m.role && <p className="party-role">{m.role}</p>}
                    <p className="party-name">{m.name}</p>
                    {m.note && <p className="party-note">{m.note}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <a className="btn btn-outline party-add theme-edit-only" href={`/dashboard/pages/${sectionTextPageId}/wedding-party`}>{w.partyAdd}</a>
            )}
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="gallery">
      {/* GALLERY — an old photo album. Hidden on a live page until there
          are some; theme previews show sample photos. */}
      {(editSlots?.gallery || gallery.length > 0) && (
        <section className="section bg-paper-2 section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="gallery.eyebrow" className="eyebrow" fallback={t.memoriesSoFar} />
            <SectionText ctx={sectionTextCtx} k="gallery.title" as="h2" className="section-title" fallback={t.ourMoments} />
            <Flourish />
            {editSlots?.gallery}
          </Reveal>
          {/* The slider runs the full width of the page, past the column */}
          {!editSlots?.gallery && <Reveal className="hl-album"><GallerySlider images={gallery} label={t.ourMoments} /></Reveal>}
        </section>
      )}
      </Sec>

      <Sec unit="countdown">
      {/* COUNTDOWN — mahogany, the gold divider, gold medallions */}
      {eventDate && (
        <section className="countdown-shell bg-dark">
          <Countdown
            eventDate={eventDate}
            eventTime={eventTime}
            eyebrow={t.countingDown}
            heading={t.untilWeSayIDo}
            todayHeading={t.todayIsTheDay}
            unitLabels={{ days: t.days, hours: t.hours, mins: t.mins, secs: t.secs }}
            sectionText={sectionTextCtx}
            ornament={<Flourish light />}
          />
        </section>
      )}
      </Sec>

      <Sec unit="program">
      {/* EVENT PROGRAM — an engraved gold line, a medallion at each moment */}
      {showEventProgram !== false && eventProgram && eventProgram.length > 0 && (
        <section className="section bg-paper section-center">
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
      {livestream && (
        <section id="livestream" className="section bg-parchment section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="livestream.eyebrow" className="eyebrow" fallback={t.livestreamLabel} />
            <SectionText ctx={sectionTextCtx} k="livestream.title" as="h2" className="section-title" fallback={t.watchLive} />
            <Flourish />
            <LivestreamContent livestream={livestream} labels={{ watchLive: t.watchLive, openStream: t.openStream }} buttonClassName="registry-button" textStyle={{ color: 'var(--hl-ink-soft)' }} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="custom">
      {/* CUSTOM SECTIONS (Plus) */}
      {customSections?.map((section, i) => (
        <section key={`custom-${section.position}`} className={`section section-center ${i % 2 ? 'bg-parchment' : 'bg-paper'}`}>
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
        <section id="potluck" className="section bg-paper-2">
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
        <section id="gift-exchange" className="section bg-parchment">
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
      {/* REGISTRY — an engraved card */}
      {(registryDescription || registryButtonLink) && (
        <section className="section bg-parchment">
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
      {sponsors && sponsors.length > 0 && (
        <section className="section bg-paper section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="sponsors.eyebrow" className="eyebrow" fallback={t.sponsorsLabel} />
            <SectionText ctx={sectionTextCtx} k="sponsors.title" as="h2" className="section-title" fallback={t.ourSponsors} />
            <Flourish />
            <SponsorGrid sponsors={sponsors} cardStyle={{ borderRadius: 0, border: `1px solid ${GOLD_LIGHT}`, background: CREAM }} textStyle={{ color: 'var(--hl-ink-soft)' }} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="photos">
      {/* GUEST PHOTOS */}
      {galleryToken && showGuestPhotos !== false && (
        <section id="photos" className="section bg-paper section-center">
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
      {/* SONG REQUESTS — the gramophone beside the list */}
      {galleryToken && (showSongRequests ?? isPaid) && (
        <section className="section bg-parchment song-section">
          <Reveal className="songs-grid">
            <figure className="keepsake" style={{ margin: 0 }}>
              {editSlots?.songsPhoto ?? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={themePhotos?.songs || `${IMG}/gramophone.webp`} alt="" loading="lazy" decoding="async" style={themePhotos?.songsPos ? { objectPosition: themePhotos.songsPos } : undefined} />
              )}
            </figure>
            <div>
              <div style={{ textAlign: 'center' }}>
                <SectionText ctx={sectionTextCtx} k="songs.eyebrow" className="eyebrow" fallback={t.buildOurPlaylist} />
                <SectionText ctx={sectionTextCtx} k="songs.title" as="h2" className="section-title" fallback={t.songRequests} />
                <Flourish />
              </div>
              <SongRequestSection
                userPageId={galleryToken}
                initialSongs={guestSongs ?? []}
                initialHasMore={guestSongsHasMore ?? false}
                labels={{ yourName: t.yourName, songTitle: t.songTitle, artistLabel: t.artistLabel, addSong: t.addSong, songAdded: t.songAdded, songAddError: t.songAddError, noSongsYet: t.noSongsYet, requestedBy: t.requestedBy, loadMore: t.loadMore, sending: t.sending }}
                btnClassName="btn btn-outline"
                disabled={formsDisabled}
              />
            </div>
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="share">
      {/* SHARE / HASHTAG — aged paper */}
      {showShare !== false && shareUrl && (
        <div className="share-wrap bg-paper">
          <ShareSection url={shareUrl} title={heading} hashtag={shareHashtag} t={t} eyebrowClassName="eyebrow on-dark" buttonClassName="btn btn-outline on-dark" sectionText={sectionTextCtx} />
        </div>
      )}
      </Sec>
      </SectionOrder>
      </div>

      {/* FOOTER — mahogany, a script sign-off */}
      <footer className="footer bg-dark">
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
        <p className="footer-kept">{w.kept}</p>
        <p className="footer-credit">{t.madeWithMygala.split('mygala')[0]}<a href={MADE_WITH_MYGALA_URL} target="_blank" rel="nofollow noopener noreferrer" style={{ color: 'inherit' }}>mygala</a></p>
      </footer>
    </div>
  );
}
