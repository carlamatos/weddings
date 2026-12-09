import { fetchPageSettings } from '@/app/lib/data';
import { requireOwnedPage } from '@/app/lib/dashboard';
import { menuFromSettings, starterMenu } from '@/app/lib/menu-card';
import { mealOptionsFromSettings } from '@/app/lib/rsvp-meals';
import { signLookFor } from '@/app/lib/sign-looks';
import { pagePremiumTheme } from '@/app/lib/theme-purchases';
import { PREMIUM_THEMES } from '@/app/lib/premium-themes';
import Link from 'next/link';
import { eventWhen } from '@/app/ui/themes/event-when';
import { getTranslations } from '@/app/lib/translations';
import { MenuCardEditor } from '@/app/ui/dashboard/menu-card';
import type { Metadata } from 'next';

import { getDashText } from '@/app/lib/dash-text/server';
export const metadata: Metadata = { title: 'Menu Card' };

// On the day → Menu card: part of a premium theme's matching set, so only
// while the page's theme is a premium one it may use (Live Party, or
// bought; the dashboard menu hides it otherwise). The host types the
// courses and prints a menu for the tables in the theme's design
// (app/lib/menu-card.ts). A new menu starts with the event's name and date
// under the title, and three courses to fill in.
export default async function MenuCardPage({ params }: { params: Promise<{ pageId: string }> }) {
  const d = await getDashText();
  const userPage = await requireOwnedPage(params);
  const pageId = Number(userPage.id);
  const [settings, premiumTheme] = await Promise.all([fetchPageSettings(pageId), pagePremiumTheme(userPage)]);
  const look = signLookFor(premiumTheme);
  if (!premiumTheme || !look) {
    const first = Object.values(PREMIUM_THEMES)[0];
    return (
      <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: '#241F2B', margin: '0 0 6px' }}>{d.menuCard.heading}</h1>
        <p style={{ fontSize: 14, color: '#6B6470', margin: '0 0 16px', lineHeight: 1.6 }}>{d.menuCard.premiumOnly}</p>
        {first && <Link href={`/themes/${first.slug}/set`} target="_blank" style={{ color: '#B6584A', fontWeight: 600, fontSize: 14 }}>{d.menuCard.seePremiumSet}</Link>}
      </div>
    );
  }
  const date = userPage.event_date ? eventWhen({ eventDate: userPage.event_date }, getTranslations(userPage.language).dateLocale).date : '';
  const subtitle = [userPage.heading, date].filter(Boolean).join(' · ');

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: '#241F2B', margin: '0 0 6px' }}>{d.menuCard.heading}</h1>
        <p style={{ fontSize: 14, color: '#6B6470', margin: 0, maxWidth: 680, lineHeight: 1.6 }}>{d.menuCard.intro}</p>
      </div>
      <MenuCardEditor
        pageId={pageId}
        initial={menuFromSettings(settings) ?? starterMenu(userPage.language, subtitle)}
        // The card in the premium theme's design.
        look={look}
        meals={mealOptionsFromSettings(settings, userPage.language)}
      />
    </div>
  );
}
