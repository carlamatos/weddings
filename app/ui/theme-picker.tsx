'use client';

import { themePageSrc } from '@/app/lib/theme-page-src';
import { useEffect, useRef, useState } from 'react';
import { CheckIcon, XMarkIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/20/solid';
import { CELEBRATION_THEMES, THEME_CARDS, inCategory, type ThemeCard } from '@/app/lib/marketing/theme-cards';
import type { EventCategory } from './themes/types';
import './theme-picker.css';
import { defaultInvitation, googleFontsHref } from '@/app/lib/invitation';
import { InvitationCard } from './dashboard/invitation-card';
import { eventWhen } from './themes/event-when';
import { ornamentOccasion } from '@/app/lib/invitation-ornaments';
import type { StartOccasion } from '@/app/lib/start-intent';
import { PREMIUM_THEMES, premiumThemePriceLabel } from '@/app/lib/premium-themes';

// Each theme's invitation in its starting design (what the host gets), with
// the theme's sample event, and one font request for all of them.
const INVITATIONS = Object.fromEntries(THEME_CARDS.map((t) => [t.slug, {
  design: { ...defaultInvitation(t.slug), showQr: false },
  details: { name: t.sample.heading, date: eventWhen({ eventDate: t.sample.eventDate }, 'en-US').date, time: '', venue: '', address: `${t.sample.city}, ${t.sample.country}`, url: '' },
}]));
const INVITATION_FONTS_HREF = googleFontsHref(Object.values(INVITATIONS).flatMap((i) => [i.design.headingFont, i.design.bodyFont]));

// The create-event form's theme choice: a full-screen gallery of every
// theme, filtered by type of event (All by default). Each card shows a
// picture of the whole demo page (it scrolls through on hover), so hosts can
// choose without opening the live preview. Tapping or clicking the picture
// opens it full screen to scroll through, with the Choose button: on phones
// and tablets the card's picture doesn't scroll itself, so a swipe always
// scrolls the gallery.
// Pictures: public/images/theme-pages, made by scripts/theme-page-shots.mjs.

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  wedding: 'Weddings',
  birthdays: 'Celebrations',
  business: 'Business',
  community: 'General Events',
};
const FILTERS = ['all', 'wedding', 'birthdays', 'business', 'community'] as const;
type Filter = (typeof FILTERS)[number];

export const themePagePicture = (slug: string) => themePageSrc(`${slug}.webp`);
// The same page in its phone layout, shown on phones.
const themePhonePicture = (slug: string) => themePageSrc(`phone/${slug}.webp`);
export const themeCard = (slug: string): ThemeCard | undefined => THEME_CARDS.find((t) => t.slug === slug);

// Themes to show first in the gallery for an occasion (a landing page's, or
// a "design your invitation" page's): its wedding, Christmas or celebration
// themes, the given one (if any) first.
export function occasionThemes(occasion?: StartOccasion, theme?: string): string[] {
  if (!occasion) return [];
  const slugs = occasion === 'celebration' ? CELEBRATION_THEMES : THEME_CARDS
    .filter((t) => (occasion === 'wedding' ? t.category === 'wedding' : ornamentOccasion(t.slug) === 'christmas'))
    .map((t) => t.slug);
  return theme && slugs.includes(theme) ? [theme, ...slugs.filter((s) => s !== theme)] : slugs;
}

export function ThemePicker({
  open, selected, onChoose, onClose, first = [], compactOnPhones = false, gridOnPhones = false, limit, usablePremium,
}: {
  // The premium themes this page may use (Live Party includes them all, or
  // bought for it): the others offer to buy instead of Choose. Unset (the
  // create form): every theme says Choose, and a premium one is paid for
  // once the page is made (createUserPage).
  usablePremium?: string[];
  open: boolean;
  selected: string;
  onChoose: (slug: string) => void;
  onClose: () => void;
  first?: string[]; // themes to show first, in this order (from a landing page's occasion)
  // On phones: no intro under the title, and each theme shows just its
  // website (the setup page); tablets and desktops show everything.
  compactOnPhones?: boolean;
  // On phones: two themes a row, each just its website's top (the picture
  // doesn't scroll; tap it to see the whole page), with a "scroll for more"
  // hint until the gallery is scrolled (the dashboard's theme switcher).
  gridOnPhones?: boolean;
  // A short list first: only the first `limit` themes (in `first` order),
  // with no filters, and a button to see every theme.
  limit?: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [showAll, setShowAll] = useState(false);
  const short = !!limit && !showAll;
  // The theme whose whole page is open full screen, and the picture that
  // opened it (focus goes back there).
  const [viewing, setViewing] = useState<ThemeCard | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [scrolled, setScrolled] = useState(false);

  function closeView() {
    setViewing(null);
    opener.current?.focus();
  }

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // The occasion's themes first (in `first` order), then the rest as usual.
  const rank = (slug: string) => { const i = first.indexOf(slug); return i < 0 ? first.length : i; };
  const ordered = first.length ? [...THEME_CARDS].sort((a, b) => rank(a.slug) - rank(b.slug)) : THEME_CARDS;
  const shown = short ? ordered.slice(0, limit) : filter === 'all' ? ordered : ordered.filter((t) => inCategory(t, filter));
  // The open full-screen theme is a premium one this page would buy.
  const viewingToBuy = !!viewing && viewing.slug !== selected && !!PREMIUM_THEMES[viewing.slug] && !!usablePremium && !usablePremium.includes(viewing.slug);
  const count = (f: Filter) => (f === 'all' ? THEME_CARDS.length : THEME_CARDS.filter((t) => inCategory(t, f)).length);

  return (
    // onClose: Esc (and close()) — keep the parent's state in step.
    // Esc with a page open full screen just closes that page.
    <dialog ref={dialog} className={`tp-dialog${compactOnPhones ? ' tp-dialog--compact' : ''}${gridOnPhones ? ' tp-dialog--grid' : ''}`} aria-labelledby="tp-title"
      onClose={() => { setViewing(null); setShowAll(false); setScrolled(false); onClose(); }}
      onCancel={(e) => { if (viewing) { e.preventDefault(); closeView(); } }}>
      <div className="tp-head">
        <div className="tp-head-row">
          <div>
            <h2 id="tp-title" className="tp-title">Choose your theme</h2>
            <p className="tp-sub">
              Each theme is a website and a matching invitation, with the same sections — RSVP, countdown, photos and more.
              You can change the colours, fonts and design of both in the editor later, or switch themes any time.
            </p>
          </div>
          <button type="button" className="tp-close" onClick={onClose} aria-label="Close">
            <XMarkIcon />
          </button>
        </div>
        {!short && <div className="tp-filters" role="group" aria-label="Type of event">
          {FILTERS.map((f) => (
            <button key={f} type="button" className="tp-filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f === 'all' ? 'All' : CATEGORY_LABELS[f]} <span>{count(f)}</span>
            </button>
          ))}
        </div>}
      </div>

      <div className="tp-body" onScroll={gridOnPhones && !scrolled ? (e) => { if (e.currentTarget.scrollTop > 60) setScrolled(true); } : undefined}>
        {/* Only the open gallery loads its pictures and fonts. */}
        {open && <link rel="stylesheet" href={INVITATION_FONTS_HREF} />}
        {open && (
          <ul className="tp-grid">
            {shown.map((t) => {
              const isSelected = t.slug === selected;
              const premium = PREMIUM_THEMES[t.slug];
              const toBuy = !!premium && !!usablePremium && !usablePremium.includes(t.slug) && !isSelected;
              return (
                <li key={t.slug} className={`tp-card${isSelected ? ' is-selected' : ''}`}>
                  <div className="tp-pair">
                    <div className="tp-invite">
                      <span className="tp-pair-label">Invitation</span>
                      <InvitationCard design={INVITATIONS[t.slug].design} details={INVITATIONS[t.slug].details} />
                    </div>
                    <div className="tp-shot-wrap">
                      <span className="tp-pair-label">Website</span>
                      <button type="button" className="tp-shot" aria-label={`${t.name}: see the whole page`}
                        onClick={(e) => { opener.current = e.currentTarget; setViewing(t); }}>
                        <picture>
                          <source media="(max-width: 600px)" srcSet={themePhonePicture(t.slug)} />
                          <img src={themePagePicture(t.slug)} alt={`The ${t.name} theme, the whole page`} loading="lazy" decoding="async" width={520} />
                        </picture>
                      </button>
                      <span className="tp-shot-hint" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="tp-info">
                    <p className="tp-cat">
                      {CATEGORY_LABELS[t.category]}
                      {PREMIUM_THEMES[t.slug] && <span className="tp-premium">Premium · {premiumThemePriceLabel(PREMIUM_THEMES[t.slug])} · included with Live Party</span>}
                    </p>
                    <h3 className="tp-name">{t.name}</h3>
                    <p className="tp-desc">{t.desc}</p>
                    <div className="tp-actions">
                      <button type="button" className={`tp-choose${toBuy ? ' tp-choose--buy' : ''}`} onClick={() => onChoose(t.slug)} aria-pressed={isSelected}>
                        {isSelected ? <><CheckIcon aria-hidden="true" /> Chosen</>
                          : toBuy ? <>Buy<span className="tp-choose-name"> {t.name}</span> · {premiumThemePriceLabel(premium)}</>
                          : <>Choose<span className="tp-choose-name"> {t.name}</span></>}
                      </button>
                      <a className="tp-live" href={`/themes/${t.slug}`} target="_blank" rel="noopener noreferrer">
                        Live preview <ArrowTopRightOnSquareIcon aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        {open && short && (
          <div className="tp-more">
            <button type="button" className="tp-more-btn" onClick={() => setShowAll(true)}>
              See all {THEME_CARDS.length} themes
            </button>
          </div>
        )}
      </div>

      {open && gridOnPhones && !scrolled && !viewing && (
        <p className="tp-scroll-hint" aria-hidden="true">
          Scroll down for more themes
          <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a.75.75 0 0 1 .75.75v10.638l3.96-4.158a.75.75 0 1 1 1.08 1.04l-5.25 5.5a.75.75 0 0 1-1.08 0l-5.25-5.5a.75.75 0 1 1 1.08-1.04l3.96 4.158V3.75A.75.75 0 0 1 10 3Z" clipRule="evenodd" /></svg>
        </p>
      )}

      {open && viewing && (
        <div className="tp-view" role="dialog" aria-modal="true" aria-label={`${viewing.name}: the whole page`}>
          <div className="tp-view-scroll">
            <picture>
              <source media="(max-width: 600px)" srcSet={themePhonePicture(viewing.slug)} />
              <img src={themePagePicture(viewing.slug)} alt={`The ${viewing.name} theme, the whole page`} decoding="async" width={520} />
            </picture>
          </div>
          <div className="tp-view-bar">
            <button type="button" className="tp-view-back" onClick={closeView} autoFocus>
              <XMarkIcon aria-hidden="true" /> Close
            </button>
            <button type="button" className={`tp-choose${viewingToBuy ? ' tp-choose--buy' : ''}`} aria-pressed={viewing.slug === selected}
              onClick={() => { setViewing(null); onChoose(viewing.slug); }}>
              {viewing.slug === selected ? <><CheckIcon aria-hidden="true" /> Chosen</>
                : viewingToBuy ? `Buy ${viewing.name} · ${premiumThemePriceLabel(PREMIUM_THEMES[viewing.slug])}`
                : `Choose ${viewing.name}`}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
