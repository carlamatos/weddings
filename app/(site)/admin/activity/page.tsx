import Link from 'next/link';
import { GOAL_ADMIN_LABELS, PURPOSE_ADMIN_LABELS, isPagePurpose } from '@/app/lib/event-goals';
import { sql } from '@vercel/postgres';
import type { Metadata } from 'next';
import { getSuperAdmin, isSuperAdmin } from '@/app/lib/admin';
import { ensureVisitColumns } from '@/app/lib/dashboard-visits';
import { STOPPED_LABELS, ensurePlusInterestTable } from '@/app/lib/plus-interest';
import { ensurePageViewsTable } from '@/app/lib/page-views';
import { PLUS_FEATURES } from '@/app/lib/plus-features';
import { fetchCronRuns, type CronRunRow } from '@/app/lib/cron-log';
import { FOLLOW_UP_SETTING } from '@/app/lib/setup-reminder';
import { NOT_OPENED_SETTING } from '@/app/lib/share-nudge';
import { ACTIVE_SENT } from '@/app/lib/event-emails';
import { siteHref } from '@/app/lib/app-url';
import { INVITATION_SETTING } from '@/app/lib/invitation';
import { identifyInvitationDesign } from '@/app/lib/admin-invitation-designs';
import { fetchSharingWeeks, SHARE_MIN_VISITORS, SHARE_WINDOW_DAYS, type SharingWeek } from '@/app/lib/admin-sharing';
import { alertError, c, table, tableWrap, td, th } from '@/app/ui/admin/styles';
import Pagination, { parseOffset } from '@/app/ui/admin/pagination';
import AdminSearch from '@/app/ui/admin/search';
import { ADMIN_SEARCH_MAX, pageSearchTerm } from '@/app/lib/admin-data';

export const metadata: Metadata = { title: 'Activity' };
export const dynamic = 'force-dynamic';

// Who comes back to their dashboard (app/lib/dashboard-visits.ts), which
// follow-up emails went out (app/lib/setup-reminder.ts), who opened the
// Live Party box or started a checkout (app/lib/plus-interest.ts), and whether the
// scheduled jobs in vercel.json actually run (app/lib/cron-log.ts).

const TZ = 'America/Vancouver';
const JOBS: { job: string; what: string; when: string }[] = [
  { job: 'setup-reminders', what: 'Follow-up emails to new hosts, and “not opened yet” for live pages no one has opened', when: 'Daily, 7–8 am Pacific' },
  { job: 'reminders', what: 'Guest reminder emails (Live Party)', when: 'Every hour' },
  { job: 'scheduled-sends', what: 'Invitations and save the dates hosts scheduled', when: 'Every 30 minutes (:00, :30)' },
  { job: 'plan-reminders', what: 'RSVP timeline and budget reminders to hosts, and Live Party offers once guests are active', when: 'Daily, 6–7 am Pacific' },
  { job: 'purge-deleted-pages', what: 'Empties pages 30 days in the trash', when: 'Daily, 1–2 am Pacific' },
  { job: 'daily-digest', what: 'Pages published today, emailed to you', when: 'Daily, 11:50 pm Pacific' },
];
const OUTCOME: Record<string, { label: string; color: string; bg: string }> = {
  ok: { label: 'Ran', color: c.green, bg: c.greenBg },
  failed: { label: 'Failed', color: c.red, bg: c.redBg },
  refused_no_secret: { label: 'Refused: CRON_SECRET not set', color: c.red, bg: c.redBg },
  refused_wrong_secret: { label: 'Refused: wrong CRON_SECRET', color: c.red, bg: c.redBg },
};

type HostRow = {
  id: string; name: string | null; email: string; date: Date | null; verified: boolean;
  first_dashboard_at: Date | null; last_dashboard_at: Date | null; dashboard_visits: number;
  page_id: number | null; slug: string | null; heading: string | null; page_status: string | null;
  page_created: Date | null; guests: number; replies: number; follow_up: string | null;
  not_opened: string | null; guests_active: string | null; // when those emails went out (ISO)
  santa: number; santa_drawn: boolean; goal: string | null; purpose: string | null;
  plus_box: number; plus_checkout: number; plus_stopped: string | null; plus_last: Date | null; plus_sections: string | null; plus_paid: boolean;
  event_date: string | null; // YYYY-MM-DD, the page's event date
  // Guest views of the page (app/lib/page-views.ts): all time, and the last 7 days.
  views: number; visitors: number; visitors_7d: number;
};

// Days from today (Pacific) to the event: 0 today, negative once it's past.
const todayPacific = () => new Date().toLocaleDateString('en-CA', { timeZone: TZ });
function daysUntil(eventDate: string | null): number | null {
  if (!eventDate) return null;
  const ms = Date.parse(`${eventDate}T00:00:00Z`) - Date.parse(`${todayPacific()}T00:00:00Z`);
  return Number.isNaN(ms) ? null : Math.round(ms / 86_400_000);
}
function eventIn(days: number): string {
  if (days === 0) return 'Today';
  if (days === 1) return 'Tomorrow';
  if (days === -1) return 'Yesterday';
  return days > 0 ? `In ${days} days` : `${-days} days ago`;
}

function when(value: Date | string | null): string {
  if (!value) return '—';
  const d = new Date(value);
  const sameDay = (a: Date, b: Date) => a.toLocaleDateString('en-CA', { timeZone: TZ }) === b.toLocaleDateString('en-CA', { timeZone: TZ });
  const time = d.toLocaleTimeString('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' });
  const now = new Date();
  if (sameDay(d, now)) return `Today ${time}`;
  if (sameDay(d, new Date(now.getTime() - 86_400_000))) return `Yesterday ${time}`;
  return `${d.toLocaleDateString('en-US', { timeZone: TZ, month: 'short', day: 'numeric' })} ${time}`;
}

const pill = (label: string, color: string, bg: string) => (
  <span style={{ display: 'inline-block', padding: '1px 8px', borderRadius: 999, fontSize: 11, fontWeight: 600, color, background: bg, whiteSpace: 'nowrap' }}>{label}</span>
);

const FOLLOW_UP_LABEL: Record<string, string> = { confirm: 'Confirm email', publish: 'Publish', share: 'Invite guests' };

// The hosts table's order: ?sort=event|made|last|visits|views|followup|plus and ?dir=asc|desc
// (by default the last visit, newest first). Empty values go last.
type HostSort = 'made' | 'last' | 'visits' | 'followup' | 'plus' | 'event' | 'views';
const HOST_SORTS: Record<HostSort, (u: HostRow) => number | null> = {
  made: (u) => (u.page_created ? new Date(u.page_created).getTime() : u.date ? new Date(u.date).getTime() : null),
  last: (u) => (u.last_dashboard_at ? new Date(u.last_dashboard_at).getTime() : null),
  visits: (u) => u.dashboard_visits || null,
  followup: (u) => { const at = u.follow_up?.split(' ')[1]; const t = at ? new Date(at).getTime() : NaN; return Number.isNaN(t) ? null : t; },
  plus: (u) => (u.plus_last ? new Date(u.plus_last).getTime() : null),
  views: (u) => u.visitors || null,
  // Soonest upcoming event first (ascending); past events after every upcoming one.
  event: (u) => { const d = daysUntil(u.event_date); return d === null ? null : d >= 0 ? d : 100_000 - d; },
};

// '/seating' → 'Find Your Table'.
const plusName = (section: string) => PLUS_FEATURES[section]?.name ?? section.slice(1).replace(/-/g, ' ');

type ThemePageRow = { theme: string; slug: string | null; status: string; recent: boolean; upgraded: boolean; email: string };

const HOSTS_PER_PAGE = 10;

export default async function AdminActivityPage({ searchParams }: { searchParams: Promise<{ sort?: string; dir?: string; offset?: string; q?: string }> }) {
  // Checked here as well as in the layout: a layout's check doesn't re-run
  // on every navigation (Next's partial rendering), and this page reads
  // private data. Without full admin access (2FA included) the layout shows
  // the login, 2FA or 404 instead, and this page renders nothing.
  if (!(await getSuperAdmin())) return null;
  const sp = await searchParams;
  const sort: HostSort = sp.sort && sp.sort in HOST_SORTS ? (sp.sort as HostSort) : 'last';
  const dir: 'asc' | 'desc' = sp.dir === 'asc' ? 'asc' : 'desc';
  // The Hosts table's search: email, name, event name or page address.
  const q = (typeof sp.q === 'string' ? sp.q : '').trim().slice(0, ADMIN_SEARCH_MAX);
  let hosts: HostRow[] = [];
  let runs: CronRunRow[] = [];
  let pages: { month: string; event_type: string | null; goal: string | null; purpose: string | null; upgraded: boolean; email: string }[] = [];
  let themePages: ThemePageRow[] = [];
  let invitations: { name: string; edited: boolean; custom: boolean }[] = [];
  let sharing: SharingWeek[] = [];
  let error: string | null = null;
  try {
    await Promise.all([ensureVisitColumns(), ensurePlusInterestTable(), ensurePageViewsTable()]);
    // user_page.created_at is a UTC time without a zone.
    const [h, r] = await Promise.all([
      sql.query<HostRow>(`
        SELECT u.id, u.name, u.email, u.date, (u.email_verified_at IS NOT NULL) AS verified,
               u.first_dashboard_at, u.last_dashboard_at, u.dashboard_visits,
               p.id AS page_id, p.slug, p.heading, COALESCE(p.status, 'active') AS page_status,
               (p.created_at AT TIME ZONE 'UTC') AS page_created,
               (SELECT count(*)::int FROM event_guests g WHERE g.user_page_id = p.id) AS guests,
               (SELECT count(*)::int FROM event_guests g WHERE g.user_page_id = p.id AND g.responded_at IS NOT NULL) AS replies,
               (SELECT count(*)::int FROM page_gift_exchange x WHERE x.user_page_id = p.id) AS santa,
               EXISTS (SELECT 1 FROM page_gift_exchange x WHERE x.user_page_id = p.id AND x.giftee_id IS NOT NULL) AS santa_drawn,
               (SELECT setting_value FROM user_page_settings s WHERE s.user_page_id = p.id AND s.setting_name = $1) AS follow_up,
               (SELECT setting_value FROM user_page_settings s WHERE s.user_page_id = p.id AND s.setting_name = $2) AS not_opened,
               (SELECT setting_value FROM user_page_settings s WHERE s.user_page_id = p.id AND s.setting_name = $3) AS guests_active,
               (SELECT setting_value FROM user_page_settings s WHERE s.user_page_id = p.id AND s.setting_name = 'event_goal') AS goal,
               (SELECT setting_value FROM user_page_settings s WHERE s.user_page_id = p.id AND s.setting_name = 'page_purpose') AS purpose,
               (SELECT count(*)::int FROM plus_interest i WHERE i.user_id = u.id AND i.kind = 'box') AS plus_box,
               (SELECT count(*)::int FROM plus_interest i WHERE i.user_id = u.id AND i.kind = 'checkout') AS plus_checkout,
               (SELECT string_agg(i.reason || COALESCE(chr(31) || i.note, ''), chr(30) ORDER BY i.created_at DESC) FROM plus_interest i WHERE i.user_id = u.id AND i.kind = 'stopped') AS plus_stopped,
               (SELECT max(i.created_at) FROM plus_interest i WHERE i.user_id = u.id) AS plus_last,
               (SELECT string_agg(DISTINCT i.section, ',') FROM plus_interest i WHERE i.user_id = u.id) AS plus_sections,
               COALESCE(p.plan_type = 'paid' OR p.plan_expires_at IS NOT NULL, false) AS plus_paid,
               to_char(p.event_date, 'YYYY-MM-DD') AS event_date,
               COALESCE((SELECT sum(v.views)::int FROM page_view_days v WHERE v.user_page_id = p.id), 0) AS views,
               COALESCE((SELECT sum(v.visitors)::int FROM page_view_days v WHERE v.user_page_id = p.id), 0) AS visitors,
               COALESCE((SELECT sum(v.visitors)::int FROM page_view_days v WHERE v.user_page_id = p.id AND v.day > (NOW() AT TIME ZONE 'America/Vancouver')::date - 7), 0) AS visitors_7d
        FROM users u
        LEFT JOIN LATERAL (SELECT * FROM user_page WHERE user_id = u.id ORDER BY created_at DESC LIMIT 1) p ON true
        ORDER BY u.last_dashboard_at DESC NULLS LAST, u.date DESC NULLS LAST
        LIMIT 500
      `, [FOLLOW_UP_SETTING, NOT_OPENED_SETTING, ACTIVE_SENT]),
      fetchCronRuns(),
    ]);
    // Live Party upgrades: every page made in the last 12 months, and whether
    // it was ever paid (paid now, or an expiry date left from a past term).
    const pg = await sql.query<{ month: string; event_type: string | null; goal: string | null; purpose: string | null; upgraded: boolean; email: string }>(`
      SELECT to_char(p.created_at, 'YYYY-MM') AS month, p.event_type,
             (SELECT setting_value FROM user_page_settings s WHERE s.user_page_id = p.id AND s.setting_name = 'event_goal') AS goal,
             (SELECT setting_value FROM user_page_settings s WHERE s.user_page_id = p.id AND s.setting_name = 'page_purpose') AS purpose,
             (p.plan_type = 'paid' OR p.plan_expires_at IS NOT NULL) AS upgraded, u.email
      FROM user_page p JOIN users u ON u.id = p.user_id
      WHERE p.created_at >= (NOW() AT TIME ZONE 'UTC') - interval '12 months'
    `);
    pages = pg.rows.filter((r) => !isSuperAdmin(r.email));
    // Themes in use: every page ever made (not only the last 12 months).
    const themeRes = await sql.query<ThemePageRow>(`
      SELECT COALESCE(et.name, 'No theme') AS theme, et.slug, COALESCE(p.status, 'active') AS status,
             (p.created_at >= (NOW() AT TIME ZONE 'UTC') - interval '30 days') AS recent,
             (p.plan_type = 'paid' OR p.plan_expires_at IS NOT NULL) AS upgraded, u.email
      FROM user_page p JOIN users u ON u.id = p.user_id
      LEFT JOIN event_themes et ON et.theme_id = p.theme_id
    `);
    themePages = themeRes.rows.filter((r) => !isSuperAdmin(r.email));
    // Invitation designs: every page with a saved invitation, matched to the
    // gallery design it came from (app/lib/admin-invitation-designs.ts).
    const invRes = await sql.query<{ design: string; slug: string | null; email: string }>(`
      SELECT s.setting_value AS design, et.slug, u.email
      FROM user_page_settings s
      JOIN user_page p ON p.id = s.user_page_id
      JOIN users u ON u.id = p.user_id
      LEFT JOIN event_themes et ON et.theme_id = p.theme_id
      WHERE s.setting_name = $1
    `, [INVITATION_SETTING]);
    invitations = invRes.rows.filter((r) => !isSuperAdmin(r.email)).map((r) => identifyInvitationDesign(r.design, r.slug));
    sharing = await fetchSharingWeeks();
    hosts = h.rows.filter((u) => !isSuperAdmin(u.email));
    runs = r;
  } catch (e) {
    error = e instanceof Error ? e.message : 'Query failed';
  }

  const now = Date.now();
  const within = (d: Date | null, days: number) => !!d && now - new Date(d).getTime() < days * 86_400_000;
  const tracked = hosts.filter((u) => u.first_dashboard_at);
  const cameBack = tracked.filter((u) => u.dashboard_visits >= 2);
  const cards = [
    { n: hosts.filter((u) => within(u.last_dashboard_at, 1)).length, label: 'In the dashboard, last 24 hours' },
    { n: hosts.filter((u) => within(u.last_dashboard_at, 7)).length, label: 'In the dashboard, last 7 days' },
    { n: `${cameBack.length} of ${tracked.length}`, label: 'Came back for a 2nd visit or more' },
    { n: hosts.reduce((sum, u) => sum + u.visitors_7d, 0), label: 'Guest page visitors, last 7 days' },
    { n: hosts.filter((u) => u.follow_up).length, label: 'Follow-up emails sent' },
    { n: hosts.filter((u) => u.plus_box && within(u.plus_last, 7)).length, label: 'Opened the Live Party box, last 7 days' },
  ];
  // Upgrade rate overall, by the month pages were made, and by event type.
  const rate = (rows: typeof pages) => {
    const up = rows.filter((r) => r.upgraded).length;
    return { made: rows.length, up, pct: rows.length ? Math.round((up / rows.length) * 1000) / 10 : 0 };
  };
  const group = (key: (r: (typeof pages)[number]) => string) => {
    const m = new Map<string, typeof pages>();
    for (const r of pages) m.set(key(r), [...(m.get(key(r)) ?? []), r]);
    return [...m.entries()].map(([k, rows]) => ({ k, ...rate(rows) }));
  };
  const overall = rate(pages);
  // Sharing over the final weeks shown (each page has had its 14 days).
  const completeWeeks = sharing.filter((w) => w.complete);
  const completeShared = completeWeeks.length ? (() => {
    const shared = completeWeeks.reduce((n, w) => n + w.shared, 0), confirmed = completeWeeks.reduce((n, w) => n + w.confirmed, 0);
    return confirmed ? { shared, confirmed, rate: Math.round((shared / confirmed) * 1000) / 10 } : null;
  })() : null;
  const term = pageSearchTerm(q).toLowerCase();
  const found = (u: HostRow) => !term || [u.email, u.name, u.slug, u.heading?.replace(/\s+/g, ' ')].some((f) => f?.toLowerCase().includes(term));
  const sortedHosts = hosts.filter(found).sort((a, b) => {
    const x = HOST_SORTS[sort](a), y = HOST_SORTS[sort](b);
    if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1;
    return dir === 'desc' ? y - x : x - y;
  });
  // Hosts are paged 10 at a time; an offset past the end shows the last page.
  const lastPage = Math.max(0, Math.floor((sortedHosts.length - 1) / HOSTS_PER_PAGE) * HOSTS_PER_PAGE);
  const hostOffset = Math.min(Math.floor(parseOffset(sp.offset) / HOSTS_PER_PAGE) * HOSTS_PER_PAGE, lastPage);
  const byMonth = group((r) => r.month).sort((a, b) => b.k.localeCompare(a.k));
  const byType = group((r) => r.event_type || 'Other').sort((a, b) => b.made - a.made);
  // "What are you planning?" (app/lib/event-goals.ts), asked since 2026-11-18.
  const byGoal = group((r) => (r.goal ? GOAL_ADMIN_LABELS[r.goal] ?? r.goal : 'Not asked (made before)')).sort((a, b) => b.made - a.made);
  const byPurpose = group((r) => (isPagePurpose(r.purpose) ? PURPOSE_ADMIN_LABELS[r.purpose] : 'Not asked (made before, or a Secret Santa)')).sort((a, b) => b.made - a.made);
  // Most-used theme first; ties broken by the newer interest (last 30 days).
  const byTheme = [...themePages.reduce((m, r) => {
    const t = m.get(r.theme) ?? { theme: r.theme, slug: r.slug, pages: 0, active: 0, recent: 0, upgraded: 0 };
    t.pages++;
    if (r.status === 'active') t.active++;
    if (r.recent) t.recent++;
    if (r.upgraded) t.upgraded++;
    return m.set(r.theme, t);
  }, new Map<string, { theme: string; slug: string | null; pages: number; active: number; recent: number; upgraded: number }>()).values()]
    .sort((a, b) => b.pages - a.pages || b.recent - a.recent || a.theme.localeCompare(b.theme));
  const topTheme = byTheme[0]?.pages ?? 0;
  // Most-used invitation design first; "Customised" always last.
  const byDesign = [...invitations.reduce((m, r) => {
    const d = m.get(r.name) ?? { name: r.name, custom: r.custom, pages: 0, edited: 0 };
    d.pages++;
    if (r.edited) d.edited++;
    return m.set(r.name, d);
  }, new Map<string, { name: string; custom: boolean; pages: number; edited: number }>()).values()]
    .sort((a, b) => Number(a.custom) - Number(b.custom) || b.pages - a.pages || a.name.localeCompare(b.name));
  const topDesign = Math.max(0, ...byDesign.map((d) => d.pages));
  const tracking = hosts.reduce<Date | null>((min, u) => (u.first_dashboard_at && (!min || new Date(u.first_dashboard_at) < min) ? new Date(u.first_dashboard_at) : min), null);

  return (
    <>
      <h1 style={{ fontSize: 22, margin: '0 0 6px' }}>Activity</h1>
      <p style={{ margin: '0 0 20px', fontSize: 13, color: c.soft, lineHeight: 1.6 }}>
        When hosts come back to their dashboard. A visit is a stretch of dashboard use; coming back 30 minutes or more later counts
        as a new visit. Times are Pacific. Super admins are left out.
        {tracking ? ` Tracking since ${when(tracking)}; visits before that weren’t recorded.` : ' Nothing recorded yet — visits are counted from now on.'}
        {' '}Guest visits are people (not the host) who opened the host’s event page, each browser once a day; counted from Nov 25, 2026.
      </p>

      {error && <div role="alert" style={{ ...alertError, marginBottom: 16 }}>Couldn&apos;t load activity: {error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 28 }}>
        {cards.map((card) => (
          <div key={card.label} style={{ background: '#fff', border: `1px solid ${c.line}`, borderRadius: 12, padding: '14px 16px' }}>
            <div style={{ fontSize: 24, fontWeight: 700 }}>{card.n}</div>
            <div style={{ fontSize: 12, color: c.soft, marginTop: 2 }}>{card.label}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 16, margin: '0 0 10px' }}>Hosts</h2>
      <AdminSearch path="/admin/activity" value={q} placeholder="Email, name, event name or page URL" params={{ sort, dir }} />
      {sortedHosts.length > 0 && (
        <p style={{ margin: '0 0 10px', fontSize: 13, color: c.soft }}>
          {hostOffset + 1}–{Math.min(hostOffset + HOSTS_PER_PAGE, sortedHosts.length)} of {sortedHosts.length} hosts
        </p>
      )}
      <div style={tableWrap}>
        <table style={table}>
          <thead>
            <tr>
              <th style={th}>Host</th><th style={th}>Page</th><th style={th}>Making</th>
              {([['event', 'Event date'], ['made', 'Page made'], ['last', 'Last visit'], ['visits', 'Dashboard visits'], ['views', 'Guest visits'], ['followup', 'Emails'], ['plus', 'Live Party']] as const).map(([key, label]) => (
                <th key={key} style={{ ...th, whiteSpace: 'nowrap' }}>
                  <Link
                    href={`/admin/activity?sort=${key}&dir=${sort === key ? (dir === 'desc' ? 'asc' : 'desc') : key === 'event' ? 'asc' : 'desc'}${q ? `&q=${encodeURIComponent(q)}` : ''}`}
                    style={{ color: 'inherit', textDecoration: 'none' }}
                    title={`Sort by ${label.toLowerCase()}`}
                  >
                    {label}{sort === key ? (dir === 'desc' ? ' ↓' : ' ↑') : ''}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedHosts.slice(hostOffset, hostOffset + HOSTS_PER_PAGE).map((u) => (
              <tr key={u.id}>
                <td style={td}>
                  <div style={{ fontWeight: 600 }}>{u.name?.trim() || <span style={{ color: c.muted, fontWeight: 400 }}>No name yet</span>}</div>
                  <div style={{ color: c.soft }}>{u.email}</div>
                  {!u.verified && pill('Email not confirmed', c.amber, c.amberBg)}
                </td>
                <td style={td}>
                  {u.slug ? (
                    <>
                      <Link href={siteHref(`/${u.slug}`)} target="_blank" style={{ color: c.ink }}>{u.heading?.replace(/\s+/g, ' ') || `/${u.slug}`}</Link>
                      <div style={{ color: c.muted, fontSize: 11 }}>
                        {u.page_status === 'draft' ? 'Draft' : u.page_status === 'active' ? 'Published' : u.page_status} · {u.guests} guest{u.guests === 1 ? '' : 's'}
                        {u.replies ? `, ${u.replies} repl${u.replies === 1 ? 'y' : 'ies'}` : ''}
                        {u.santa ? ` · Secret Santa: ${u.santa} joined, ${u.santa_drawn ? 'names drawn' : 'not drawn yet'}` : ''}
                      </div>
                    </>
                  ) : <span style={{ color: c.muted }}>No page yet</span>}
                </td>
                {/* "What would you like to make?" and "What are you planning?" (app/lib/event-goals.ts). */}
                <td style={td}>
                  {isPagePurpose(u.purpose) ? PURPOSE_ADMIN_LABELS[u.purpose] : <span style={{ color: c.muted }}>{u.slug ? 'Not asked' : '—'}</span>}
                  {u.goal && <div style={{ color: c.muted, fontSize: 11 }}>{GOAL_ADMIN_LABELS[u.goal] ?? u.goal}</div>}
                </td>
                <td style={{ ...td, whiteSpace: 'nowrap' }}>
                  {u.event_date ? (() => {
                    const days = daysUntil(u.event_date) ?? 0;
                    const soon = days >= 0 && days <= 14;
                    return (
                      <>
                        {new Date(`${u.event_date}T12:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric' })}
                        <div style={{ marginTop: 2 }}>{soon ? pill(eventIn(days), c.amber, c.amberBg) : <span style={{ color: c.muted, fontSize: 11 }}>{eventIn(days)}</span>}</div>
                      </>
                    );
                  })() : <span style={{ color: c.muted }}>{u.slug ? 'No date' : '—'}</span>}
                </td>
                <td style={{ ...td, whiteSpace: 'nowrap' }}>{u.page_created ? when(u.page_created) : u.date ? new Date(u.date).toISOString().slice(0, 10) : '—'}</td>
                <td style={{ ...td, whiteSpace: 'nowrap' }}>{when(u.last_dashboard_at)}</td>
                <td style={td}>{u.dashboard_visits || '—'}</td>
                {/* People who looked at their page (app/lib/page-views.ts), counted from 2026-11-25. */}
                <td style={{ ...td, whiteSpace: 'nowrap' }}>
                  {u.visitors ? (
                    <>
                      {u.visitors} visitor{u.visitors === 1 ? '' : 's'}
                      <div style={{ color: c.muted, fontSize: 11 }}>{u.views} view{u.views === 1 ? '' : 's'} · {u.visitors_7d} this week</div>
                    </>
                  ) : '—'}
                </td>
                <td style={{ ...td, whiteSpace: 'nowrap' }}>
                  {u.follow_up && (
                    <div>{FOLLOW_UP_LABEL[u.follow_up.split(' ')[0]] ?? u.follow_up.split(' ')[0]}<div style={{ color: c.muted, fontSize: 11 }}>{when(u.follow_up.split(' ')[1] ?? null)}</div></div>
                  )}
                  {/* app/lib/share-nudge.ts and app/lib/event-emails.ts */}
                  {u.not_opened && (
                    <div style={{ marginTop: u.follow_up ? 6 : 0 }}>Not opened yet<div style={{ color: c.muted, fontSize: 11 }}>{when(u.not_opened)}</div></div>
                  )}
                  {u.guests_active && (
                    <div style={{ marginTop: u.follow_up || u.not_opened ? 6 : 0 }}>Live Party offer<div style={{ color: c.muted, fontSize: 11 }}>{when(u.guests_active)}</div></div>
                  )}
                  {!u.follow_up && !u.not_opened && !u.guests_active && '—'}
                </td>
                {/* Live Party box opens and checkouts started, on any of their pages (app/lib/plus-interest.ts). */}
                <td style={td}>
                  {u.plus_box || u.plus_checkout || u.plus_stopped ? (
                    <>
                      <div style={{ whiteSpace: 'nowrap' }}>
                        {u.plus_box ? `Opened the box ${u.plus_box}×` : ''}{u.plus_box && u.plus_checkout ? ' · ' : ''}{u.plus_checkout ? `Checkout ${u.plus_checkout}×` : ''}
                      </div>
                      {u.plus_sections && <div style={{ color: c.muted, fontSize: 11 }}>{u.plus_sections.split(',').map(plusName).join(', ')}</div>}
                      {/* Their answers to "What stopped you today?", newest first. */}
                      {u.plus_stopped?.split('\x1e').map((a, i) => {
                        const [r, note] = a.split('\x1f');
                        return <div key={i} style={{ fontSize: 12, marginTop: 4 }}>Stopped: <strong>{STOPPED_LABELS[r] ?? r}</strong>{note ? <> — &ldquo;{note}&rdquo;</> : null}</div>;
                      })}
                      <div style={{ color: c.muted, fontSize: 11, whiteSpace: 'nowrap' }}>{when(u.plus_last)}</div>
                    </>
                  ) : !u.plus_paid && '—'}
                  {u.plus_paid && <div>{pill('Paid', c.green, c.greenBg)}</div>}
                </td>
              </tr>
            ))}
            {!sortedHosts.length && !error && (
              <tr><td style={{ ...td, textAlign: 'center', color: c.muted }} colSpan={10}>{q ? <>No hosts match &ldquo;{q}&rdquo;.</> : 'No hosts yet.'}</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <Pagination path="/admin/activity" params={q ? { sort, dir, q } : { sort, dir }} offset={hostOffset} hasMore={hostOffset + HOSTS_PER_PAGE < sortedHosts.length} pageSize={HOSTS_PER_PAGE} />

      <div style={{ marginBottom: 28 }} />

      <h2 style={{ fontSize: 16, margin: '0 0 6px' }}>Sharing rate</h2>
      <p style={{ margin: '0 0 12px', fontSize: 13, color: c.soft, lineHeight: 1.6 }}>
        Of the pages made each week (Monday to Sunday, Pacific) whose host confirmed their email, how many reached guests within
        their first {SHARE_WINDOW_DAYS} days: {SHARE_MIN_VISITORS} or more guest visitors, or invitations or save the dates sent, or Secret Santa names drawn and sent to the participants, or an RSVP.
        A share-button click alone doesn&apos;t count; it has its own column. A week is final {SHARE_WINDOW_DAYS} days after it ends.
        {completeShared && <strong> Last {completeWeeks.length} final week{completeWeeks.length === 1 ? '' : 's'}: {completeShared.shared} of {completeShared.confirmed} ({completeShared.rate}%).</strong>}
      </p>
      <div style={{ ...tableWrap, marginBottom: 28 }}>
        <table style={table}>
          <thead>
            <tr>
              <th style={th}>Week of</th><th style={th}>Pages made</th><th style={th}>Email confirmed</th>
              <th style={th}>Clicked share</th><th style={th}>Sent invitations</th><th style={th}>Sent Secret Santa</th><th style={th}>{SHARE_MIN_VISITORS}+ guest visitors</th>
              <th style={th}>Got an RSVP</th><th style={th}>Shared</th><th style={th}>Sharing rate</th>
            </tr>
          </thead>
          <tbody>
            {sharing.length === 0 && <tr><td style={td} colSpan={10}>No pages yet.</td></tr>}
            {sharing.map((w) => (
              <tr key={w.week}>
                <td style={{ ...td, whiteSpace: 'nowrap' }}>
                  {new Date(`${w.week}T12:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' })}
                  {!w.complete && <> {pill('So far', c.soft, '#F1EEEA')}</>}
                  {!w.visitsCounted && <div style={{ color: c.muted, fontSize: 11 }}>Before guest visits were counted</div>}
                </td>
                <td style={td}>{w.made}</td>
                <td style={td}>{w.confirmed}</td>
                <td style={td}>{w.clicked}</td>
                <td style={td}>{w.sent}</td>
                <td style={td}>{w.santa}</td>
                <td style={td}>{w.visitsCounted ? w.visited : '—'}</td>
                <td style={td}>{w.rsvp}</td>
                <td style={td}><strong>{w.shared}</strong></td>
                <td style={td}>{w.rate === null ? '—' : <strong>{w.rate}%</strong>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 16, margin: '0 0 6px' }}>Live Party upgrades</h2>
      <p style={{ margin: '0 0 12px', fontSize: 13, color: c.soft, lineHeight: 1.6 }}>
        Of the event pages made in the last 12 months, how many were ever upgraded to Live Party (paid now, or paid for a past term).
        Who opened the Live Party box or started a checkout, and what stopped them, is in the Hosts table&apos;s Live Party column.
        <strong> {overall.up} of {overall.made} ({overall.pct}%)</strong>.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 28 }}>
        {[{ title: 'By month the page was made', rows: byMonth }, { title: 'By event type', rows: byType }, { title: 'By what they’re planning', rows: byGoal }, { title: 'By what they want to make', rows: byPurpose }].map((t) => (
          <div key={t.title} style={tableWrap}>
            <table style={table}>
              <thead><tr><th style={th}>{t.title}</th><th style={th}>Pages</th><th style={th}>Upgraded</th><th style={th}>Rate</th></tr></thead>
              <tbody>
                {t.rows.length === 0 && <tr><td style={td} colSpan={4}>No pages yet.</td></tr>}
                {t.rows.map((r) => (
                  <tr key={r.k}><td style={td}>{r.k}</td><td style={td}>{r.made}</td><td style={td}>{r.up}</td><td style={td}>{r.pct}%</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 16, margin: '0 0 6px' }}>Themes in use</h2>
      <p style={{ margin: '0 0 12px', fontSize: 13, color: c.soft, lineHeight: 1.6 }}>
        How many event pages use each theme, most popular first, across every page ever made ({themePages.length} pages).
        <strong> Live</strong> = guests can see it now; <strong>Last 30 days</strong> = pages made recently, to spot themes that are trending.
      </p>
      <div style={{ ...tableWrap, marginBottom: 28 }}>
        <table style={table}>
          <thead>
            <tr><th style={th}>Theme</th><th style={th}>Pages</th><th style={th}>Share</th><th style={th}>Live</th><th style={th}>Last 30 days</th><th style={th}>Live Party</th></tr>
          </thead>
          <tbody>
            {byTheme.length === 0 && <tr><td style={td} colSpan={6}>No pages yet.</td></tr>}
            {byTheme.map((t) => (
              <tr key={t.theme}>
                <td style={td}><div style={{ fontWeight: 600 }}>{t.theme}</div>{t.slug && <div style={{ color: c.muted, fontSize: 11 }}>{t.slug}</div>}</td>
                <td style={{ ...td, minWidth: 160 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 600, minWidth: 24, fontVariantNumeric: 'tabular-nums' }}>{t.pages}</span>
                    <span style={{ flex: 1, height: 8, background: c.greyBg, borderRadius: 4, overflow: 'hidden' }}>
                      <span style={{ display: 'block', height: '100%', width: `${topTheme ? (t.pages / topTheme) * 100 : 0}%`, background: c.accent, borderRadius: 4 }} />
                    </span>
                  </div>
                </td>
                <td style={td}>{themePages.length ? Math.round((t.pages / themePages.length) * 1000) / 10 : 0}%</td>
                <td style={td}>{t.active}</td>
                <td style={td}>{t.recent}</td>
                <td style={td}>{t.upgraded}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 16, margin: '0 0 6px' }}>Invitation designs</h2>
      <p style={{ margin: '0 0 12px', fontSize: 13, color: c.soft, lineHeight: 1.6 }}>
        Which gallery design each saved invitation uses, most popular first ({invitations.length} of {themePages.length} pages have
        saved an invitation). Invitations don&apos;t record the design they were picked from, so it&apos;s worked out from the look:
        <strong> Edited</strong> = started from that design and then changed some fonts or colours; <strong>Customised</strong> = changed
        too much to tell.
      </p>
      <div style={{ ...tableWrap, marginBottom: 28 }}>
        <table style={table}>
          <thead>
            <tr><th style={th}>Design</th><th style={th}>Pages</th><th style={th}>As picked</th><th style={th}>Edited</th></tr>
          </thead>
          <tbody>
            {byDesign.length === 0 && <tr><td style={td} colSpan={4}>No saved invitations yet.</td></tr>}
            {byDesign.map((d) => (
              <tr key={d.name}>
                <td style={{ ...td, fontWeight: 600, color: d.custom ? c.soft : c.ink }}>{d.name}</td>
                <td style={{ ...td, minWidth: 160 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 600, minWidth: 24, fontVariantNumeric: 'tabular-nums' }}>{d.pages}</span>
                    <span style={{ flex: 1, height: 8, background: c.greyBg, borderRadius: 4, overflow: 'hidden' }}>
                      <span style={{ display: 'block', height: '100%', width: `${topDesign ? (d.pages / topDesign) * 100 : 0}%`, background: d.custom ? c.muted : c.accent, borderRadius: 4 }} />
                    </span>
                  </div>
                </td>
                <td style={td}>{d.custom ? '—' : d.pages - d.edited}</td>
                <td style={td}>{d.custom ? '—' : d.edited}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: 16, margin: '0 0 10px' }}>Scheduled jobs</h2>
      <div style={{ ...tableWrap, marginBottom: 28 }}>
        <table style={table}>
          <thead>
            <tr><th style={th}>Job</th><th style={th}>Schedule</th><th style={th}>Last call</th><th style={th}>Details</th></tr>
          </thead>
          <tbody>
            {JOBS.map((j) => {
              const mine = runs.filter((r) => r.job === j.job);
              const last = mine[0];
              const o = last ? OUTCOME[last.outcome] ?? OUTCOME.failed : null;
              return (
                <tr key={j.job}>
                  <td style={td}><div style={{ fontWeight: 600 }}>{j.what}</div><div style={{ color: c.muted, fontSize: 11 }}>{j.job}</div></td>
                  <td style={{ ...td, whiteSpace: 'nowrap' }}>{j.when}</td>
                  <td style={td}>
                    {o && last ? <>{pill(o.label, o.color, o.bg)}<div style={{ color: c.soft, marginTop: 4 }}>{when(last.last_at)}</div></> : pill('Never called', c.amber, c.amberBg)}
                  </td>
                  <td style={{ ...td, color: c.soft, fontSize: 12 }}>
                    {mine.map((r) => (
                      <div key={r.outcome}>{(OUTCOME[r.outcome] ?? OUTCOME.failed).label}: {r.count}× {r.detail ? <code style={{ fontSize: 11 }}>{r.detail}</code> : null}</div>
                    ))}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
