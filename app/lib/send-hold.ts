import { sql } from '@vercel/postgres';
import { superAdminEmails } from './admin-notify';
import { looksLikeBrandName } from './scam-check';
import { sendMailBatch, wrap, button, escHtml } from './mail';
import { siteUrl } from './site-url';
import type { InvitationContext, SendKind } from './invitation-send';

// A quick look at risky sends from brand-new accounts. Real hosts send to
// everyone within a couple of hours of signing up (57 and 34 guests, Dec
// 2026), so there's no flat limit: only a send that the scam check can't
// read, or that looks like bulk mail, is held. The first FIRST_BATCH go out
// at once; the rest wait HOLD_MINUTES as a scheduled send (scheduled_sends,
// held = true) and the super admins get an email to send them now or stop
// them (app/(site)/admin/held/[id]). With no answer, the scheduled-sends cron
// (every 30 minutes) sends them when the hold is up. Server only.

export const NEW_ACCOUNT_HOURS = 48;
export const FIRST_BATCH = 10;
export const LARGE_FIRST_SEND = 150;
// 30, plus up to 30 for the cron (:00 and :30): out within the hour the host
// is told.
export const HOLD_MINUTES = 30;

let columnsReady: Promise<unknown> | null = null;
export function ensureHoldColumns(): Promise<unknown> {
  columnsReady ??= (async () => {
    await sql`ALTER TABLE scheduled_sends ADD COLUMN IF NOT EXISTS held BOOLEAN NOT NULL DEFAULT false`;
    await sql`ALTER TABLE scheduled_sends ADD COLUMN IF NOT EXISTS hold_reason TEXT`;
  })().catch((error) => { columnsReady = null; throw error; });
  return columnsReady;
}

// Why this send would be held, or [] to send it as usual. rawHostName: the
// host's own name (before a brand-like one is swapped for "Your host").
export async function holdReasons(ctx: InvitationContext, kind: SendKind, count: number, rawHostName: string): Promise<string[]> {
  const res = await sql<{ hours: number; sent: number; admin_email: string | null }>`
    SELECT EXTRACT(EPOCH FROM (NOW() - u.created_at)) / 3600 AS hours, u.email AS admin_email,
           (SELECT count(*)::int FROM event_guests g JOIN user_page p ON p.id = g.user_page_id
             WHERE p.user_id = u.id AND (g.invited_at IS NOT NULL OR g.save_the_date_at IS NOT NULL OR g.thank_you_at IS NOT NULL)) AS sent
    FROM users u WHERE u.id = ${ctx.page.user_id}
  `;
  const row = res.rows[0];
  if (!row || row.hours === null || Number(row.hours) >= NEW_ACCOUNT_HOURS) return [];
  if (row.admin_email && superAdminEmails().includes(row.admin_email.toLowerCase())) return [];
  const reasons: string[] = [];
  if (kind === 'invitation' && ctx.design.layout === 'own') reasons.push('The invitation is an uploaded image, which the scam check can’t read');
  if (looksLikeBrandName(rawHostName)) reasons.push(`The host’s name looks like a company or help desk (“${rawHostName}”)`);
  if (row.sent + count > LARGE_FIRST_SEND) reasons.push(`A large first send: ${row.sent + count} emails in the account’s first two days`);
  return reasons;
}

// How many of this send can go out now: FIRST_BATCH, less what the account
// already sent.
export async function firstBatchLeft(userId: string): Promise<number> {
  const res = await sql<{ sent: number }>`
    SELECT count(*)::int AS sent FROM event_guests g JOIN user_page p ON p.id = g.user_page_id
    WHERE p.user_id = ${userId} AND (g.invited_at IS NOT NULL OR g.save_the_date_at IS NOT NULL OR g.thank_you_at IS NOT NULL)
  `;
  return Math.max(0, FIRST_BATCH - (res.rows[0]?.sent ?? 0));
}

// Puts the rest in a held send and tells the admins. Returns when it goes
// out on its own.
export async function holdSend(ctx: InvitationContext, kind: SendKind, guestIds: string[], reasons: string[], sentNow: number, sendAt?: Date): Promise<string> {
  await ensureHoldColumns();
  const earliest = new Date(Date.now() + HOLD_MINUTES * 60 * 1000);
  const when = sendAt && sendAt > earliest ? sendAt : earliest;
  const reason = reasons.join(' · ');
  const ins = await sql<{ id: number }>`
    INSERT INTO scheduled_sends (user_page_id, kind, guest_ids, send_at, held, hold_reason)
    VALUES (${Number(ctx.page.id)}, ${kind}, ${guestIds.join(',')}, ${when.toISOString()}, true, ${reason})
    RETURNING id
  `;
  const id = ins.rows[0].id;
  try {
    const admins = superAdminEmails();
    if (admins.length) {
      const title = ctx.page.heading || ctx.page.slug;
      const html = wrap(`
        <h2 style="margin: 0 0 12px; font-size: 20px;">Invitations held for a quick look</h2>
        <p style="margin: 0 0 16px; line-height: 1.6;">A new account is sending ${kind === 'save_the_date' ? 'save the dates' : kind === 'thank_you' ? 'thank you cards' : 'invitations'}.
          ${sentNow ? `${sentNow} went out; ` : ''}<strong>${guestIds.length} are waiting</strong> and go out on their own
          at ${escHtml(when.toLocaleTimeString('en-US', { timeZone: 'America/Vancouver', hour: 'numeric', minute: '2-digit' }))} Pacific unless you stop them.</p>
        <table style="border-collapse: collapse; width: 100%; margin: 0 0 16px;">
          <tr><td style="padding: 4px 0; color: #6B6470; width: 80px;">Page</td><td style="padding: 4px 0;"><a href="${siteUrl()}/${encodeURIComponent(ctx.page.slug)}" style="color: #B6584A;">${escHtml(title)}</a></td></tr>
          <tr><td style="padding: 4px 0; color: #6B6470;">Host</td><td style="padding: 4px 0;">${escHtml(ctx.hostName)}${ctx.hostEmail ? ` · ${escHtml(ctx.hostEmail)}` : ''}</td></tr>
          <tr><td style="padding: 4px 0; color: #6B6470; vertical-align: top;">Why</td><td style="padding: 4px 0;">${reasons.map(escHtml).join('<br />')}</td></tr>
        </table>
        ${button(`${siteUrl()}/admin/held/${id}`, 'See it and decide')}
        <p style="margin: 20px 0 0; font-size: 13px; color: #9A8F8C;">From there: Send now, or Stop and suspend the page.</p>
      `);
      await sendMailBatch(admins.map((to) => ({ to, subject: `Invitations held: ${title.length > 60 ? `${title.slice(0, 57)}…` : title}`, html })));
    }
  } catch (error) {
    console.error('Failed to email the admins about a held send:', error);
  }
  return when.toISOString();
}
