'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SwatchIcon, ChevronRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { fetchUsablePremiumThemes, updateTheme } from '@/app/lib/actions';
import { isPremiumTheme } from '@/app/lib/premium-themes';
import { EventTheme } from '@/app/lib/definitions';
import { ThemePicker, themeCard } from '@/app/ui/theme-picker';

import { useDashText } from '@/app/ui/dashboard/dash-text';
import { rich } from '@/app/ui/dashboard/rich';
interface Props {
  pageId: number;
  currentThemeId: string | null;
  themes: EventTheme[];
  // Shown before the theme's name ("Theme: Fun Party"), so the button reads
  // as the theme picker.
  label?: string;
  // The top bar's short "Themes" button (phones and tablets), beside the
  // menu button: it just opens the gallery.
  quick?: boolean;
  // The top bar's buttons: on the page editor, a few pulses and a one-time
  // tip, so hosts notice they can switch themes (useThemesNudge).
  nudge?: boolean;
}

// Pulse the Themes button and show its tip on the editor's first few visits,
// until the host opens the gallery or closes the tip. Remembered in this
// browser only.
const NUDGE_KEY = 'mygala.themesNudge';
const NUDGE_VISITS = 3;
// The top bar has two of these buttons (phones and desktops): count each
// visit once, and give both the same answer.
let countedVisit: { visit: string; show: boolean } | null = null;

function readNudge(): { visits: number; done: boolean } {
  try {
    const v = JSON.parse(localStorage.getItem(NUDGE_KEY) ?? 'null');
    if (v && typeof v.visits === 'number') return { visits: v.visits, done: !!v.done };
  } catch {}
  return { visits: 0, done: false };
}
function writeNudge(v: { visits: number; done: boolean }) {
  try { localStorage.setItem(NUDGE_KEY, JSON.stringify(v)); } catch {}
}

// The Share tip (share-tip.tsx) comes after this one: it waits while the
// Themes tip still has visits to go, and appears as soon as it's done.
export const THEMES_TIP_DONE_EVENT = 'mygala:themes-tip-done';
export function themesTipPending(): boolean {
  // On phones the Themes button (and its tip) isn't in the top bar.
  if (window.matchMedia('(max-width: 768px)').matches) return false;
  const v = readNudge();
  if (v.done) return false;
  return !!countedVisit?.show || v.visits < NUDGE_VISITS;
}

function useThemesNudge(enabled: boolean) {
  const pathname = usePathname();
  const onEditor = enabled && /^\/dashboard\/pages\/[^/]+\/?$/.test(pathname ?? '');
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!onEditor) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShow(false);
      return;
    }
    const v = readNudge();
    if (v.done) return;
    const visit = `${pathname}@${performance.timeOrigin}`;
    if (countedVisit?.visit !== visit) {
      countedVisit = { visit, show: v.visits < NUDGE_VISITS };
      if (countedVisit.show) writeNudge({ ...v, visits: v.visits + 1 });
    }
    setShow(countedVisit.show);
  }, [onEditor, pathname]);

  const dismiss = () => {
    setShow(false);
    writeNudge({ ...readNudge(), done: true });
    window.dispatchEvent(new Event(THEMES_TIP_DONE_EVENT));
  };
  return { show, dismiss };
}

// The page's theme. The button opens the full-screen gallery (the same one
// as on the create form, app/ui/theme-picker.tsx): every theme's website and
// invitation side by side, with a live preview; choosing one switches the
// page to it. The page's own text, colours and backgrounds stay.
export default function ThemeSwitcher({ pageId, currentThemeId, themes, label, quick = false, nudge = false }: Props) {
  const d = useDashText();
  const current = themes.find((t) => t.theme_id === currentThemeId) ?? themes[0] ?? null;
  const [selected, setSelected] = useState<EventTheme | null>(current);
  const [open, setOpen] = useState(false);
  const { show: nudging, dismiss } = useThemesNudge(nudge);
  const openPicker = () => { setOpen(true); if (nudging) dismiss(); };

  // The premium themes this page may use (Live Party, or bought), asked for
  // when the gallery opens; the others say Buy there.
  const [usablePremium, setUsablePremium] = useState<string[] | undefined>(undefined);
  useEffect(() => {
    if (!open) return;
    let live = true;
    fetchUsablePremiumThemes(pageId).then((list) => { if (live) setUsablePremium(list); }).catch(() => {});
    return () => { live = false; };
  }, [open, pageId]);

  // A premium theme the page may not use: straight to its checkout; paying
  // switches the page to it (app/lib/theme-purchases.ts).
  const buy = async (slug: string) => {
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pageId, theme: slug, returnPath: `/dashboard/pages/${pageId}` }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (data.url) { window.location.href = data.url; return; }
      window.alert(data.error ?? 'Checkout couldn’t open. Please try again.');
    } catch {
      window.alert('Checkout couldn’t open. Please try again.');
    }
  };

  // Any theme in the gallery, including one this database's theme list
  // doesn't have yet: the server adds it on the way (updateTheme).
  const choose = async (slug: string) => {
    setOpen(false);
    if (slug === selected?.slug) return;
    if (isPremiumTheme(slug) && usablePremium && !usablePremium.includes(slug)) { await buy(slug); return; }
    const before = selected;
    const card = themeCard(slug);
    setSelected(themes.find((t) => t.slug === slug) ?? { theme_id: '', slug, name: card?.name ?? slug, description: card?.desc ?? '' });
    const { ok, needsPurchase } = await updateTheme(pageId, slug);
    if (!ok) setSelected(before);
    if (needsPurchase) await buy(slug);
  };

  if (!themes.length) return null;

  return (
    // The phone menu closes on clicks inside it: keep the gallery's own
    // clicks from reaching it.
    <div className={`dash-theme-switcher${quick ? ' dash-themes-quick' : ''}${nudging ? ' is-nudging' : ''}`} onClick={(e) => e.stopPropagation()}>
      {quick ? (
        <button className="dash-theme-btn" onClick={openPicker} type="button" aria-haspopup="dialog">
          <SwatchIcon style={{ width: 14, height: 14 }} />
          <span>{d.themeSwitcher.themes}</span>
        </button>
      ) : (
        <button
          className="dash-theme-btn"
          onClick={openPicker}
          type="button"
          aria-haspopup="dialog"
        >
          <SwatchIcon style={{ width: 14, height: 14 }} />
          <span>{label && <span className="dash-theme-btn-label">{label}: </span>}{selected?.name ?? d.themeSwitcher.chooseTheme}</span>
          <ChevronRightIcon style={{ width: 12, height: 12 }} />
        </button>
      )}
      {nudging && (
        <div className="dash-themes-tip" role="status">
          <p>{rich(d.themeSwitcher.tryADifferentLookPick, { t0: (s) => <strong>{s}</strong> })}</p>
          <button type="button" onClick={dismiss} aria-label={d.themeSwitcher.closeTip}><XMarkIcon /></button>
        </div>
      )}
      <ThemePicker open={open} selected={selected?.slug ?? ''} onChoose={choose} onClose={() => setOpen(false)} gridOnPhones usablePremium={usablePremium} />
    </div>
  );
}
