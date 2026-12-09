import { sql } from '@vercel/postgres';
import { reportUrl } from './report-reasons';
import { FREE_EMAILS_PER_EVENT, withinFreeLimit } from './email-limit';
import type { UserPage } from './definitions';
import { fetchPageById, fetchPageSettings, isSectionOn } from './data';
import { INVITATION_SETTING, normalizeInvitation, withInvitationText, type InvitationDesign, type InvitationDetails } from './invitation';
import { invitationDetails } from './invitation-details';
import { invitationPassword } from './page-password';
import { invitationEmail, saveTheDateEmail, thankYouEmail } from './invitation-email';
import { THANK_YOU_SETTING, thankYouPhotosUrl, thankYouMessage } from './thank-you';
import { publicPageUrl } from './share';
import { calendarEvent, googleCalendarUrl, hasSaveTheDate, icsUrl, saveTheDateUrl } from './save-the-date';
import { ensureInviteColumns, inviteToken, inviteUrl } from './invite-tracking';
import { sendMailBatch, fromName, type MailMessage } from './mail';
import { oneClickUnsubscribeUrl, unsubscribeUrl } from './unsubscribe-token';
import { siteUrl } from './site-url';
import { SUB_EVENTS_SETTING, eventsForGuest, localeOf, parseInvitedEvents, parseSubEvents, subEventWhen, type SubEvent } from './sub-events';
import { isPageOffline } from './page-status';
import { screenPage } from './scam-screen';
import { looksLikeBrandName } from './scam-check';

// Emailing invitations, save-the-dates and thank-you cards to the guest list, now (the Send
// button, app/lib/actions.ts) or at a time the host chose (scheduled_sends,
// sent by the cron /api/cron/scheduled-sends, every 30 minutes). Server only.

export type SendKind = 'invitation' | 'save_the_date' | 'thank_you';
export const isSendKind = (v: unknown): v is SendKind => v === 'invitation' || v === 'save_the_date' || v === 'thank_you';

export const MAX_INVITATION_RECIPIENTS = 1000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type InvitationContext = {
  page: UserPage;
  design: InvitationDesign;
  hostName: string;
  hostEmail: string | null;
  // The host's own name, before a company-like one ("PayPal Support") is
  // swapped for "Your host" (app/lib/scam-check.ts: looksLikeBrandName).
  rawHostName: string;
  details: InvitationDetails;
  subEvents: SubEvent[];
  // The thank-you card's words: the host's own, or the default (app/lib/thank-you.ts).
  thankYouMessage: string;
};

const GENERIC_HOST = { en: 'Your host', fr: 'Votre hôte', es: 'Tu anfitrión' } as const;

// The page's saved invitation, the host's name and email (for the From name
// and Reply-To), the event details and its sub-events. hostName: the signed-in
// host's name when there is one.
export async function loadInvitationContext(pageOrId: UserPage | number, host?: { name?: string | null; email?: string | null }): Promise<InvitationContext | null> {
  const page = typeof pageOrId === 'number' ? await fetchPageById(pageOrId) : pageOrId;
  if (!page) return null;
  const [settings, user] = await Promise.all([
    fetchPageSettings(Number(page.id)),
    sql<{ name: string | null; email: string | null }>`SELECT name, email FROM users WHERE id = ${page.user_id}`,
  ]);
  let saved: unknown = null;
  try { saved = JSON.parse(settings[INVITATION_SETTING] ?? 'null'); } catch { saved = null; }
  const design = normalizeInvitation(saved, page.theme_slug, page.language);
  const rawHostName = user.rows[0]?.name?.trim() || host?.name?.trim() || page.heading || 'Your host';
  return {
    page,
    design,
    rawHostName,
    hostName: looksLikeBrandName(rawHostName) ? GENERIC_HOST[page.language === 'fr' || page.language === 'es' ? page.language : 'en'] : rawHostName,
    hostEmail: user.rows[0]?.email ?? host?.email ?? null,
    details: withInvitationText(invitationDetails(page, invitationPassword(settings, true).password, isSectionOn(settings, 'show_rsvp')), design),
    subEvents: parseSubEvents(settings[SUB_EVENTS_SETTING]),
    thankYouMessage: thankYouMessage(settings[THANK_YOU_SETTING], page.language),
  };
}

// The guest's own events, ready to show (empty when the page has none).
export function guestEventLines(ctx: InvitationContext, invited: unknown) {
  const locale = localeOf(ctx.page.language);
  return eventsForGuest(ctx.subEvents, parseInvitedEvents(invited)).map((e) => ({ name: e.name, when: subEventWhen(e, locale), venue: e.venue }));
}

type Recipient = { id: string; name: string; email: string; invitation_note: string | null; invited_events: unknown };

// One email for one guest (or, without a guest, the generic one).
export function buildEmail(ctx: InvitationContext, kind: SendKind, guest?: Pick<Recipient, 'id' | 'name' | 'invitation_note' | 'invited_events'>, opts: { inviteLink?: string; withTracking?: boolean } = {}) {
  const { page, design, hostName, details } = ctx;
  const withEvents = { ...details, events: guest ? guestEventLines(ctx, guest.invited_events) : guestEventLines(ctx, null) };
  const common = {
    design,
    details: withEvents,
    language: page.language,
    hostName,
    guestName: guest ? guest.name?.trim() || '' : opts.inviteLink ? hostName : '',
    siteBase: siteUrl(),
    ...(guest && opts.withTracking ? { unsubscribeLink: unsubscribeUrl(guest.id) } : {}),
    reportLink: reportUrl(page.slug, 'email'),
  };
  if (kind === 'thank_you') {
    return thankYouEmail({ ...common, message: ctx.thankYouMessage, photosLink: thankYouPhotosUrl(publicPageUrl(page), page.plan_type === 'paid') });
  }
  if (kind === 'save_the_date') {
    const event = calendarEvent(page);
    // The button opens the save-the-date page (its card and calendar buttons).
    return saveTheDateEmail({ ...common, ...(event ? { calendar: { google: googleCalendarUrl(event), apple: icsUrl(page) } } : {}), ...(hasSaveTheDate(page) ? { link: saveTheDateUrl(page) } : {}) });
  }
  return invitationEmail({
    ...common,
    note: guest?.invitation_note,
    inviteLink: opts.inviteLink ?? (guest && opts.withTracking ? inviteUrl(guest.id) : undefined),
    openPixel: guest && opts.withTracking ? `${siteUrl()}/api/i/open?t=${inviteToken(guest.id)}` : undefined,
  });
}

// Emails the chosen guests. Guests without an email, or who unsubscribed
// from this event, are skipped; each address gets one email even if it's on
// the list twice. Records invited_at (or save_the_date_at, thank_you_at) for those sent,
// batch by batch (Resend takes 100 at a time), so a failure part-way never
// re-sends to earlier batches.
export async function deliver(ctx: InvitationContext, guestIds: string[], kind: SendKind): Promise<{ sent: number; skipped: number; limited: number }> {
  await ensureInviteColumns();
  const pageId = Number(ctx.page.id);
  const guests = await sql<Recipient>`
    SELECT DISTINCT ON (lower(g.email)) g.id, g.name, g.email, g.invitation_note, g.invited_events
    FROM event_guests g
    WHERE g.user_page_id = ${pageId}
      AND g.id = ANY(string_to_array(${guestIds.join(',')}, ',')::uuid[])
      AND g.email IS NOT NULL AND NOT g.email_opt_out
    ORDER BY lower(g.email), g.created_at
  `;
  // On the free plan, only so many different guests per event (app/lib/email-limit.ts).
  const { keep: recipients, over } = await withinFreeLimit(ctx.page, guests.rows.filter((g) => EMAIL_RE.test(g.email.trim())));
  const messages: MailMessage[] = recipients.map((g) => {
    const { subject, html } = buildEmail(ctx, kind, g, { withTracking: true });
    return {
      to: g.email.trim(),
      subject,
      html,
      from: fromName(ctx.hostName),
      ...(ctx.hostEmail ? { replyTo: ctx.hostEmail } : {}),
      headers: { 'List-Unsubscribe': `<${oneClickUnsubscribeUrl(g.id)}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    };
  });
  let sent = 0;
  for (let i = 0; i < messages.length; i += 100) {
    await sendMailBatch(messages.slice(i, i + 100));
    const batchIds = recipients.slice(i, i + 100).map((g) => g.id).join(',');
    if (kind === 'thank_you') {
      await sql`UPDATE event_guests SET thank_you_at = NOW() WHERE user_page_id = ${pageId} AND id = ANY(string_to_array(${batchIds}, ',')::uuid[])`;
    } else if (kind === 'save_the_date') {
      await sql`UPDATE event_guests SET save_the_date_at = NOW() WHERE user_page_id = ${pageId} AND id = ANY(string_to_array(${batchIds}, ',')::uuid[])`;
    } else {
      await sql`UPDATE event_guests SET invited_at = NOW() WHERE user_page_id = ${pageId} AND id = ANY(string_to_array(${batchIds}, ',')::uuid[])`;
    }
    sent += Math.min(100, recipients.length - i);
  }
  return { sent, skipped: guestIds.length - recipients.length - over.length, limited: over.length };
}

// ─── Scheduled sends ─────────────────────────────────────

export type ScheduledSend = { id: number; kind: SendKind; guest_count: number; send_at: string; status: string; sent_count: number | null };

export async function fetchScheduledSends(pageId: number): Promise<ScheduledSend[]> {
  await ensureInviteColumns();
  const res = await sql<ScheduledSend>`
    SELECT id, kind, array_length(string_to_array(guest_ids, ','), 1) AS guest_count, send_at, status, sent_count
    FROM scheduled_sends
    WHERE user_page_id = ${pageId} AND (status IN ('pending', 'sending') OR send_at > NOW() - INTERVAL '14 days')
    ORDER BY send_at
  `;
  return res.rows;
}

// Sends what’s due (the cron, every 30 minutes). Each row is claimed first, so two runs
// never send the same one.
export async function sendDueScheduled(): Promise<{ id: number; sent?: number; error?: string }[]> {
  await ensureInviteColumns();
  const due = await sql<{ id: number; user_page_id: number; kind: string; guest_ids: string }>`
    UPDATE scheduled_sends SET status = 'sending'
    WHERE id IN (
      SELECT id FROM scheduled_sends WHERE status = 'pending' AND send_at <= NOW()
      ORDER BY send_at LIMIT 20 FOR UPDATE SKIP LOCKED
    )
    RETURNING id, user_page_id, kind, guest_ids
  `;
  const results: { id: number; sent?: number; error?: string }[] = [];
  for (const row of due.rows) results.push(await sendClaimed(row));
  return results;
}

type ClaimedRow = { id: number; user_page_id: number; kind: string; guest_ids: string };

// Sends one scheduled send already marked 'sending', and records how it went.
async function sendClaimed(row: ClaimedRow): Promise<{ id: number; sent?: number; error?: string }> {
  try {
    const ctx = await loadInvitationContext(Number(row.user_page_id));
    if (!ctx || isPageOffline(ctx.page.status)) throw new Error('The page is not published.');
    if (await screenPage(Number(row.user_page_id), 'send')) throw new Error('The page was suspended: its wording looks like a scam.');
    const ids = row.guest_ids.split(',').filter(Boolean);
    const { sent, limited } = await deliver(ctx, ids, isSendKind(row.kind) ? row.kind : 'invitation');
    const note = limited ? `${limited} not sent: over the free plan’s ${FREE_EMAILS_PER_EVENT} guests by email` : null;
    await sql`UPDATE scheduled_sends SET status = 'sent', sent_count = ${sent}, error = ${note} WHERE id = ${row.id}`;
    return { id: row.id, sent };
  } catch (error) {
    const message = error instanceof Error ? error.message.slice(0, 300) : 'Failed';
    console.error('Scheduled send failed:', row.id, error);
    await sql`UPDATE scheduled_sends SET status = 'failed', error = ${message} WHERE id = ${row.id}`;
    return { id: row.id, error: message };
  }
}

// A held send, sent now (Admin → a held send's "Send now"). Only one still
// waiting; null when it already went out or was stopped.
export async function sendScheduledNow(id: number): Promise<{ id: number; sent?: number; error?: string } | null> {
  const claimed = await sql<ClaimedRow>`
    UPDATE scheduled_sends SET status = 'sending' WHERE id = ${id} AND status = 'pending'
    RETURNING id, user_page_id, kind, guest_ids
  `;
  return claimed.rows[0] ? sendClaimed(claimed.rows[0]) : null;
}
