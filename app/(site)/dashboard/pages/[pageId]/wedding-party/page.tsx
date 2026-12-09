import Link from 'next/link';
import { fetchPageSettings } from '@/app/lib/data';
import { pagePath, requireOwnedPage } from '@/app/lib/dashboard';
import { PREMIUM_THEMES } from '@/app/lib/premium-themes';
import { pagePremiumTheme } from '@/app/lib/theme-purchases';
import { partyRoles, weddingPartyFromSettings } from '@/app/lib/wedding-party';
import { WeddingPartyEditor } from '@/app/ui/dashboard/wedding-party-editor';
import { getDashText } from '@/app/lib/dash-text/server';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Wedding party' };

// Your page → Wedding party: a premium theme section, so only while the
// page's theme is a premium one it may use (Live Party, or bought; the
// dashboard menu hides it otherwise). See app/lib/wedding-party.ts.
export default async function WeddingPartyPage({ params }: { params: Promise<{ pageId: string }> }) {
  const d = await getDashText();
  const userPage = await requireOwnedPage(params);
  const pageId = Number(userPage.id);
  const [settings, premiumTheme] = await Promise.all([fetchPageSettings(pageId), pagePremiumTheme(userPage)]);
  const heading = <h1 style={{ fontSize: 22, fontWeight: 600, color: '#241F2B', margin: '0 0 6px' }}>{d.weddingParty.heading}</h1>;

  if (!premiumTheme) {
    const first = Object.values(PREMIUM_THEMES)[0];
    return (
      <div style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 640 }}>
        {heading}
        <p style={{ fontSize: 14, color: '#6B6470', margin: '0 0 16px', lineHeight: 1.6 }}>{d.weddingParty.premiumOnly}</p>
        {first && <Link href={`/themes/${first.slug}`} target="_blank" style={{ color: '#B6584A', fontWeight: 600, fontSize: 14 }}>{d.weddingParty.seePremium}</Link>}
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ marginBottom: 20 }}>
        {heading}
        <p style={{ fontSize: 14, color: '#6B6470', margin: 0, maxWidth: 680, lineHeight: 1.6 }}>{d.weddingParty.intro}</p>
      </div>
      <WeddingPartyEditor
        pageId={pageId}
        initial={weddingPartyFromSettings(settings)}
        roles={partyRoles(userPage.language)}
        editPageHref={`${pagePath(pageId)}#wedding-party`}
      />
    </div>
  );
}
