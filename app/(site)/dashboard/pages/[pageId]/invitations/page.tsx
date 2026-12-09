import Link from 'next/link';
import { fetchGuests, fetchPageSettings, isSectionOn } from '@/app/lib/data';
import { pagePath, requireOwnedPage } from '@/app/lib/dashboard';
import { INVITATION_SETTING, isInvitationStep, normalizeInvitation, withInvitationText } from '@/app/lib/invitation';
import { invitationDetails } from '@/app/lib/invitation-details';
import { InvitationDesigner } from '@/app/ui/dashboard/invitation-designer';
import { InvitationSender } from '@/app/ui/dashboard/invitation-sender';
import { InvitationPasswordOption } from '@/app/ui/dashboard/invitation-password-option';
import { invitationPassword } from '@/app/lib/page-password';
import { auth } from '@/auth';
import { ensureInviteColumns, inviteUrl } from '@/app/lib/invite-tracking';
import { fetchScheduledSends } from '@/app/lib/invitation-send';
import { normalizeHashtag } from '@/app/lib/hashtag';
import { isPagePaidAndLive } from '@/app/lib/plans';
import { isCardImage, plainDescription, publicPageUrl, socialImageFor, socialImagePathFor } from '@/app/lib/share';
import { QuickShare, ShareLocked } from '@/app/ui/dashboard/quick-share';
import { shareLockOf } from '@/app/lib/page-status';
import { hasSaveTheDate, isSaveTheDateTime, saveTheDateCopy, saveTheDateUrl } from '@/app/lib/save-the-date';
import { isCardKind } from '@/app/lib/card-kind';
import { THANK_YOU_SETTING, thankYouPhotosUrl, thankYouCopy } from '@/app/lib/thank-you';
import { SectionToggle } from '@/app/ui/dashboard/section-toggle';
import { HashtagForm } from '@/app/ui/dashboard/hashtag-form';
import { ShareButtons } from '@/app/ui/dashboard/share-buttons';
import { HelpLink } from '@/app/ui/dashboard/help-link';
import type { Metadata } from 'next';

import { getDashText } from '@/app/lib/dash-text/server';
import { usablePremiumThemes } from '@/app/lib/theme-purchases';
import { rich } from '@/app/ui/dashboard/rich';
export const metadata: Metadata = { title: 'Invite' };

// Guests → Invite, on every plan: every way to get the page to guests, on
// one screen (it used to be two, Invitations and Share; /share now opens
// this one). The quickest first: the link for a group chat. Then the other
// apps and the link preview, then personal invitations by email or text
// (designed here, sent to the guest list), and last the switches for what
// the event page shows: its Share section and search engines. Paid pages
// with a verified custom domain share that domain.
export default async function InvitationsPage({ params, searchParams }: { params: Promise<{ pageId: string }>; searchParams: Promise<{ step?: string; kind?: string }> }) {
  const d = await getDashText();
  // ?step=send (the guest list's "Send invitations"): open on that step.
  // ?kind=save_the_date|thank_you: the card being made (app/lib/card-kind.ts).
  const { step, kind } = await searchParams;
  const page = await requireOwnedPage(params);
  const pageId = Number(page.id);

  // The tracking columns exist before the guest list is read.
  await ensureInviteColumns().catch((error) => console.error('Failed to add invitation tracking columns:', error));
  const [settings, guests, session, scheduledRows] = await Promise.all([fetchPageSettings(pageId), fetchGuests(pageId), auth(), fetchScheduledSends(pageId).catch(() => [])]);
  const scheduled = scheduledRows.map((x) => ({ ...x, send_at: new Date(x.send_at).toISOString() }));
  // Each guest's own link, for their text message: opening it shows as Viewed.
  const inviteLinks = Object.fromEntries(guests.map((g) => [g.id, inviteUrl(g.id)]));
  // Once invitations have gone out (or are scheduled), the page opens on the
  // Send step, where the host follows who opened and replied.
  const sentAlready = guests.some((g) => g.invited_at) || scheduled.some((x) => x.status === 'pending');

  let saved: unknown = null;
  try { saved = JSON.parse(settings[INVITATION_SETTING] ?? 'null'); } catch { saved = null; }
  const design = normalizeInvitation(saved, page.theme_slug, page.language);

  const pagePassword = invitationPassword(settings, true);
  const details = invitationDetails(page, pagePassword.password, isSectionOn(settings, 'show_rsvp'));
  const hostName = session?.user?.name?.trim() || '';

  const isPaid = isPagePaidAndLive(page);
  const url = publicPageUrl(page);
  const title = page.heading || d.invitations.ourEvent;
  const hashtag = normalizeHashtag(settings['share_hashtag']);
  const usingBanner = isCardImage(page.banner_image);
  // A draft can't be shared: confirm the email, or publish (page-status.ts).
  const lock = shareLockOf(page.status, !!session?.user?.verifiedEmail);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: '#241F2B', margin: '0 0 6px' }}>{d.invitations.inviteYourGuests}</h1>
        <p style={{ fontSize: 14, color: '#6B6470', margin: 0, maxWidth: 680, lineHeight: 1.6 }}>
          {d.invitations.shareYourLinkOrSend}
          {' '}<HelpLink guide="send-invitations" />
        </p>
      </div>

      {(page.status === 'inactive' || page.status === 'suspended') && (
        <div role="alert" style={{ background: '#FFF8E7', border: '1px solid #E8D9A8', color: '#8A6800', borderRadius: 10, padding: '12px 16px', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
          {d.share.yourPageIs} {page.status === 'suspended' ? 'suspended' : 'deactivated'}{d.share.soAnyoneWhoOpensThe}
        </div>
      )}

      {/* The invitation first; sharing the page's link after it. */}
      <h2 style={{ fontSize: 18, fontWeight: 600, color: '#241F2B', margin: '0 0 4px' }}>{d.invitations.sendPersonalInvitations}</h2>
      <p style={{ fontSize: 14, color: '#6B6470', margin: '0 0 18px', maxWidth: 680, lineHeight: 1.6 }}>{d.invitations.designAnInvitationThatMatches}</p>

      {pagePassword.state !== 'none' && (
        <InvitationPasswordOption pageId={pageId} state={pagePassword.state} passwordHref={pagePath(pageId, '/password')} />
      )}

      <InvitationDesigner
        pageId={pageId}
        themeSlug={page.theme_slug ?? null}
        usablePremium={await usablePremiumThemes(pageId)}
        language={page.language}
        initial={design}
        details={details}
        editPageHref={pagePath(pageId)}
        initialStep={isInvitationStep(step) ? step : sentAlready ? 'send' : 'design'}
        initialKind={isCardKind(kind) ? kind : 'invitation'}
        saveTheDateWords={{ saveTheDate: saveTheDateCopy(page.language).saveTheDate, invitationToFollow: saveTheDateCopy(page.language).invitationToFollow }}
        thankYou={{ message: settings[THANK_YOU_SETTING] ?? '', defaultMessage: thankYouCopy(page.language).defaultMessage }}
        sendStep={<InvitationSender pageId={pageId} guests={guests} design={design} details={withInvitationText(details, design)} language={page.language} hostName={hostName} guestListHref={pagePath(pageId, '/guest-list')} locked={!session?.user?.verifiedEmail} inviteLinks={inviteLinks} scheduled={scheduled}
          saveTheDate={hasSaveTheDate(page) ? { url: saveTheDateUrl(page), place: page.location === 'virtual' ? details.venue : [page.city, page.country].filter(Boolean).join(', ') } : undefined}
          thankYou={{ photosUrl: thankYouPhotosUrl(publicPageUrl(page), isPaid) }} />}
      />

      <div style={{ marginTop: 32 }} />
      <QuickShare pageId={pageId} url={url} title={title} lock={lock}
        saveTheDate={isSaveTheDateTime(page) ? { url: saveTheDateUrl(page), title: `${d.topnav.saveTheDate}: ${title}` } : undefined} />

      <details style={{ border: '1px solid #EDE8E3', borderRadius: 12, padding: '14px 20px', marginBottom: 28, background: '#fff' }}>
        <summary style={{ cursor: 'pointer', fontSize: 15, fontWeight: 600, color: '#241F2B' }}>{d.invitations.moreWaysToShare}</summary>
        <p style={{ fontSize: 13, color: '#6B6470', margin: '10px 0 16px', lineHeight: 1.6 }}>{d.share.sendYourEventPageTo}</p>
        {lock ? <ShareLocked lock={lock} pageId={pageId} /> : <ShareButtons url={url} title={title} description={plainDescription(page)} image={socialImagePathFor(page)} shareImage={socialImageFor(page)} hashtag={hashtag || undefined} pageId={pageId} />}
        <p style={{ fontSize: 13, color: '#6B6470', marginTop: 16, lineHeight: 1.6 }}>
          {usingBanner
            ? d.share.thePreviewUsesYourTop
            : page.banner_image
              ? d.share.socialNetworksCanTShow
              : d.share.youHavenTUploadedA}{' '}
          {rich(d.share.changeItFromEditEvent, { t0: (s) => <Link href={pagePath(pageId)} style={{ color: '#B6584A' }}>{s}</Link> })}
        </p>
        {!isPaid && (
          <p style={{ fontSize: 13, color: '#6B6470', margin: '8px 0 4px', lineHeight: 1.6 }}>
            {rich(d.share.wantToShareYourOwn, { t0: (s) => <Link href={pagePath(pageId, '/domain')} style={{ color: '#B6584A' }}>{s}</Link> })}
          </p>
        )}
      </details>

      <section id="page-settings" style={{ border: '1px solid #EDE8E3', borderRadius: 12, padding: '18px 20px', marginTop: 32, background: '#fff', scrollMarginTop: 80 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: '#241F2B', margin: '0 0 4px' }}>{d.share.shareSectionOnYourPage}</h2>
        <p style={{ fontSize: 13, color: '#6B6470', margin: '0 0 14px', lineHeight: 1.6 }}>{d.share.aBandNearTheBottom}</p>
        <SectionToggle pageId={pageId} settingName="show_share" initialOn={isSectionOn(settings, 'show_share')} />
        <HashtagForm pageId={pageId} initialHashtag={hashtag} pageUrl={url} />

        <h2 style={{ fontSize: 16, fontWeight: 600, color: '#241F2B', margin: '24px 0 4px', paddingTop: 20, borderTop: '1px solid #F0ECE8' }}>{d.share.searchEnginesAiAnswers}</h2>
        <p style={{ fontSize: 13, color: '#6B6470', margin: '0 0 14px', lineHeight: 1.6 }}>{d.share.whileThisIsOffYour}</p>
        <SectionToggle pageId={pageId} settingName="show_in_search" initialOn={isSectionOn(settings, 'show_in_search')} label={d.share.showThisPageInSearch} />
      </section>
    </div>
  );
}
