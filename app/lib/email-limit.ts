import { sql } from '@vercel/postgres';
import { isPagePaidAndLive } from './plans';

// How many guests a free event can email (invitations and save-the-dates).
// Each address counts once per event, however many emails it gets, so a host
// can always follow up with the guests already invited. Real free hosts have
// emailed 65 and 34 (Dec 2026); a scammer needs thousands. The account total
// stops someone making several free pages to get around it. Live Party pages
// have no limit. Server only.

import { FREE_EMAILS_PER_ACCOUNT, FREE_EMAILS_PER_EVENT } from './email-limit-values';

export { FREE_EMAILS_PER_ACCOUNT, FREE_EMAILS_PER_EVENT };

type LimitedPage = { id: number | string; user_id: string; plan_type?: string | null };

// The addresses this event has already emailed, and how many new ones it
// can still email. null: no limit (Live Party).
async function freeRoom(page: LimitedPage): Promise<{ emailed: Set<string>; left: number } | null> {
  if (isPagePaidAndLive(page)) return null;
  const [mine, account] = await Promise.all([
    sql<{ email: string }>`
      SELECT DISTINCT lower(trim(email)) AS email FROM event_guests
      WHERE user_page_id = ${Number(page.id)} AND email IS NOT NULL
        AND (invited_at IS NOT NULL OR save_the_date_at IS NOT NULL OR thank_you_at IS NOT NULL)
    `,
    sql<{ n: number }>`
      SELECT count(DISTINCT (g.user_page_id, lower(trim(g.email))))::int AS n
      FROM event_guests g JOIN user_page p ON p.id = g.user_page_id
      WHERE p.user_id = ${page.user_id} AND COALESCE(p.plan_type, 'free') <> 'paid' AND g.email IS NOT NULL
        AND (g.invited_at IS NOT NULL OR g.save_the_date_at IS NOT NULL OR g.thank_you_at IS NOT NULL)
    `,
  ]);
  const emailed = new Set(mine.rows.map((r) => r.email));
  const left = Math.max(0, Math.min(FREE_EMAILS_PER_EVENT - emailed.size, FREE_EMAILS_PER_ACCOUNT - (account.rows[0]?.n ?? 0)));
  return { emailed, left };
}

// Splits recipients into those within the free limit and those over it:
// guests already emailed always fit; new addresses fit while there's room.
export async function withinFreeLimit<T extends { email: string }>(page: LimitedPage, recipients: T[]): Promise<{ keep: T[]; over: T[] }> {
  const room = await freeRoom(page);
  if (!room) return { keep: recipients, over: [] };
  const keep: T[] = [];
  const over: T[] = [];
  const added = new Set<string>();
  for (const r of recipients) {
    const email = r.email.trim().toLowerCase();
    if (room.emailed.has(email) || added.has(email)) keep.push(r);
    else if (added.size < room.left) { added.add(email); keep.push(r); }
    else over.push(r);
  }
  return { keep, over };
}

// The same, for guest ids (before a send is split or held). Guests without
// an email stay in: the send skips them as usual.
export async function guestIdsWithinFreeLimit(page: LimitedPage, guestIds: string[]): Promise<{ keep: string[]; over: number }> {
  if (isPagePaidAndLive(page) || !guestIds.length) return { keep: guestIds, over: 0 };
  const res = await sql<{ id: string; email: string | null }>`
    SELECT id, email FROM event_guests
    WHERE user_page_id = ${Number(page.id)} AND id = ANY(string_to_array(${guestIds.join(',')}, ',')::uuid[])
  `;
  const byId = new Map(res.rows.map((g) => [g.id, g.email?.trim() || '']));
  const withEmail = guestIds.filter((id) => byId.get(id)?.includes('@')).map((id) => ({ id, email: byId.get(id)! }));
  const { over } = await withinFreeLimit(page, withEmail);
  const dropped = new Set(over.map((g) => g.id));
  return { keep: guestIds.filter((id) => !dropped.has(id)), over: dropped.size };
}
