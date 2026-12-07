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
import { heroMediaStyle } from './hero-media';
import { HeroOverlay } from './hero-overlay';
import { heroTextStyle } from './hero-style';
import HeroButton from './HeroButton';
import PreviewFont from './PreviewFont';
import { MADE_WITH_MYGALA_URL } from './made-with-mygala';

// ─────────────────────────────────────────────────────────
// Sprinkles — a bright, playful birthday theme for every age.
// Its own layout: the banner holds the party on the left (name, photo,
// date sticker, time and place) and the RSVP card on the right, so guests
// can reply without scrolling. Then where & when with the map, the
// gallery, and the rest. Cream paper with sprinkles, chunky outlined
// "sticker" cards, scalloped frosting edges between sections, confetti.
// ─────────────────────────────────────────────────────────

// Party photos from the other birthday themes.
const GALLERY_PATHS = [
  '/images/themes/balloons/celebration-1.jpeg', '/images/themes/balloons/celebration-2.jpeg', '/images/themes/balloons/celebration-3.jpeg', '/images/themes/balloons/celebration-4.jpeg',
  '/images/themes/balloons/celebration-5.jpeg', '/images/themes/balloons/celebration-6.jpeg', '/images/themes/balloons/celebration-7.jpeg', '/images/themes/balloons/celebration-8.jpeg',
];
const DEFAULT_GALLERY_IMAGES: GalleryImage[] = GALLERY_PATHS.map((image_path, i) => ({
  id: `sp-default-${i + 1}`,
  user_page_id: 0,
  image_path,
  image_name: '',
  image_type: 'image/jpeg',
  created_at: '',
}));

// Cake-shop colours: cream and butter, strawberry, sunshine, mint, sky and grape, and a deep plum ink.
const CREAM = '#FFF8EC';
const BUTTER = '#FFEDB3';
const SUNNY = '#FFC83D';
const TANGERINE = '#FF8A3D';
const STRAWBERRY = '#FF5A6E';
const BUBBLEGUM = '#FF9EC4';
const MINT = '#52CFA8';
const MINT_SOFT = '#C9F2E3';
const SKY = '#4DB2F2';
const SKY_SOFT = '#D8EEFF';
const GRAPE = '#8B6CF0';
const GRAPE_DEEP = '#5B3FC4';
const PEACH_SOFT = '#FFE1D6';
const INK = '#2B2350';

// ─── words ───────────────────────────────────────────────
// translations.ts has wedding words ("Until we say I do"); a birthday says
// its own. Every heading here can still be rewritten by the host in place.

type Words = {
  photoCaption: string; storyEyebrow: string; storyTitle: string;
  countdownEyebrow: string; countdownTitle: string; today: string;
  detailsEyebrow: string; detailsTitle: string; when: string; where: string; online: string;
  galleryEyebrow: string; galleryTitle: string; programEyebrow: string; programTitle: string;
  rsvpEyebrow: string; rsvpTitle: string; wishList: string; signoff: string; seeDetails: string;
};
const WORDS: { en: Words; fr: Words; es: Words } = {
  en: {
    photoCaption: 'Party time!', storyEyebrow: 'Why we’re celebrating', storyTitle: 'About the party',
    countdownEyebrow: 'Get ready', countdownTitle: 'Until the party starts', today: 'It’s party day!',
    detailsEyebrow: 'Mark your calendar', detailsTitle: 'Where & when', when: 'When', where: 'Where', online: 'Online',
    galleryEyebrow: 'Say cheese!', galleryTitle: 'Snapshots', programEyebrow: 'The plan', programTitle: 'Party schedule',
    rsvpEyebrow: 'You’re invited!', rsvpTitle: 'Will you come?', wishList: 'Wish list', signoff: 'See you at the party!', seeDetails: 'Where & when',
  },
  fr: {
    photoCaption: 'C’est la fête !', storyEyebrow: 'Pourquoi on fête', storyTitle: 'À propos de la fête',
    countdownEyebrow: 'Préparez-vous', countdownTitle: 'Avant le début de la fête', today: 'C’est le jour de la fête !',
    detailsEyebrow: 'Notez la date', detailsTitle: 'Où et quand', when: 'Quand', where: 'Où', online: 'En ligne',
    galleryEyebrow: 'Souriez !', galleryTitle: 'Instantanés', programEyebrow: 'Au programme', programTitle: 'Le déroulé de la fête',
    rsvpEyebrow: 'Vous êtes invités !', rsvpTitle: 'Serez-vous là ?', wishList: 'Liste d’envies', signoff: 'On se voit à la fête !', seeDetails: 'Où et quand',
  },
  es: {
    photoCaption: '¡Hora de fiesta!', storyEyebrow: 'Por qué celebramos', storyTitle: 'Sobre la fiesta',
    countdownEyebrow: 'Prepárate', countdownTitle: 'Para que empiece la fiesta', today: '¡Hoy es el día de la fiesta!',
    detailsEyebrow: 'Aparta la fecha', detailsTitle: 'Dónde y cuándo', when: 'Cuándo', where: 'Dónde', online: 'En línea',
    galleryEyebrow: '¡Sonríe!', galleryTitle: 'Instantáneas', programEyebrow: 'El plan', programTitle: 'Programa de la fiesta',
    rsvpEyebrow: '¡Estás invitado!', rsvpTitle: '¿Vienes?', wishList: 'Lista de deseos', signoff: '¡Nos vemos en la fiesta!', seeDetails: 'Dónde y cuándo',
  },
};

// ─── decorations ─────────────────────────────────────────

// A starburst sticker's outline, as a clip-path polygon (20 points).
const BURST = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 40; i++) {
    const a = (Math.PI * 2 * i) / 40 - Math.PI / 2;
    const r = i % 2 ? 43 : 50;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`);
  }
  return `polygon(${pts.join(', ')})`;
})();

// Sprinkles scattered on the cream, as a repeating tile.
const SPRINKLE_TILE = (() => {
  const colors = [STRAWBERRY, SUNNY, MINT, SKY, GRAPE, TANGERINE, BUBBLEGUM];
  const bits: Array<[number, number, number]> = [[14, 18, 30], [62, 10, -40], [104, 34, 70], [34, 62, -15], [86, 76, 25], [16, 106, 80], [56, 112, -60], [112, 104, 10], [130, 58, -30], [80, 140, 55], [140, 136, -75], [24, 146, 15]];
  const rects = bits.map(([x, y, r], i) =>
    `<rect x='${x}' y='${y}' width='14' height='5' rx='2.5' fill='${colors[i % colors.length]}' transform='rotate(${r} ${x + 7} ${y + 2.5})'/>`).join('');
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><g opacity='0.5'>${rects}</g></svg>`)}")`;
})();

type Bit = { x: string; y: string; kind: 'dot' | 'stick' | 'star' | 'tri' | 'ring' | 'squig'; c: string; s: number; d: number; r?: number };
// Confetti floating in a section: where each piece sits, its shape, colour, size and delay.
const CONFETTI: Bit[] = [
  { x: '4%', y: '12%', kind: 'star', c: SUNNY, s: 26, d: 0 },
  { x: '12%', y: '78%', kind: 'stick', c: STRAWBERRY, s: 22, d: -2, r: 30 },
  { x: '22%', y: '30%', kind: 'dot', c: MINT, s: 12, d: -4 },
  { x: '35%', y: '88%', kind: 'ring', c: GRAPE, s: 18, d: -1 },
  { x: '47%', y: '8%', kind: 'squig', c: SKY, s: 40, d: -3 },
  { x: '58%', y: '70%', kind: 'tri', c: TANGERINE, s: 18, d: -5, r: 20 },
  { x: '68%', y: '20%', kind: 'stick', c: MINT, s: 22, d: -6, r: -45 },
  { x: '78%', y: '86%', kind: 'star', c: BUBBLEGUM, s: 22, d: -2.5 },
  { x: '88%', y: '40%', kind: 'dot', c: STRAWBERRY, s: 14, d: -1.5 },
  { x: '95%', y: '10%', kind: 'tri', c: SKY, s: 16, d: -3.5, r: -20 },
  { x: '92%', y: '68%', kind: 'squig', c: SUNNY, s: 38, d: -4.5 },
  { x: '8%', y: '48%', kind: 'ring', c: SKY, s: 16, d: -5.5 },
];

function Confetti({ only }: { only?: number }) {
  const bits = only ? CONFETTI.filter((_, i) => i % only === 0) : CONFETTI;
  return (
    <div className="sp-confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <i key={i} className={`sp-bit ${b.kind}`} style={{ left: b.x, top: b.y, width: b.s, height: b.kind === 'stick' ? b.s / 3.2 : b.kind === 'squig' ? b.s / 2.6 : b.s, color: b.c, animationDelay: `${b.d}s`, ['--sp-r' as string]: `${b.r ?? 0}deg` }}>
          {b.kind === 'squig' && (
            <svg viewBox="0 0 40 15" width="100%" height="100%"><path d="M2 8 Q 7 1, 12 8 T 22 8 T 32 8 T 38 6" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" /></svg>
          )}
        </i>
      ))}
    </div>
  );
}

// A balloon on a curly string.
function Balloon({ color, className, dark }: { color: string; className: string; dark?: boolean }) {
  const line = dark ? '#FFFFFF' : INK;
  return (
    <svg className={`sp-balloon ${className}`} viewBox="0 0 80 190" aria-hidden="true">
      <path d="M40 100 C 34 118, 48 130, 40 146 S 34 172, 42 188" fill="none" stroke={line} strokeOpacity={dark ? 0.6 : 0.45} strokeWidth="1.6" />
      <ellipse cx="40" cy="48" rx="34" ry="42" fill={color} stroke={line} strokeWidth="3" />
      <path d="M34 92 L46 92 L42 100 L38 100 Z" fill={color} stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="27" cy="32" rx="7" ry="12" fill="#fff" opacity="0.55" transform="rotate(-24 27 32)" />
    </svg>
  );
}

// A striped party hat with a pompom, perched on the RSVP card.
function PartyHat() {
  return (
    <svg className="sp-hat" viewBox="0 0 100 120" aria-hidden="true">
      <defs>
        <clipPath id="sp-hat-clip"><path d="M50 14 L88 108 Q 50 120, 12 108 Z" /></clipPath>
      </defs>
      <g clipPath="url(#sp-hat-clip)">
        <rect x="0" y="0" width="100" height="120" fill={SKY} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="-20" y={22 + i * 22} width="140" height="10" fill={SUNNY} transform={`rotate(-18 50 ${27 + i * 22})`} />)}
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={30 + i * 14} cy={60 + (i % 2) * 22} r="3.4" fill={STRAWBERRY} />)}
      </g>
      <path d="M50 14 L88 108 Q 50 120, 12 108 Z" fill="none" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      <g className="sp-hat-pom">
        <circle cx="50" cy="12" r="10" fill={STRAWBERRY} stroke={INK} strokeWidth="3" />
      </g>
    </svg>
  );
}

// What the banner photo frame shows before the host adds a photo: a
// three-layer cake with flickering candles, on a sunny wash with confetti.
export function SprinklesDefaultHero() {
  return (
    <div className="sp-cake" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', background: `radial-gradient(circle at 50% 30%, #FFF3C4, ${BUTTER} 45%, #FFD9A8)`, overflow: 'hidden' }}>
      <style>{`
        @keyframes sp-flame { 0%, 100% { transform: scale(1, 1) rotate(-3deg); } 50% { transform: scale(0.88, 1.12) rotate(3deg); } }
        .sp-cake .sp-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: sp-flame 0.9s ease-in-out infinite; }
        .sp-cake .sp-flame:nth-of-type(2n) { animation-duration: 1.1s; animation-delay: -0.3s; }
        @media (prefers-reduced-motion: reduce) { .sp-cake .sp-flame { animation: none; } }
      `}</style>
      <svg viewBox="0 0 300 300" style={{ width: '88%', height: 'auto', marginBottom: '4%' }} aria-hidden="true">
        {/* confetti behind */}
        <rect x="30" y="40" width="16" height="6" rx="3" fill={STRAWBERRY} transform="rotate(30 38 43)" />
        <circle cx="262" cy="54" r="6" fill={MINT} />
        <rect x="244" y="120" width="16" height="6" rx="3" fill={GRAPE} transform="rotate(-40 252 123)" />
        <circle cx="44" cy="140" r="5" fill={SKY} />
        <path d="M250 196 l6 -12 l6 12 z" fill={TANGERINE} />
        {/* plate */}
        <ellipse cx="150" cy="276" rx="128" ry="14" fill="#fff" stroke={INK} strokeWidth="3.5" />
        {/* bottom tier */}
        <rect x="48" y="196" width="204" height="78" rx="14" fill={BUBBLEGUM} stroke={INK} strokeWidth="3.5" />
        <path d="M48 214 q 17 22 34 0 q 17 22 34 0 q 17 22 34 0 q 17 22 34 0 q 17 22 34 0 q 17 22 34 0" fill="#fff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        {[70, 110, 150, 190, 230].map((x, i) => <circle key={x} cx={x} cy="252" r="5" fill={[SUNNY, MINT, SKY, GRAPE, STRAWBERRY][i]} />)}
        {/* middle tier */}
        <rect x="76" y="134" width="148" height="64" rx="12" fill={SKY} stroke={INK} strokeWidth="3.5" />
        <path d="M76 150 q 18.5 20 37 0 q 18.5 20 37 0 q 18.5 20 37 0 q 18.5 20 37 0" fill={SUNNY} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        {[[96, 180, 20], [124, 172, -30], [152, 184, 60], [180, 174, -10], [204, 182, 40]].map(([x, y, r], i) => <rect key={i} x={x} y={y} width="12" height="4.5" rx="2.2" fill={['#fff', STRAWBERRY, '#fff', MINT, '#fff'][i]} transform={`rotate(${r} ${x + 6} ${y + 2})`} />)}
        {/* top tier */}
        <rect x="104" y="88" width="92" height="48" rx="10" fill={MINT} stroke={INK} strokeWidth="3.5" />
        <path d="M104 102 q 11.5 16 23 0 q 11.5 16 23 0 q 11.5 16 23 0 q 11.5 16 23 0" fill="#fff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        {/* candles */}
        {[122, 150, 178].map((x, i) => (
          <g key={x}>
            <rect x={x - 5} y="52" width="10" height="38" rx="3" fill={[STRAWBERRY, SUNNY, GRAPE][i]} stroke={INK} strokeWidth="3" />
            <path className="sp-flame" d={`M${x} 26 C ${x + 9} 38, ${x + 7} 48, ${x} 48 C ${x - 7} 48, ${x - 9} 38, ${x} 26 Z`} fill={TANGERINE} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        ))}
      </svg>
    </div>
  );
}

// ─── dashboard card preview ──────────────────────────────

export function HeroPreview({ heading, eventDate, city, country, bannerImage }: ThemePreviewProps) {
  const loc = [city, country].filter(Boolean).join(', ');
  const d = eventDate ? new Date(eventDate + 'T00:00:00') : null;
  const ok = d && !Number.isNaN(d.getTime());
  return (
    <div style={{ position: 'relative', width: '100%', height: 280, background: `${SPRINKLE_TILE} 0 0 / 120px 120px, ${CREAM}`, overflow: 'hidden', display: 'grid', gridTemplateColumns: '58% 42%', alignItems: 'center', fontFamily: "'Nunito', system-ui, sans-serif" }}>
      <PreviewFont href="https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Caveat:wght@700&display=swap" />
      <div style={{ padding: '0 10px 0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <p style={{ margin: 0, fontFamily: "'Caveat', cursive", fontWeight: 700, fontSize: 20, color: STRAWBERRY, lineHeight: 1 }}>Let’s party!</p>
        <h2 style={{ margin: 0, fontFamily: "'Fredoka', system-ui, sans-serif", fontWeight: 700, fontSize: 'clamp(20px, 3vw, 28px)', lineHeight: 1.02, color: INK, textShadow: `2px 2px 0 ${SUNNY}` }}>{heading || 'Sprinkles'}</h2>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <div style={{ width: 62, height: 74, background: '#fff', padding: '4px 4px 12px', border: `2px solid ${INK}`, transform: 'rotate(-5deg)', flexShrink: 0, position: 'relative' }}>
            <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
              {bannerImage
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src={bannerImage} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                : <SprinklesDefaultHero />}
            </div>
          </div>
          {ok && (
            <div style={{ width: 62, height: 62, clipPath: BURST, background: STRAWBERRY, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: "'Fredoka', sans-serif", flexShrink: 0 }}>
              <span style={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>{d!.getDate()}</span>
              <span style={{ fontSize: 8, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>{d!.toLocaleDateString('en-US', { month: 'short' })}</span>
            </div>
          )}
        </div>
        {loc && <p style={{ margin: 0, fontSize: 10, fontWeight: 700, color: INK, opacity: 0.75 }}>{loc}</p>}
      </div>
      <div style={{ padding: '0 14px 0 4px' }}>
        <div style={{ background: '#fff', border: `2.5px solid ${INK}`, borderRadius: 14, boxShadow: `5px 5px 0 ${GRAPE}`, overflow: 'hidden' }}>
          <div style={{ background: STRAWBERRY, color: '#fff', textAlign: 'center', padding: '8px 6px 6px', fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 16 }}>RSVP</div>
          <div style={{ padding: '10px 10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[0, 1].map((i) => <div key={i} style={{ height: 14, borderRadius: 6, border: '1.5px solid rgba(43,35,80,0.2)' }} />)}
            <div style={{ height: 18, borderRadius: 999, background: SUNNY, border: `2px solid ${INK}`, marginTop: 2 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── styles ──────────────────────────────────────────────

const css = `
  .sp {
    --sp-cream: ${CREAM}; --sp-butter: ${BUTTER}; --sp-sunny: ${SUNNY}; --sp-tangerine: ${TANGERINE};
    --sp-strawberry: ${STRAWBERRY}; --sp-bubblegum: ${BUBBLEGUM}; --sp-mint: ${MINT}; --sp-mint-soft: ${MINT_SOFT};
    --sp-sky: ${SKY}; --sp-sky-soft: ${SKY_SOFT}; --sp-grape: ${GRAPE}; --sp-grape-deep: ${GRAPE_DEEP}; --sp-peach-soft: ${PEACH_SOFT};
    --sp-ink: ${INK}; --sp-ink-soft: rgba(43,35,80,0.78);
    --sp-font-display: 'Fredoka', 'Baloo 2', system-ui, sans-serif;
    --sp-font-hand: 'Caveat', 'Comic Sans MS', cursive;
    --sp-font-sans: 'Nunito', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --sp-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
    --sp-sc: 22px; /* scallop size */
  }
  .sp * { box-sizing: border-box; }
  .sp { margin: 0; background: var(--sp-cream); color: var(--sp-ink); font-family: var(--sp-font-sans); font-size: 16px; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
  .sp img { max-width: 100%; }

  /* ─ motion ─ */
  @keyframes sp-in { from { opacity: 0; transform: translateY(22px) scale(0.98); } to { opacity: 1; transform: none; } }
  @keyframes sp-pop { 0% { opacity: 0; transform: scale(0.4) rotate(var(--sp-rot, 0deg)); } 70% { opacity: 1; transform: scale(1.08) rotate(var(--sp-rot, 0deg)); } 100% { opacity: 1; transform: scale(1) rotate(var(--sp-rot, 0deg)); } }
  @keyframes sp-float { 0%, 100% { transform: translateY(0) rotate(var(--sp-r)); } 50% { transform: translateY(-14px) rotate(calc(var(--sp-r) + 25deg)); } }
  @keyframes sp-bob { 0%, 100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-16px) rotate(3deg); } }
  @keyframes sp-spin { to { transform: rotate(360deg); } }
  @keyframes sp-wiggle { 0%, 100% { transform: rotate(-8deg); } 50% { transform: rotate(6deg); } }
  @keyframes sp-pom { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }

  .sp .sp-confetti { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
  .sp .sp-bit { position: absolute; display: block; animation: sp-float 7s ease-in-out infinite; transform: rotate(var(--sp-r)); }
  .sp .sp-bit.dot { border-radius: 50%; background: currentColor; }
  .sp .sp-bit.stick { border-radius: 999px; background: currentColor; }
  .sp .sp-bit.ring { border-radius: 50%; border: 4px solid currentColor; }
  .sp .sp-bit.tri { background: currentColor; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
  .sp .sp-bit.star { background: currentColor; clip-path: polygon(50% 0, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%); animation-duration: 9s; }
  .sp .sp-bit svg { display: block; overflow: visible; }

  .sp .sp-balloon { position: absolute; width: clamp(54px, 6vw, 84px); height: auto; z-index: 1; pointer-events: none; animation: sp-bob 6s ease-in-out infinite; filter: drop-shadow(4px 6px 0 rgba(43,35,80,0.12)); }

  @media (prefers-reduced-motion: reduce) {
    .sp *, .sp *::before, .sp *::after { animation: none !important; transition: none !important; }
  }

  /* ─ type ─ */
  .sp .eyebrow { font-family: var(--sp-font-hand); font-size: clamp(26px, 2.6vw, 32px); font-weight: 700; color: var(--sp-strawberry); margin: 0 0 2px; line-height: 1.1; transform: rotate(-2deg); display: inline-block; }
  .sp .eyebrow.on-dark { color: var(--sp-sunny); }
  .sp .section-title { font-family: var(--sp-font-display); font-weight: 700; font-size: clamp(42px, 5.6vw, 72px); color: var(--sp-ink); margin: 0 0 14px; line-height: 1.02; letter-spacing: -0.5px; text-shadow: 0.06em 0.06em 0 var(--sp-sunny); }
  .sp .section-title.on-dark { color: #fff; text-shadow: 0.06em 0.06em 0 var(--sp-grape-deep); }
  .sp .sp-squiggle { display: block; margin: 0 auto 34px; width: 120px; height: 14px; }

  /* ─ layout ─ */
  .sp .wrap { max-width: 760px; margin: 0 auto; position: relative; z-index: 2; }
  .sp .wrap-wide { max-width: 1140px; margin: 0 auto; position: relative; z-index: 2; }
  .sp .section { position: relative; padding: calc(110px + var(--sp-sc)) 26px 110px; background: var(--sp-cream); }
  .sp .section-center { text-align: center; }
  /* frosting: every section after the banner has a scalloped top edge,
     tucked over the one before it (works with the host's own backgrounds too) */
  .sp .sp-scallop { margin-top: calc(-1 * var(--sp-sc));
    -webkit-mask: radial-gradient(var(--sp-sc) at 50% 100%, #000 calc(100% - 0.5px), transparent) 0 0 / calc(2 * var(--sp-sc)) var(--sp-sc) repeat-x, linear-gradient(#000 0 0) 0 calc(var(--sp-sc) - 1px) / 100% calc(100% - var(--sp-sc) + 1px) no-repeat;
            mask: radial-gradient(var(--sp-sc) at 50% 100%, #000 calc(100% - 0.5px), transparent) 0 0 / calc(2 * var(--sp-sc)) var(--sp-sc) repeat-x, linear-gradient(#000 0 0) 0 calc(var(--sp-sc) - 1px) / 100% calc(100% - var(--sp-sc) + 1px) no-repeat; }
  .sp .bg-cream { background: ${SPRINKLE_TILE} 0 0 / 160px 160px, var(--sp-cream); }
  .sp .bg-butter { background: var(--sp-butter); }
  .sp .bg-mint { background: var(--sp-mint-soft); }
  .sp .bg-sky { background: var(--sp-sky-soft); }
  .sp .bg-peach { background: var(--sp-peach-soft); }
  .sp .bg-grape { background: var(--sp-grape); }
  .sp .bg-ink { background: var(--sp-ink); }
  @media (max-width: 640px) { .sp { --sp-sc: 16px; } .sp .section { padding: calc(80px + var(--sp-sc)) 18px 84px; } }

  /* ─ sticker cards and buttons: chunky outline, offset shadow ─ */
  .sp .sticker { position: relative; background: #fff; border: 3px solid var(--sp-ink); border-radius: 26px; box-shadow: 8px 8px 0 var(--sp-ink); }
  .sp .btn { font-family: var(--sp-font-display); font-size: 17px; font-weight: 600; letter-spacing: 0.3px; padding: 15px 30px; border-radius: 999px; border: 3px solid var(--sp-ink); background: var(--sp-strawberry); color: #fff; cursor: pointer; box-shadow: 4px 4px 0 var(--sp-ink); text-decoration: none; display: inline-block; line-height: 1.1; height: auto; transition: transform 0.25s var(--sp-bounce), box-shadow 0.25s var(--sp-bounce), background 0.25s ease; }
  .sp .btn:hover { transform: translate(-2px, -3px) rotate(-1.5deg); box-shadow: 6px 7px 0 var(--sp-ink); }
  .sp .btn:active { transform: translate(3px, 3px); box-shadow: 1px 1px 0 var(--sp-ink); }
  .sp .btn:disabled { opacity: 0.7; cursor: default; }
  .sp .btn-outline { background: #fff; color: var(--sp-ink); }
  .sp .btn-outline:hover { background: var(--sp-sunny); }
  .sp .btn-outline.on-dark { background: var(--sp-sunny); color: var(--sp-ink); border-color: var(--sp-ink); }
  .sp .btn-outline.on-dark:hover { background: #fff; }

  /* ─ form fields ─ */
  .sp input, .sp textarea, .sp select { font-family: var(--sp-font-sans); font-size: 16px; font-weight: 600; padding: 13px 16px; border: 2.5px solid rgba(43,35,80,0.22); border-radius: 14px; outline: none; background: #fff; color: var(--sp-ink); width: 100%; display: block; transition: border-color 0.2s ease, box-shadow 0.2s ease; }
  .sp input:focus, .sp textarea:focus, .sp select:focus { border-color: var(--sp-grape); box-shadow: 0 0 0 4px rgba(255,200,61,0.55); }
  .sp input::placeholder, .sp textarea::placeholder { color: rgba(43,35,80,0.38); font-weight: 400; }
  .sp label.field-label { font-family: var(--sp-font-display); font-size: 15px; font-weight: 600; color: var(--sp-ink); display: block; margin-bottom: 7px; }
  .sp .radio-label, .sp .check-label { display: flex; align-items: center; gap: 10px; font-size: 15.5px; font-weight: 600; color: var(--sp-ink); cursor: pointer; }
  .sp .radio-label input, .sp .check-label input { width: 20px; height: 20px; border: none; padding: 0; accent-color: var(--sp-strawberry); box-shadow: none; flex-shrink: 0; }
  .sp .attend-options { display: flex; gap: 10px 22px; margin-top: 6px; flex-wrap: wrap; }
  .sp .check-hint { font-size: 13px; color: var(--sp-ink-soft); margin: 4px 0 0; }
  .sp .rsvp-error { color: #C62839; font-size: 14px; font-weight: 700; margin: 0; }
  .sp .rsvp-success { text-align: center; padding: 26px 0 10px; }
  .sp .rsvp-headline { font-family: var(--sp-font-display); font-size: 40px; font-weight: 700; color: var(--sp-strawberry); margin: 0 0 8px; line-height: 1.1; }
  .sp .rsvp-sub { font-size: 15px; color: var(--sp-ink); margin: 0; }
  .sp .rsvp-form { display: flex; flex-direction: column; gap: 16px; }
  .sp .rsvp-form .btn { width: 100% !important; margin-top: 4px; background: var(--sp-sunny); color: var(--sp-ink); font-size: 18px; text-transform: uppercase; letter-spacing: 1px; }
  .sp label.field-label::first-letter { text-transform: uppercase; }
  .sp label.field-label { display: block; }

  /* ═════ HERO: the party on the left, the RSVP card on the right ═════ */
  .sp .hero { position: relative; overflow: hidden; padding: 90px 4vw 120px; background: ${SPRINKLE_TILE} 0 0 / 160px 160px, radial-gradient(ellipse 50% 60% at 12% 20%, rgba(255,158,196,0.35), transparent 70%), radial-gradient(ellipse 45% 55% at 90% 85%, rgba(77,178,242,0.25), transparent 70%), radial-gradient(ellipse 40% 50% at 70% 10%, rgba(255,200,61,0.35), transparent 70%), var(--sp-cream); }
  .sp .hero-grid { position: relative; z-index: 2; max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr); gap: clamp(36px, 5vw, 80px); align-items: center; }
  .sp .hero.solo .hero-grid { grid-template-columns: minmax(0, 820px); justify-content: center; }

  .sp .hero-party > * { animation: sp-in 0.9s var(--sp-bounce) both; }
  .sp .hero-eyebrow { animation-delay: 0.1s !important; font-family: var(--sp-font-hand); font-weight: 700; font-size: clamp(30px, 3vw, 40px); color: var(--sp-strawberry); margin: 0 0 4px; line-height: 1.1; display: inline-block; transform: rotate(-3deg); }
  .sp .hero-name { animation-delay: 0.2s !important; font-family: var(--sp-font-display); font-weight: 700; font-size: clamp(50px, 6.4vw, 100px); line-height: 0.98; letter-spacing: -1px; color: var(--sp-ink); margin: 0 0 30px; text-shadow: 0.05em 0.05em 0 var(--sp-sunny), 0.1em 0.1em 0 var(--sp-strawberry); overflow-wrap: anywhere; }
  .sp .hero-row { animation-delay: 0.35s !important; display: flex; align-items: center; gap: clamp(20px, 3vw, 40px); flex-wrap: wrap; }

  /* the photo as a taped-on polaroid */
  .sp .polaroid { --sp-rot: -4deg; position: relative; width: clamp(200px, 19vw, 270px); flex-shrink: 0; background: #fff; padding: 12px 12px 0; border: 3px solid var(--sp-ink); border-radius: 6px; box-shadow: 8px 10px 0 rgba(43,35,80,0.9); transform: rotate(var(--sp-rot)); transition: transform 0.4s var(--sp-bounce); }
  .sp .polaroid:hover { transform: rotate(0deg) scale(1.03); }
  .sp .polaroid-photo { position: relative; aspect-ratio: 4 / 5; overflow: hidden; border: 2px solid var(--sp-ink); background: var(--sp-butter); }
  .sp .polaroid-photo .hero-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .sp .polaroid-caption { font-family: var(--sp-font-hand); font-weight: 700; font-size: 26px; text-align: center; color: var(--sp-ink); margin: 0; padding: 8px 0 10px; line-height: 1; }
  .sp .tape { position: absolute; width: 84px; height: 26px; top: -15px; background: repeating-linear-gradient(45deg, rgba(255,158,196,0.85) 0 8px, rgba(255,255,255,0.75) 8px 16px); border: 2px solid rgba(43,35,80,0.25); z-index: 3; }
  .sp .tape.l { left: -18px; transform: rotate(-24deg); }
  .sp .tape.r { right: -18px; transform: rotate(28deg); background: repeating-linear-gradient(45deg, rgba(82,207,168,0.85) 0 8px, rgba(255,255,255,0.75) 8px 16px); }

  .sp .hero-facts { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; min-width: 0; flex: 1 1 220px; }
  /* the date as a starburst sticker */
  .sp .burst-wrap { filter: drop-shadow(5px 6px 0 var(--sp-ink)); animation: sp-pop 0.8s var(--sp-bounce) 0.55s both; --sp-rot: 8deg; }
  .sp .burst { width: clamp(132px, 12vw, 160px); aspect-ratio: 1; clip-path: ${BURST}; background: var(--sp-ink); display: grid; place-items: center; transition: transform 0.6s var(--sp-bounce); }
  .sp .burst:hover { transform: rotate(-12deg) scale(1.05); }
  .sp .burst-inner { width: calc(100% - 7px); aspect-ratio: 1; clip-path: ${BURST}; background: var(--sp-strawberry); display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; font-family: var(--sp-font-display); text-align: center; line-height: 1; }
  .sp .burst-weekday { font-size: 12px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; opacity: 0.95; }
  .sp .burst-day { font-size: clamp(46px, 4.4vw, 58px); font-weight: 700; margin: 2px 0 1px; }
  .sp .burst-month { font-size: 14px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; }
  .sp .chip { display: inline-flex; align-items: center; gap: 10px; padding: 9px 18px 9px 10px; border-radius: 999px; background: #fff; border: 2.5px solid var(--sp-ink); font-family: var(--sp-font-display); font-weight: 600; font-size: 17px; color: var(--sp-ink); line-height: 1.25; max-width: 100%; }
  .sp .chip-icon { width: 30px; height: 30px; flex-shrink: 0; border-radius: 50%; display: grid; place-items: center; border: 2px solid var(--sp-ink); }
  .sp .chip-icon.sun { background: var(--sp-sunny); }
  .sp .chip-icon.mint { background: var(--sp-mint); }
  .sp .chip-icon.sky { background: var(--sp-sky); }
  .sp .chip .hero-date, .sp .chip .hero-loc { margin: 0; font: inherit; color: inherit; }
  .sp .hero-actions { animation-delay: 0.5s !important; display: flex; gap: 14px; flex-wrap: wrap; margin-top: 36px; }
  /* the wrapper round the RSVP (or gift exchange) button: a flex box, so the
     button fills it and matches the others' height */
  .sp .hero-actions > span { display: inline-flex; }
  .sp .hero-actions > span > * { flex: 1 1 auto; }
  .sp .hero-actions .only-phone { display: none; }

  /* the RSVP card: a ticket with a party hat on it */
  .sp .hero-rsvp { position: relative; animation: sp-in 1s var(--sp-bounce) 0.3s both; }
  .sp .ticket { position: relative; border-radius: 30px; box-shadow: 12px 12px 0 var(--sp-grape); }
  .sp .ticket-head { position: relative; background: var(--sp-strawberry); color: #fff; text-align: center; padding: 30px 26px 40px; border-radius: 27px 27px 0 0; border-bottom: 3px solid var(--sp-ink); }
  /* a scalloped edge, like a party banner */
  .sp .ticket-head::after { content: ''; position: absolute; left: 0; right: 0; bottom: -15px; height: 14px; background: radial-gradient(circle at 12px 0, var(--sp-strawberry) 9px, transparent 9.5px) -2px 0 / 24px 14px repeat-x; filter: drop-shadow(0 2.5px 0 var(--sp-ink)); }
  .sp .ticket-head .eyebrow { color: var(--sp-sunny); }
  .sp .ticket-head .section-title { color: #fff; font-size: clamp(40px, 4vw, 56px); margin: 0; text-shadow: 0.06em 0.06em 0 var(--sp-ink); }
  .sp .ticket-body { padding: 40px clamp(20px, 3vw, 38px) 34px; }
  .sp .sp-hat { position: absolute; top: -66px; right: 22px; width: 84px; height: auto; z-index: 4; transform: rotate(16deg); transform-origin: 50% 100%; animation: sp-wiggle 4s ease-in-out infinite; filter: drop-shadow(4px 5px 0 rgba(43,35,80,0.2)); }
  .sp .sp-hat-pom { transform-box: fill-box; animation: sp-pom 1.4s ease-in-out infinite; }

  .sp .hero .sp-balloon.a { left: 1.5vw; top: 54%; }
  .sp .hero .sp-balloon.b { right: 1vw; top: 6%; animation-delay: -2.5s; width: clamp(44px, 4.6vw, 66px); }

  @media (max-width: 980px) {
    .sp .hero { padding: 64px 20px 100px; }
    .sp .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 90px; }
    .sp .hero-party { text-align: center; }
    .sp .hero-row, .sp .hero-actions { justify-content: center; }
    .sp .hero-facts { align-items: center; flex: 0 1 auto; }
    .sp .hero-actions .only-phone { display: inline-flex; }
    .sp .hero-rsvp { max-width: 600px; width: 100%; margin: 0 auto; }
    .sp .hero .sp-balloon.a { top: auto; bottom: 30px; }
  }
  @media (max-width: 520px) {
    .sp .hero-name { font-size: clamp(44px, 13vw, 64px); }
    .sp .polaroid { width: 74%; max-width: 270px; }
    .sp .hero-row { flex-direction: column; gap: 30px; }
    .sp .ticket { box-shadow: 8px 8px 0 var(--sp-grape); }
    .sp .chip { font-size: 15.5px; }
    .sp .sp-hat { width: 66px; top: -52px; }
    .sp .hero .sp-balloon.b { display: none; }
  }

  /* ═════ WHERE & WHEN ═════ */
  .sp .details-grid { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 44px; align-items: stretch; margin-top: 10px; text-align: left; }
  .sp .details-grid.single { grid-template-columns: minmax(0, 560px); justify-content: center; }
  .sp .details-cards { display: flex; flex-direction: column; gap: 30px; }
  .sp .fact-card { padding: 28px 30px 28px 102px; min-height: 130px; transition: transform 0.35s var(--sp-bounce); }
  .sp .fact-card:nth-child(1) { transform: rotate(-1.2deg); }
  .sp .fact-card:nth-child(2) { transform: rotate(1deg); }
  .sp .fact-card:hover { transform: rotate(0) translateY(-4px); }
  .sp .fact-icon { position: absolute; left: 24px; top: 26px; width: 58px; height: 58px; border-radius: 18px; border: 3px solid var(--sp-ink); display: grid; place-items: center; }
  .sp .fact-label { font-family: var(--sp-font-hand); font-weight: 700; font-size: 28px; color: var(--sp-strawberry); margin: 0 0 4px; line-height: 1; }
  .sp .fact-main { font-family: var(--sp-font-display); font-weight: 700; font-size: 23px; line-height: 1.25; margin: 0 0 4px; color: var(--sp-ink); }
  .sp .fact-sub { font-size: 15.5px; font-weight: 600; color: var(--sp-ink-soft); margin: 0 0 2px; line-height: 1.55; }
  .sp .fact-card .btn { margin-top: 16px; font-size: 15px; padding: 11px 22px; }
  .sp .map-frame { position: relative; min-height: 380px; border-radius: 30px; overflow: hidden; border: 3px solid var(--sp-ink); box-shadow: 10px 10px 0 var(--sp-sunny), 10px 10px 0 3px var(--sp-ink); transform: rotate(1.2deg); }
  .sp .map-frame iframe { position: absolute; inset: 0; border: 0; width: 100%; height: 100%; display: block; }
  .sp .map-pin { position: absolute; top: -26px; left: 50%; margin-left: -26px; width: 52px; z-index: 2; animation: sp-bob 3s ease-in-out infinite; }
  @media (max-width: 820px) { .sp .details-grid { grid-template-columns: minmax(0, 1fr); gap: 50px; } .sp .map-frame { min-height: 300px; aspect-ratio: 4 / 3; } }
  @media (max-width: 480px) { .sp .fact-card { padding: 92px 22px 24px; text-align: center; } .sp .fact-icon { left: 50%; margin-left: -29px; top: 20px; } }

  /* ═════ GALLERY: scattered polaroids ═════ */
  .sp .sp-gallery > div { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; gap: 28px !important; }
  .sp .sp-gallery button[style*="zoom-in"] { aspect-ratio: 1 !important; border: 9px solid #fff !important; border-bottom-width: 30px !important; outline: 3px solid var(--sp-ink); box-shadow: 7px 8px 0 rgba(43,35,80,0.85); transform: rotate(-3deg); transition: transform 0.4s var(--sp-bounce) !important; }
  .sp .sp-gallery button[style*="zoom-in"]:nth-child(2n) { transform: rotate(2.5deg); }
  .sp .sp-gallery button[style*="zoom-in"]:nth-child(3n) { transform: rotate(-1deg); }
  .sp .sp-gallery button[style*="zoom-in"]:hover { transform: rotate(0) scale(1.06); z-index: 2; position: relative; }
  .sp .gallery-lightbox { background: rgba(43,35,80,0.94) !important; }
  .sp .gallery-lightbox-img { border: 10px solid #fff; border-radius: 6px !important; }
  .sp .gallery-lightbox-btn { background: var(--sp-sunny) !important; color: var(--sp-ink) !important; border: 3px solid var(--sp-ink) !important; }
  .sp .gallery-lightbox-count { color: #fff !important; font-family: var(--sp-font-display) !important; }
  @media (max-width: 760px) { .sp .sp-gallery > div { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 20px !important; } }

  /* ═════ STORY ═════ */
  .sp .story-text { font-size: clamp(18px, 1.8vw, 21px); line-height: 1.8; font-weight: 600; color: var(--sp-ink-soft); margin: 0 auto; max-width: 620px; }
  .sp .section .sp-balloon.a { left: 4vw; top: 18%; }
  .sp .section .sp-balloon.b { right: 5vw; top: 46%; animation-delay: -3s; }
  @media (max-width: 760px) { .sp .section .sp-balloon { width: 44px; } .sp .section .sp-balloon.a { left: 2vw; top: 6%; } .sp .section .sp-balloon.b { right: 2vw; top: auto; bottom: 20px; } }

  /* ═════ COUNTDOWN: grape, a sticker per number ═════ */
  .sp .countdown-shell { padding: calc(100px + var(--sp-sc)) 20px 110px; text-align: center; background: ${SPRINKLE_TILE} 0 0 / 160px 160px, var(--sp-grape); }
  .sp .countdown-wrap { position: relative; z-index: 2; }
  .sp .countdown-heading { font-family: var(--sp-font-display); font-weight: 700; font-size: clamp(40px, 5.4vw, 68px); color: #fff; margin: 0 0 44px; line-height: 1.05; text-shadow: 0.06em 0.06em 0 var(--sp-grape-deep); }
  .sp .countdown-row { display: flex; justify-content: center; gap: clamp(12px, 2.6vw, 30px); flex-wrap: wrap; }
  .sp .countdown-block { width: clamp(86px, 12vw, 138px); aspect-ratio: 1; border-radius: 28px; border: 3px solid var(--sp-ink); box-shadow: 6px 6px 0 var(--sp-ink); display: flex; flex-direction: column; align-items: center; justify-content: center; transition: transform 0.35s var(--sp-bounce); }
  .sp .countdown-block:nth-child(1) { background: var(--sp-sunny); transform: rotate(-4deg); }
  .sp .countdown-block:nth-child(2) { background: var(--sp-mint); transform: rotate(3deg); }
  .sp .countdown-block:nth-child(3) { background: var(--sp-bubblegum); transform: rotate(-2deg); }
  .sp .countdown-block:nth-child(4) { background: var(--sp-sky); transform: rotate(4deg); }
  .sp .countdown-block:hover { transform: rotate(0) scale(1.08); }
  .sp .countdown-value { font-family: var(--sp-font-display); font-weight: 700; font-size: clamp(34px, 5vw, 60px); color: var(--sp-ink); line-height: 1; }
  .sp .countdown-label { font-family: var(--sp-font-display); font-size: 13px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; color: var(--sp-ink); margin-top: 6px; }
  @media (max-width: 480px) { .sp .countdown-row { gap: 10px; } .sp .countdown-block { width: 70px; border-radius: 18px; box-shadow: 4px 4px 0 var(--sp-ink); } .sp .countdown-value { font-size: 28px; } .sp .countdown-label { font-size: 10px; } }

  /* ═════ PROGRAM: a row of tickets ═════ */
  .sp .schedule-day { margin: 0 auto 40px; max-width: 700px; }
  .sp .schedule-day:last-child { margin-bottom: 0; }
  .sp .schedule-day-title { font-family: var(--sp-font-hand); font-weight: 700; font-size: 34px; color: var(--sp-grape-deep); margin: 0 0 16px; }
  .sp .prog-list { display: flex; flex-direction: column; gap: 18px; text-align: left; }
  .sp .prog-row { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 20px; padding: 16px 22px 16px 16px; border-radius: 22px; box-shadow: 5px 5px 0 var(--sp-ink); transition: transform 0.3s var(--sp-bounce); }
  .sp .prog-row:hover { transform: translateX(6px) rotate(-0.6deg); }
  .sp .prog-time { font-family: var(--sp-font-display); font-weight: 700; font-size: 16px; color: var(--sp-ink); padding: 10px 16px; border-radius: 14px; border: 2.5px solid var(--sp-ink); white-space: nowrap; margin: 0; }
  .sp .prog-row:nth-child(4n+1) .prog-time { background: var(--sp-sunny); }
  .sp .prog-row:nth-child(4n+2) .prog-time { background: var(--sp-mint); }
  .sp .prog-row:nth-child(4n+3) .prog-time { background: var(--sp-bubblegum); }
  .sp .prog-row:nth-child(4n+4) .prog-time { background: var(--sp-sky); }
  .sp .prog-name { font-family: var(--sp-font-display); font-weight: 600; font-size: 21px; margin: 0; line-height: 1.25; }
  .sp .prog-loc { font-size: 14.5px; font-weight: 600; color: var(--sp-ink-soft); margin: 2px 0 0; }
  @media (max-width: 520px) { .sp .prog-row { grid-template-columns: minmax(0, 1fr); gap: 10px; } .sp .prog-time { justify-self: start; } }

  /* ═════ forms below the banner (Potluck, Gift exchange) ═════ */
  .sp .form-card { max-width: 600px; margin: 0 auto; text-align: left; padding: 44px clamp(20px, 4vw, 44px) 36px; }
  .sp .form-card > .center { text-align: center; }

  /* ═════ REGISTRY / WISH LIST ═════ */
  .sp .registry-card { max-width: 760px; margin: 0 auto; padding: 56px clamp(22px, 5vw, 60px) 52px; text-align: center; }
  .sp .registry-gift { width: 92px; height: auto; display: block; margin: -110px auto 12px; animation: sp-wiggle 3.6s ease-in-out infinite; }
  .sp .registry-description { font-size: 17px; font-weight: 600; color: var(--sp-ink-soft); margin: 0 auto 28px; line-height: 1.75; max-width: 540px; }
  .sp .registry-button { display: inline-block; font-family: var(--sp-font-display); font-size: 17px; font-weight: 600; padding: 15px 30px; border-radius: 999px; border: 3px solid var(--sp-ink); background: var(--sp-mint); color: var(--sp-ink); text-decoration: none; box-shadow: 4px 4px 0 var(--sp-ink); transition: transform 0.25s var(--sp-bounce), box-shadow 0.25s var(--sp-bounce); }
  .sp .registry-button:hover { transform: translate(-2px, -3px); box-shadow: 6px 7px 0 var(--sp-ink); }

  /* ═════ SONGS: ink, a spinning record ═════ */
  .sp .song-section { color: #fff; overflow: hidden; }
  .sp .song-section .record { position: absolute; right: -70px; top: 60px; width: 260px; height: 260px; border-radius: 50%; background: repeating-radial-gradient(circle, #1a1533 0 3px, #2f2858 3px 5px); border: 3px solid #000; animation: sp-spin 8s linear infinite; z-index: 0; opacity: 0.85; }
  .sp .song-section .record::after { content: ''; position: absolute; inset: 36%; border-radius: 50%; background: radial-gradient(circle, var(--sp-ink) 0 10%, var(--sp-sunny) 11%); }
  .sp .song-section .song-list { background: #fff; color: var(--sp-ink); border: 3px solid #000; border-radius: 22px; box-shadow: 6px 6px 0 var(--sp-sunny); padding: 6px 24px; max-width: 580px; margin: 0 auto; text-align: left; }
  .sp .song-section .song-row { border-bottom: 2px dashed rgba(43,35,80,0.15); padding: 12px 0; }
  .sp .song-section .song-row:last-child { border-bottom: none; }
  .sp .song-section .song-row .title { font-family: var(--sp-font-display); font-weight: 600; font-size: 18px; color: var(--sp-ink); }
  .sp .song-section .song-row .artist { color: var(--sp-ink-soft); }
  .sp .song-section input { border-color: rgba(255,255,255,0.4); }
  @media (max-width: 640px) { .sp .song-section .record { width: 160px; height: 160px; right: -60px; top: 30px; } }

  /* ═════ SHARE ═════ */
  .sp .share-wrap { position: relative; overflow: hidden; }
  .sp .share-band { position: relative; z-index: 2; padding: calc(100px + var(--sp-sc)) 24px 110px; text-align: center; }
  .sp .share-row { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
  .sp .share-hashtag { font-family: var(--sp-font-display); font-weight: 700; font-size: clamp(30px, 5.6vw, 64px); color: var(--sp-ink); margin: 0 0 30px; line-height: 1.1; overflow-wrap: anywhere; text-shadow: 0.05em 0.05em 0 #fff; }
  .sp .share-band .eyebrow.on-dark { color: var(--sp-grape-deep); }

  /* ═════ FOOTER ═════ */
  .sp .footer { position: relative; overflow: hidden; padding: calc(120px + var(--sp-sc)) 24px 60px; text-align: center; color: #fff; }
  .sp .footer > *:not(.sp-confetti):not(.sp-balloon) { position: relative; z-index: 2; }
  .sp .footer p { font-size: 16px; font-weight: 600; color: rgba(255,255,255,0.85); margin: 0 0 4px; }
  .sp .footer a { color: var(--sp-sunny); text-decoration: none; }
  .sp .footer .eyebrow { font-size: clamp(26px, 2.6vw, 32px); color: var(--sp-sunny); margin-bottom: 2px; }
  .sp .footer-signoff { font-family: var(--sp-font-display) !important; font-weight: 700; font-size: clamp(40px, 6vw, 72px) !important; color: #fff !important; margin: 34px 0 0 !important; line-height: 1.05; text-shadow: 0.06em 0.06em 0 var(--sp-strawberry); }
  .sp .footer-credit { font-size: 12px !important; color: rgba(255,255,255,0.45) !important; margin-top: 40px !important; }
  .sp .footer .sp-balloon.a { left: 6vw; top: 70px; }
  .sp .footer .sp-balloon.b { right: 7vw; top: 110px; animation-delay: -2s; }
  .sp .footer .sp-balloon.c { right: 15vw; top: 60px; animation-delay: -4s; width: clamp(40px, 4vw, 58px); }
  @media (max-width: 640px) { .sp .footer .sp-balloon.c { display: none; } .sp .footer .sp-balloon { width: 46px; } .sp .footer .sp-balloon.a { top: 40px; } .sp .footer .sp-balloon.b { top: 60px; } }
`;

function isVideoUrl(url: string) { return /\.(mp4|mov|webm|ogv)(\?|$)/i.test(url); }

// A hand-drawn squiggle under each section title.
function Squiggle({ color = STRAWBERRY }: { color?: string }) {
  return (
    <svg className="sp-squiggle" viewBox="0 0 120 14" aria-hidden="true">
      <path d="M3 7 Q 10.5 0, 18 7 T 33 7 T 48 7 T 63 7 T 78 7 T 93 7 T 108 7 T 117 6" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const ICON = {
  clock: <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke={INK} strokeWidth="2.6" /><path d="M12 7 V12 L15.5 14" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" /></svg>,
  pin: <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22 C 12 22, 5 14.5, 5 9.5 a7 7 0 0 1 14 0 C 19 14.5, 12 22, 12 22 Z" fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" /><circle cx="12" cy="9.5" r="2.6" fill={INK} /></svg>,
  screen: <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke={INK} strokeWidth="2.6" /><path d="M8 20 H16 M12 16 V20" stroke={INK} strokeWidth="2.6" strokeLinecap="round" /></svg>,
  calendar: <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" fill="#fff" stroke={INK} strokeWidth="2.2" /><path d="M3 10 H21" stroke={INK} strokeWidth="2.2" /><path d="M8 3 V7 M16 3 V7" stroke={INK} strokeWidth="2.2" strokeLinecap="round" /><circle cx="12" cy="15.5" r="2.2" fill={STRAWBERRY} /></svg>,
  bigPin: <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22 C 12 22, 5 14.5, 5 9.5 a7 7 0 0 1 14 0 C 19 14.5, 12 22, 12 22 Z" fill="#fff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" /><circle cx="12" cy="9.5" r="2.6" fill={STRAWBERRY} /></svg>,
};

function GiftBox() {
  return (
    <svg className="registry-gift" viewBox="0 0 100 100" aria-hidden="true">
      <rect x="14" y="42" width="72" height="50" rx="6" fill={SKY} stroke={INK} strokeWidth="3.4" />
      <rect x="8" y="30" width="84" height="18" rx="5" fill={SKY} stroke={INK} strokeWidth="3.4" />
      <rect x="44" y="30" width="12" height="62" fill={SUNNY} stroke={INK} strokeWidth="3" />
      <path d="M50 30 C 36 8, 18 18, 30 30 Z M50 30 C 64 8, 82 18, 70 30 Z" fill={STRAWBERRY} stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
    </svg>
  );
}

function MapPin() {
  return (
    <svg className="map-pin" viewBox="0 0 52 66" aria-hidden="true">
      <path d="M26 63 C 26 63, 4 38, 4 23 a22 22 0 0 1 44 0 C 48 38, 26 63, 26 63 Z" fill={STRAWBERRY} stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
      <circle cx="26" cy="23" r="8" fill="#fff" stroke={INK} strokeWidth="3" />
    </svg>
  );
}

type BurstParts = { weekday: string; day: string; month: string };
function burstParts(eventDate: string | undefined, locale: string): BurstParts | null {
  if (!eventDate || !/^\d{4}-\d{2}-\d{2}/.test(eventDate)) return null;
  const d = new Date(eventDate.slice(0, 10) + 'T12:00:00');
  if (Number.isNaN(d.getTime())) return null;
  const fmt = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, o).format(d).replace(/\.$/, '');
  return { weekday: fmt({ weekday: 'short' }), day: fmt({ day: 'numeric' }), month: fmt({ month: 'short' }) };
}

export default function Sprinkles({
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
  const burst = burstParts(eventDate, t.dateLocale);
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
  const textStyle: React.CSSProperties = { fontFamily: 'var(--sp-font-sans)', fontSize: 17, fontWeight: 600, lineHeight: 1.8, color: 'var(--sp-ink-soft)' };
  const gallery = galleryImages?.length ? galleryImages : demo ? DEFAULT_GALLERY_IMAGES : [];
  const heroSrc = bannerImage || '';

  // The RSVP card, in the banner (or on its own when the banner is hidden).
  const rsvpCard = rsvpOn ? (
    <div id="rsvp" className="hero-rsvp">
      <PartyHat />
      <div className="sticker ticket">
        <div className="ticket-head">
          <SectionText ctx={sectionTextCtx} k="rsvp.eyebrow" className="eyebrow" fallback={w.rsvpEyebrow} />
          <SectionText ctx={sectionTextCtx} k="rsvp.title" as="h2" className="section-title" fallback={w.rsvpTitle} />
        </div>
        <div className="ticket-body">
          <RsvpForm userPageId={userPageId} translations={t} disabled={formsDisabled} />
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="sp">
      {/* Each theme loads its own Google Fonts, only when it's rendered. */}
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap" />
      <style>{css}</style>
      {demo && <PreviewTopBar isLoggedIn={isLoggedIn} backToThemes />}

      {/* HERO — the party on the left, the RSVP card on the right */}
      {/* Hidden banner: the RSVP card it holds stays, as a section of its own. */}
      <Sec unit="banner" whenHidden={rsvpCard && <section className="section"><div style={{ maxWidth: 600, margin: '0 auto' }}>{rsvpCard}</div></section>}>
      <header className={`hero${rsvpOn ? '' : ' solo'}`}>
        <Confetti />
        <Balloon color={STRAWBERRY} className="a" />
        <Balloon color={MINT} className="b" />
        <div className="hero-grid">
          <div className="hero-party">
            {editSlots?.heroEyebrow ?? <p className="hero-eyebrow" style={{ whiteSpace: 'pre-line', ...heroTextStyle(heroStyle?.text.eyebrow, heroStyle?.size?.eyebrow, heroStyle?.font?.eyebrow) }}>{heroEyebrow || heroEyebrowDefault('sprinkles', language)}</p>}
            {editSlots?.heroName ?? <h1 className="hero-name" style={{ whiteSpace: 'pre-line', ...heroTextStyle(heroStyle?.text.name, heroStyle?.size?.name, heroStyle?.font?.name) }}>{heading}</h1>}

            <div className="hero-row">
              <div className="polaroid">
                <span className="tape l" aria-hidden="true" />
                <span className="tape r" aria-hidden="true" />
                <div className="polaroid-photo">
                  {editSlots?.heroBg ?? (
                    heroSrc ? (
                      isVideoUrl(heroSrc) ? (
                        <video className="hero-bg" src={heroSrc} autoPlay muted loop playsInline style={heroMediaStyle(heroObjectFit, heroObjectPosition)} />
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img className="hero-bg" src={heroSrc} alt="" fetchPriority="high" style={heroMediaStyle(heroObjectFit, heroObjectPosition)} />
                      )
                    ) : <SprinklesDefaultHero />
                  )}
                  {!editSlots?.heroBg && heroSrc && <HeroOverlay overlay={heroOverlay} />}
                </div>
                <p className="polaroid-caption">{w.photoCaption}</p>
              </div>

              <div className="hero-facts">
                {burst && (
                  <div className="burst-wrap">
                    <div className="burst"><div className="burst-inner">
                      <span className="burst-weekday">{burst.weekday}</span>
                      <span className="burst-day">{burst.day}</span>
                      <span className="burst-month">{burst.month}</span>
                    </div></div>
                  </div>
                )}
                {/* In the editor the date line opens the date and place editor. */}
                {editSlots?.heroDate ? (
                  eventDate ? <span className="chip"><span className="chip-icon sun">{ICON.clock}</span>{editSlots.heroDate}</span> : null
                ) : (
                  <>
                    {(formattedTime || when.date) && (
                      <span className="chip"><span className="chip-icon sun">{ICON.clock}</span><span className="hero-date" style={heroTextStyle(heroStyle?.text.date, heroStyle?.size?.date, heroStyle?.font?.date)}>{formattedTime || when.date}</span></span>
                    )}
                    {showVenue && place && <span className="chip"><span className="chip-icon mint">{ICON.pin}</span><span className="hero-loc">{place}</span></span>}
                    {showVirtual && <span className="chip"><span className="chip-icon sky">{ICON.screen}</span><span className="hero-loc">{w.online}</span></span>}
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
      {/* WHERE & WHEN — sticker cards and the map */}
      {(showVenue || showVirtual) && (
        <section id="details" className="section sp-scallop bg-mint section-center">
          <Confetti only={3} />
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="details.eyebrow" className="eyebrow" fallback={w.detailsEyebrow} />
            <SectionText ctx={sectionTextCtx} k="details.title" as="h2" className="section-title" fallback={w.detailsTitle} />
            <Squiggle color={GRAPE} />
            <div className={`details-grid${mapSrc ? '' : ' single'}`}>
              <div className="details-cards">
                {(when.date || formattedTime) && (
                  <div className="sticker fact-card">
                    <span className="fact-icon" style={{ background: SUNNY }}>{ICON.calendar}</span>
                    <p className="fact-label">{w.when}</p>
                    {when.date && <p className="fact-main">{when.date}</p>}
                    {formattedTime && <p className="fact-sub">{formattedTime}</p>}
                  </div>
                )}
                <div className="sticker fact-card">
                  <span className="fact-icon" style={{ background: BUBBLEGUM }}>{ICON.bigPin}</span>
                  <p className="fact-label">{w.where}</p>
                  {showVenue && (
                    <>
                      {venueName && <p className="fact-main">{venueName}</p>}
                      {streetAddress && <p className="fact-sub">{streetAddress}</p>}
                      {city && <p className="fact-sub">{[city, postalCode, country].filter(Boolean).join(', ')}</p>}
                      {mapsUrl && <a className="btn" href={mapsUrl} target="_blank" rel="noopener noreferrer">{t.getDirections}</a>}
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
                <div style={{ position: 'relative' }}>
                  <MapPin />
                  <div className="map-frame">
                    <iframe title="Venue map" src={mapSrc} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="gallery">
      {/* GALLERY — scattered polaroids. Hidden on a live page until there are
          some; theme previews show sample photos. */}
      {(editSlots?.gallery || gallery.length > 0) && (
        <section className="section sp-scallop bg-sky section-center">
          <Confetti only={4} />
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="gallery.eyebrow" className="eyebrow" fallback={w.galleryEyebrow} />
            <SectionText ctx={sectionTextCtx} k="gallery.title" as="h2" className="section-title" fallback={w.galleryTitle} />
            <Squiggle color={SKY} />
            {editSlots?.gallery ?? <div className="sp-gallery"><GalleryGrid images={gallery} /></div>}
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="story">
      {/* STORY */}
      {(
        <section id="story" className="section sp-scallop bg-cream section-center">
          <Balloon color={SUNNY} className="a" />
          <Balloon color={GRAPE} className="b" />
          <Reveal className="wrap">
            <SectionText ctx={sectionTextCtx} k="story.eyebrow" className="eyebrow" fallback={w.storyEyebrow} />
            <SectionText ctx={sectionTextCtx} k="story.title" as="h2" className="section-title" fallback={w.storyTitle} />
            <Squiggle />
            {editSlots?.description ?? <p data-story-text className="story-text" style={{ whiteSpace: 'pre-line' }}>{description}</p>}
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="countdown">
      {/* COUNTDOWN — a sticker per number on grape */}
      {eventDate && (
        <section className="countdown-shell sp-scallop" style={{ position: 'relative' }}>
          <Confetti only={2} />
          <Countdown
            eventDate={eventDate}
            eventTime={eventTime}
            eyebrow={w.countdownEyebrow}
            heading={w.countdownTitle}
            todayHeading={w.today}
            unitLabels={{ days: t.days, hours: t.hours, mins: t.mins, secs: t.secs }}
            sectionText={sectionTextCtx}
          />
        </section>
      )}
      </Sec>

      <Sec unit="program">
      {/* EVENT PROGRAM — a row of tickets */}
      {showEventProgram !== false && eventProgram && eventProgram.length > 0 && (
        <section className="section sp-scallop bg-butter section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="program.eyebrow" className="eyebrow" fallback={w.programEyebrow} />
            <SectionText ctx={sectionTextCtx} k="program.title" as="h2" className="section-title" fallback={w.programTitle} />
            <Squiggle color={TANGERINE} />
            {groupEventProgramByDate(eventProgram).map((group) => (
              <div className="schedule-day" key={group.date}>
                <p className="schedule-day-title">{formatProgramDate(group.date, t.dateLocale)}</p>
                <div className="prog-list">
                  {group.items.map((item) => (
                    <div className="sticker prog-row" key={item.id}>
                      <p className="prog-time">{formatProgramTime(item, t.dateLocale)}</p>
                      <div>
                        <p className="prog-name">{item.name}</p>
                        {item.location && <p className="prog-loc">{item.location}</p>}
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
        <section id="livestream" className="section sp-scallop bg-cream section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="livestream.eyebrow" className="eyebrow" fallback={t.livestreamLabel} />
            <SectionText ctx={sectionTextCtx} k="livestream.title" as="h2" className="section-title" fallback={t.watchLive} />
            <Squiggle />
            <LivestreamContent livestream={livestream} labels={{ watchLive: t.watchLive, openStream: t.openStream }} buttonClassName="registry-button" textStyle={{ color: 'var(--sp-ink-soft)' }} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="custom">
      {/* CUSTOM SECTIONS (Plus) */}
      {customSections?.map((section, i) => (
        <section key={`custom-${section.position}`} className={`section sp-scallop section-center ${i % 2 ? 'bg-peach' : 'bg-cream'}`}>
          <Reveal className="wrap">
            <Squiggle color={[GRAPE, MINT, TANGERINE][i % 3]} />
            <CustomSectionContent section={section} titleClassName="section-title" textStyle={textStyle} />
          </Reveal>
        </section>
      ))}
      </Sec>

      <Sec unit="potluck">
      {/* POTLUCK (Plus, off by default) */}
      {potluck && (
        <section id="potluck" className="section sp-scallop bg-peach">
          <Reveal className="sticker form-card">
            <div className="center">
              <SectionText ctx={sectionTextCtx} k="potluck.eyebrow" className="eyebrow" fallback={t.potluckLabel} />
              <SectionText ctx={sectionTextCtx} k="potluck.title" as="h2" className="section-title" fallback={t.potluckTitle} />
              <Squiggle color={MINT} />
            </div>
            <PotluckForm potluck={potluck} translations={t} disabled={formsDisabled} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="gift">
      {/* GIFT EXCHANGE (Plus, off by default) */}
      {giftExchange && (
        <section id="gift-exchange" className="section sp-scallop bg-mint">
          <Reveal className="sticker form-card">
            <div className="center">
              <SectionText ctx={sectionTextCtx} k="gift.eyebrow" className="eyebrow" fallback={t.giftLabel} />
              <SectionText ctx={sectionTextCtx} k="gift.title" as="h2" className="section-title" fallback={t.giftTitle} />
              <Squiggle color={GRAPE} />
            </div>
            <GiftExchangeSection giftExchange={giftExchange} translations={t} disabled={formsDisabled} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="registry">
      {/* WISH LIST (registry) */}
      {(registryDescription || registryButtonLink) && (
        <section className="section sp-scallop bg-cream" style={{ paddingTop: 'calc(150px + var(--sp-sc))' }}>
          <Reveal className="sticker registry-card">
            <GiftBox />
            <p className="section-title" style={{ fontSize: 'clamp(38px, 4.6vw, 58px)' }}>{w.wishList}</p>
            <Squiggle color={SKY} />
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
        <section className="section sp-scallop bg-butter section-center">
          <Reveal className="wrap-wide">
            <SectionText ctx={sectionTextCtx} k="sponsors.eyebrow" className="eyebrow" fallback={t.sponsorsLabel} />
            <SectionText ctx={sectionTextCtx} k="sponsors.title" as="h2" className="section-title" fallback={t.ourSponsors} />
            <Squiggle />
            <SponsorGrid sponsors={sponsors} cardStyle={{ borderRadius: 20, border: `3px solid ${INK}`, background: '#fff', boxShadow: `5px 5px 0 ${INK}` }} textStyle={{ color: 'var(--sp-ink-soft)' }} />
          </Reveal>
        </section>
      )}
      </Sec>

      <Sec unit="photos">
      {/* GUEST PHOTOS */}
      {galleryToken && showGuestPhotos !== false && (
        <section id="photos" className="section sp-scallop bg-peach section-center">
          <Confetti only={3} />
          <Reveal className="wrap">
            <SectionText ctx={sectionTextCtx} k="photos.eyebrow" className="eyebrow" fallback={t.guestPhotos} />
            <SectionText ctx={sectionTextCtx} k="photos.title" as="h2" className="section-title" fallback={t.shareYourPhoto} />
            <Squiggle color={GRAPE} />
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
      {/* SONG REQUESTS — ink, a spinning record */}
      {isPaid && galleryToken && showSongRequests !== false && (
        <section className="section sp-scallop bg-ink song-section section-center">
          <span className="record" aria-hidden="true" />
          <Reveal className="wrap">
            <SectionText ctx={sectionTextCtx} k="songs.eyebrow" className="eyebrow on-dark" fallback={t.buildOurPlaylist} />
            <SectionText ctx={sectionTextCtx} k="songs.title" as="h2" className="section-title on-dark" fallback={t.songRequests} />
            <Squiggle color={SUNNY} />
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
      {/* SHARE / HASHTAG — sunshine */}
      {showShare !== false && shareUrl && (
        <div className="share-wrap sp-scallop" style={{ background: SUNNY }}>
          <Confetti only={2} />
          <ShareSection url={shareUrl} title={heading} hashtag={shareHashtag} t={t} eyebrowClassName="eyebrow on-dark" buttonClassName="btn btn-outline" sectionText={sectionTextCtx} />
        </div>
      )}
      </Sec>
      </SectionOrder>

      {/* FOOTER — balloons drifting up from the ink */}
      <footer className="footer sp-scallop bg-ink">
        <Confetti only={2} />
        <Balloon color={STRAWBERRY} className="a" dark />
        <Balloon color={SUNNY} className="b" dark />
        <Balloon color={SKY} className="c" dark />
        <SectionText ctx={sectionTextCtx} k="footer.eyebrow" className="eyebrow on-dark" fallback={t.questions} />
        <SectionText ctx={sectionTextCtx} k="footer.title" as="h2" className="section-title on-dark" style={{ marginBottom: 10 }} fallback={t.getInTouch} />
        {editSlots?.footerContact ?? (
          <>
            {heading && <p style={{ marginTop: 18 }}>{heading}</p>}
            {userEmail && <p><a href={`mailto:${userEmail}`}>{userEmail}</a></p>}
            {userPhone && <p><a href={`tel:${userPhone}`}>{userPhone}</a></p>}
          </>
        )}
        <SectionText ctx={sectionTextCtx} k="footer.signoff" className="footer-signoff" fallback={w.signoff} />
        <p className="footer-credit">{t.madeWithMygala.split('mygala')[0]}<a href={MADE_WITH_MYGALA_URL} target="_blank" rel="nofollow noopener noreferrer" style={{ color: 'inherit' }}>mygala</a></p>
      </footer>
    </div>
  );
}
