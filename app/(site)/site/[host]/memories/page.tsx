import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchUserPageByDomain, fetchPageSettings } from '@/app/lib/data';
import { isPageLocked } from '@/app/lib/page-password';
import { LOCKED_PAGE_METADATA } from '@/app/lib/page-gate';
import { getTranslations } from '@/app/lib/translations';
import { pageHasFeatureNow } from '@/app/lib/page-features';
import MemoriesScreen from '@/app/ui/memories-screen';

// <custom domain>/memories — the memories page (Live Party); proxy.ts
// rewrites it here. No owner view (the sign-in cookie belongs to mygala.ca).

export async function generateMetadata({ params }: { params: Promise<{ host: string }> }): Promise<Metadata> {
  const page = await fetchUserPageByDomain(decodeURIComponent((await params).host));
  if (!page) return {};
  const settings = await fetchPageSettings(page.id);
  if (isPageLocked(settings, await pageHasFeatureNow(page, 'password'))) return LOCKED_PAGE_METADATA;
  const t = getTranslations(page.language || 'en');
  return { title: { absolute: `${t.memTitle} · ${page.heading}` }, robots: { index: false, follow: false } };
}

export default async function CustomDomainMemories({ params }: { params: Promise<{ host: string }> }) {
  const page = await fetchUserPageByDomain(decodeURIComponent((await params).host));
  if (!page) notFound();
  return <MemoriesScreen page={page} isOwner={false} />;
}
