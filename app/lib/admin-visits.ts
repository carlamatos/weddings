import { sql } from '@vercel/postgres';
import { ensurePageViewsTable } from './page-views';
import { ensureBreakdownTable, type BreakdownKind } from './visit-sources';
import { pageSearchTerm, searchPattern } from './admin-data';

// Admin → Visits: guests' visits to event pages from MyGala's own counts
// (app/lib/page-views.ts, app/lib/visit-sources.ts), over the last N days
// (Pacific), today or yesterday, in total and per page, and a year of daily
// totals for the chart. Super admins' own pages are left out, like the other
// admin numbers. Server only.

// days: how many days the period covers; skip: how many of the latest days
// it leaves out (yesterday: one day, skipping today).
export const VISIT_PERIODS = [
  { key: 'today', label: 'Today', days: 1, skip: 0 },
  { key: 'yesterday', label: 'Yesterday', days: 1, skip: 1 },
  { key: '7', label: 'Last 7 days', days: 7, skip: 0 },
  { key: '30', label: 'Last 30 days', days: 30, skip: 0 },
  { key: '90', label: 'Last 90 days', days: 90, skip: 0 },
] as const;
export type VisitPeriod = (typeof VISIT_PERIODS)[number];
export const visitPeriod = (key: string | undefined): VisitPeriod => VISIT_PERIODS.find((p) => p.key === key) ?? VISIT_PERIODS[3];

export type Breakdown = { value: string; visitors: number }[];
export type VisitTotals = { views: number; visitors: number; people: number; pages: number };
export type PageVisits = {
  id: number; heading: string; slug: string; email: string; status: string;
  views: number; visitors: number; people: number;
  sources: Breakdown; countries: Breakdown; devices: Breakdown;
};
export type VisitsReport = {
  totals: VisitTotals;
  sources: Breakdown; countries: Breakdown; devices: Breakdown;
  breakdownSince: string | null; // first day sources, countries and devices were counted
  pages: PageVisits[];
  pageCount: number; // event pages matching the search, across every page of the table
};

const adminEmails = () => (process.env.SUPER_ADMIN_EMAILS ?? '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
export const VISIT_PAGES_PER_PAGE = 20;

const TODAY = `(NOW() AT TIME ZONE 'America/Vancouver')::date`;

// search: the "Event pages" table's search (owner email, event name, its
// address or custom domain, as on Admin → Pages); the totals, sources,
// countries and devices are always for every page.
// offset: where this page of the event pages table starts.
export async function fetchVisitsReport(period: VisitPeriod, search = '', offset = 0): Promise<VisitsReport> {
  await Promise.all([ensurePageViewsTable(), ensureBreakdownTable()]);
  const admins = adminEmails();
  const { days, skip } = period;
  // The pages counted: not a super admin's, in the period.
  const scope = `
    JOIN user_page p ON p.id = v.user_page_id
    JOIN users u ON u.id = p.user_id
    WHERE v.day > ${TODAY} - ($1::int + ${skip}) AND v.day <= ${TODAY} - ${skip}
      AND NOT (lower(u.email) = ANY($2::text[]))`;
  const pattern = searchPattern(pageSearchTerm(search));
  const [totals, breakdown, since, pages] = await Promise.all([
    sql.query<VisitTotals>(`
      SELECT COALESCE(SUM(v.views), 0)::int AS views, COALESCE(SUM(v.visitors), 0)::int AS visitors,
             COALESCE(SUM(COALESCE(v.people, v.visitors)), 0)::int AS people, COUNT(DISTINCT v.user_page_id)::int AS pages
      FROM page_view_days v ${scope}`, [days, admins]),
    sql.query<{ kind: BreakdownKind; value: string; visitors: number }>(`
      SELECT v.kind, v.value, SUM(v.visitors)::int AS visitors
      FROM page_view_breakdown v ${scope}
      GROUP BY v.kind, v.value ORDER BY visitors DESC`, [days, admins]),
    sql`SELECT to_char(MIN(day), 'YYYY-MM-DD') AS d FROM page_view_breakdown`,
    sql.query<Omit<PageVisits, 'sources' | 'countries' | 'devices'> & { total: number }>(`
      SELECT p.id, p.heading, p.slug, u.email, COALESCE(p.status, 'active') AS status, (COUNT(*) OVER ())::int AS total,
             SUM(v.views)::int AS views, SUM(v.visitors)::int AS visitors, SUM(COALESCE(v.people, v.visitors))::int AS people
      FROM page_view_days v ${scope}
        AND ($3::text = '' OR u.email ILIKE $3 OR p.user_email ILIKE $3 OR p.slug ILIKE $3 OR p.custom_domain ILIKE $3
             OR regexp_replace(COALESCE(p.heading, ''), '\\s+', ' ', 'g') ILIKE $3)
      GROUP BY p.id, p.heading, p.slug, u.email, p.status
      ORDER BY visitors DESC, views DESC, p.id LIMIT ${VISIT_PAGES_PER_PAGE} OFFSET $4`, [days, admins, pattern, Math.max(0, Math.floor(offset))]),
  ]);

  const ids = pages.rows.map((r) => r.id);
  const perPage = ids.length
    ? (await sql.query<{ id: number; kind: BreakdownKind; value: string; visitors: number }>(`
        SELECT user_page_id AS id, kind, value, SUM(visitors)::int AS visitors FROM page_view_breakdown
        WHERE user_page_id = ANY($1::int[]) AND day > ${TODAY} - ($2::int + ${skip}) AND day <= ${TODAY} - ${skip}
        GROUP BY user_page_id, kind, value ORDER BY visitors DESC`, [ids, days])).rows
    : [];
  const pick = (rows: { kind: BreakdownKind; value: string; visitors: number }[], kind: BreakdownKind): Breakdown =>
    rows.filter((r) => r.kind === kind).map(({ value, visitors }) => ({ value, visitors }));

  return {
    totals: totals.rows[0] ?? { views: 0, visitors: 0, people: 0, pages: 0 },
    sources: pick(breakdown.rows, 'source'),
    countries: pick(breakdown.rows, 'country'),
    devices: pick(breakdown.rows, 'device'),
    breakdownSince: since.rows[0]?.d ?? null,
    pageCount: pages.rows[0]?.total ?? 0,
    pages: pages.rows.map((p) => {
      const mine = perPage.filter((r) => r.id === p.id);
      return { ...p, sources: pick(mine, 'source'), countries: pick(mine, 'country'), devices: pick(mine, 'device') };
    }),
  };
}

// The chart: visitors and views on each of the last 365 days (Pacific),
// every page but super admins', oldest first, days without visits as 0.
// since: the first day MyGala counted visits at all (earlier days are blank,
// not zero).
export type DailyVisits = { day: string; visitors: number; views: number };
export async function fetchDailyVisits(): Promise<{ since: string | null; days: DailyVisits[] }> {
  await ensurePageViewsTable();
  const [daily, since] = await Promise.all([
    sql.query<DailyVisits>(`
      SELECT to_char(d.day, 'YYYY-MM-DD') AS day, COALESCE(SUM(v.visitors), 0)::int AS visitors, COALESCE(SUM(v.views), 0)::int AS views
      FROM generate_series(${TODAY} - 364, ${TODAY}, interval '1 day') AS d(day)
      LEFT JOIN (
        page_view_days v JOIN user_page p ON p.id = v.user_page_id JOIN users u ON u.id = p.user_id AND NOT (lower(u.email) = ANY($1::text[]))
      ) ON v.day = d.day::date
      GROUP BY d.day ORDER BY d.day`, [adminEmails()]),
    sql`SELECT to_char(MIN(day), 'YYYY-MM-DD') AS d FROM page_view_days`,
  ]);
  return { since: since.rows[0]?.d ?? null, days: daily.rows };
}
