import { sql as poolSql } from '@vercel/postgres';

// Tagged-template query function: the shared pool by default, or a
// transaction client's .sql (lets the job run inside a rolled-back test).
type Sql = typeof poolSql;
import type { UserPage } from './definitions';
import { sendMailBatch, type MailMessage } from './mail';
import { reminderEmail } from './reminder-email';
import { DEFAULT_REMINDER_TIMEZONE, isHourReminder, isValidTimeZone, parseReminderSchedule, reminderSendDate, reminderSendInstant, type ReminderKey } from './reminders';
import { oneClickUnsubscribeUrl, unsubscribeUrl } from './unsubscribe-token';

// Hourly job body (app/api/cron/reminders). For each Live Party page with
// reminders set, sends at most one due reminder per run:
// - date-based ones (months, weeks, days before) go out on their send date,
//   from the 14:00 UTC run on (around 9–10 AM Eastern) — or the next day, so
//   a missed day still catches up. Older missed dates are skipped rather than
//   sent late.
// - hours-before ones go out at the event's start time (in the owner's time
//   zone) minus those hours, or within the next 3 hours if a run was missed.
//
// Each guest is claimed in event_reminder_deliveries *before* sending, so a
// retry or overlapping run can never email the same guest twice; if the send
// itself fails, the claims are released for the next run.

const isoDay = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return isoDay(d);
};

const MORNING_UTC_HOUR = 14;
const HOUR_MS = 60 * 60 * 1000;
const HOURLY_CATCH_UP_MS = 3 * HOUR_MS;

type Candidate = UserPage & { reminder_schedule: string; reminder_message: string | null; reminder_timezone: string | null };

export type ReminderRunResult = { page: string; reminder: ReminderKey; sent: number; error?: string };

export function dueReminder(
  page: { event_date: string; event_time?: string | null; reminder_timezone?: string | null },
  keys: ReminderKey[],
  now: Date,
): ReminderKey | null {
  const today = isoDay(now);
  const yesterday = addDays(today, -1);
  const timeZone = isValidTimeZone(page.reminder_timezone) ? page.reminder_timezone : DEFAULT_REMINDER_TIMEZONE;
  const due: { key: ReminderKey; at: number }[] = [];
  for (const key of keys) {
    if (isHourReminder(key)) {
      const at = reminderSendInstant(page.event_date, page.event_time, key, timeZone);
      if (at && at.getTime() <= now.getTime() && now.getTime() - at.getTime() < HOURLY_CATCH_UP_MS) {
        due.push({ key, at: at.getTime() });
      }
    } else if (page.event_date > today) {
      const on = reminderSendDate(page.event_date, key);
      if (on === yesterday || (on === today && now.getUTCHours() >= MORNING_UTC_HOUR)) {
        due.push({ key, at: Date.parse(`${on}T00:00:00Z`) });
      }
    }
  }
  due.sort((a, b) => b.at - a.at); // latest = closest to the event
  return due[0]?.key ?? null;
}

export async function sendDueReminders(now = new Date(), sql: Sql = poolSql): Promise<ReminderRunResult[]> {
  const today = isoDay(now);
  // The longest lead time is 52 weeks, so nothing further out can be due.
  // Events from yesterday on are included for hours-before reminders.
  const horizon = addDays(today, 370);
  const pages = await sql<Candidate>`
    SELECT up.*, up.event_date::text AS event_date, up.event_end_date::text AS event_end_date,
           et.slug AS theme_slug, s.setting_value AS reminder_schedule, m.setting_value AS reminder_message,
           tz.setting_value AS reminder_timezone
    FROM user_page up
    JOIN user_page_settings s ON s.user_page_id = up.id AND s.setting_name = 'reminder_schedule' AND s.setting_value <> ''
    LEFT JOIN user_page_settings m ON m.user_page_id = up.id AND m.setting_name = 'reminder_message'
    LEFT JOIN user_page_settings tz ON tz.user_page_id = up.id AND tz.setting_name = 'reminder_timezone'
    LEFT JOIN event_themes et ON et.theme_id = up.theme_id
    WHERE (
        (up.plan_type = 'paid' AND (up.plan_expires_at IS NULL OR up.plan_expires_at > NOW()))
        -- Reminders bought on its own (app/lib/page-features.ts)
        OR EXISTS (SELECT 1 FROM page_features pf WHERE pf.user_page_id = up.id AND pf.feature = 'reminders' AND pf.expires_at > NOW())
      )
      AND COALESCE(up.status, 'active') NOT IN ('inactive', 'suspended', 'draft')
      AND up.event_date >= ${addDays(today, -1)}::date AND up.event_date <= ${horizon}::date
  `;

  const results: ReminderRunResult[] = [];
  for (const page of pages.rows) {
    const key = dueReminder(page, parseReminderSchedule(page.reminder_schedule), now);
    if (!key) continue;
    results.push(await sendReminderForPage(page, key, sql));
  }
  return results;
}

async function sendReminderForPage(page: Candidate, key: ReminderKey, sql: Sql): Promise<ReminderRunResult> {
  // Subscribed guests who haven't declined and haven't had this reminder for
  // this event date yet; one email per address even if they RSVP'd twice.
  const guests = await sql<{ id: string; name: string; email: string }>`
    SELECT DISTINCT ON (lower(g.email)) g.id, g.name, g.email
    FROM event_guests g
    WHERE g.user_page_id = ${page.id}
      AND g.receive_updates AND g.status <> 'not_attending'
      AND g.email IS NOT NULL AND g.email LIKE '%@%'
      AND NOT EXISTS (
        SELECT 1 FROM event_reminder_deliveries d
        WHERE d.user_page_id = g.user_page_id AND lower(d.email) = lower(g.email)
          AND d.reminder_key = ${key} AND d.event_date = ${page.event_date}::date
      )
    ORDER BY lower(g.email), g.responded_at DESC NULLS LAST
  `;
  if (!guests.rows.length) return { page: page.slug, reminder: key, sent: 0 };

  const claimed = await sql<{ guest_id: string }>`
    INSERT INTO event_reminder_deliveries (user_page_id, guest_id, email, reminder_key, event_date)
    SELECT ${page.id}, g.id, g.email, ${key}, ${page.event_date}::date
    FROM event_guests g WHERE g.id = ANY(string_to_array(${guests.rows.map((g) => g.id).join(',')}, ',')::uuid[])
    ON CONFLICT DO NOTHING
    RETURNING guest_id
  `;
  const claimedIds = new Set(claimed.rows.map((r) => r.guest_id));
  const recipients = guests.rows.filter((g) => claimedIds.has(g.id));

  const messages: MailMessage[] = recipients.map((g) => {
    const unsubscribe = unsubscribeUrl(g.id);
    const { subject, html } = reminderEmail({
      page,
      reminderKey: key,
      message: page.reminder_message ?? undefined,
      guestName: g.name?.trim().split(/\s+/)[0],
      unsubscribeLink: unsubscribe,
    });
    return {
      to: g.email,
      subject,
      html,
      headers: { 'List-Unsubscribe': `<${oneClickUnsubscribeUrl(g.id)}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    };
  });

  try {
    await sendMailBatch(messages);
    return { page: page.slug, reminder: key, sent: messages.length };
  } catch (error) {
    await sql`
      DELETE FROM event_reminder_deliveries
      WHERE user_page_id = ${page.id} AND reminder_key = ${key} AND event_date = ${page.event_date}::date
        AND guest_id = ANY(string_to_array(${[...claimedIds].join(',')}, ',')::uuid[])
    `;
    console.error(`Reminder ${key} for page ${page.id} failed:`, error);
    return { page: page.slug, reminder: key, sent: 0, error: error instanceof Error ? error.message : String(error) };
  }
}
