import { addInviteColumns } from '@/app/lib/invite-tracking';
import { ensureCronRunsTable } from '@/app/lib/cron-log';
import { ensurePlusInterestTable } from '@/app/lib/plus-interest';
import { ensurePageFeaturesTable } from '@/app/lib/page-features';
import { NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';
import { timingSafeStringEqual } from '@/app/lib/timing-safe-equal';

// One-time migration endpoint. Protected by MIGRATION_SECRET env var.
// Call: POST /api/migrate  with header Authorization: Bearer <MIGRATION_SECRET>
export async function POST(request: Request) {
  const secret = process.env.MIGRATION_SECRET;
  const provided = request.headers.get('Authorization') ?? '';
  if (!secret || !timingSafeStringEqual(provided, `Bearer ${secret}`)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // Antique Cars theme (General Events category, key 'community'). Theme rows are looked up by
  // slug, so insert it only once.
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Antique Cars',
           'Teal, deep purple, and golden yellow with checkered flags, wire wheels, and a classic car cruising the page. Built for antique and classic car shows.',
           'antique-cars'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'antique-cars')
  `;

  // Girl Baby Shower theme (Celebrations category, key 'birthdays').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Girl Baby Shower',
           'Soft greys and blush pinks with a baby elephant, a flying stork, rising balloons and hearts. Built for baby showers welcoming a little girl.',
           'baby-shower-girl'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'baby-shower-girl')
  `;

  // Neutral Baby Shower theme (Celebrations category, key 'birthdays').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Neutral Baby Shower',
           'Whitewashed wood, soft blues and lavender with a baby elephant, a swinging crib mobile, hopping ABC blocks and little footprints. Built for baby showers before the big reveal.',
           'baby-shower-neutral'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'baby-shower-neutral')
  `;

  // Boy Baby Shower theme (Celebrations category, key 'birthdays').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Boy Baby Shower',
           'Sky blues and warm caramel with a swimming whale, rising balloons, a flying bird, rocking sailboats and rolling waves. Built for baby showers welcoming a little boy.',
           'baby-shower-boy'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'baby-shower-boy')
  `;

  // The Day theme (Wedding category).
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'The Day',
           'Ivory peonies, linen and a white bouquet with sage-to-evergreen greenery and buttery gold accents. Classic invitation framing, fine botanical line art and drifting petals.',
           'the-day'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'the-day')
  `;

  // Love theme (Wedding category).
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Love',
           'Blush, rose and raspberry with peach, cream and olive greens. Romantic script names, arched cards, interlocking rings and softly rising hearts.',
           'love'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'love')
  `;

  // Nature theme (Wedding category).
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Nature',
           'Walnut, oak and deep leaf green with candlelight, coral bloom and daisy-gold accents. A forest wedding with falling leaves, fireflies and swaying sprigs.',
           'nature'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'nature')
  `;

  // Wild Flowers theme (Weddings category, key 'wedding'). Its slug keeps the
  // original 'wild-flores' so pages and links already made with it still work.
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Wild Flowers',
           'Linen, oatmeal and clover white with sage green, marigold and lilac. A wildflower frame, pressed lilac and baby''s breath, pastel blooms that change shape and a seed-packet details card. Whimsical and joyful for meadow and garden weddings.',
           'wild-flores'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'wild-flores')
  `;
  await sql`UPDATE event_themes SET name = 'Wild Flowers' WHERE slug = 'wild-flores' AND name = 'Wild Flores'`;

  // Forest theme (Weddings category, key 'wedding').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Forest',
           'Paper white and mist with sage, eucalyptus and a forest shadow green, set in Alex Brush, Cormorant and Montserrat. The couple''s photo beside an invitation hung with watercolour eucalyptus, watercolour blooms, the forest fixed behind the countdown, a white rose on the RSVP card and sunlight through the pines. For forest, garden and woodland weddings.',
           'forest'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'forest')
  `;

  // Champagne theme (Weddings category, key 'wedding').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Champagne',
           'Ivory, champagne gold and blush, set in Italiana, Mrs Saint Delafield and Josefin Sans. The couple''s names and the date set in gold beside a letterpress RSVP card, the date set between gold rules, fine gold frames and a drift of gold dust. Then where and when with the map in an arch, the gallery in fine gold frames, and the rest. For classic, elegant weddings.',
           'champagne'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'champagne')
  `;

  // Antique theme (Weddings category, key 'wedding'): the first premium
  // theme, bought per page (app/lib/premium-themes.ts).
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Antique',
           'Aged paper, antique gold and sepia ink, set in Cormorant Garamond, Pinyon Script, Cinzel and EB Garamond. The couple''s photo in a carved gold oval frame over a moving film of embossed paper, the RSVP on a torn embossed card beside an old wall telephone, the map in the same gold frame, the story on an embossed letter, the gallery as an old photo album and the countdown over a gramophone. A premium theme for timeless, romantic weddings.',
           'antique'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'antique')
  `;

  // Sprinkles theme (Celebrations category, key 'birthdays').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Sprinkles',
           'Strawberry, sunshine, mint, sky and grape on cream with sprinkles, set in Fredoka, Caveat and Nunito. The RSVP card sits right in the banner beside the party: a taped-on photo, a starburst date sticker, the time and place. Then where and when with the map, scattered polaroid photos, scalloped frosting edges, confetti and balloons. Birthdays for every age.',
           'sprinkles'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'sprinkles')
  `;

  // Western theme (Weddings category, key 'wedding').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Western',
           'Saddle leather, canvas and rust with brass-gold accents, set in Rye, Libre Baskerville and Oswald. Desert buttes at sundown, a dirt-road countdown, a nailed-up parchment RSVP, a roundup timeline and a jukebox playlist. For ranch, barn and country weddings.',
           'western'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'western')
  `;

  // Simple theme (General Events category, key 'community'): the create
  // form's starting theme when the visitor didn't come from a themed page.
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Simple',
           'Ivory, stone and charcoal, set in Playfair Display and Lato, with thin rules and plenty of space. A plain framed banner until the host adds a photo. Quiet and timeless for any kind of event.',
           'simple'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'simple')
  `;

  // Christmas Party theme (General Events category, key 'community').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Christmas Party',
           'Forest green, bauble red and warm golden light with falling snow, twinkling string lights, swinging bauble countdown and kraft gift-tag cards. Cozy and cute for holiday parties.',
           'christmas-party'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'christmas-party')
  `;

  // White Christmas theme (General Events category, key 'community').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'White Christmas',
           'Icy winter blues with gold stars, silver and pine. Classic serif type, gold-framed cards and gently falling snow for an elegant holiday celebration.',
           'white-christmas'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'white-christmas')
  `;

  // Gnomes theme (General Events category, key 'community').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Gnomes',
           'Watercolour Christmas gnomes in hat red, pine, holly and sage with gift gold and blush. Fairy lights, santa hats bobbing in the snow, a rocking gnome, a postcard with a gnome stamp and polaroid photos. Cozy and cute for holiday parties.',
           'gnomes'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'gnomes')
  `;

  // Merry theme (General Events category, key 'community').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Merry',
           'Midnight navy, deep teal and snowflake gold with a red satin ribbon. The invitation sits in a gold arch under hanging stars; glass baubles swing around the RSVP and the countdown glows in advent windows. Elegant for holiday parties.',
           'merry'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'merry')
  `;

  // New Year's Eve theme (General Events, key 'community'; also shown under Celebrations).
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'New Year''s Eve',
           'Espresso, bronze and champagne with polished gold. A sweep of gold sparkles and falling confetti over sparklers, the new year in tall gold outline, a countdown to midnight on gold glitter and an RSVP under raining glitter. Elegant and festive for New Year''s Eve parties.',
           'new-years-eve'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'new-years-eve')
  `;

  // Fireworks theme (General Events, key 'community'; also shown under Celebrations).
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Fireworks',
           'Night violet with coral, mint, lilac, peach and champagne gold. A glowing tree in the snow with fireworks bursting, a countdown beside a midnight clock, a date ticket on paper white and an RSVP under a sky of fireworks. Festive for New Year''s Eve and any night worth lighting up.',
           'fireworks'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'fireworks')
  `;

  // Día de los Muertos theme (General Events category, key 'community').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Día de los Muertos',
           'Deep plum nights lit with marigold, hot pink and teal. Swaying papel picado, falling cempasúchil petals and dancing sugar skulls for a joyful celebration of remembrance.',
           'dia-de-los-muertos'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'dia-de-los-muertos')
  `;

  // Halloween Party theme (General Events category, key 'community').
  await sql`
    INSERT INTO event_themes (name, description, slug)
    SELECT 'Halloween Party',
           'Midnight charcoal and pumpkin orange with witch green and blood red. Flying bats, dangling spiders, drifting fog and a creeping witch''s hand — scary, but fun.',
           'halloween-party'
    WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = 'halloween-party')
  `;

  // Plus: up to three owner-written sections per page (optional title plus a
  // JSON list of text/image blocks) and a sponsors list.
  await sql`
    CREATE TABLE IF NOT EXISTS page_custom_sections (
      user_page_id INTEGER NOT NULL REFERENCES user_page(id) ON DELETE CASCADE,
      position SMALLINT NOT NULL CHECK (position BETWEEN 1 AND 3),
      title TEXT NOT NULL DEFAULT '',
      blocks JSONB NOT NULL DEFAULT '[]'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_page_id, position)
    )
  `;
  await sql`
    CREATE TABLE IF NOT EXISTS page_sponsors (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_page_id INTEGER NOT NULL REFERENCES user_page(id) ON DELETE CASCADE,
      image_url TEXT,
      description TEXT,
      position INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS idx_page_sponsors_page ON page_sponsors (user_page_id, position)`;
  // Optional '#RRGGBB' shown behind a sponsor's image (transparent logos).
  await sql`ALTER TABLE page_sponsors ADD COLUMN IF NOT EXISTS image_bg TEXT`;
  // A custom domain bought on its own (app/lib/page-features.ts): until when.
  await sql`ALTER TABLE user_page ADD COLUMN IF NOT EXISTS domain_paid_until TIMESTAMPTZ`;
  // The image fills the card's picture area, cropped (photos), not shown whole (logos).
  await sql`ALTER TABLE page_sponsors ADD COLUMN IF NOT EXISTS image_fill BOOLEAN NOT NULL DEFAULT false`;

  // Plus: Potluck — what each guest is bringing, one entry per email per page.
  await sql`
    CREATE TABLE IF NOT EXISTS page_potluck (
      id SERIAL PRIMARY KEY,
      user_page_id INTEGER NOT NULL REFERENCES user_page(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      items TEXT NOT NULL,
      note TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`CREATE UNIQUE INDEX IF NOT EXISTS idx_page_potluck_email ON page_potluck (user_page_id, (lower(email)))`;

  // Plus: Gift Exchange (Secret Santa) — one row per participant. giftee_id is
  // who they give to once names are drawn (NULL before the draw); notified_*
  // records when they were told. One entry per email per page.
  await sql`
    CREATE TABLE IF NOT EXISTS page_gift_exchange (
      id SERIAL PRIMARY KEY,
      user_page_id INTEGER NOT NULL REFERENCES user_page(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      wishlist TEXT,
      guest_id UUID REFERENCES event_guests(id) ON DELETE SET NULL,
      giftee_id INTEGER REFERENCES page_gift_exchange(id) ON DELETE SET NULL,
      notified_at TIMESTAMPTZ,
      notified_via TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`CREATE UNIQUE INDEX IF NOT EXISTS idx_page_gift_exchange_email ON page_gift_exchange (user_page_id, (lower(email))) WHERE email IS NOT NULL`;
  await sql`CREATE INDEX IF NOT EXISTS idx_page_gift_exchange_page ON page_gift_exchange (user_page_id)`;
  // Pairs who must not draw each other (couples, family…), either way round.
  // Stored with a_id < b_id so each pair is listed once.
  await sql`
    CREATE TABLE IF NOT EXISTS page_gift_exclusions (
      id SERIAL PRIMARY KEY,
      user_page_id INTEGER NOT NULL REFERENCES user_page(id) ON DELETE CASCADE,
      a_id INTEGER NOT NULL REFERENCES page_gift_exchange(id) ON DELETE CASCADE,
      b_id INTEGER NOT NULL REFERENCES page_gift_exchange(id) ON DELETE CASCADE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      CHECK (a_id < b_id),
      UNIQUE (user_page_id, a_id, b_id)
    )
  `;

  // Sponsors became off-by-default on 2026-10-02: keep them showing on pages
  // that already had sponsors then and never touched the switch. Limited to
  // sponsors added before that date, so re-running this never switches on
  // sponsors a host added later but left hidden.
  await sql`
    INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
    SELECT DISTINCT user_page_id, 'show_sponsors', 'true' FROM page_sponsors
    WHERE created_at < '2026-10-03'
    ON CONFLICT (user_page_id, setting_name) DO NOTHING
  `;

  // Song Requests (Plus) became off by default on 2026-10-04 (see
  // app/lib/song-requests.ts). Pages created before then keep the section they
  // had: switch it on wherever the host never touched the switch. Limited to
  // older pages so re-running never turns it on for a newer page.
  await sql`
    INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
    SELECT id, 'show_song_requests', 'true' FROM user_page
    WHERE created_at < '2026-10-04 12:00'
    ON CONFLICT (user_page_id, setting_name) DO NOTHING
  `;

  // Add user_phone to user_page
  await sql`ALTER TABLE user_page ADD COLUMN IF NOT EXISTS user_phone TEXT`;

  // Optional end of the event (multi-day events, or an end time on the day).
  // Same types as event_date / event_time.
  await sql`ALTER TABLE user_page ADD COLUMN IF NOT EXISTS event_end_date DATE`;
  await sql`ALTER TABLE user_page ADD COLUMN IF NOT EXISTS event_end_time VARCHAR(5)`;

  // Event Reminders: one row per guest per reminder per event date, written
  // before the email is sent so a guest can never get the same one twice.
  // Keyed on event_date so moving the event re-arms the reminders.
  await sql`
    CREATE TABLE IF NOT EXISTS event_reminder_deliveries (
      user_page_id INTEGER NOT NULL REFERENCES user_page(id) ON DELETE CASCADE,
      guest_id UUID NOT NULL REFERENCES event_guests(id) ON DELETE CASCADE,
      email TEXT NOT NULL,
      reminder_key TEXT NOT NULL,
      event_date DATE NOT NULL,
      sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_page_id, guest_id, reminder_key, event_date)
    )
  `;
  // Invitations (Plus): when each guest was last emailed their invitation,
  // and whether they've unsubscribed from this event's emails (which also
  // stops further invitations).
  await sql`ALTER TABLE event_guests ADD COLUMN IF NOT EXISTS invited_at TIMESTAMPTZ`;
  await sql`ALTER TABLE event_guests ADD COLUMN IF NOT EXISTS email_opt_out BOOLEAN NOT NULL DEFAULT FALSE`;
  // The host's personal note for one guest, added to that guest's invitation email.
  await sql`ALTER TABLE event_guests ADD COLUMN IF NOT EXISTS invitation_note TEXT`;
  // When the host last opened a pre-filled text to this guest from the guest
  // list, and with what ('sms' or 'whatsapp'). The text itself goes from the
  // host's own phone, so this records the tap, not delivery.
  await sql`ALTER TABLE event_guests ADD COLUMN IF NOT EXISTS texted_at TIMESTAMPTZ`;
  await sql`ALTER TABLE event_guests ADD COLUMN IF NOT EXISTS texted_via TEXT`;
  // Invitation tracking (app/lib/invite-tracking.ts): when the guest's email
  // app first showed the invitation, and when they first opened the envelope
  // or followed its link. Also added on first use.
  // Plus households' seats, sub-events, save-the-dates and scheduled sends.
  await addInviteColumns();
  // Find Your Table (Plus): the guest's table, which guests look up at
  // <page>/table. Also added on first use (app/lib/seating-data.ts).
  await sql`ALTER TABLE event_guests ADD COLUMN IF NOT EXISTS seating_table TEXT`;
  // Plans saved from the free planning tools (saved-plans.ts).
  await sql`
    CREATE TABLE IF NOT EXISTS event_plans (
      user_page_id INTEGER NOT NULL REFERENCES user_page(id) ON DELETE CASCADE,
      tool TEXT NOT NULL,
      data JSONB NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (user_page_id, tool)
    )
  `;
  // Meal choices and dietary needs per person in the party (rsvp-meals.ts).
  await sql`ALTER TABLE event_guests ADD COLUMN IF NOT EXISTS meals JSONB`;

  await sql`CREATE INDEX IF NOT EXISTS idx_reminder_deliveries_email ON event_reminder_deliveries (user_page_id, lower(email), reminder_key, event_date)`;

  // Email verification / password reset / 2FA. This endpoint accumulates
  // statements and gets re-run for later, unrelated migrations, so the
  // one-time backfill below is guarded on whether the column already existed
  // *before* this ALTER — an unconditional `WHERE email_verified_at IS NULL`
  // would silently re-verify every future not-yet-verified user the next
  // time this endpoint is invoked for something else.
  const hadEmailVerifiedColumn = await sql`
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'email_verified_at'
  `;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS email_verified_at TIMESTAMPTZ`;
  if (hadEmailVerifiedColumn.rows.length === 0) {
    // Existing accounts pre-date the verification requirement — grandfather
    // them in rather than locking everyone out on deploy.
    await sql`UPDATE users SET email_verified_at = NOW() WHERE email_verified_at IS NULL`;
  }

  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS totp_secret TEXT`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS totp_enabled_at TIMESTAMPTZ`;
  // Sessions that signed in before this are signed out (app/lib/session-revocation.ts).
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS password_changed_at TIMESTAMPTZ`;
  // The one "Your event page is one step away" email (app/lib/setup-reminder.ts).
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS setup_reminder_sent_at TIMESTAMPTZ`;
  // The "your draft will be removed" email (app/lib/removal-warning.ts).
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS removal_warning_sent_at TIMESTAMPTZ`;
  // When hosts come back to their dashboard (app/lib/dashboard-visits.ts).
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS first_dashboard_at TIMESTAMPTZ`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS last_dashboard_at TIMESTAMPTZ`;
  await sql`ALTER TABLE users ADD COLUMN IF NOT EXISTS dashboard_visits INTEGER NOT NULL DEFAULT 0`;
  // How each scheduled job's calls went (app/lib/cron-log.ts).
  await ensureCronRunsTable();
  // Live Party box opens and checkouts started (app/lib/plus-interest.ts).
  await ensurePlusInterestTable();
  // Live Party features bought on their own (app/lib/page-features.ts).
  await ensurePageFeaturesTable();
  // Pages made before the date is picked (the create form's date is optional).
  await sql`ALTER TABLE user_page ALTER COLUMN event_date DROP NOT NULL`;

  await sql`
    CREATE TABLE IF NOT EXISTS email_verification_tokens (
      id SERIAL PRIMARY KEY,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TIMESTAMPTZ NOT NULL,
      used_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS idx_evt_user ON email_verification_tokens(user_id)`;

  await sql`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id SERIAL PRIMARY KEY,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TIMESTAMPTZ NOT NULL,
      used_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS idx_prt_user ON password_reset_tokens(user_id)`;

  await sql`
    CREATE TABLE IF NOT EXISTS totp_backup_codes (
      id SERIAL PRIMARY KEY,
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      code_hash TEXT NOT NULL,
      used_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`CREATE INDEX IF NOT EXISTS idx_backup_user ON totp_backup_codes(user_id)`;

  await sql`
    CREATE TABLE IF NOT EXISTS rate_limits (
      rl_key TEXT PRIMARY KEY,
      count INTEGER NOT NULL,
      reset_at TIMESTAMPTZ NOT NULL
    )
  `;

  // One-time-payment paid plans expire 15 months after purchase instead of
  // renewing — tracked per page, and mirrored on user_plans for purchases
  // made before a page exists yet (see createUserPage).
  await sql`ALTER TABLE user_page ADD COLUMN IF NOT EXISTS plan_expires_at TIMESTAMP`;
  await sql`ALTER TABLE user_plans ADD COLUMN IF NOT EXISTS plan_expires_at TIMESTAMP`;

  // Create page settings table
  await sql`
    CREATE TABLE IF NOT EXISTS user_page_settings (
      id SERIAL PRIMARY KEY,
      user_page_id INTEGER NOT NULL,
      setting_name TEXT NOT NULL,
      setting_value TEXT NOT NULL,
      updated_at TIMESTAMP DEFAULT NOW(),
      UNIQUE (user_page_id, setting_name)
    )
  `;

  // Create event program table (schedule of phases: rehearsal dinner, ceremony, etc.)
  await sql`
    CREATE TABLE IF NOT EXISTS event_program (
      id SERIAL PRIMARY KEY,
      user_page_id INTEGER NOT NULL REFERENCES user_page(id) ON DELETE CASCADE,
      event_date DATE NOT NULL,
      name TEXT NOT NULL,
      start_time TIME,
      end_time TIME,
      location TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `;

  // Create unified table
  await sql`
    CREATE TABLE IF NOT EXISTS event_guests (
      id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
      user_page_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      status TEXT NOT NULL DEFAULT 'invited' CHECK (status IN ('invited', 'attending', 'not_attending')),
      guests INTEGER NOT NULL DEFAULT 1,
      message TEXT,
      receive_updates BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT NOW(),
      responded_at TIMESTAMP
    )
  `;

  let inviteesMigrated = 0;

  // Migrate from event_invitees
  try {
    const invitees = await sql`SELECT * FROM event_invitees`;
    for (const inv of invitees.rows) {
      // Skip if email already in guest list (may have since RSVP'd)
      if (inv.email) {
        const exists = await sql`
          SELECT id FROM event_guests WHERE user_page_id = ${inv.user_page_id} AND email = ${inv.email} LIMIT 1
        `;
        if (exists.rows[0]) continue;
      }
      await sql`
        INSERT INTO event_guests (id, user_page_id, name, email, phone, status, created_at)
        VALUES (${inv.id}, ${inv.user_page_id}, ${inv.name}, ${inv.email}, ${inv.phone}, 'invited', ${inv.created_at})
      `;
      inviteesMigrated++;
    }
  } catch {
    // event_invitees table may not exist on fresh deployments
  }

  // One-off cleanup: page_guest_messages has no foreign key to user_page, and
  // until the trash and purge flows listed it, deleting a page left its live
  // messages behind (guest names, message text, IP addresses). Remove those
  // orphans. Safe to re-run: afterwards it finds nothing.
  let orphanGuestMessagesDeleted = 0;
  const guestMessagesTable = await sql`SELECT to_regclass('page_guest_messages') IS NOT NULL AS ok`;
  if (guestMessagesTable.rows[0]?.ok) {
    const orphans = await sql`
      DELETE FROM page_guest_messages m
      WHERE NOT EXISTS (SELECT 1 FROM user_page p WHERE p.id = m.user_page_id)
    `;
    orphanGuestMessagesDeleted = orphans.rowCount ?? 0;
  }

  return NextResponse.json({ success: true, inviteesMigrated, orphanGuestMessagesDeleted });
}
