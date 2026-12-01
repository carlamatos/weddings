import versions from './theme-page-versions.json';

// The address of a theme picture (public/images/theme-pages/, made by
// scripts/theme-page-shots.mjs). Each picture's file name carries a
// fingerprint of its contents (champagne.3f9a1c2b7e.webp, given by
// scripts/theme-page-versions.mjs), so when a picture is made again its
// address changes and no cache keeps showing the old one.
//   themePageSrc('champagne.webp'), themePageSrc('es/phone/alegria.webp')
// A picture not in the list (not made yet) gets its plain address.
const FILES: Record<string, string> = versions;

export function themePageSrc(path: string): string {
  return `/images/theme-pages/${FILES[path] ?? path}`;
}
