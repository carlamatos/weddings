import { fetchGuests, fetchPageSettings } from '@/app/lib/data';
import { pagePath, requireOwnedPage } from '@/app/lib/dashboard';
import { publicPageUrl } from '@/app/lib/share';
import { fetchPageFeatures, pageHasFeature } from '@/app/lib/page-features';
import { isSeatingOn, parseSeatingTables, SEATING_SETTING, SEATING_TABLES_SETTING } from '@/app/lib/seating';
import { ensureSeatingColumn } from '@/app/lib/seating-data';
import { SectionToggle } from '@/app/ui/dashboard/section-toggle';
import { PlusSetupNote } from '@/app/ui/dashboard/plus-gate';
import { QrSignCard } from '@/app/ui/dashboard/photo-qr-card';
import { signLookFor } from '@/app/lib/sign-looks';
import { guestThemeSlug } from '@/app/lib/theme-purchases';
import { SeatingPlanner } from '@/app/ui/dashboard/seating-planner';
import { HelpLink } from '@/app/ui/dashboard/help-link';
import { readPartyMeals } from '@/app/lib/rsvp-meals';
import type { Metadata } from 'next';

import { getDashText } from '@/app/lib/dash-text/server';
export const metadata: Metadata = { title: 'Find Your Table' };

// On the day → Find Your Table (Live Party, or bought on its own): seat the
// guest list, then put the QR sign at the entrance. Guests type their name at
// <page>/table and see their table. The seating can be done on a free page;
// the lookup needs Live Party or Find Your Table.
export default async function SeatingPage({ params }: { params: Promise<{ pageId: string }> }) {
  const d = await getDashText();
  const userPage = await requireOwnedPage(params);
  const pageId = Number(userPage.id);
  await ensureSeatingColumn().catch((error) => console.error('Failed to add the seating column:', error));
  const [guests, settings, features, signTheme] = await Promise.all([fetchGuests(pageId), fetchPageSettings(pageId), fetchPageFeatures(pageId), guestThemeSlug(pageId, userPage.theme_slug)]);
  const on = isSeatingOn(settings, pageHasFeature(userPage, features, 'find_your_table'));
  const lookupUrl = `${publicPageUrl(userPage)}/table`;

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <PlusSetupNote section="/seating" />
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: '#241F2B', margin: '0 0 6px' }}>{d.seating.findYourTable}</h1>
        <p style={{ fontSize: 14, color: '#6B6470', margin: 0, maxWidth: 680, lineHeight: 1.6 }}>
          {d.seating.noSeatingChartToPrint}
          {' '}<HelpLink guide="seat-your-guests" />
        </p>
      </div>

      <SectionToggle
        pageId={pageId}
        settingName={SEATING_SETTING}
        plusSection="/seating"
        initialOn={settings[SEATING_SETTING] === 'true'}
        label={d.seating.letGuestsLookUpTheir}
      />
      <p style={{ fontSize: 13, color: '#6B6470', margin: '-12px 0 24px', maxWidth: 680, lineHeight: 1.6 }}>
        {d.seating.guestsFindTheirTableAt}{' '}
        <a href={lookupUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#8B3A2A', fontWeight: 600, overflowWrap: 'anywhere' }}>
          {lookupUrl.replace(/^https?:\/\//, '')}
        </a>
        {d.seating.theyOnlySeeTheirOwn}
      </p>

      <SeatingPlanner
        pageId={pageId}
        initialTables={parseSeatingTables(settings[SEATING_TABLES_SETTING])}
        guestListHref={pagePath(pageId, '/guest-list')}
        guests={guests.map((g) => ({ id: g.id, name: g.name, status: g.status, guests: g.guests, table: g.seating_table ?? '', meals: readPartyMeals(g.meals) }))}
      />

      <QrSignCard
        url={lookupUrl}
        heading={userPage.heading || ''}
        sectionOn={on}
        title={d.seating.qrSignForTheEntrance}
        intro={d.seating.printThisSignForThe}
        offWarning={d.seating.guestsCanTLookUp}
        defaultMessage="Find your table"
        how="Scan with your phone camera and type your name"
        fileName="find-your-table-qr-code.png"
        defaultLayout="one"
        idPrefix="seat-qr"
        // The sign in the theme guests see (a premium theme once it's bought).
        look={signLookFor(signTheme)}
      />
    </div>
  );
}
