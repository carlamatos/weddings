import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { auth } from '@/auth';
import { themeRegistry } from '@/app/ui/themes/registry';
import { THEME_DEMOS } from '@/app/ui/themes/demo-content';
import { PreviewTopBar } from '@/app/ui/themes/PreviewTopBar';
import { MatchingSet } from '@/app/ui/themes/matching-set-view';
import { eventWhen } from '@/app/ui/themes/event-when';
import { getTranslations } from '@/app/lib/translations';
import { PREMIUM_THEMES, premiumThemePriceLabel } from '@/app/lib/premium-themes';
import { signUpPath } from '@/app/lib/marketing/theme-cards';
import { appHref } from '@/app/lib/app-url';
import { pageMetadata } from '@/app/lib/marketing/seo';

// A premium theme's matching set on a page of its own (/themes/<slug>/set):
// the invitation, save-the-date, thank-you card, table sign and menu card,
// large, with the demo's names, so hosts see what comes with the theme
// without mistaking it for part of the event page (/themes/<slug>).

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const theme = PREMIUM_THEMES[slug];
  if (!theme) return { title: 'Theme preview' };
  return pageMetadata(
    `${theme.name} — The Matching Set`,
    `The ${theme.name} theme’s matching invitation, save the date, thank you card, table sign and menu card, all in one design.`,
    `/themes/${slug}/set`,
  );
}

export default async function MatchingSetPage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const [{ slug }, { lang }] = await Promise.all([params, searchParams]);
  const theme = PREMIUM_THEMES[slug];
  const demo = THEME_DEMOS[slug];
  if (!theme || !demo || !themeRegistry[slug]) notFound();
  const session = await auth();
  const language = lang === 'es' || lang === 'fr' ? lang : demo.language;
  const date = eventWhen({ eventDate: demo.eventDate }, getTranslations(language).dateLocale).date;
  const place = [demo.venueName, demo.city].filter(Boolean).join(' · ');

  return (
    <div className="mset-page">
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500&family=Cormorant+Garamond:wght@300;400&family=EB+Garamond:ital,wght@0,400;1,400&display=swap" />
      <style>{PAGE_CSS}</style>
      <PreviewTopBar isLoggedIn={!!session?.user} backToThemes />
      <header className="mset-head">
        <p className="mset-eyebrow">{theme.name} · Premium wedding theme</p>
        <h1 className="mset-title">The matching set</h1>
        <p className="mset-lead">Everything you send and print, in the same design as your {theme.name} page: your invitation, save the date and thank you card, the photo sign for your tables and your menu.</p>
        <div className="mset-actions">
          <Link href={`/themes/${slug}`} className="mset-btn mset-btn--ghost">See the {theme.name} page</Link>
          <Link href={appHref(signUpPath(slug))} className="mset-btn">Start with {theme.name} · {premiumThemePriceLabel(theme)}</Link>
        </div>
      </header>
      <main className="mset-main">
        <MatchingSet themeSlug={slug} heading={demo.heading} date={date} place={place} language={language} />
      </main>
    </div>
  );
}

const PAGE_CSS = `
  .mset-page { min-height: 100vh; color: #33281F; background: url(/images/themes/heirloom/paper-light-tile.webp) center top / 100% auto repeat-y, #F8F3EA; }
  .mset-head { max-width: 760px; margin: 0 auto; padding: 72px 24px 48px; text-align: center; }
  .mset-eyebrow { font-family: 'Cinzel', Georgia, serif; font-size: 13px; letter-spacing: 5px; text-transform: uppercase; color: #7D5E2B; margin: 0 0 14px; }
  .mset-title { font-family: 'Cormorant Garamond', Garamond, Georgia, serif; font-weight: 300; font-size: clamp(46px, 7vw, 82px); line-height: 1; margin: 0 0 18px; }
  .mset-lead { font-family: 'EB Garamond', Garamond, Georgia, serif; font-size: 20px; line-height: 1.6; color: rgba(51,40,31,0.82); margin: 0 auto 28px; max-width: 620px; }
  .mset-actions { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
  .mset-btn { font-family: 'Cinzel', Georgia, serif; font-size: 12px; font-weight: 500; letter-spacing: 3px; text-transform: uppercase; padding: 15px 26px 13px; background: #33281F; color: #FBF7EF; border: 1px solid #33281F; text-decoration: none; }
  .mset-btn:hover { background: #7D5E2B; border-color: #7D5E2B; }
  .mset-btn--ghost { background: rgba(251,247,239,0.6); color: #33281F; border-color: #B08D4F; }
  .mset-btn--ghost:hover { background: #B08D4F; color: #fff; }
  .mset-main { padding: 0 24px 96px; }
`;
