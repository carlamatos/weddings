// A premium theme's own section photos that the owner can swap for theirs
// (Antique: the couple's photo in the gold frame, the telephone beside the
// RSVP, the gramophone beside the song requests). Each is saved on the page
// as its own setting; unset means the theme's photo. Shared by client and server.

import { isSectionBgImageUrl } from './section-background';

export const THEME_PHOTO_KEYS = ['portrait', 'rsvp', 'songs'] as const;
export type ThemePhotoKey = (typeof THEME_PHOTO_KEYS)[number];
// Each photo's URL (by its key) and where it sits in its frame (by key + 'Pos':
// a CSS object-position, "x% y%", set by dragging it in the editor).
export type ThemePhotoPosKey = `${ThemePhotoKey}Pos`;
export type ThemePhotos = Partial<Record<ThemePhotoKey | ThemePhotoPosKey, string>>;

export const isThemePhotoKey = (v: unknown): v is ThemePhotoKey =>
  typeof v === 'string' && (THEME_PHOTO_KEYS as readonly string[]).includes(v);

export const themePhotoSettingName = (key: ThemePhotoKey) => `theme_photo_${key}`;
export const themePhotoPosSettingName = (key: ThemePhotoKey) => `theme_photo_${key}_pos`;

// A position as saved: "x% y%", each 0–100 to one decimal.
const POS_RE = /^(\d{1,3}(?:\.\d)?)% (\d{1,3}(?:\.\d)?)%$/;
export function isThemePhotoPos(v: unknown): v is string {
  const m = typeof v === 'string' ? POS_RE.exec(v) : null;
  return !!m && Number(m[1]) <= 100 && Number(m[2]) <= 100;
}
export const themePhotoPos = (x: number, y: number) => {
  const c = (n: number) => Math.round(Math.min(100, Math.max(0, n)) * 10) / 10;
  return `${c(x)}% ${c(y)}%`;
};

// Uploaded photos only (the same check as section background photos).
export const isThemePhotoUrl = isSectionBgImageUrl;

// The themes with swappable photos, and their own photos.
export const THEME_PHOTO_DEFAULTS: Record<string, Partial<Record<ThemePhotoKey, string>>> = {
  antique: {
    // the couple's photo in the carved gold frame (the banner's background is the page's banner)
    portrait: '/images/themes/heirloom/couple.webp',
    rsvp: '/images/themes/heirloom/telephone.webp',
    songs: '/images/themes/heirloom/gramophone.webp',
  },
};

// Where each photo sits until the owner moves it (as the theme's CSS has it).
export const THEME_PHOTO_POSITIONS: Record<ThemePhotoKey, string> = {
  portrait: '50% 30%',
  rsvp: '50% 45%',
  songs: '50% 40%',
};

export const THEME_PHOTO_LABELS: Record<ThemePhotoKey, string> = {
  portrait: 'Framed photo',
  rsvp: 'RSVP photo',
  songs: 'Song requests photo',
};

// The page's chosen photos, checked.
export function themePhotosFromSettings(settings: Record<string, string>): ThemePhotos {
  const out: ThemePhotos = {};
  for (const key of THEME_PHOTO_KEYS) {
    const v = settings[themePhotoSettingName(key)];
    if (isThemePhotoUrl(v)) out[key] = v;
    const pos = settings[themePhotoPosSettingName(key)];
    if (isThemePhotoPos(pos)) out[`${key}Pos`] = pos;
  }
  return out;
}
