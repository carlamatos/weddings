import { sendDueScheduled } from '@/app/lib/invitation-send';
import { runCron } from '@/app/lib/cron-log';

// Called every 30 minutes (:00 and :30) by Vercel Cron (see vercel.json),
// together with the reminders job so both share one database wake-up (Neon
// bills for the minutes it stays awake): sends the invitations
// and save-the-dates hosts scheduled (Invite → Send later). Vercel sends
// "Authorization: Bearer $CRON_SECRET"; without it every call is refused.
export const dynamic = 'force-dynamic';
export const maxDuration = 300;

export async function GET(request: Request) {
  return runCron(request, 'scheduled-sends', async () => ({ results: await sendDueScheduled() }));
}
