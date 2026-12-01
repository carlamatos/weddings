// Full-page pictures of each theme's demo (/themes/<slug>) for the theme
// picker on the create-event form (app/ui/theme-picker.tsx), saved as
// public/images/theme-pages/<slug>.webp, 520px wide. With --phone, the
// phone layout (a 390px-wide screen) instead, for the picker on phones:
// public/images/theme-pages/phone/<slug>.webp, 600px wide. Re-run both
// after changing a theme's look or adding a theme:
//
//   npm run dev                       # the site on http://localhost:3000
//   npm i --no-save playwright-core && npx playwright install chromium
//   node scripts/theme-page-shots.mjs [--phone] [--es | --fr] [http://localhost:3000] [slug ...]
//
// --es / --fr: the demo with MyGala's words in Spanish or French
// (/themes/<slug>?lang=es), for the Spanish pages and the create-event
// form's preview when the page is in that language:
// public/images/theme-pages/<es|fr>/[phone/]<slug>.webp.
//
// CHROMIUM_PATH picks another Chromium than Playwright's own.
//
// Each picture is then renamed with a fingerprint of its contents
// (champagne.3f9a1c2b7e.webp) and app/lib/theme-page-versions.json updated
// (scripts/theme-page-versions.mjs), so pages always show the newest one.
//
// Reduced motion shows every scroll-in section at once; the preview's top
// bar is removed, and any blank strip it leaves at the top cut off.
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { writeThemePageVersions } from './theme-page-versions.mjs';

const args = process.argv.slice(2);
const phone = args.includes('--phone');
const lang = args.includes('--es') ? 'es' : args.includes('--fr') ? 'fr' : null;
const [base = 'http://localhost:3000', ...only] = args.filter((a) => a !== '--phone' && a !== '--es' && a !== '--fr');
const cards = readFileSync(new URL('../app/lib/marketing/theme-cards.ts', import.meta.url), 'utf8');
const slugs = only.length ? only : [...cards.matchAll(/\{ slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage(phone
  ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }
  : { viewport: { width: 1280, height: 860 }, reducedMotion: 'reduce' });
for (const slug of slugs) {
  await page.goto(`${base}/themes/${slug}${lang ? `?lang=${lang}` : ''}`, { waitUntil: 'networkidle', timeout: 180000 });
  // Scroll through once so lazy images load.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    scrollTo(0, 0);
  });
  await page.evaluate(() => document.querySelector('.mg-topbar-actions')?.parentElement?.remove());
  await page.addStyleTag({ content: '*,*::before,*::after{animation-play-state:paused!important;transition:none!important} nextjs-portal{display:none!important}' });
  // A hero video that builds up (like the Fireworks tree) is shown at its fullest, not its first frame.
  await page.evaluate(() => Promise.all([...document.querySelectorAll('video')].map((v) => new Promise((r) => {
    v.pause();
    const go = () => { v.addEventListener('seeked', r, { once: true }); v.currentTime = v.duration * 0.8; };
    if (v.readyState >= 1) go(); else { v.addEventListener('loadedmetadata', go, { once: true }); v.load(); }
    setTimeout(r, 5000);
  }))));
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(800);
  const png = await page.screenshot({ fullPage: true });
  const out = `public/images/theme-pages/${lang ? `${lang}/` : ''}${phone ? 'phone/' : ''}${slug}.webp`;
  // WebP pictures can't be taller than 16383px: a very long page is made narrower.
  const { width: w = 1, height: h = 1 } = await sharp(png, { limitInputPixels: false }).metadata();
  const width = Math.min(phone ? 600 : 520, Math.floor((16383 * w) / h));
  const small = await sharp(png, { limitInputPixels: false }).resize({ width }).raw().toBuffer({ resolveWithObject: true });
  // A blank strip left at the top by the removed bar (Summit) is cut off.
  const { data, info } = small;
  let top = 0;
  const blank = (y) => { for (let x = 0; x < info.width; x += 7) { const i = (y * info.width + x) * info.channels; if (data[i] < 250 || data[i + 1] < 250 || data[i + 2] < 250) return false; } return true; };
  while (top < 200 && blank(top)) top++;
  await sharp(data, { raw: info }).extract({ left: 0, top, width: info.width, height: info.height - top }).webp({ quality: 70, effort: 6 }).toFile(out);
  console.log(out);
}
await browser.close();
// New pictures, new addresses: app/lib/theme-page-versions.json.
console.log(`${writeThemePageVersions()} theme picture versions written`);
