// The owner's own font and size for a piece of text on their page: each
// banner line, each section heading, the story text and the custom
// sections' titles and text. Stored as page settings, one per text box:
//   banner lines      hero_<eyebrow|name|date>_font / hero_<…>_size
//   section headings  font:<key> / size:<key>   (key from section-text.ts)
//   story text        story_text_font / story_text_size
//   custom sections   font:custom<1-3>.<title|text> / size:custom<…>
// A font is one of FONT_CHOICES (loaded from Google Fonts only on pages that
// use it); a size is a percentage of the theme's own size (50–200, applied
// with `zoom` so it works on top of each theme's responsive sizes). Unset =
// the theme's own font and size. Client-safe: no server imports.

import type React from 'react';

export type FontCategory = 'serif' | 'sans' | 'script';
export type FontChoice = { key: string; label: string; family: string; category: FontCategory; google: string };

export const FONT_CHOICES: FontChoice[] = [
  { key: 'playfair', label: 'Playfair Display', family: "'Playfair Display', Georgia, serif", category: 'serif', google: 'Playfair+Display:wght@400;700' },
  { key: 'cormorant', label: 'Cormorant Garamond', family: "'Cormorant Garamond', Georgia, serif", category: 'serif', google: 'Cormorant+Garamond:wght@400;700' },
  { key: 'lora', label: 'Lora', family: "'Lora', Georgia, serif", category: 'serif', google: 'Lora:wght@400;700' },
  { key: 'baskerville', label: 'Libre Baskerville', family: "'Libre Baskerville', Georgia, serif", category: 'serif', google: 'Libre+Baskerville:wght@400;700' },
  { key: 'cinzel', label: 'Cinzel', family: "'Cinzel', Georgia, serif", category: 'serif', google: 'Cinzel:wght@400;700' },
  { key: 'montserrat', label: 'Montserrat', family: "'Montserrat', Arial, sans-serif", category: 'sans', google: 'Montserrat:wght@400;700' },
  { key: 'lato', label: 'Lato', family: "'Lato', Arial, sans-serif", category: 'sans', google: 'Lato:wght@400;700' },
  { key: 'poppins', label: 'Poppins', family: "'Poppins', Arial, sans-serif", category: 'sans', google: 'Poppins:wght@400;700' },
  { key: 'raleway', label: 'Raleway', family: "'Raleway', Arial, sans-serif", category: 'sans', google: 'Raleway:wght@400;700' },
  { key: 'josefin', label: 'Josefin Sans', family: "'Josefin Sans', Arial, sans-serif", category: 'sans', google: 'Josefin+Sans:wght@400;700' },
  { key: 'nunito', label: 'Nunito', family: "'Nunito', Arial, sans-serif", category: 'sans', google: 'Nunito:wght@400;700' },
  { key: 'great-vibes', label: 'Great Vibes', family: "'Great Vibes', cursive", category: 'script', google: 'Great+Vibes' },
  { key: 'dancing', label: 'Dancing Script', family: "'Dancing Script', cursive", category: 'script', google: 'Dancing+Script:wght@400;700' },
  { key: 'parisienne', label: 'Parisienne', family: "'Parisienne', cursive", category: 'script', google: 'Parisienne' },
  { key: 'sacramento', label: 'Sacramento', family: "'Sacramento', cursive", category: 'script', google: 'Sacramento' },
  { key: 'pacifico', label: 'Pacifico', family: "'Pacifico', cursive", category: 'script', google: 'Pacifico' },
];

const BY_KEY = new Map(FONT_CHOICES.map((f) => [f.key, f]));

export function isFontKey(v: unknown): v is string {
  return typeof v === 'string' && BY_KEY.has(v);
}

export function fontFamily(key?: string): string | undefined {
  return key ? BY_KEY.get(key)?.family : undefined;
}

export const TEXT_SIZE_MIN = 50;
export const TEXT_SIZE_MAX = 200;
export const TEXT_SIZE_STEP = 5;

// A size as stored: a whole percentage from 50 to 200.
export function isTextSize(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{2,3}$/.test(v)) return false;
  const n = Number(v);
  return n >= TEXT_SIZE_MIN && n <= TEXT_SIZE_MAX;
}

// The stored size as a number, without 100 (the theme's own size).
export function textSizeFrom(v: unknown): number | undefined {
  return isTextSize(v) && v !== '100' ? Number(v) : undefined;
}

export function fontFrom(v: unknown): string | undefined {
  return isFontKey(v) ? v : undefined;
}

// Inline style for a text box: its colour (also the text fill, for themes
// that paint text with a gradient), size and font. undefined = theme's own.
export function textLookStyle(color?: string, size?: number, font?: string): React.CSSProperties | undefined {
  const scaled = size && size !== 100 ? size / 100 : undefined;
  const family = fontFamily(font);
  if (!color && !scaled && !family) return undefined;
  return {
    ...(color ? { color, WebkitTextFillColor: color } : {}),
    ...(scaled ? { zoom: scaled } : {}),
    ...(family ? { fontFamily: family } : {}),
  };
}

// The same as CSS declarations, for a <style> rule ('' when nothing is set).
export function textLookCss(color?: string, size?: number, font?: string): string {
  const parts: string[] = [];
  if (color) parts.push(`color:${color}!important`, `-webkit-text-fill-color:${color}!important`);
  if (size && size !== 100) parts.push(`zoom:${size / 100}`);
  const family = fontFamily(font);
  if (family) parts.push(`font-family:${family}!important`);
  return parts.join(';');
}

// Page settings that hold a font or a size, and whether a value may be saved
// there ('' clears it).
const FONT_SETTING = /^(hero_(eyebrow|name|date)_font|story_text_font|font:[a-z0-9]+\.[a-z]+)$/;
const SIZE_SETTING = /^(hero_(eyebrow|name|date)_size|story_text_size|size:[a-z0-9]+\.[a-z]+)$/;

export function isTextLookSetting(name: string, value: string, isKnownKey: (key: string) => boolean): boolean {
  if (FONT_SETTING.test(name)) {
    if (name.startsWith('font:') && !isKnownKey(name.slice(5))) return false;
    return value === '' || isFontKey(value);
  }
  if (SIZE_SETTING.test(name)) {
    if (name.startsWith('size:') && !isKnownKey(name.slice(5))) return false;
    return value === '' || isTextSize(value);
  }
  return false;
}

// Custom sections' keys for font:/size: settings.
export const customSectionLookKey = (position: number, part: 'title' | 'text') => `custom${position}.${part}`;
export function isCustomSectionLookKey(key: string): boolean {
  return /^custom[1-3]\.(title|text)$/.test(key);
}

// Every font a page's settings use, for its Google Fonts link.
export function usedFontKeys(settings: Record<string, string>): string[] {
  const keys = new Set<string>();
  for (const [name, value] of Object.entries(settings)) {
    if (FONT_SETTING.test(name) && isFontKey(value)) keys.add(value);
  }
  return [...keys];
}

export function googleFontsHref(keys: string[]): string | null {
  const fams = keys.map((k) => BY_KEY.get(k)?.google).filter(Boolean);
  if (!fams.length) return null;
  return `https://fonts.googleapis.com/css2?${fams.map((f) => `family=${f}`).join('&')}&display=swap`;
}

export const ALL_FONT_KEYS = FONT_CHOICES.map((f) => f.key);

// Adds each custom section's title / text size and font from the page settings.
export function withCustomSectionLooks<T extends { position: number }>(sections: T[] | undefined, settings: Record<string, string>) {
  return sections?.map((sec) => {
    const get = (kind: 'size' | 'font', part: 'title' | 'text') => settings[`${kind}:${customSectionLookKey(sec.position, part)}`];
    const look = {
      titleSize: textSizeFrom(get('size', 'title')), titleFont: fontFrom(get('font', 'title')),
      textSize: textSizeFrom(get('size', 'text')), textFont: fontFrom(get('font', 'text')),
    };
    return Object.values(look).some(Boolean) ? { ...sec, look } : sec;
  });
}
