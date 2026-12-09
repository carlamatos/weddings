// The printable menu card (Dashboard → On the day → Menu card): the host
// types the courses, and it prints in the page's theme (app/lib/sign-looks.ts:
// Antique's carved-frame paper, divider and lettering), or as a plain,
// elegant card for themes without a look. Saved on the page as JSON
// (MENU_SETTING). Shared by client and server.

export const MENU_SETTING = 'menu_card';
export const MENU_MAX_COURSES = 8;
export const MENU_LIMITS = { title: 40, subtitle: 120, course: 40, dish: 90, note: 160 } as const;

export type MenuCourse = { course: string; dish: string; note: string };
export type MenuCard = { title: string; subtitle: string; courses: MenuCourse[] };

type Lang = 'en' | 'fr' | 'es';
const lang = (l?: string | null): Lang => (l === 'fr' || l === 'es' ? l : 'en');

// The wording a new menu starts with, in the page's language.
export const MENU_STARTER: Record<Lang, { title: string; courses: string[] }> = {
  en: { title: 'Menu', courses: ['To start', 'Main course', 'Dessert'] },
  fr: { title: 'Menu', courses: ['Entrée', 'Plat principal', 'Dessert'] },
  es: { title: 'Menú', courses: ['Entrante', 'Plato principal', 'Postre'] },
};

// A new menu: the title, the event's name (and date) under it, and three
// courses to fill in.
export function starterMenu(language: string | null | undefined, subtitle: string): MenuCard {
  const s = MENU_STARTER[lang(language)];
  return { title: s.title, subtitle, courses: s.courses.map((course) => ({ course, dish: '', note: '' })) };
}

const tidy = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

// What may be saved: known fields, trimmed and kept to their limits, at most
// MENU_MAX_COURSES courses (empty ones dropped). null when it isn't a menu.
export function normalizeMenu(v: unknown): MenuCard | null {
  if (!v || typeof v !== 'object') return null;
  const r = v as Record<string, unknown>;
  const courses = (Array.isArray(r.courses) ? r.courses : [])
    .slice(0, MENU_MAX_COURSES)
    .map((c) => {
      const x = (c ?? {}) as Record<string, unknown>;
      return { course: tidy(x.course, MENU_LIMITS.course), dish: tidy(x.dish, MENU_LIMITS.dish), note: tidy(x.note, MENU_LIMITS.note) };
    })
    .filter((c) => c.course || c.dish || c.note);
  return { title: tidy(r.title, MENU_LIMITS.title), subtitle: tidy(r.subtitle, MENU_LIMITS.subtitle), courses };
}

// The saved menu, or null when there isn't one yet.
export function menuFromSettings(settings: Record<string, string>): MenuCard | null {
  try { return normalizeMenu(JSON.parse(settings[MENU_SETTING] ?? 'null')); } catch { return null; }
}
