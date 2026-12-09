import { NextResponse } from 'next/server';
import { ensureLiveTables } from '@/app/lib/live-db';
import { guestAccessDenied, guestPageOffline, PAGE_UNAVAILABLE_ERROR } from '@/app/lib/page-access';
import { auth } from '@/auth';
import { sql } from '@vercel/postgres';
import { verifyPageToken } from '@/app/lib/page-token';
import { overRateLimit } from '@/app/lib/rate-limit';
import { ownsPage, parsePageId } from '@/app/lib/data';
import { pageHasFeatureNow } from '@/app/lib/page-features';

// Per-visitor limit, stored in Postgres (app/lib/rate-limit) so it holds across serverless instances.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_IP = 20;

const PAGE_SIZE = 20;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const offset = parseInt(searchParams.get('offset') ?? '0', 10);

  // Guests present the signed token minted when the wedding page was rendered,
  // so raw sequential ids can't be enumerated. A signed-in owner (dashboard)
  // may instead pass the raw id of a page they own.
  const param = searchParams.get('userPageId');
  let pageId = verifyPageToken(param);
  if (pageId !== null && (await guestPageOffline(pageId))) {
    return NextResponse.json({ error: PAGE_UNAVAILABLE_ERROR }, { status: 404 });
  }
  if (pageId !== null && (await guestAccessDenied(request, pageId))) {
    return NextResponse.json({ error: 'This page is password protected.' }, { status: 403 });
  }
  if (pageId === null) {
    const session = await auth();
    const raw = parsePageId(param);
    if (session?.user?.id && raw !== null && (await ownsPage(session.user.id, raw))) pageId = raw;
  }
  if (pageId === null) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await ensureLiveTables();
    const data = await sql`
      SELECT id, requester_name, song_title, artist, created_at, votes, played_at
      FROM guests_songs
      WHERE user_page_id = ${pageId}
      ORDER BY created_at DESC
      LIMIT ${PAGE_SIZE + 1} OFFSET ${offset}
    `;
    const rows = data.rows;
    const hasMore = rows.length > PAGE_SIZE;
    return NextResponse.json({ songs: hasMore ? rows.slice(0, PAGE_SIZE) : rows, hasMore });
  } catch (err) {
    console.error('Failed to fetch song requests:', err);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    request.headers.get('x-real-ip') ??
    'unknown';

  if (await overRateLimit(`song-request:${ip}`, MAX_PER_IP, WINDOW_MS)) {
    return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const { userPageId, requesterName, songTitle, artist } = body ?? {};

  const field = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 120) : '');
  if (typeof userPageId !== 'string' || !field(requesterName) || !field(songTitle) || !field(artist)) {
    return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
  }

  const pageId = verifyPageToken(userPageId);
  if (pageId === null) {
    return NextResponse.json({ error: 'Invalid page' }, { status: 401 });
  }
  if (await guestPageOffline(pageId)) {
    return NextResponse.json({ error: PAGE_UNAVAILABLE_ERROR }, { status: 404 });
  }
  if (await guestAccessDenied(request, pageId)) {
    return NextResponse.json({ error: 'This page is password protected.' }, { status: 403 });
  }

  // Live Party, or Song Requests bought on its own
  const pageResult = await sql`
    SELECT id, plan_type FROM user_page WHERE id = ${pageId} LIMIT 1
  `;
  if (!pageResult.rows[0] || !(await pageHasFeatureNow(pageResult.rows[0] as { id: number; plan_type: string | null }, 'song_requests'))) {
    return NextResponse.json({ error: 'Feature not available' }, { status: 403 });
  }

  try {
    const result = await sql`
      INSERT INTO guests_songs (user_page_id, requester_name, song_title, artist, ip_address)
      VALUES (${pageId}, ${field(requesterName)}, ${field(songTitle)}, ${field(artist)}, ${ip})
      RETURNING id, requester_name, song_title, artist, created_at
    `;
    return NextResponse.json({ song: result.rows[0] });
  } catch (err) {
    console.error('Failed to save song request:', err);
    return NextResponse.json({ error: 'Could not save your request. Please try again.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const songId = searchParams.get('id');
  if (!songId) {
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  }

  try {
    await sql`
      DELETE FROM guests_songs
      WHERE id = ${songId}
        AND user_page_id IN (SELECT id FROM user_page WHERE user_id = ${session.user.id})
    `;
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Failed to delete song request:', err);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
