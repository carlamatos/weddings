import { sql } from '@vercel/postgres';
import { THANK_YOU_SETTING } from './thank-you';
import { moneyRequestSignals, scamSignalsIn, type ScamSignal } from './scam-check';
import { superAdminEmails } from './admin-notify';
import { INVITATION_SETTING } from './invitation';
import { sendMailBatch, wrap, button, escHtml } from './mail';
import { siteUrl } from './site-url';

// Screens a page's own words (app/lib/scam-check.ts) whenever the host saves
// them, and before invitations go out. A page that reads like a scam is
// suspended at once (offline, no emails to guests; only an admin can lift
// it) and the super admins get an email with what was found. Lifting the
// suspension in Admin clears it: the same wording isn't flagged again, new
// wording is. Server only.

export const SCAM_FLAG_SETTING = 'scam_flag';       // JSON { at, signals } while flagged
export const SCAM_CLEARED_SETTING = 'scam_cleared'; // JSON string[] of excerpts an admin let through
export const MONEY_ALERT_SETTING = 'money_alert_at'; // when the admins heard this new page asks for money
// A page asking for money is reported (not suspended) while its account is this new.
const MONEY_ALERT_ACCOUNT_DAYS = 7;

type PageText = {
  id: number; slug: string; heading: string | null; description: string | null; main_content: string | null;
  hero_eyebrow: string | null; status: string | null; owner_email: string | null; owner_name: string | null;
  url: string | null; registry_link: string | null; registry_text: string | null; account_days: number | null;
};

const INVITATION_FIELDS: [string, string][] = [
  ['eyebrow', 'Invitation, top line'], ['message', 'Invitation message'], ['closing', 'Invitation closing'],
  ['eventName', 'Invitation, event name'], ['eventVenue', 'Invitation, venue'], ['eventAddress', 'Invitation, address'],
];

type Field = { label: string; text: string | null | undefined };

async function pageSignals(pageId: number): Promise<{ page: PageText; signals: ScamSignal[]; settings: Record<string, string>; fields: Field[] } | null> {
  const res = await sql<PageText>`
    SELECT up.id, up.slug, up.heading, up.description, up.main_content, up.hero_eyebrow, up.status,
           up.url, up.section_2_button_link AS registry_link, up.section_2_description AS registry_text,
           u.email AS owner_email, u.name AS owner_name,
           EXTRACT(EPOCH FROM (NOW() - u.created_at)) / 86400 AS account_days
    FROM user_page up LEFT JOIN users u ON u.id = up.user_id WHERE up.id = ${pageId}
  `;
  const page = res.rows[0];
  if (!page) return null;
  const [settingRows, custom, notes] = await Promise.all([
    sql<{ setting_name: string; setting_value: string }>`SELECT setting_name, setting_value FROM user_page_settings WHERE user_page_id = ${pageId}`,
    sql<{ title: string; blocks: string }>`SELECT title, blocks::text AS blocks FROM page_custom_sections WHERE user_page_id = ${pageId}`.catch(() => ({ rows: [] as { title: string; blocks: string }[] })),
    sql<{ note: string }>`SELECT invitation_note AS note FROM event_guests WHERE user_page_id = ${pageId} AND invitation_note IS NOT NULL AND invitation_note <> '' LIMIT 200`.catch(() => ({ rows: [] as { note: string }[] })),
  ]);
  const settings = Object.fromEntries(settingRows.rows.map((r) => [r.setting_name, r.setting_value]));
  const fields: Field[] = [
    { label: 'Page title', text: page.heading },
    { label: 'Page address', text: page.slug.replace(/-/g, ' ') },
    { label: 'Description', text: page.description },
    { label: 'Welcome text', text: page.main_content },
    { label: 'Banner top line', text: page.hero_eyebrow },
    { label: 'Online event link', text: page.url },
    { label: 'Registry link', text: page.registry_link },
    { label: 'Registry text', text: page.registry_text },
  ];
  for (const [name, value] of Object.entries(settings)) {
    if (name.startsWith('text:')) fields.push({ label: 'Section text', text: value });
    else if (/^hero_btn_[a-z]+_label$/.test(name)) fields.push({ label: 'Banner button', text: value });
    else if (name.startsWith('livestream_')) fields.push({ label: 'Livestream', text: value });
    else if (name === THANK_YOU_SETTING) fields.push({ label: 'Thank-you message', text: value });
  }
  try {
    const design = JSON.parse(settings[INVITATION_SETTING] ?? 'null') as Record<string, unknown> | null;
    if (design) for (const [key, label] of INVITATION_FIELDS) if (typeof design[key] === 'string') fields.push({ label, text: design[key] as string });
  } catch { /* no invitation */ }
  for (const c of custom.rows) fields.push({ label: 'Custom section', text: `${c.title}\n${c.blocks}` });
  for (const n of notes.rows) fields.push({ label: 'Note to a guest', text: n.note });

  let cleared: string[] = [];
  try { cleared = JSON.parse(settings[SCAM_CLEARED_SETTING] ?? '[]'); } catch { cleared = []; }
  const signals = scamSignalsIn(fields).filter((s) => !cleared.includes(s.excerpt));
  return { page, signals, settings, fields };
}

// After a host saves any of their page's words, and before invitations or a
// save-the-date are emailed. Returns true when the page is flagged (and so
// now suspended): callers that send must stop. Never throws.
export async function screenPage(pageId: number | string, trigger: string): Promise<boolean> {
  try {
    const id = Number(pageId);
    if (!Number.isInteger(id) || id <= 0) return false;
    const found = await pageSignals(id);
    if (!found) return false;
    const { page, signals, settings, fields } = found;
    const admins = superAdminEmails();
    if (page.owner_email && admins.includes(page.owner_email.toLowerCase())) return false;
    if (!signals.length) {
      await maybeReportMoneyRequest(page, fields, settings, admins);
      return false;
    }

    const wasSuspended = page.status === 'suspended';
    if (!wasSuspended) {
      await sql`UPDATE user_page SET status = 'suspended', status_changed_at = NOW() WHERE id = ${id}`;
    }
    // One email per new finding: not again for the same wording on every save.
    let previous: string[] = [];
    try { previous = (JSON.parse(settings[SCAM_FLAG_SETTING] ?? 'null')?.signals ?? []).map((s: ScamSignal) => s.excerpt); } catch { previous = []; }
    const isNew = signals.some((s) => !previous.includes(s.excerpt));
    const value = JSON.stringify({ at: new Date().toISOString(), trigger, signals });
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${id}, ${SCAM_FLAG_SETTING}, ${value})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}, updated_at = NOW()
    `;
    if (isNew && admins.length) await emailAdmins(page, signals, trigger, wasSuspended);
    return true;
  } catch (error) {
    console.error('Scam screening failed:', error);
    return false;
  }
}

// Admin lifted the suspension (active or inactive): what was flagged is let
// through from now on.
export async function clearScamFlag(pageId: number): Promise<void> {
  try {
    const res = await sql<{ flag: string | null; cleared: string | null }>`
      SELECT (SELECT setting_value FROM user_page_settings WHERE user_page_id = ${pageId} AND setting_name = ${SCAM_FLAG_SETTING}) AS flag,
             (SELECT setting_value FROM user_page_settings WHERE user_page_id = ${pageId} AND setting_name = ${SCAM_CLEARED_SETTING}) AS cleared
    `;
    const row = res.rows[0];
    if (!row?.flag) return;
    let excerpts: string[] = [];
    let cleared: string[] = [];
    try { excerpts = (JSON.parse(row.flag).signals ?? []).map((s: ScamSignal) => s.excerpt); } catch { excerpts = []; }
    try { cleared = JSON.parse(row.cleared ?? '[]'); } catch { cleared = []; }
    const value = JSON.stringify([...new Set([...cleared, ...excerpts])].slice(-200));
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${pageId}, ${SCAM_CLEARED_SETTING}, ${value})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}, updated_at = NOW()
    `;
    await sql`DELETE FROM user_page_settings WHERE user_page_id = ${pageId} AND setting_name = ${SCAM_FLAG_SETTING}`;
  } catch (error) {
    console.error('Clearing the scam flag failed:', error);
  }
}

// A new account's page asking guests for money: often a real potluck or
// fundraiser, sometimes a fake one. Not suspended; the admins hear about it
// once per page so they can take a look.
async function maybeReportMoneyRequest(page: PageText, fields: Field[], settings: Record<string, string>, admins: string[]) {
  if (!admins.length || settings[MONEY_ALERT_SETTING]) return;
  if (page.account_days === null || Number(page.account_days) > MONEY_ALERT_ACCOUNT_DAYS) return;
  const found = moneyRequestSignals(fields);
  if (!found.length) return;
  const claimed = await sql`
    INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
    VALUES (${page.id}, ${MONEY_ALERT_SETTING}, ${new Date().toISOString()})
    ON CONFLICT (user_page_id, setting_name) DO NOTHING RETURNING 1
  `;
  if (!claimed.rows[0]) return;
  const title = page.heading || page.slug;
  const html = wrap(`
    <h2 style="margin: 0 0 12px; font-size: 20px;">A new page asks guests for money</h2>
    <p style="margin: 0 0 16px; line-height: 1.6;">Often a real potluck or fundraiser, sometimes a fake one. <strong>Nothing was changed</strong>: the page is still live. Worth a quick look.</p>
    <table style="border-collapse: collapse; width: 100%; margin: 0 0 16px;">
      <tr><td style="padding: 4px 0; color: #6B6470; width: 80px;">Title</td><td style="padding: 4px 0;">${escHtml(title.slice(0, 300))}</td></tr>
      <tr><td style="padding: 4px 0; color: #6B6470;">Page</td><td style="padding: 4px 0;"><a href="${siteUrl()}/${encodeURIComponent(page.slug)}" style="color: #B6584A;">/${escHtml(page.slug)}</a></td></tr>
      <tr><td style="padding: 4px 0; color: #6B6470;">Host</td><td style="padding: 4px 0;">${escHtml(page.owner_name || '—')}${page.owner_email ? ` · ${escHtml(page.owner_email)}` : ''} (account ${Math.max(0, Math.floor(Number(page.account_days)))} days old)</td></tr>
    </table>
    ${found.map((f) => `<p style="margin: 0 0 8px; font-size: 13px; color: #6B6470;">${escHtml(f.excerpt)}</p>`).join('')}
    <div style="margin-top: 20px;">${button(`${siteUrl()}/admin/pages?q=${encodeURIComponent(page.slug)}`, 'Open in admin')}</div>
  `);
  await sendMailBatch(admins.map((to) => ({ to, subject: `New page asks for money: ${title.length > 60 ? `${title.slice(0, 57)}…` : title}`, html })));
}

const TRIGGER_LABEL: Record<string, string> = {
  create: 'creating the page', heading: 'editing the page title', description: 'editing the description',
  invitation: 'saving the invitation', section: 'editing a section', banner: 'editing the banner',
  custom: 'editing a custom section', note: 'writing a note to a guest', send: 'sending invitations',
  links: 'saving a link', report: 'a visitor reporting the page',
};

async function emailAdmins(page: PageText, signals: ScamSignal[], trigger: string, wasSuspended: boolean) {
  const title = page.heading || page.slug;
  const short = title.length > 60 ? `${title.slice(0, 57)}…` : title;
  const rows = signals.slice(0, 8).map((s) => `
    <tr><td style="padding: 8px 0; border-bottom: 1px solid #EEE7E1; vertical-align: top;">
      <strong>${escHtml(s.reason)}</strong><br />
      <span style="color: #6B6470; font-size: 13px;">${escHtml(s.excerpt)}</span>
    </td></tr>`).join('');
  const html = wrap(`
    <h2 style="margin: 0 0 12px; font-size: 20px;">⚠️ Possible scam page</h2>
    <p style="margin: 0 0 16px; line-height: 1.6;">
      While ${escHtml(TRIGGER_LABEL[trigger] ?? trigger)}, a page's wording looked like a scam.
      ${wasSuspended ? 'It was already suspended.' : '<strong>It has been suspended</strong>: it\'s offline and can\'t email guests.'}
    </p>
    <table style="border-collapse: collapse; width: 100%; margin: 0 0 16px;">
      <tr><td style="padding: 4px 0; color: #6B6470; width: 80px;">Title</td><td style="padding: 4px 0;">${escHtml(title.slice(0, 300))}</td></tr>
      <tr><td style="padding: 4px 0; color: #6B6470;">Address</td><td style="padding: 4px 0;">/${escHtml(page.slug)}</td></tr>
      <tr><td style="padding: 4px 0; color: #6B6470;">Host</td><td style="padding: 4px 0;">${escHtml(page.owner_name || '—')}${page.owner_email ? ` · ${escHtml(page.owner_email)}` : ''}</td></tr>
    </table>
    <p style="margin: 0 0 6px; font-weight: 600;">What was found</p>
    <table style="border-collapse: collapse; width: 100%; margin: 0 0 24px;">${rows}</table>
    ${button(`${siteUrl()}/admin/pages?q=${encodeURIComponent(page.slug)}`, 'Open in admin')}
    <p style="margin: 20px 0 0; font-size: 13px; line-height: 1.6; color: #9A8F8C;">
      If it's a real event, set the page back to Active in Admin → Pages: the same wording won't be flagged again.
      If it's a scam, leave it suspended or delete the account.
    </p>
  `);
  await sendMailBatch(superAdminEmails().map((to) => ({ to, subject: `Possible scam page: ${short}`, html })));
}
