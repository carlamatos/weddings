import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { fetchOwnedPage, parsePageId } from '@/app/lib/data';
import { createPlusCheckout } from '@/app/lib/plus-checkout';
import { PLUS_ENABLE_SETTINGS, PLUS_FEATURES, isFeatureKey, isPageReturnPath, soldFeatureByKey } from '@/app/lib/plus-features';
import { fetchPageFeatures } from '@/app/lib/page-features';
import { plusSection, recordPlusInterest } from '@/app/lib/plus-interest';

// Buy (or extend) Live Party for one of the user's event pages, or with
// `feature`, one Live Party feature on its own (app/lib/plus-features.ts
// SOLD_FEATURES). Charged per event, so a page id is required.
export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const userId = session.user.id;
  const body = (await req.json().catch(() => ({}))) as { pageId?: unknown; returnPath?: unknown; enable?: unknown; feature?: unknown };
  const pageId = parsePageId(body.pageId);
  if (pageId === null) {
    return NextResponse.json({ error: 'Choose an event page to upgrade.' }, { status: 400 });
  }

  const page = await fetchOwnedPage(userId, pageId);
  if (!page) {
    return NextResponse.json({ error: 'Page not found.' }, { status: 404 });
  }
  // A currently-live paid term blocks re-purchase; an expired one (dropped
  // to plan_type 'free' by expireIfPast) is exactly what "extend" is for.
  if (page.plan_type === 'paid') {
    return NextResponse.json({ error: 'This page is already on the paid plan.' }, { status: 400 });
  }
  if (body.feature !== undefined && !isFeatureKey(body.feature)) {
    return NextResponse.json({ error: 'That feature isn’t sold on its own.' }, { status: 400 });
  }
  const feature = isFeatureKey(body.feature) ? body.feature : undefined;
  // A feature still running can't be bought twice (it's extended once it ends).
  if (feature && (await fetchPageFeatures(pageId)).includes(feature)) {
    return NextResponse.json({ error: 'This page already has that feature.' }, { status: 400 });
  }

  const origin = req.headers.get('origin') ?? process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
  // Back to the screen the upgrade started from (also on cancel), and the
  // feature the host was turning on, switched on once paid.
  const returnPath = isPageReturnPath(body.returnPath, pageId) ? body.returnPath : undefined;
  // A feature bought on its own only switches itself on.
  const allowed = feature ? PLUS_FEATURES[soldFeatureByKey(feature).section]?.setting : undefined;
  const enable = typeof body.enable === 'string' && PLUS_ENABLE_SETTINGS.has(body.enable) && (!feature || body.enable === allowed) ? body.enable : undefined;
  const url = await createPlusCheckout({
    userId, email: session.user.email ?? undefined, pageId, origin,
    cancelPath: returnPath ?? '/dashboard', returnPath, enable, feature,
  });
  // For the admin's Activity tab: a checkout was started, from which section
  // (/dashboard/pages/<id>/seating → '/seating').
  if (url) await recordPlusInterest(userId, pageId, 'checkout', plusSection(returnPath?.replace(/^\/dashboard\/pages\/\d+/, '')));
  return NextResponse.json({ url });
}
