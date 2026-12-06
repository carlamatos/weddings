// The owner's custom look for the top banner's text and buttons: a colour for
// the eyebrow, the name and the date line, and for each banner button its
// own label, button colour and text colour. Stored as page settings; any
// value left unset falls back to the theme's own styling, so pages look
// exactly as before until an owner changes something. "Restore default theme
// colors" clears every colour (labels are kept). Each text line can also be
// made bigger or smaller than the theme's size.

import type React from 'react';
import { fontFrom, isTextSize, textLookStyle, TEXT_SIZE_MAX, TEXT_SIZE_MIN, TEXT_SIZE_STEP } from './text-look';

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
  font?: Partial<Record<HeroTextKey, string>>; // a FONT_CHOICES key (text-look.ts)
  buttons: Partial<Record<HeroButtonKey, HeroButtonStyle>>;
};

export const heroTextColorSetting = (key: HeroTextKey) => `hero_${key}_color`;
export const heroTextSizeSetting = (key: HeroTextKey) => `hero_${key}_size`;
export const heroTextFontSetting = (key: HeroTextKey) => `hero_${key}_font`;
export const HERO_TEXT_SIZE_MIN = TEXT_SIZE_MIN;
export const HERO_TEXT_SIZE_MAX = TEXT_SIZE_MAX;
export const HERO_TEXT_SIZE_STEP = TEXT_SIZE_STEP;
export const heroButtonSetting = (key: HeroButtonKey, part: 'label' | 'bg' | 'color') => `hero_btn_${key}_${part}`;

export function isHeroColor(v: unknown): v is string {
  return typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
}

// A text size: a whole percentage from 50 to 200, as stored ('' = theme's).
export const isHeroTextSize = isTextSize;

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
  const font: NonNullable<HeroStyle['font']> = {};
  for (const k of HERO_TEXT_KEYS) {
    const c = color(heroTextColorSetting(k));
    if (c) text[k] = c;
    const sz = settings[heroTextSizeSetting(k)];
    if (isHeroTextSize(sz) && sz !== '100') size[k] = Number(sz);
    const f = fontFrom(settings[heroTextFontSetting(k)]);
    if (f) font[k] = f;
  }
  const buttons: HeroStyle['buttons'] = {};
  for (const k of HERO_BUTTON_KEYS) {
    const label = normalizeHeroButtonLabel(settings[heroButtonSetting(k, 'label')]) || undefined;
    const bg = color(heroButtonSetting(k, 'bg'));
    const c = color(heroButtonSetting(k, 'color'));
    if (label || bg || c) buttons[k] = { label, bg, color: c };
  }
  return { text, size, font, buttons };
}

// Text colour, size and font for an eyebrow / name / date (text-look.ts).
export function heroTextStyle(color?: string, size?: number, font?: string): React.CSSProperties | undefined {
  return textLookStyle(color, size, font);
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
