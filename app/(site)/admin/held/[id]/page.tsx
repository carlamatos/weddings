import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { sql } from '@vercel/postgres';
import type { Metadata } from 'next';
import { getSuperAdmin } from '@/app/lib/admin';
import { buildEmail, isSendKind, loadInvitationContext, sendScheduledNow } from '@/app/lib/invitation-send';
import { ensureHoldColumns } from '@/app/lib/send-hold';
import { alertError, buttonBase, c } from '@/app/ui/admin/styles';

export const metadata: Metadata = { title: 'Held invitations' };
export const dynamic = 'force-dynamic';

// A send held for a quick look (app/lib/send-hold.ts): the invitation as
// guests would get it, why it was held, and Send now / Stop and suspend.
// Linked from the "Invitations held" email to the super admins.

type HeldRow = {
  id: number; user_page_id: number; kind: string; guest_ids: string; send_at: Date; status: string;
  hold_reason: string | null; sent_count: number | null; error: string | null;
};

async function loadHeld(id: number): Promise<HeldRow | null> {
  await ensureHoldColumns();
  const res = await sql<HeldRow>`
    SELECT id, user_page_id, kind, guest_ids, send_at, status, hold_reason, sent_count, error
    FROM scheduled_sends WHERE id = ${id} AND held
  `;
  return res.rows[0] ?? null;
}

async function sendNow(formData: FormData) {
  'use server';
  if (!(await getSuperAdmin())) redirect('/login');
  const id = Number(formData.get('id'));
  if (!Number.isInteger(id)) return;
  await sendScheduledNow(id);
  revalidatePath(`/admin/held/${id}`);
}

async function stopAndSuspend(formData: FormData) {
  'use server';
  if (!(await getSuperAdmin())) redirect('/login');
  const id = Number(formData.get('id'));
  if (!Number.isInteger(id)) return;
  const res = await sql<{ user_page_id: number }>`
    UPDATE scheduled_sends SET status = 'cancelled', error = 'Stopped by an admin'
    WHERE id = ${id} AND held AND status = 'pending' RETURNING user_page_id
  `;
  const pageId = res.rows[0]?.user_page_id;
  if (pageId) {
    await sql`UPDATE user_page SET status = 'suspended', status_changed_at = NOW() WHERE id = ${pageId}`;
    // Anything else it had waiting stops too.
    await sql`UPDATE scheduled_sends SET status = 'cancelled', error = 'Stopped by an admin' WHERE user_page_id = ${pageId} AND status = 'pending'`;
  }
  revalidatePath(`/admin/held/${id}`);
}

export default async function HeldSendPage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await getSuperAdmin())) redirect('/login');
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) notFound();
  const row = await loadHeld(id);
  if (!row) notFound();
  const ctx = await loadInvitationContext(Number(row.user_page_id));
  const kind = isSendKind(row.kind) ? row.kind : 'invitation';
  const email = ctx ? buildEmail(ctx, kind) : null;
  const count = row.guest_ids.split(',').filter(Boolean).length;
  const when = new Date(row.send_at).toLocaleString('en-US', { timeZone: 'America/Vancouver', dateStyle: 'medium', timeStyle: 'short' });
  const waiting = row.status === 'pending';
  const statusText: Record<string, string> = {
    pending: `Waiting: ${count} ${kind === 'save_the_date' ? 'save-the-dates' : 'invitations'} go out on their own at ${when} Pacific.`,
    sending: 'Sending now…',
    sent: `Sent to ${row.sent_count ?? 0} guests.`,
    cancelled: 'Stopped. The page was suspended.',
    failed: `Not sent: ${row.error ?? 'failed'}.`,
  };

  return (
    <>
      <p style={{ margin: '0 0 8px', fontSize: 13 }}><Link href="/admin/pages" style={{ color: c.soft }}>← Pages</Link></p>
      <h1 style={{ fontSize: 22, margin: '0 0 6px' }}>Held {kind === 'save_the_date' ? 'save-the-dates' : 'invitations'}</h1>
      <p style={{ margin: '0 0 16px', fontSize: 14, color: c.soft, lineHeight: 1.6 }}>
        A new account&apos;s send, held for a quick look. {statusText[row.status] ?? row.status}
      </p>
      {!ctx && <div role="alert" style={{ ...alertError, marginBottom: 16 }}>The page no longer exists.</div>}
      {ctx && (
        <div style={{ background: '#fff', border: `1px solid ${c.line}`, borderRadius: 12, padding: '14px 16px', marginBottom: 16, fontSize: 14, lineHeight: 1.7 }}>
          <div><strong>Page:</strong> <a href={`/${ctx.page.slug}`} target="_blank" rel="noreferrer" style={{ color: c.accent }}>{ctx.page.heading || ctx.page.slug}</a> ({ctx.page.status})</div>
          <div><strong>Host:</strong> {ctx.rawHostName}{ctx.hostEmail ? ` · ${ctx.hostEmail}` : ''}</div>
          <div><strong>Why it was held:</strong> {(row.hold_reason ?? '').split(' · ').map((r) => <div key={r} style={{ marginLeft: 12 }}>• {r}</div>)}</div>
        </div>
      )}
      {waiting && ctx && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
          <form action={sendNow}><input type="hidden" name="id" value={id} /><button type="submit" style={{ ...buttonBase, background: c.green, color: '#fff', borderColor: c.green }}>Send now</button></form>
          <form action={stopAndSuspend}><input type="hidden" name="id" value={id} /><button type="submit" style={{ ...buttonBase, background: c.red, color: '#fff', borderColor: c.red }}>Stop and suspend the page</button></form>
        </div>
      )}
      {email && (
        <>
          <p style={{ margin: '0 0 6px', fontSize: 13, color: c.soft }}>What guests get · Subject: <strong style={{ color: c.ink }}>{email.subject}</strong></p>
          <iframe title="Invitation email" srcDoc={email.html} sandbox="" style={{ width: '100%', maxWidth: 640, height: 900, border: `1px solid ${c.line}`, borderRadius: 8, background: '#fff' }} />
        </>
      )}
    </>
  );
}
