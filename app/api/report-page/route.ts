import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { clientIp, overRateLimit } from '@/app/lib/rate-limit';
import { superAdminEmails } from '@/app/lib/admin-notify';
import { sendMailBatch, wrap, button, escHtml } from '@/app/lib/mail';
import { siteUrl } from '@/app/lib/site-url';
import { screenPage } from '@/app/lib/scam-screen';
import { REPORT_REASONS, isReportReason, type ReportReason } from '@/app/lib/report-reasons';

// "Report it" (mygala.ca/report, linked from invitation emails): an invitation’s
// recipient tells the MyGala team about a scam or abuse. Emailed to the super
// admins with the page, the reason and what they wrote; the page is also run
// through the scam check again. A few per visitor per hour.

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (await overRateLimit(`report-page:${clientIp(req.headers)}`, 5, 60 * 60 * 1000)) {
    return NextResponse.json({ error: 'Too many reports. Please try again later or email info@mygala.ca.' }, { status: 429 });
  }
  // A hidden field people don't see: bots fill it in.
  if (typeof body?.website === 'string' && body.website.trim()) return NextResponse.json({ ok: true });

  const slug = typeof body?.page === 'string' ? body.page.trim().slice(0, 200) : '';
  const reason: ReportReason = isReportReason(body?.reason) ? body.reason : 'other';
  const details = typeof body?.details === 'string' ? body.details.trim().slice(0, 2000) : '';
  const email = typeof body?.email === 'string' ? body.email.trim().slice(0, 254) : '';
  const from = body?.from === 'email' ? 'an invitation email' : 'the event page';
  if (!slug) return NextResponse.json({ error: 'Which page? Please open this form from the “Report it” link in the invitation email.' }, { status: 400 });

  const res = await sql<{ id: number; slug: string; heading: string | null; status: string | null; owner_email: string | null; owner_name: string | null }>`
    SELECT up.id, up.slug, up.heading, up.status, u.email AS owner_email, u.name AS owner_name
    FROM user_page up LEFT JOIN users u ON u.id = up.user_id WHERE up.slug = ${slug}
  `;
  const page = res.rows[0];
  if (!page) return NextResponse.json({ error: 'That page no longer exists.' }, { status: 404 });

  const flagged = await screenPage(page.id, 'report');
  const admins = superAdminEmails();
  if (admins.length) {
    const title = page.heading || page.slug;
    const html = wrap(`
      <h2 style="margin: 0 0 12px; font-size: 20px;">🚩 A page was reported</h2>
      <p style="margin: 0 0 16px; line-height: 1.6;">Someone reported it from ${from}.
        ${flagged ? '<strong>The scam check also flagged it, so it has been suspended.</strong>' : 'The scam check found nothing, so it is still live.'}</p>
      <table style="border-collapse: collapse; width: 100%; margin: 0 0 16px;">
        <tr><td style="padding: 4px 0; color: #6B6470; width: 90px;">Reason</td><td style="padding: 4px 0;"><strong>${escHtml(REPORT_REASONS[reason].en)}</strong></td></tr>
        <tr><td style="padding: 4px 0; color: #6B6470;">Page</td><td style="padding: 4px 0;"><a href="${siteUrl()}/${encodeURIComponent(page.slug)}" style="color: #B6584A;">${escHtml(title)}</a> (${escHtml(page.status || 'active')})</td></tr>
        <tr><td style="padding: 4px 0; color: #6B6470;">Host</td><td style="padding: 4px 0;">${escHtml(page.owner_name || '—')}${page.owner_email ? ` · ${escHtml(page.owner_email)}` : ''}</td></tr>
        <tr><td style="padding: 4px 0; color: #6B6470;">Reported by</td><td style="padding: 4px 0;">${email ? escHtml(email) : 'Not given'}</td></tr>
      </table>
      ${details ? `<p style="margin: 0 0 6px; font-weight: 600;">What they wrote</p><p style="margin: 0 0 20px; line-height: 1.6; white-space: pre-wrap; background: #F6F2EE; padding: 12px; border-radius: 8px;">${escHtml(details)}</p>` : ''}
      ${button(`${siteUrl()}/admin/pages?q=${encodeURIComponent(page.slug)}`, 'Open in admin')}
    `);
    try {
      await sendMailBatch(admins.map((to) => ({ to, subject: `Page reported: ${title.length > 60 ? `${title.slice(0, 57)}…` : title}`, html, ...(email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? { replyTo: email } : {}) })));
    } catch (error) {
      console.error('Failed to email a page report:', error);
      return NextResponse.json({ error: 'We couldn’t send your report. Please email info@mygala.ca.' }, { status: 500 });
    }
  }
  return NextResponse.json({ ok: true });
}
