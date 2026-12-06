// The owner's custom look for the top banner's text and buttons: a colour for
// the eyebrow, the name and the date line, and for each banner button its
// own label, button colour and text colour. Stored as page settings; any
// value left unset falls back to the theme's own styling, so pages look
// exactly as before until an owner changes something. "Restore default theme
// colors" clears every colour (labels are kept). Each text line can also be
// made bigger or smaller than the theme's size.

import type React from 'react';

export type HeroTextKey = 'eyebrow' | 'name' | 'date';
export type HeroButtonKey = 'rsvp' | 'story' | 'photos';

export const HERO_TEXT_KEYS: HeroTextKey[] = ['eyebrow', 'name', 'date'];
export const HERO_BUTTON_KEYS: HeroButtonKey[] = ['rsvp', 'story', 'photos'];
export const HERO_BUTTON_LABEL_MAX_LENGTH = 40;

export type HeroButtonStyle = { label?: string; bg?: string; color?: string };
export type HeroStyle = {
  text: Partial<Record<HeroTextKey, string>>;
  // Text size as a percentage of the theme's own size (100 = unchanged).
  size?: Partial<Record<HeroTextKey, number>>;
  buttons: Partial<Record<HeroButtonKey, HeroButtonStyle>>;
};

export const heroTextColorSetting = (key: HeroTextKey) => `hero_${key}_color`;
export const heroTextSizeSetting = (key: HeroTextKey) => `hero_${key}_size`;
export const HERO_TEXT_SIZE_MIN = 50;
export const HERO_TEXT_SIZE_MAX = 200;
export const HERO_TEXT_SIZE_STEP = 5;
export const heroButtonSetting = (key: HeroButtonKey, part: 'label' | 'bg' | 'color') => `hero_btn_${key}_${part}`;

export function isHeroColor(v: unknown): v is string {
  return typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
}

// A text size: a whole percentage from 50 to 200, as stored ('' = theme's).
export function isHeroTextSize(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{2,3}$/.test(v)) return false;
  const n = Number(v);
  return n >= HERO_TEXT_SIZE_MIN && n <= HERO_TEXT_SIZE_MAX;
}

export function isHeroButtonKey(v: unknown): v is HeroButtonKey {
  return v === 'rsvp' || v === 'story' || v === 'photos';
}

export function normalizeHeroButtonLabel(v: unknown): string {
  return typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, HERO_BUTTON_LABEL_MAX_LENGTH) : '';
}

export function heroStyleFromSettings(settings: Record<string, string>): HeroStyle {
  const color = (name: string) => (isHeroColor(settings[name]) ? settings[name] : undefined);
  const text: HeroStyle['text'] = {};
  const size: NonNullable<HeroStyle['size']> = {};
  for (const k of HERO_TEXT_KEYS) {
    const c = color(heroTextColorSetting(k));
    if (c) text[k] = c;
    const sz = settings[heroTextSizeSetting(k)];
    if (isHeroTextSize(sz) && sz !== '100') size[k] = Number(sz);
  }
  const buttons: HeroStyle['buttons'] = {};
  for (const k of HERO_BUTTON_KEYS) {
    const label = normalizeHeroButtonLabel(settings[heroButtonSetting(k, 'label')]) || undefined;
    const bg = color(heroButtonSetting(k, 'bg'));
    const c = color(heroButtonSetting(k, 'color'));
    if (label || bg || c) buttons[k] = { label, bg, color: c };
  }
  return { text, size, buttons };
}

// Text colour and size for an eyebrow / name / date. The colour also sets the
// text fill so a theme that paints its heading with a gradient shows it. The
// size scales the line with `zoom`, so it works on top of whatever font size
// (often responsive) the theme gives it, in every theme alike.
export function heroTextStyle(color?: string, size?: number): React.CSSProperties | undefined {
  const scaled = size && size !== 100 ? size / 100 : undefined;
  if (!color && !scaled) return undefined;
  return {
    ...(color ? { color, WebkitTextFillColor: color } : {}),
    ...(scaled ? { zoom: scaled } : {}),
  };
}

// A button colour fills the button (outline buttons become filled) and
// recolours its border; the text colour recolours the label.
export function heroButtonStyle(b?: HeroButtonStyle): React.CSSProperties | undefined {
  if (!b?.bg && !b?.color) return undefined;
  return {
    ...(b.bg ? { background: b.bg, borderColor: b.bg } : {}),
    ...(b.color ? { color: b.color, WebkitTextFillColor: b.color } : {}),
  };
}
