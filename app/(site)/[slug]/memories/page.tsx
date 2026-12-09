import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { auth } from '@/auth';
import { fetchUserPage, fetchPageSettings } from '@/app/lib/data';
import { isPageLocked } from '@/app/lib/page-password';
import { LOCKED_PAGE_METADATA } from '@/app/lib/page-gate';
import { getTranslations } from '@/app/lib/translations';
import MemoriesScreen from '@/app/ui/memories-screen';
import { pageHasFeatureNow } from '@/app/lib/page-features';

// mygala.ca/<slug>/memories — the keepsake after the event (Live Party): the
// guests' photos, the messages from the live wall and the most-voted songs,
// for as long as the Live Party term lasts. Photos and messages the host hid
// stay out. Follows the page's password and language.

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = await fetchUserPage((await params).slug);
  if (!page) return {};
  const settings = await fetchPageSettings(page.id);
  if (isPageLocked(settings, await pageHasFeatureNow(page, 'password'))) return LOCKED_PAGE_METADATA;
  const t = getTranslations(page.language || 'en');
  return { title: { absolute: `${t.memTitle} · ${page.heading}` }, robots: { index: false, follow: false } };
}

export default async function MemoriesPage({ params }: { params: Promise<{ slug: string }> }) {
  const [{ slug }, session] = await Promise.all([params, auth()]);
  const page = await fetchUserPage(slug);
  if (!page) notFound();
  return <MemoriesScreen page={page} isOwner={session?.user?.id === page.user_id} />;
}
