'use server';

import { auth } from '@/auth';
import { fetchOwnedPage, parsePageId } from './data';
import { after } from 'next/server';
import { isSuperAdmin } from './admin';
import { notifyAdminsCheckoutStopped } from './admin-notify';
import { STOPPED_REASONS, plusSection, recordCheckoutStopped, recordPlusInterest, type StoppedReason } from './plus-interest';

// The Live Party box opened on one of the host's own free pages
// (app/ui/dashboard/plus-gate.tsx). Nothing comes back: it's only recorded.
export async function markPlusBoxOpened(pageId: unknown, section: unknown): Promise<void> {
  const session = await auth();
  const userId = session?.user?.id;
  const id = parsePageId(pageId);
  if (!userId || id === null) return;
  const page = await fetchOwnedPage(userId, id).catch(() => null);
  if (!page || page.plan_type === 'paid') return;
  await recordPlusInterest(userId, id, 'box', plusSection(section));
}

// "What stopped you today?", answered after coming back from the Live Party
// checkout without paying (app/ui/dashboard/checkout-stopped.tsx). Saved for
// the admin's Activity tab, and emailed to the admins so they hear it the
// same day.
export async function answerCheckoutStopped(pageId: unknown, reason: unknown, note: unknown): Promise<void> {
  const session = await auth();
  const userId = session?.user?.id;
  const id = parsePageId(pageId);
  if (!userId || id === null) return;
  if (typeof reason !== 'string' || !(STOPPED_REASONS as readonly string[]).includes(reason)) return;
  const text = typeof note === 'string' ? note.trim().slice(0, 500) || null : null;
  const page = await fetchOwnedPage(userId, id).catch(() => null);
  if (!page || page.plan_type === 'paid') return;
  const saved = await recordCheckoutStopped(userId, id, reason as StoppedReason, text);
  if (saved && !isSuperAdmin(session.user?.email)) {
    after(() => notifyAdminsCheckoutStopped({
      host: session.user?.email ?? '',
      page: page.heading ?? page.slug,
      reason: reason as StoppedReason,
      note: text,
    }));
  }
}
