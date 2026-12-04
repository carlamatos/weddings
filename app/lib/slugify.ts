import { SLUG_MAX, clampSlug } from './page-limits';

// Letters that don't split into a plain letter plus an accent.
const SPECIAL_LETTERS: Record<string, string> = { ß: 'ss', æ: 'ae', œ: 'oe', ø: 'o', ł: 'l', đ: 'd', ð: 'd', þ: 'th' };

// A page address from an event name ("Ana & Rui's Wedding" → "ana-and-ruis-wedding").
// Accented letters keep their base letter ("Primer año" → "primer-ano",
// "Quinceañera de Sofía" → "quinceanera-de-sofia"). At most SLUG_MAX - 6
// characters, cut at a hyphen (app/lib/page-limits.ts), leaving room for the
// "-2027" or "-48213" the create form's suggestions add.
export function slugify(text: string): string {
  return clampSlug(text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[ßæœøłđðþ]/g, (c) => SPECIAL_LETTERS[c])
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-'), SLUG_MAX - 6);
}
