"use server"

import { subscribeToNewsletter } from './newsletter';
import { THANK_YOU_MAX, THANK_YOU_SETTING, normalizeThankYouMessage } from '@/app/lib/thank-you';
import { MENU_SETTING, normalizeMenu, type MenuCard } from '@/app/lib/menu-card';
import { WEDDING_PARTY_SETTING, normalizeWeddingParty, type PartyMember } from '@/app/lib/wedding-party';
import { isConsentLang, newsletterConsentRecord } from './newsletter-consent';
import { RSVP_ALLOW_PARTY_SETTING, RSVP_PARTY_NAMES_SETTING, RSVP_ASK_PHONE_SETTING, RSVP_ACCEPT_TEXT_SETTING, RSVP_DECLINE_TEXT_SETTING, RSVP_NOTE_LABEL_SETTING, RSVP_NOTE_PLACEHOLDER_SETTING, cleanRsvpChoiceText, cleanRsvpNoteText } from './rsvp-form-options';
import { EVENT_GOAL_SETTING, GOAL_RULES, isEventGoal, type EventGoal, PAGE_PURPOSE_SETTING, isPagePurpose } from './event-goals';
import { z } from 'zod';
import { LINK_SHARED_SETTING } from './setup-progress';
import { MEALS_ON_SETTING, MEAL_OPTIONS_SETTING, parseMealOptions } from './rsvp-meals';
import { revalidatePath } from 'next/cache';
import { pagePath } from './dashboard';
import { normalizeHashtag } from './hashtag';
import { isSectionTextKey, sectionKeyFromColorSetting, sectionTextSettingName, SECTION_TEXT_MAX_LENGTH } from './section-text';
import { DEFAULT_REMINDER_TIMEZONE, isValidTimeZone, parseReminderSchedule, REMINDER_MESSAGE_MAX_LENGTH } from './reminders';
import { reminderEmail } from './reminder-email';
import { redirect } from 'next/navigation';

import { db, sql } from '@vercel/postgres';
import bcrypt from 'bcrypt';
import { movePageToTrash } from './page-trash-core';
import { runInTransaction } from './trash-core';

import { headers } from 'next/headers';
import { inlineEmailPictures } from './invitation-email-preview';
import { markPageCreated, markSignUp } from './signup-signal';
import { signIn } from '@/auth';
import { isRateLimited, clearRateLimit, recordAttempt, overRateLimit, clientIp } from './rate-limit';

import { EventProgramItem, CustomSection, CustomSectionBlock, Sponsor, type Guest } from './definitions';
import {
  CUSTOM_SECTION_TITLE_MAX, SPONSOR_DESCRIPTION_MAX, SPONSOR_MAX_COUNT,
  isHexColor, isUploadedImageUrl, isValidSectionPosition, normalizeBlocks,
} from './custom-sections';
import { normalizeRegistryLink, isRegistryLink, REGISTRY_BUTTON_TEXT_MAX, REGISTRY_MESSAGE_MAX } from './registry';
import { normalizeLivestreamInput, isLivestreamLink, LIVESTREAM_SETTINGS, LIVESTREAM_BUTTON_TEXT_MAX, LIVESTREAM_MESSAGE_MAX, type LivestreamDisplay } from './livestream';
import { auth } from '@/auth';
import { fetchUserPage, fetchOwnedPage, parsePageId, fetchPageQuota, countRecentPageCreations, hasPrepaidPlus, normalizeEventProgramItem, fetchGiftParticipants, fetchGiftExclusions, fetchPageSettings } from './data';
import { isSuperAdmin } from './admin';
import { MAX_NEW_PAGES_PER_DAY, MAX_NEW_PAGES_PER_MONTH } from './plans';
import { createPlusCheckout } from './plus-checkout';
import { isPremiumTheme, PREMIUM_FALLBACK_THEME } from './premium-themes';
import { pageMayUseTheme, pagePremiumTheme, usablePremiumThemes } from './theme-purchases';
import { safeHttpUrl } from './safe-url';
import { isSectionBgKey, parseSectionBackground, sectionBgSettingName, type SectionBackground } from './section-background';
import { isThemePhotoKey, isThemePhotoPos, isThemePhotoUrl, themePhotoPosSettingName, themePhotoSettingName } from './theme-photos';
import { isReservedSlug } from './reserved-slugs';
import { HEADING_MAX, SLUG_MAX, clampSlug } from './page-limits';
import { screenPage } from './scam-screen';
import { encryptPagePassword, PAGE_PASSWORD_MAX, PAGE_PASSWORD_MIN } from './page-password';
import { INVITATION_NOTE_MAX, INVITATION_SETTING, normalizeInvitation, type InvitationDesign } from './invitation';
import { AuthError } from 'next-auth';
import { createToken } from './tokens';
import { sendMail, sendMailBatch, fromName, verificationEmail, type MailMessage } from './mail';
import { randomInt } from 'crypto';
import { drawCycle, giftExchangeDetails, isGiftDay, GIFT_BUDGET_MAX, GIFT_DATE_MAX, GIFT_MAX_PARTICIPANTS, GIFT_MIN_TO_DRAW, GIFT_NAME_MAX, GIFT_NOTE_MAX, GIFT_SETTINGS, GIFT_WISHLIST_MAX, type GiftExchangeDetails } from './gift-exchange';
import { giftExchangeEmail } from './gift-exchange-email';
import { giftRevealUrl } from './gift-token';
import { clearGiftMessages } from './gift-messages';
import { publicPageUrl } from './share';
import { isEmailVerified, VERIFY_EMAIL_FIRST } from './require-verified';
import { THEME_CARDS } from './marketing/theme-cards';
import { ensureInviteColumns, pageInviteUrl } from './invite-tracking';
import { MAX_INVITATION_RECIPIENTS, buildEmail, deliver, isSendKind, loadInvitationContext, type InvitationContext, type SendKind } from './invitation-send';
import { SUB_EVENTS_SETTING, parseInvitedEvents, parseSubEvents, type SubEvent } from './sub-events';
import { siteUrl } from './site-url';
import { cleanPhone, isValidOptionalPhone, PHONE_INVALID_MESSAGE } from './phone';
import { partySize } from './guest-import';
import { cleanTableName, normalizeSeatingTables, SEATING_TABLES_SETTING, type SeatingTable } from './seating';
import { ensureSeatingColumn } from './seating-data';
import { isHeroObjectPosition } from '@/app/ui/themes/hero-media';
import { isHeroOverlayColor, isHeroOverlayOpacity } from '@/app/ui/themes/hero-overlay';
import { heroButtonSetting, isHeroButtonKey, isHeroColor, normalizeHeroButtonLabel } from '@/app/ui/themes/hero-style';
import { isSectionOrderValue, SECTION_ORDER_SETTING } from './section-layout';
import { isCustomSectionLookKey, isTextLookSetting } from '@/app/ui/themes/text-look';
import { rememberDashLang } from '@/app/lib/dash-text/server';
import { firstBatchLeft, holdReasons, holdSend } from './send-hold';
import { FREE_EMAILS_PER_EVENT, guestIdsWithinFreeLimit } from './email-limit';

const MAX_LOGIN_ATTEMPTS = 5;
const EMAIL_VERIFICATION_TTL_MS = 48 * 60 * 60 * 1000;


  const UserPageSchema = z.object({
    id: z.string(),
    // The create form asks only for the name (with the theme and page
    // address already picked) and, optionally, the date; the time, place,
    // welcome message and contact details are added afterwards from the page
    // editor (see setup-progress.ts).
    event_name: z.string().trim().min(1, { message: 'Please give your event a name.' }).max(HEADING_MAX, { message: `Please keep the name to ${HEADING_MAX} characters or fewer.` }),
    description: z.string().max(5000),
    event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'Please choose a valid date.' }).optional(),
    event_time: z.string().regex(/^\d{2}:\d{2}$/, { message: 'Invalid time.' }).optional(),
    event_end_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'Invalid end date.' }).optional(),
    event_end_time: z.string().regex(/^\d{2}:\d{2}$/, { message: 'Invalid end time.' }).optional(),
    event_type: z.enum(['wedding', 'birthdays', 'business', 'community'], { error: 'Please select an event type.' }),
    theme_slug: z.string({ error: 'Please choose a theme.' }).min(1, { message: 'Please choose a theme.' }),
    location: z.enum(['address', 'virtual']),
    slug: z.string({ error: 'Please specify a slug (page URL).' }).max(SLUG_MAX, { message: `Please keep the page address to ${SLUG_MAX} characters or fewer.` }),
    email: z.string()
      .email({ message: 'Invalid email address. Please enter a valid email.'}),
    phone: z.string().optional().refine((v) => isValidOptionalPhone(v), { message: PHONE_INVALID_MESSAGE }),

    url: z.string(),
    street_address: z.string(),
    unit_number: z.string(),
    postal_code: z.string(),
    city: z.string(),
    country: z.string(),
    place_id: z.string().optional(),
    formatted_address: z.string().optional(),

    create_at: z.date(),
  });


const CreateUserPage = UserPageSchema.omit({ id: true, create_at: true }).refine(
  (d) => !d.event_end_date || !d.event_date || d.event_end_date >= d.event_date,
  { message: 'The end date can’t be before the start date.', path: ['event_end_date'] },
);
export type UserPageState = {
    errors?: {
      event_name?: string[];
      description?: string[];
      event_date?: string[];
      event_time?: string[];
      event_end_date?: string[];
      event_end_time?: string[];
      event_type?: string[];
      theme_slug?: string[];
      location?: string[];
      slug?: string[];
      email?: string[];
      phone?: string[];
      url?: string[];
      unit_number?: string[];
      street_address?: string[];
      postal_code?: string[];
      city?: string[];
      country?: string[];
    };
    message?: string | null;
  };


// The first of `slug`, `slug-1234`, … that no page uses and isn't reserved
// (the slug itself if the check fails: creating the page re-checks it).
async function freeSlug(slug: string): Promise<string> {
  try {
    for (let i = 0; i < 6; i++) {
      const candidate = i === 0 ? slug : `${clampSlug(slug, SLUG_MAX - 6)}-${randomInt(1000, 100000)}`;
      if (!isReservedSlug(candidate) && (await fetchUserPage(candidate)) === undefined) return candidate;
    }
  } catch {
    // Fall through.
  }
  return slug;
}

// Pages can be made before the date is known (the create form's "We haven't
// picked a date yet"), so event_date may be empty. Done on first use, so a
// database that hasn't run /api/migrate since still works (it's there too).
let optionalDateReady: Promise<unknown> | null = null;
function ensureOptionalEventDate(): Promise<unknown> {
  optionalDateReady ??= sql`ALTER TABLE user_page ALTER COLUMN event_date DROP NOT NULL`
    .catch((error) => { optionalDateReady = null; throw error; });
  return optionalDateReady;
}

  export async function createUserPage(prevState: UserPageState, formData: FormData): Promise<UserPageState> {

    const session = await auth();

    // Enforce the plan's page limit on the server. (The setup page also
    // redirects, but that is only a UI courtesy — this action can be called directly.)
    const limitUserId = session?.user?.id;
    if (!limitUserId) return { message: 'Please sign in to create an event page.' };
    // Until the email is verified the page starts as a draft only the owner
    // sees (publishPage puts it live), and one page is the limit.
    const verified = !!session?.user?.verifiedEmail;
    {
      const quota = await fetchPageQuota(limitUserId);
      if (quota.count >= quota.limit) {
        return { message: `You've reached the maximum of ${quota.limit} event pages for one account. Contact us if you need more.` };
      }
      if (!verified && quota.count >= 1) return { message: `${VERIFY_EMAIL_FIRST} Then you can create more event pages.` };
      // Admins aren't limited. A failed count doesn't block anyone.
      if (!isSuperAdmin(session?.user?.email)) {
        const recent = await countRecentPageCreations(limitUserId).catch(() => null);
        if (recent && recent.day >= MAX_NEW_PAGES_PER_DAY) {
          return { message: `You can create up to ${MAX_NEW_PAGES_PER_DAY} event pages a day. Please try again tomorrow, or edit one of the pages you already have.` };
        }
        if (recent && recent.month >= MAX_NEW_PAGES_PER_MONTH) {
          return { message: `You've created ${MAX_NEW_PAGES_PER_MONTH} event pages in the last 30 days, which is the limit. Please edit one of the pages you already have, or contact us if you need more.` };
        }
      }
    }

    let formSlug = formData.get('slug');

    // Addresses used by the site's own pages (mygala.ca/faq, /features, …)
    // would hide the event page, so they can't be claimed. An address the
    // host didn't pick themselves (slugAuto: the form's first suggestion)
    // gets a number added instead of an error when it's reserved or taken.
    if (typeof formSlug === 'string' && formSlug.trim() !== '' && formData.get('slugAuto') === '1') {
      formSlug = await freeSlug(clampSlug(formSlug));
    }
    // Page addresses are lowercase letters, numbers and hyphens only.
    if (typeof formSlug === 'string' && formSlug.trim() !== '' && !/^[a-z0-9-]+$/.test(formSlug)) {
      return {
        errors: { slug: ['Page addresses can only use lowercase letters, numbers and hyphens'] },
        message: 'Page addresses can only use lowercase letters, numbers and hyphens',
      };
    }
    if (typeof formSlug === 'string' && isReservedSlug(formSlug)) {
      return {
        errors: { slug: [`The URL '${formSlug}' is reserved, please choose another`] },
        message: `The URL '${formSlug}' is reserved, please choose another`,
      };
    }

    // Check if slug is already taken — guarded so a DB error doesn't crash the action
    if (typeof formSlug === 'string' && formSlug.trim() !== '') {
      try {
        const userPage = await fetchUserPage(formSlug);
        if (userPage !== undefined) {
          return {
            errors: { slug: [`The URL '${formSlug}' is already in use, please choose another`] },
            message: `The URL '${formSlug}' is already in use, please choose another`,
          };
        }
      } catch {
        // If the slug check fails (e.g. DB not yet migrated) just continue
      }
    }

    const validatedFields = CreateUserPage.safeParse({
      event_name: formData.get('eventName'),
      // "We haven't picked a date yet": no date until it's added in the editor.
      event_date: (formData.get('eventDate') as string) || undefined,
      event_time: (formData.get('eventTime') as string) || undefined,
      event_end_date: (formData.get('eventEndDate') as string) || undefined,
      event_end_time: (formData.get('eventEndTime') as string) || undefined,
      // "What are you planning?" decides the category when answered.
      event_type: isEventGoal(formData.get('goal')) ? GOAL_RULES[formData.get('goal') as EventGoal].eventType : formData.get('eventType'),
      theme_slug: formData.get('themeSlug'),
      location: (formData.get('location') as string) || 'address',
      // The page's contact email starts as the account's; changed in the editor.
      email: (formData.get('email') as string) || session?.user?.email || '',
      phone: (formData.get('phone') as string) ?? '',
      slug: formSlug,
      description: (formData.get('description') as string) ?? '',
      url: (formData.get('url') as string) ?? '',
      street_address: (formData.get('streetAddress') as string) ?? '',
      unit_number: (formData.get('unitNumber') as string) ?? '',
      postal_code: (formData.get('postalCode') as string) ?? '',
      city: (formData.get('city') as string) ?? '',
      country: (formData.get('country') as string) ?? '',
      place_id: formData.get('placeId') as string || undefined,
      formatted_address: formData.get('formattedAddress') as string || undefined,
    });

    if (!validatedFields.success) {
      return {
        errors: z.flattenError(validatedFields.error).fieldErrors,
        message: 'Missing Fields. Failed to Create Page.',
      };
    }

    const { event_name, description, event_date, event_time, event_end_date, event_end_time, event_type, theme_slug, location, email, slug, url: rawUrl, street_address, unit_number, postal_code, city, country, place_id, formatted_address } = validatedFields.data;
    const url = safeHttpUrl(rawUrl);

    const venue_name = (formData.get('venueName') as string) || null;
    const user_phone = cleanPhone(validatedFields.data.phone);

    const user_id = session?.user?.id;

    const wantsPlus = formData.get('plan') === 'plus';
    let prepaid = false;
    let newPageId: number | string | undefined;
    let themePending = false;
    try {
      const theme_id = await themeIdForSlug(theme_slug);
      if (theme_id === null) {
        return { errors: { theme_slug: ['Please choose a theme.'] }, message: 'Please choose a theme for your page.' };
      }

      // Live Party is bought per page after it's created (below). The one exception
      // is a purchase made before the account had any page, which carries
      // over to this first page.
      if (!event_date) await ensureOptionalEventDate();
      prepaid = user_id ? await hasPrepaidPlus(user_id) : false;
      const planRow = prepaid ? await sql`SELECT plan_expires_at FROM user_plans WHERE user_id = ${user_id} LIMIT 1` : null;
      const plan_type = prepaid ? 'paid' : 'free';
      // A premium theme comes with Live Party, or is bought for the page: a
      // page not getting Live Party starts on another theme, and goes to the
      // theme's checkout below (paying switches it over).
      themePending = isPremiumTheme(theme_slug) && !prepaid && !wantsPlus;
      const pageThemeId = themePending ? await themeIdForSlug(PREMIUM_FALLBACK_THEME) ?? theme_id : theme_id;
      const plan_expires_at = planRow?.rows[0]?.plan_expires_at ?? null;

      // The create form's "Language of your page" (English unless chosen).
      const langField = formData.get('language');
      const pageLanguage = langField === 'fr' || langField === 'es' ? langField : 'en';
      const inserted = await sql`
        INSERT INTO user_page (
          user_id, heading, main_content, description, event_date, event_time, event_end_date, event_end_time, event_type, theme_id,
          location, user_email, user_phone, slug, url, street_address, unit_number, postal_code, city, country,
          place_id, formatted_address, venue_name, plan_type, plan_expires_at, status, language
        ) VALUES (
          ${user_id}, ${event_name}, ${description}, ${description}, ${event_date ?? null}, ${event_time ?? null}, ${event_end_date ?? null}, ${event_end_time ?? null}, ${event_type}, ${pageThemeId},
          ${location}, ${email}, ${user_phone}, ${slug}, ${url}, ${street_address}, ${unit_number}, ${postal_code}, ${city}, ${country},
          ${place_id ?? null}, ${formatted_address ?? null}, ${venue_name}, ${plan_type}, ${plan_expires_at}, ${verified ? 'active' : 'draft'}, ${pageLanguage}
        )
        RETURNING id
      `;

      // New pages start with the Event Program section hidden until the
      // owner adds phases and turns it on, and with Guest Photos on (free
      // pages too, up to FREE_GUEST_PHOTO_LIMIT; older free pages without
      // the setting stay off, see areGuestPhotosOn), and kept out of search
      // results until the owner ticks "Show this page in search results"
      // (older pages without the setting stay listed, see isHiddenFromSearch).
      newPageId = inserted.rows[0]?.id;
      // A page that reads like a scam is suspended at once (app/lib/scam-screen.ts).
      if (newPageId) await screenPage(newPageId, 'create');
      if (newPageId) {
        await sql`
          INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
          VALUES (${newPageId}, 'show_event_program', 'false'), (${newPageId}, 'show_guest_photos', 'true'),
            (${newPageId}, 'show_in_search', 'false')
          ON CONFLICT (user_page_id, setting_name) DO NOTHING
        `;
        // A Secret Santa (app/lib/start-intent.ts), or a Christmas party
        // with "Add a Secret Santa" ticked: the Gift Exchange starts on.
        if (formData.get('next') === 'gift-exchange' || formData.get('withGiftExchange') === '1') {
          await sql`
            INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
            VALUES (${newPageId}, 'show_gift_exchange', 'true')
            ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = 'true'
          `;
        }
        // "What are you planning?" (app/lib/event-goals.ts): kept on the
        // page, the Gift Registry off where it doesn't fit, and a Secret
        // Santa without a party has no RSVP (the banner's RSVP button
        // becomes "Gift Exchange").
        const goal = formData.get('goal');
        if (isEventGoal(goal)) {
          const rule = GOAL_RULES[goal];
          const rows: [string, string][] = [[EVENT_GOAL_SETTING, goal]];
          // Invitation + RSVP: a lean page (the details and the RSVP), the
          // extra sections off until the host turns them on.
          const purpose = formData.get('purpose');
          if (isPagePurpose(purpose)) rows.push([PAGE_PURPOSE_SETTING, purpose]);
          if (!rule.registry || purpose === 'invitation') rows.push(['show_registry', 'false']);
          if (purpose === 'invitation') rows.push(['show_custom_sections', 'false'], ['show_event_program', 'false']);
          if (rule.giftDrawOnly) rows.push(['show_gift_exchange', 'true'], ['show_rsvp', 'false']);
          for (const [name, value] of rows) {
            await sql`
              INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
              VALUES (${newPageId}, ${name}, ${value})
              ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}
            `;
          }
        }
      }
    } catch (error) {
      console.error('Database Error:', error);
      return {
        message: 'Something went wrong creating your page. Please try again.',
      };
    }

    revalidatePath(`/${slug}`);

    // The newsletter checkbox (Google / Facebook / Apple sign-ups see it on
    // their first page, not having had the sign-up form): only when ticked.
    const accountEmail = session?.user?.email;
    if (newPageId && formData.get('newsletter') === '1' && accountEmail) {
      try { await subscribeToNewsletter(accountEmail.trim().toLowerCase(), 'create-event', consentRecordFrom(formData)); } catch (error) { console.error('Failed to add to newsletter:', error); }
    }

    // For Google Analytics ("event_page_created"). The admins hear about a
    // page once it's in use (app/lib/admin-notify.ts), not when it's made.
    if (newPageId) {
      await markPageCreated({ eventType: event_type, theme: theme_slug, plan: prepaid || wantsPlus ? 'plus' : 'free', goal: isEventGoal(formData.get('goal')) ? String(formData.get('goal')) : '', purpose: isPagePurpose(formData.get('purpose')) ? String(formData.get('purpose')) : '' });
    }

    // Chose Live Party for this event: the page exists (free) now, so pay for it.
    // Cancelling checkout leaves it free, upgradeable from the dashboard.
    if (wantsPlus && !prepaid && newPageId && user_id) {
      let checkoutUrl: string | null = null;
      try {
        const h = await headers();
        const origin = h.get('origin') ?? process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
        checkoutUrl = await createPlusCheckout({ userId: user_id, email: session?.user?.email ?? undefined, pageId: Number(newPageId), origin });
      } catch (error) {
        console.error('Failed to start Live Party checkout for new page:', error);
      }
      if (checkoutUrl) redirect(checkoutUrl);
    }

    // Chose a premium theme without Live Party: pay for it now. Cancelling
    // leaves the page on the free theme it started with, in the editor.
    if (themePending && newPageId && user_id) {
      let checkoutUrl: string | null = null;
      try {
        const h = await headers();
        const origin = h.get('origin') ?? process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000';
        const editor = pagePath(newPageId);
        checkoutUrl = await createPlusCheckout({ userId: user_id, email: session?.user?.email ?? undefined, pageId: Number(newPageId), origin, theme: theme_slug, cancelPath: editor, returnPath: editor });
      } catch (error) {
        console.error('Failed to start the premium theme checkout for new page:', error);
      }
      if (checkoutUrl) redirect(checkoutUrl);
    }

    // Straight into the editor for the new page — or its invitation designer
    // when the host came to make an invitation (app/lib/start-intent.ts); the
    // event pages list is the fallback if the id somehow didn't come back.
    const nextField = formData.get('next');
    const next = nextField === 'invitations' ? '/invitations' : nextField === 'gift-exchange' ? '/gift-exchange' : '';
    redirect(newPageId ? pagePath(newPageId, next || undefined) : '/dashboard');
  }

export async function updateLocation(pageId: number, data: {
  location: string;
  streetAddress?: string;
  unitNumber?: string;
  postalCode?: string;
  city?: string;
  country?: string;
  placeId?: string;
  formattedAddress?: string;
  url?: string;
  venueName?: string;
}) {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return;
  try {
    await sql`
      UPDATE user_page SET
        location          = ${data.location},
        street_address    = ${data.streetAddress ?? null},
        unit_number       = ${data.unitNumber ?? null},
        postal_code       = ${data.postalCode ?? null},
        city              = ${data.city ?? null},
        country           = ${data.country ?? null},
        place_id          = ${data.placeId ?? null},
        formatted_address = ${data.formattedAddress ?? null},
        url               = ${safeHttpUrl(data.url) || null},
        venue_name        = ${data.venueName ?? null}
      WHERE id = ${pid} AND user_id = ${userId}
    `;
    revalidatePath('/', 'layout');
  } catch (error) {
    console.error('Failed to update location:', error);
  }
}

export async function updateLanguage(pageId: number, language: string) {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return;
  try {
    await sql`UPDATE user_page SET language = ${language} WHERE id = ${pid} AND user_id = ${userId}`;
    revalidatePath('/', 'layout');
  } catch (error) {
    console.error('Failed to update language:', error);
  }
}

export async function updateHeading(pageId: number, heading: string) {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return;
  try {
    const clean = String(heading ?? '').slice(0, HEADING_MAX);
    const res = await sql`UPDATE user_page SET heading = ${clean} WHERE id = ${pid} AND user_id = ${userId}`;
    if (res.rowCount) await screenPage(pid, 'heading');
    revalidatePath('/', 'layout');
  } catch (error) {
    console.error('Failed to update heading:', error);
  }
}

export async function updateDescription(pageId: number, description: string) {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return;
  try {
    const res = await sql`UPDATE user_page SET description = ${description} WHERE id = ${pid} AND user_id = ${userId}`;
    if (res.rowCount) await screenPage(pid, 'description');
    revalidatePath('/', 'layout');
  } catch (error) {
    console.error('Failed to update description:', error);
  }
}

// What updatePageSetting may write: the show/hide switches, the banner fit,
// the banner's vertical alignment ('' = back to the theme's default) and the
// banner overlay's colour (#rrggbb) and opacity (0–100), and the banner
// text colours and each section heading's colour (`color:<key>`) (#rrggbb,
// '' = the theme's colour).
// Everything else (livestream, reminders, hashtag, headings…) has its own
// validating action, so a crafted call can't store arbitrary settings.
function isWritableSetting(name: string, value: string): boolean {
  if (/^show_[a-z_]{1,40}$/.test(name)) return value === 'true' || value === 'false';
  if (name === 'hero_object_fit') return value === 'cover' || value === 'contain';
  if (name === 'hero_object_position') return value === '' || isHeroObjectPosition(value);
  if (name === 'hero_overlay_color') return isHeroOverlayColor(value);
  if (name === 'hero_overlay_opacity') return isHeroOverlayOpacity(value);
  if (name === 'hero_theme_shade') return value === 'off' || value === '';
  if (name === SECTION_ORDER_SETTING) return isSectionOrderValue(value);
  if (name === 'invitation_include_password') return value === 'true' || value === 'false';
  if (name === 'rsvp_notify_owner') return value === 'true' || value === 'false';
  if (name === 'rsvp_guest_list_only') return value === 'true' || value === 'false';
  if (name === RSVP_ALLOW_PARTY_SETTING || name === RSVP_PARTY_NAMES_SETTING || name === RSVP_ASK_PHONE_SETTING) return value === 'true' || value === 'false';
  if (name === RSVP_ACCEPT_TEXT_SETTING || name === RSVP_DECLINE_TEXT_SETTING) return value === cleanRsvpChoiceText(value);
  if (name === RSVP_NOTE_LABEL_SETTING || name === RSVP_NOTE_PLACEHOLDER_SETTING) return value === cleanRsvpNoteText(value);
  if (name === MEALS_ON_SETTING) return value === 'true' || value === 'false';
  if (name === MEAL_OPTIONS_SETTING) return parseMealOptions(value) !== null && value.length <= 1000;
  if (/^hero_(eyebrow|name|date)_color$/.test(name)) return value === '' || isHeroColor(value);
  if (isTextLookSetting(name, value, (k) => isSectionTextKey(k) || isCustomSectionLookKey(k))) return true;
  if (sectionKeyFromColorSetting(name)) return value === '' || isHeroColor(value);
  if (name === 'story_text_color') return value === '' || isHeroColor(value);
  return false;
}

export async function updatePageSetting(pageId: number, settingName: string, settingValue: string) {
  if (typeof settingName !== 'string' || typeof settingValue !== 'string' || !isWritableSetting(settingName, settingValue)) return;
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return;
  try {
    // The SELECT only returns a row when the page belongs to this user.
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      SELECT id, ${settingName}::text, ${settingValue}::text FROM user_page WHERE id = ${pid} AND user_id = ${userId}
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${settingValue}, updated_at = NOW()
    `;
    revalidatePath('/', 'layout');
  } catch (error) {
    console.error('Failed to update page setting:', error);
  }
}

// Saves one top-banner button: its label and its button / text colours.
// '' for any of them = back to the theme's own. Returns false when nothing
// was saved (bad input, not the owner, or a database error).
export async function updateHeroButton(
  pageId: number,
  key: string,
  values: { label: string; bg: string; color: string },
): Promise<boolean> {
  if (!isHeroButtonKey(key) || !values) return false;
  const label = normalizeHeroButtonLabel(values.label);
  const { bg, color } = values;
  if ((bg !== '' && !isHeroColor(bg)) || (color !== '' && !isHeroColor(color))) return false;
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return false;
  try {
    const owned = await sql`SELECT 1 FROM user_page WHERE id = ${pid} AND user_id = ${userId}`;
    if (!owned.rows.length) return false;
    for (const [name, value] of [
      [heroButtonSetting(key, 'label'), label],
      [heroButtonSetting(key, 'bg'), bg],
      [heroButtonSetting(key, 'color'), color],
    ]) {
      await sql`
        INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
        VALUES (${pid}, ${name}, ${value})
        ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}, updated_at = NOW()
      `;
    }
    if (label) await screenPage(pid, 'banner');
    revalidatePath('/', 'layout');
    return true;
  } catch (error) {
    console.error('Failed to update banner button:', error);
    return false;
  }
}

// "Restore default theme colors": clears the banner's text and button colours
// and every section heading colour (button labels and the photo overlay are
// kept).
export async function resetHeroColors(pageId: number): Promise<boolean> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return false;
  try {
    await sql`
      DELETE FROM user_page_settings
      WHERE user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
        AND setting_name ~ '^hero_(eyebrow|name|date)_color$|^hero_btn_(rsvp|story|photos)_(bg|color)$|^color:'
    `;
    revalidatePath('/', 'layout');
    return true;
  } catch (error) {
    console.error('Failed to reset banner colours:', error);
    return false;
  }
}

// Saves the hashtag shown in the page's "Tag your posts" section. Stored
// normalized (no '#', no spaces); an empty value means "feature the page link
// instead". Returns what was saved so the form can show the cleaned-up tag.
export async function updateShareHashtag(pageId: number, raw: string): Promise<string | null> {
  const hashtag = normalizeHashtag(raw);
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return null;
  try {
    const res = await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      SELECT id, 'share_hashtag', ${hashtag}::text FROM user_page WHERE id = ${pid} AND user_id = ${userId}
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${hashtag}, updated_at = NOW()
    `;
    if (!res.rowCount) return null;
    revalidatePath('/', 'layout');
    return hashtag;
  } catch (error) {
    console.error('Failed to update share hashtag:', error);
    return null;
  }
}

// ─── Custom sections & sponsors (Live Party) ─────────────────────
// Every action checks, in the same query, that the page belongs to the
// signed-in user and is on a paid plan.

type PlusResult<T> = { ok: true; value: T } | { ok: false; error: string };

const PLUS_ONLY_ERROR = 'This is a Live Party feature.';
const GENERIC_PLUS_ERROR = 'Couldn’t save. Please try again.';
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// The page id when the signed-in user owns this page and it's paid, else an
// error. `setup`: saving a Live Party feature's content, which a free page may do
// too — the host sets it up fully and only turning it on for guests (the
// public page checks the plan) or sending needs Live Party.
async function ownedPlusPageId(pageId: number, { setup = false }: { setup?: boolean } = {}): Promise<PlusResult<number>> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return { ok: false, error: 'Not signed in.' };
  const page = await sql`SELECT id, plan_type FROM user_page WHERE id = ${pid} AND user_id = ${userId}`;
  if (!page.rows[0]) return { ok: false, error: 'Page not found.' };
  if (!setup && page.rows[0].plan_type !== 'paid') return { ok: false, error: PLUS_ONLY_ERROR };
  return { ok: true, value: pid };
}

// Saves one of the three custom sections. Saving it empty (no title, no
// blocks) removes it, which hides it from the page.
export async function saveCustomSection(
  pageId: number,
  position: number,
  data: { title: string; blocks: CustomSectionBlock[] },
): Promise<PlusResult<CustomSection>> {
  if (!isValidSectionPosition(position)) return { ok: false, error: 'Unknown section.' };
  const title = (typeof data?.title === 'string' ? data.title : '').replace(/\s+/g, ' ').trim().slice(0, CUSTOM_SECTION_TITLE_MAX);
  const blocks = normalizeBlocks(data?.blocks);
  if (!blocks) return { ok: false, error: 'Some of the content couldn’t be saved. Please check it and try again.' };
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    if (!title && !blocks.length) {
      await sql`DELETE FROM page_custom_sections WHERE user_page_id = ${owned.value} AND position = ${position}`;
    } else {
      await sql`
        INSERT INTO page_custom_sections (user_page_id, position, title, blocks)
        VALUES (${owned.value}, ${position}, ${title}, ${JSON.stringify(blocks)}::jsonb)
        ON CONFLICT (user_page_id, position)
        DO UPDATE SET title = EXCLUDED.title, blocks = EXCLUDED.blocks, updated_at = NOW()
      `;
    }
    await screenPage(owned.value, 'custom');
    revalidatePath('/', 'layout');
    return { ok: true, value: { position, title, blocks } };
  } catch (error) {
    console.error('Failed to save custom section:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

type SponsorInput = { imageUrl?: string | null; imageBg?: string | null; imageFill?: boolean; description?: string | null };

function cleanSponsorInput(data: SponsorInput): PlusResult<{ imageUrl: string | null; imageBg: string | null; imageFill: boolean; description: string | null }> {
  const imageUrl = data?.imageUrl || null;
  if (imageUrl !== null && !isUploadedImageUrl(imageUrl)) return { ok: false, error: 'That image couldn’t be used. Please upload it again.' };
  const imageBg = data?.imageBg || null;
  if (imageBg !== null && !isHexColor(imageBg)) return { ok: false, error: 'That background colour isn’t valid.' };
  const description = (typeof data?.description === 'string' ? data.description : '').replace(/\r\n/g, '\n').trim().slice(0, SPONSOR_DESCRIPTION_MAX) || null;
  if (!imageUrl && !description) return { ok: false, error: 'Add an image or a short description.' };
  return { ok: true, value: { imageUrl, imageBg: imageUrl ? imageBg : null, imageFill: !!imageUrl && data?.imageFill === true, description } };
}

export async function addSponsor(
  pageId: number,
  data: SponsorInput,
): Promise<PlusResult<Sponsor>> {
  const input = cleanSponsorInput(data);
  if (!input.ok) return input;
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const count = await sql`SELECT COUNT(*)::int AS n, COALESCE(MAX(position), 0)::int AS last FROM page_sponsors WHERE user_page_id = ${owned.value}`;
    if (count.rows[0].n >= SPONSOR_MAX_COUNT) return { ok: false, error: `You can add up to ${SPONSOR_MAX_COUNT} sponsors.` };
    const result = await sql<Sponsor>`
      INSERT INTO page_sponsors (user_page_id, image_url, image_bg, image_fill, description, position)
      VALUES (${owned.value}, ${input.value.imageUrl}, ${input.value.imageBg}, ${input.value.imageFill}, ${input.value.description}, ${count.rows[0].last + 1})
      RETURNING id, user_page_id, image_url, image_bg, image_fill, description, position
    `;
    revalidatePath('/', 'layout');
    return { ok: true, value: result.rows[0] };
  } catch (error) {
    console.error('Failed to add sponsor:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

export async function updateSponsor(
  pageId: number,
  sponsorId: string,
  data: SponsorInput,
): Promise<PlusResult<Sponsor>> {
  if (typeof sponsorId !== 'string' || !UUID_RE.test(sponsorId)) return { ok: false, error: 'Sponsor not found.' };
  const input = cleanSponsorInput(data);
  if (!input.ok) return input;
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const result = await sql<Sponsor>`
      UPDATE page_sponsors SET image_url = ${input.value.imageUrl}, image_bg = ${input.value.imageBg}, image_fill = ${input.value.imageFill}, description = ${input.value.description}
      WHERE id = ${sponsorId} AND user_page_id = ${owned.value}
      RETURNING id, user_page_id, image_url, image_bg, image_fill, description, position
    `;
    if (!result.rows[0]) return { ok: false, error: 'Sponsor not found.' };
    revalidatePath('/', 'layout');
    return { ok: true, value: result.rows[0] };
  } catch (error) {
    console.error('Failed to update sponsor:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

export async function deleteSponsor(pageId: number, sponsorId: string): Promise<PlusResult<null>> {
  if (typeof sponsorId !== 'string' || !UUID_RE.test(sponsorId)) return { ok: false, error: 'Sponsor not found.' };
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    await sql`DELETE FROM page_sponsors WHERE id = ${sponsorId} AND user_page_id = ${owned.value}`;
    revalidatePath('/', 'layout');
    return { ok: true, value: null };
  } catch (error) {
    console.error('Failed to delete sponsor:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Saves a new sponsor order: `orderedIds` is every sponsor id, first to last.
export async function reorderSponsors(pageId: number, orderedIds: string[]): Promise<PlusResult<null>> {
  if (!Array.isArray(orderedIds) || orderedIds.length > SPONSOR_MAX_COUNT || !orderedIds.every((id) => typeof id === 'string' && UUID_RE.test(id))) {
    return { ok: false, error: 'Couldn’t reorder the sponsors.' };
  }
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    await sql.query(
      `UPDATE page_sponsors s SET position = o.ord
       FROM unnest($1::uuid[]) WITH ORDINALITY AS o(id, ord)
       WHERE s.id = o.id AND s.user_page_id = $2`,
      [orderedIds, owned.value],
    );
    revalidatePath('/', 'layout');
    return { ok: true, value: null };
  } catch (error) {
    console.error('Failed to reorder sponsors:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Saves the registry section (Live Party): the registry link, an optional button
// label and a free-text message. Empty fields are cleared.
export async function saveRegistry(
  pageId: number,
  data: { link: string; buttonText: string; message: string },
): Promise<PlusResult<{ link: string; buttonText: string; message: string }>> {
  const link = normalizeRegistryLink(typeof data?.link === 'string' ? data.link : '');
  if (link && !isRegistryLink(link)) return { ok: false, error: 'Please enter a valid link, starting with https://' };
  const buttonText = (typeof data?.buttonText === 'string' ? data.buttonText : '').replace(/\s+/g, ' ').trim().slice(0, REGISTRY_BUTTON_TEXT_MAX);
  const message = (typeof data?.message === 'string' ? data.message : '').replace(/\r\n/g, '\n').trim().slice(0, REGISTRY_MESSAGE_MAX);
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    await sql`
      UPDATE user_page SET
        section_2_button_link = ${link || null},
        section_2_button_text = ${buttonText || null},
        section_2_description = ${message || null}
      WHERE id = ${owned.value}
    `;
    await screenPage(owned.value, 'links');
    revalidatePath('/', 'layout');
    return { ok: true, value: { link, buttonText, message } };
  } catch (error) {
    console.error('Failed to save registry:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Live Party: the live stream section. The link (or embed code, of which only the
// iframe src is kept), how to show it, an optional button label and message —
// each stored as a page setting. Empty values remove the setting.
export async function saveLivestream(
  pageId: number,
  data: { url: string; display: LivestreamDisplay; buttonText: string; message: string },
): Promise<PlusResult<{ url: string; display: LivestreamDisplay; buttonText: string; message: string }>> {
  const url = normalizeLivestreamInput(typeof data?.url === 'string' ? data.url : '');
  if (url && !isLivestreamLink(url)) return { ok: false, error: 'Please enter a valid link, starting with https://' };
  const display: LivestreamDisplay = data?.display === 'link' ? 'link' : 'embed';
  const buttonText = (typeof data?.buttonText === 'string' ? data.buttonText : '').replace(/\s+/g, ' ').trim().slice(0, LIVESTREAM_BUTTON_TEXT_MAX);
  const message = (typeof data?.message === 'string' ? data.message : '').replace(/\r\n/g, '\n').trim().slice(0, LIVESTREAM_MESSAGE_MAX);
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const values: [string, string][] = [
      [LIVESTREAM_SETTINGS.url, url],
      [LIVESTREAM_SETTINGS.display, display],
      [LIVESTREAM_SETTINGS.buttonText, buttonText],
      [LIVESTREAM_SETTINGS.message, message],
    ];
    for (const [name, value] of values) {
      if (value) {
        await sql`
          INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
          VALUES (${owned.value}, ${name}, ${value})
          ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}, updated_at = NOW()
        `;
      } else {
        await sql`DELETE FROM user_page_settings WHERE user_page_id = ${owned.value} AND setting_name = ${name}`;
      }
    }
    await screenPage(owned.value, 'links');
    revalidatePath('/', 'layout');
    return { ok: true, value: { url, display, buttonText, message } };
  } catch (error) {
    console.error('Failed to save live stream:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Live Party: password protection for an event page. Turning it on needs a
// password (a new one, or one saved before); changing the password signs
// every guest out of the page (their access cookie is tied to the hash).
export async function savePagePassword(
  pageId: number,
  data: { enabled: boolean; password?: string },
): Promise<PlusResult<{ enabled: boolean; hasPassword: boolean }>> {
  const password = typeof data?.password === 'string' ? data.password : '';
  if (password && (password.length < PAGE_PASSWORD_MIN || password.length > PAGE_PASSWORD_MAX)) {
    return { ok: false, error: `Use a password of ${PAGE_PASSWORD_MIN} to ${PAGE_PASSWORD_MAX} characters.` };
  }
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const upsert = (name: string, value: string) => sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${owned.value}, ${name}, ${value})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}, updated_at = NOW()
    `;
    if (password) {
      await upsert('page_password_hash', await bcrypt.hash(password, 10));
      await upsert('page_password_enc', encryptPagePassword(password));
    }
    const existing = await sql`SELECT 1 FROM user_page_settings WHERE user_page_id = ${owned.value} AND setting_name = 'page_password_hash' AND setting_value <> ''`;
    const hasPassword = existing.rows.length > 0;
    if (data?.enabled && !hasPassword) return { ok: false, error: 'Set a password to turn protection on.' };
    await upsert('password_protect', data?.enabled ? 'true' : 'false');
    revalidatePath('/', 'layout');
    return { ok: true, value: { enabled: !!data?.enabled, hasPassword } };
  } catch (error) {
    console.error('Failed to save page password:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// The host removes one potluck entry (free on every page).
export async function deletePotluckEntry(pageId: number, entryId: number): Promise<PlusResult<null>> {
  if (!Number.isInteger(entryId) || entryId <= 0) return { ok: false, error: 'Entry not found.' };
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    await sql`DELETE FROM page_potluck WHERE id = ${entryId} AND user_page_id = ${owned.value}`;
    revalidatePath('/', 'layout');
    return { ok: true, value: null };
  } catch (error) {
    console.error('Failed to delete potluck entry:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// The host changes a guest's status on the RSVPs screen (e.g. Attending ->
// Declining). Any plan. A guest marked attending counts as a party of at
// least one.
export async function updateGuestStatus(
  pageId: number,
  guestId: string,
  status: 'invited' | 'attending' | 'not_attending',
): Promise<{ ok: boolean }> {
  if (!['invited', 'attending', 'not_attending'].includes(status) || !UUID_RE.test(guestId)) return { ok: false };
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return { ok: false };
  try {
    const res = await sql`
      UPDATE event_guests SET status = ${status}, guests = GREATEST(COALESCE(guests, 1), 1)
      WHERE id = ${guestId}::uuid
        AND user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
    `;
    revalidatePath('/dashboard', 'layout');
    return { ok: (res.rowCount ?? 0) > 0 };
  } catch (error) {
    console.error('Failed to update guest status:', error);
    return { ok: false };
  }
}

// The host edits a guest on the list (Guests → Guests & RSVPs): name, email,
// phone, party size and status. Any plan. Email must be unique on the list,
// as when guests are added.
export async function updateGuest(
  pageId: number,
  guestId: string,
  data: { name: string; email: string; phone: string; guests: number | string; status: string },
): Promise<{ ok: true; guest: Pick<Guest, 'name' | 'email' | 'phone' | 'guests' | 'status'> } | { ok: false; error: string }> {
  const fail = (error: string) => ({ ok: false as const, error });
  if (!UUID_RE.test(guestId) || !data) return fail('Guest not found.');
  const name = typeof data.name === 'string' ? data.name.trim().slice(0, 120) : '';
  if (!name) return fail('Please enter a name.');
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return fail('Please enter a valid email address.');
  const phoneRaw = typeof data.phone === 'string' ? data.phone : '';
  if (!isValidOptionalPhone(phoneRaw)) return fail(PHONE_INVALID_MESSAGE);
  const phone = cleanPhone(phoneRaw);
  const guests = partySize(data.guests);
  const status = data.status;
  if (status !== 'invited' && status !== 'attending' && status !== 'not_attending') return fail('Please choose a status.');

  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return fail('Guest not found.');
  try {
    if (email) {
      const dup = await sql`
        SELECT 1 FROM event_guests
        WHERE user_page_id = ${pid} AND lower(email) = ${email} AND id <> ${guestId}::uuid
        LIMIT 1
      `;
      if (dup.rows.length) return fail('Another guest on your list already has that email.');
    }
    // While the guest hasn't replied, the number is the seats saved for them
    // (a household), which their RSVP can't go over.
    await ensureInviteColumns();
    const res = await sql`
      UPDATE event_guests
      SET name = ${name}, email = ${email || null}, phone = ${phone}, guests = ${guests}, status = ${status},
          seats = CASE WHEN ${status} = 'invited' THEN ${guests} ELSE seats END
      WHERE id = ${guestId}::uuid
        AND user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
    `;
    if (!res.rowCount) return fail('Guest not found.');
    revalidatePath('/dashboard', 'layout');
    return { ok: true, guest: { name, email: email || null, phone, guests, status } };
  } catch (error) {
    console.error('Failed to update guest:', error);
    return fail('Could not save that guest. Please try again.');
  }
}

// Find Your Table (Live Party): sets the table of one or more guests on the
// list ('' takes them off their table). Saving is open to free pages too, so
// the seating can be done before upgrading; the guest lookup needs Live Party.
const SEATING_MAX_PER_SAVE = 2000;
export async function saveSeating(
  pageId: number,
  seats: { id: string; table: string }[],
): Promise<{ ok: true; saved: number } | { ok: false; error: string }> {
  if (!Array.isArray(seats) || seats.length === 0 || seats.length > SEATING_MAX_PER_SAVE) return { ok: false, error: 'Nothing to save.' };
  const rows: { id: string; t: string | null }[] = [];
  for (const seat of seats) {
    if (!seat || typeof seat.id !== 'string' || !UUID_RE.test(seat.id)) return { ok: false, error: 'Guest not found.' };
    rows.push({ id: seat.id, t: cleanTableName(seat.table) || null });
  }
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    await ensureSeatingColumn();
    const res = await sql`
      UPDATE event_guests g SET seating_table = v.t
      FROM json_to_recordset(${JSON.stringify(rows)}::json) AS v(id uuid, t text)
      WHERE g.id = v.id AND g.user_page_id = ${owned.value}
    `;
    revalidatePath('/dashboard', 'layout');
    return { ok: true, saved: res.rowCount ?? 0 };
  } catch (error) {
    console.error('Failed to save seating:', error);
    return { ok: false, error: 'Couldn’t save the seating. Please try again.' };
  }
}

// The seating map's tables (Find Your Table): names, seats and shapes, in
// the host's order. Guests at a table are saved with saveSeating.
export async function saveSeatingTables(
  pageId: number,
  tables: SeatingTable[],
): Promise<{ ok: true } | { ok: false; error: string }> {
  const clean = normalizeSeatingTables(tables);
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const value = JSON.stringify(clean);
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${owned.value}, ${SEATING_TABLES_SETTING}, ${value})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}, updated_at = NOW()
    `;
    return { ok: true };
  } catch (error) {
    console.error('Failed to save seating tables:', error);
    return { ok: false, error: 'Couldn’t save your tables. Please try again.' };
  }
}

// The host removes a guest from the list (Guests → Guests & RSVPs).
export async function removeGuest(pageId: number, guestId: string): Promise<{ ok: boolean }> {
  if (!UUID_RE.test(guestId)) return { ok: false };
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return { ok: false };
  try {
    const res = await sql`
      DELETE FROM event_guests
      WHERE id = ${guestId}::uuid
        AND user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
    `;
    revalidatePath('/dashboard', 'layout');
    return { ok: (res.rowCount ?? 0) > 0 };
  } catch (error) {
    console.error('Failed to remove guest:', error);
    return { ok: false };
  }
}

// Saves the invitation design (every plan). Cleaned by normalizeInvitation, so only
// known fonts, #RRGGBB colours, bounded text and MyGala-hosted images are kept.
export async function saveInvitationDesign(pageId: number, design: unknown): Promise<PlusResult<InvitationDesign>> {
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const theme = await sql`SELECT et.slug FROM user_page up LEFT JOIN event_themes et ON et.theme_id = up.theme_id WHERE up.id = ${owned.value}`;
    const clean = normalizeInvitation(design, theme.rows[0]?.slug);
    const value = JSON.stringify(clean);
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${owned.value}, ${INVITATION_SETTING}, ${value})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}, updated_at = NOW()
    `;
    await screenPage(owned.value, 'invitation');
    return { ok: true, value: clean };
  } catch (error) {
    console.error('Failed to save invitation:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// ─── Invitations: emailing the guest list ───────────────
// The sending itself is in app/lib/invitation-send.ts (shared with the
// cron that sends scheduled ones, every 30 minutes).

const SUSPENDED_PAGE = 'This page has been suspended by MyGala. Please contact us to have it reviewed.';

// The signed-in owner's page (invitations are free on every plan) with its
// saved invitation, ready to send.
async function invitationContext(pageId: number): Promise<PlusResult<InvitationContext>> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return { ok: false, error: 'Not signed in.' };
  if (!session?.user?.verifiedEmail) return { ok: false, error: VERIFY_EMAIL_FIRST };
  const page = await fetchOwnedPage(userId, pid);
  if (!page) return { ok: false, error: 'Page not found.' };
  if (page.status === 'suspended') return { ok: false, error: SUSPENDED_PAGE };
  const ctx = await loadInvitationContext(page, { name: session.user.name, email: session.user.email });
  return ctx ? { ok: true, value: ctx } : { ok: false, error: 'Page not found.' };
}

// The furthest ahead a send can be scheduled.
const MAX_SCHEDULE_MS = 400 * 24 * 60 * 60 * 1000;

// Emails the saved invitation (or a save-the-date) to the chosen guests, now
// or, with sendAt (an ISO time), then: the cron (every 30 minutes) sends it soon
// after. A scheduled send uses the design as it is when it goes out.
export async function sendInvitations(
  pageId: number,
  guestIds: string[],
  kind: SendKind = 'invitation',
  sendAt?: string,
): Promise<{ ok: true; sent: number; skipped: number; scheduled?: string; held?: { count: number; at: string }; limited?: number } | { ok: false; error: string; limitReached?: number }> {
  try {
    if (!isSendKind(kind)) return { ok: false, error: 'Choose what to send.' };
    const chosen = [...new Set(Array.isArray(guestIds) ? guestIds.filter((id) => typeof id === 'string' && UUID_RE.test(id)) : [])];
    if (!chosen.length) return { ok: false, error: 'Choose at least one guest.' };
    if (chosen.length > MAX_INVITATION_RECIPIENTS) return { ok: false, error: `You can send to up to ${MAX_INVITATION_RECIPIENTS} guests at a time.` };

    const ctx = await invitationContext(pageId);
    if (!ctx.ok) return ctx;
    const pid = Number(ctx.value.page.id);
    // Wording that reads like a scam suspends the page instead of emailing anyone.
    if (await screenPage(pid, 'send')) return { ok: false, error: SUSPENDED_PAGE };
    // The free plan emails up to FREE_EMAILS_PER_EVENT different guests (app/lib/email-limit.ts).
    const { keep: ids, over: limited } = await guestIdsWithinFreeLimit(ctx.value.page, chosen);
    if (limited && !ids.length) {
      return { ok: false, error: `You’ve reached ${FREE_EMAILS_PER_EVENT} guests by email on the free plan.`, limitReached: limited };
    }

    if (sendAt) {
      const when = new Date(sendAt);
      const ms = when.getTime() - Date.now();
      if (!Number.isFinite(ms) || ms < 5 * 60 * 1000) return { ok: false, error: 'Please choose a time at least a few minutes from now.' };
      if (ms > MAX_SCHEDULE_MS) return { ok: false, error: 'Please choose a time within the next year.' };
      await ensureInviteColumns();
      const pending = await sql`SELECT count(*)::int AS n FROM scheduled_sends WHERE user_page_id = ${pid} AND status = 'pending'`;
      if ((pending.rows[0]?.n ?? 0) >= 10) return { ok: false, error: 'You have 10 sends scheduled already. Cancel one first.' };
      // A risky send from a brand-new account: held for a quick look (app/lib/send-hold.ts).
      const holdFor = await holdReasons(ctx.value, kind, ids.length, ctx.value.rawHostName);
      if (holdFor.length) {
        const at = await holdSend(ctx.value, kind, ids, holdFor, 0, when);
        revalidatePath('/dashboard', 'layout');
        return { ok: true, sent: 0, skipped: 0, scheduled: at, ...(limited ? { limited } : {}) };
      }
      await sql`
        INSERT INTO scheduled_sends (user_page_id, kind, guest_ids, send_at)
        VALUES (${pid}, ${kind}, ${ids.join(',')}, ${when.toISOString()})
      `;
      revalidatePath('/dashboard', 'layout');
      return { ok: true, sent: 0, skipped: 0, scheduled: when.toISOString(), ...(limited ? { limited } : {}) };
    }

    if (await overRateLimit(`invitations:${pid}`, 10, 60 * 60 * 1000)) {
      return { ok: false, error: 'You’ve sent invitations 10 times in the last hour. Please try again later.' };
    }
    // A risky send from a brand-new account (an uploaded-image invitation, a
    // company-like host name, a very large first send): the first few go
    // now, the rest in an hour unless an admin stops them (app/lib/send-hold.ts).
    const holdFor = await holdReasons(ctx.value, kind, ids.length, ctx.value.rawHostName);
    let now = ids;
    let later: string[] = [];
    if (holdFor.length) {
      const left = await firstBatchLeft(String(ctx.value.page.user_id));
      now = ids.slice(0, left);
      later = ids.slice(left);
    }
    let result: { sent: number; skipped: number; limited?: number } = { sent: 0, skipped: 0 };
    let held: { count: number; at: string } | undefined;
    try {
      if (now.length) result = await deliver(ctx.value, now, kind);
      if (later.length) held = { count: later.length, at: await holdSend(ctx.value, kind, later, holdFor, result.sent) };
    } finally {
      revalidatePath('/dashboard', 'layout');
    }
    const over = limited + (result.limited ?? 0);
    const extra = over ? { limited: over } : {};
    if (held) return { ok: true, ...result, ...extra, held };
    if (!result.sent && over) return { ok: false, error: `You’ve reached ${FREE_EMAILS_PER_EVENT} guests by email on the free plan.`, limitReached: over };
    if (!result.sent) return { ok: false, error: 'None of the chosen guests have an email address you can send to.' };
    return { ok: true, ...result, ...extra };
  } catch (error) {
    console.error('Failed to send invitations:', error);
    return { ok: false, error: 'Couldn’t send all the invitations. Guests marked “Sent” got theirs — please try again for the rest.' };
  }
}

// Cancels a scheduled send that hasn't gone out yet.
export async function cancelScheduledSend(pageId: number, id: number): Promise<{ ok: boolean }> {
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok || !Number.isInteger(id)) return { ok: false };
    await ensureInviteColumns();
    const res = await sql`UPDATE scheduled_sends SET status = 'cancelled' WHERE id = ${id} AND user_page_id = ${owned.value} AND status = 'pending'`;
    revalidatePath('/dashboard', 'layout');
    return { ok: (res.rowCount ?? 0) > 0 };
  } catch (error) {
    console.error('Failed to cancel scheduled send:', error);
    return { ok: false };
  }
}

// Sends the saved invitation (or save-the-date) to the signed-in owner, so
// they can see it in their own inbox first. Limited to 5 an hour.
export async function sendTestInvitation(pageId: number, kind: SendKind = 'invitation'): Promise<{ ok: boolean; message: string }> {
  try {
    const ctx = await invitationContext(pageId);
    if (!ctx.ok) return { ok: false, message: ctx.error };
    const { page, hostName, hostEmail } = ctx.value;
    if (!hostEmail) return { ok: false, message: 'Your account has no email address.' };
    if (await overRateLimit(`invitation-test:${page.id}`, 5, 60 * 60 * 1000)) {
      return { ok: false, message: 'You’ve sent 5 tests in the last hour. Please try again later.' };
    }
    // The page's own link, so the host can open the envelope too.
    const { subject, html } = buildEmail(ctx.value, isSendKind(kind) ? kind : 'invitation', undefined, { inviteLink: pageInviteUrl(page.id) });
    await sendMailBatch([{ to: hostEmail, subject: `[Test] ${subject}`, html, from: fromName(hostName), replyTo: hostEmail }]);
    return { ok: true, message: `Test sent to ${hostEmail}.` };
  } catch (error) {
    console.error('Failed to send test invitation:', error);
    return { ok: false, message: 'Couldn’t send the test. Please try again.' };
  }
}

// The email as one guest will see it (their name, note and events), or as a
// generic guest, for the preview beside the Send button.
export async function previewInvitationEmail(pageId: number, guestId?: string, kind: SendKind = 'invitation'): Promise<{ ok: true; subject: string; html: string } | { ok: false; error: string }> {
  try {
    const ctx = await invitationContext(pageId);
    if (!ctx.ok) return ctx;
    let guest: { id: string; name: string; invitation_note: string | null; invited_events: unknown } | undefined;
    if (guestId && UUID_RE.test(guestId)) {
      await ensureInviteColumns();
      const res = await sql<{ id: string; name: string; invitation_note: string | null; invited_events: unknown }>`
        SELECT id, name, invitation_note, invited_events FROM event_guests WHERE id = ${guestId}::uuid AND user_page_id = ${ctx.value.page.id}
      `;
      guest = res.rows[0];
    }
    const { subject, html } = buildEmail(ctx.value, isSendKind(kind) ? kind : 'invitation', guest);
    // The envelope and decorations are drawn into the preview itself, so it
    // shows them whatever the site allows the preview to load (a protected
    // staging, a release that doesn't have the picture yet).
    return { ok: true, subject, html: inlineEmailPictures(html) };
  } catch (error) {
    console.error('Failed to preview invitation:', error);
    return { ok: false, error: 'Couldn’t load the preview. Please try again.' };
  }
}

// ─── Sub-events (Guests & RSVPs → Events) ───────────────

// Saves the page's sub-events (app/lib/sub-events.ts). Guests invited to an
// event that's removed simply lose it.
export async function saveSubEvents(pageId: number, raw: unknown): Promise<PlusResult<SubEvent[]>> {
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const list = parseSubEvents(raw);
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${owned.value}, ${SUB_EVENTS_SETTING}, ${JSON.stringify(list)})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = EXCLUDED.setting_value
    `;
    revalidatePath('/dashboard', 'layout');
    return { ok: true, value: list };
  } catch (error) {
    console.error('Failed to save sub-events:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Which sub-events one guest is invited to: a list of ids, or null for all.
export async function setGuestEvents(pageId: number, guestId: string, ids: string[] | null): Promise<{ ok: boolean }> {
  try {
    if (!UUID_RE.test(guestId)) return { ok: false };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return { ok: false };
    await ensureInviteColumns();
    const clean = ids === null ? null : parseInvitedEvents(ids);
    const res = await sql`
      UPDATE event_guests SET invited_events = ${clean === null ? null : JSON.stringify(clean)}::jsonb
      WHERE id = ${guestId}::uuid AND user_page_id = ${owned.value}
    `;
    revalidatePath('/dashboard', 'layout');
    return { ok: (res.rowCount ?? 0) > 0 };
  } catch (error) {
    console.error('Failed to set guest events:', error);
    return { ok: false };
  }
}

// Records the first time the owner copies or shares their page's link from
// the dashboard: sharing it in a group chat counts as inviting guests on the
// setup checklist (app/lib/setup-progress.ts).
export async function markLinkShared(pageId: number): Promise<void> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return;
  try {
    // The SELECT only returns a row when the page belongs to this user.
    const res = await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      SELECT id, ${LINK_SHARED_SETTING}::text, ${new Date().toISOString()}::text FROM user_page WHERE id = ${pid} AND user_id = ${userId}
      ON CONFLICT (user_page_id, setting_name) DO NOTHING
    `;
    if (res.rowCount) revalidatePath('/dashboard', 'layout');
  } catch (error) {
    console.error('Failed to record link share:', error);
  }
}

// The host's personal note for one guest, added to that guest's invitation
// email. Saving it empty removes it.
export async function saveInvitationNote(pageId: number, guestId: string, raw: string): Promise<PlusResult<string>> {
  try {
    if (!UUID_RE.test(guestId)) return { ok: false, error: 'Guest not found.' };
    const note = String(raw ?? '').replace(/\r\n/g, '\n').trim().slice(0, INVITATION_NOTE_MAX);
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const res = await sql`
      UPDATE event_guests SET invitation_note = ${note || null}
      WHERE id = ${guestId}::uuid AND user_page_id = ${owned.value}
    `;
    if (!res.rowCount) return { ok: false, error: 'Guest not found.' };
    if (note) await screenPage(owned.value, 'note');
    revalidatePath('/dashboard', 'layout');
    return { ok: true, value: note };
  } catch (error) {
    console.error('Failed to save invitation note:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Records that the host opened a pre-filled invitation text (SMS or WhatsApp)
// to this guest from the guest list. The message goes from their own phone,
// so this marks the tap, not delivery.
// kind 'save_the_date': they texted the save-the-date, which is recorded as
// the guest's save-the-date (save_the_date_at), not as their invitation;
// 'thank_you' likewise as their thank-you card (thank_you_at).
export async function markGuestTexted(pageId: number, guestId: string, via: 'sms' | 'whatsapp', kind: 'invitation' | 'save_the_date' | 'thank_you' = 'invitation'): Promise<{ ok: boolean }> {
  try {
    if (!UUID_RE.test(guestId) || (via !== 'sms' && via !== 'whatsapp')) return { ok: false };
    if (!(await isEmailVerified())) return { ok: false };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return { ok: false };
    if (kind === 'thank_you') await ensureInviteColumns();
    const res = kind === 'thank_you'
      ? await sql`
        UPDATE event_guests SET thank_you_at = NOW()
        WHERE id = ${guestId}::uuid AND user_page_id = ${owned.value}
      `
      : kind === 'save_the_date'
      ? await sql`
        UPDATE event_guests SET save_the_date_at = NOW()
        WHERE id = ${guestId}::uuid AND user_page_id = ${owned.value}
      `
      : await sql`
        UPDATE event_guests SET texted_at = NOW(), texted_via = ${via}
        WHERE id = ${guestId}::uuid AND user_page_id = ${owned.value}
      `;
    revalidatePath('/dashboard', 'layout');
    return { ok: (res.rowCount ?? 0) > 0 };
  } catch (error) {
    console.error('Failed to mark guest texted:', error);
    return { ok: false };
  }
}

// Saves the page's printable menu card (app/lib/menu-card.ts). It's only ever
// printed by the host, never shown to guests or emailed.
export async function saveMenuCard(pageId: number, menu: unknown): Promise<{ ok: true; menu: MenuCard } | { ok: false; error: string }> {
  try {
    const value = normalizeMenu(menu);
    if (!value) return { ok: false, error: 'Couldn’t read the menu. Please try again.' };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return { ok: false, error: 'Page not found.' };
    const json = JSON.stringify(value);
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${owned.value}, ${MENU_SETTING}, ${json})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${json}, updated_at = NOW()
    `;
    return { ok: true, menu: value };
  } catch (error) {
    console.error('Failed to save menu card:', error);
    return { ok: false, error: 'Couldn’t save the menu. Please try again.' };
  }
}

// Saves the wedding party (app/lib/wedding-party.ts). A premium theme
// section: only while the page's theme is a premium one it may use.
export async function saveWeddingParty(pageId: number, members: unknown): Promise<{ ok: true; members: PartyMember[] } | { ok: false; error: string }> {
  try {
    const value = normalizeWeddingParty(members);
    if (!value) return { ok: false, error: 'Couldn’t read the wedding party. Please try again.' };
    const session = await auth();
    const userId = session?.user?.id;
    const pid = parsePageId(pageId);
    const page = userId && pid !== null ? await fetchOwnedPage(userId, pid) : undefined;
    if (!page || pid === null) return { ok: false, error: 'Page not found.' };
    if (!(await pagePremiumTheme(page))) return { ok: false, error: 'The wedding party comes with premium themes.' };
    const json = JSON.stringify(value);
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${pid}, ${WEDDING_PARTY_SETTING}, ${json})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${json}, updated_at = NOW()
    `;
    revalidatePath('/', 'layout');
    return { ok: true, members: value };
  } catch (error) {
    console.error('Failed to save wedding party:', error);
    return { ok: false, error: 'Couldn’t save the wedding party. Please try again.' };
  }
}

// Saves the host's thank-you message (app/lib/thank-you.ts); '' goes back to
// the default wording. It's screened with the rest of the page before any send.
export async function saveThankYouMessage(pageId: number, message: string): Promise<{ ok: true; message: string } | { ok: false; error: string }> {
  try {
    const value = normalizeThankYouMessage(message);
    if (value === null) return { ok: false, error: `Please keep the message under ${THANK_YOU_MAX} characters.` };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return { ok: false, error: 'Page not found.' };
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${owned.value}, ${THANK_YOU_SETTING}, ${value})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}, updated_at = NOW()
    `;
    revalidatePath('/dashboard', 'layout');
    return { ok: true, message: value };
  } catch (error) {
    console.error('Failed to save thank-you message:', error);
    return { ok: false, error: 'Couldn’t save the message. Please try again.' };
  }
}

// ─── Gift Exchange (Secret Santa) ──────────────────
// Free on every page since 2026-11 (it brings new hosts in), so these only
// check that the signed-in user owns the page ({ setup: true }).

// The host's details shown to participants: budget, exchange date, note.
export async function saveGiftExchangeDetails(
  pageId: number,
  input: { budget?: string; exchangeDate?: string; note?: string; day?: string },
): Promise<PlusResult<GiftExchangeDetails>> {
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim().slice(0, max) : '');
    const details: GiftExchangeDetails = {
      budget: clean(input?.budget, GIFT_BUDGET_MAX),
      exchangeDate: clean(input?.exchangeDate, GIFT_DATE_MAX),
      note: clean(input?.note, GIFT_NOTE_MAX),
      day: isGiftDay(input?.day) ? input.day : '',
    };
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${owned.value}, ${GIFT_SETTINGS.budget}, ${details.budget}),
             (${owned.value}, ${GIFT_SETTINGS.exchangeDate}, ${details.exchangeDate}),
             (${owned.value}, ${GIFT_SETTINGS.note}, ${details.note}),
             (${owned.value}, ${GIFT_SETTINGS.day}, ${details.day})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = EXCLUDED.setting_value, updated_at = NOW()
    `;
    revalidatePath('/', 'layout');
    return { ok: true, value: details };
  } catch (error) {
    console.error('Failed to save gift exchange details:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

async function giftExchangeDrawn(pid: number): Promise<boolean> {
  const r = await sql<{ drawn: boolean }>`SELECT bool_or(giftee_id IS NOT NULL) AS drawn FROM page_gift_exchange WHERE user_page_id = ${pid}`;
  return !!r.rows[0]?.drawn;
}

const DRAWN_ERROR = 'Names have already been drawn. Clear the draw first to change who’s taking part.';

// Adds people from the guest list. Guests whose email is already taking part
// are skipped.
export async function addGiftParticipantsFromGuests(pageId: number, guestIds: string[]): Promise<PlusResult<{ added: number; skipped: number }>> {
  try {
    const ids = [...new Set((Array.isArray(guestIds) ? guestIds : []).filter((id) => typeof id === 'string' && UUID_RE.test(id)))];
    if (!ids.length) return { ok: false, error: 'Choose at least one guest.' };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    if (await giftExchangeDrawn(owned.value)) return { ok: false, error: DRAWN_ERROR };
    const res = await sql`
      INSERT INTO page_gift_exchange (user_page_id, name, email, phone, guest_id)
      SELECT g.user_page_id, g.name, NULLIF(lower(trim(g.email)), ''), NULLIF(trim(g.phone), ''), g.id
      FROM event_guests g
      WHERE g.user_page_id = ${owned.value}
        AND g.id = ANY(string_to_array(${ids.join(',')}, ',')::uuid[])
        AND NOT EXISTS (SELECT 1 FROM page_gift_exchange p WHERE p.user_page_id = g.user_page_id AND (p.guest_id = g.id OR (g.email IS NOT NULL AND lower(p.email) = lower(trim(g.email)))))
        AND (SELECT COUNT(*) FROM page_gift_exchange WHERE user_page_id = ${owned.value}) < ${GIFT_MAX_PARTICIPANTS}
      ON CONFLICT DO NOTHING
    `;
    const added = res.rowCount ?? 0;
    revalidatePath('/', 'layout');
    return { ok: true, value: { added, skipped: ids.length - added } };
  } catch (error) {
    console.error('Failed to add gift exchange participants:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Adds one person by hand. Email and phone are optional (the host can share
// the private link any way they like), but each email can only take part once.
export async function addGiftParticipant(
  pageId: number,
  input: { name: string; email?: string; phone?: string; wishlist?: string },
): Promise<PlusResult<null>> {
  try {
    const name = String(input?.name ?? '').trim().slice(0, GIFT_NAME_MAX);
    const email = String(input?.email ?? '').trim().toLowerCase().slice(0, 254);
    const phone = String(input?.phone ?? '').trim();
    const wishlist = String(input?.wishlist ?? '').trim().slice(0, GIFT_WISHLIST_MAX) || null;
    if (!name) return { ok: false, error: 'Please add a name.' };
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'Please enter a valid email address.' };
    if (!isValidOptionalPhone(phone)) return { ok: false, error: PHONE_INVALID_MESSAGE };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    if (await giftExchangeDrawn(owned.value)) return { ok: false, error: DRAWN_ERROR };
    const count = await sql<{ n: number }>`SELECT COUNT(*)::int AS n FROM page_gift_exchange WHERE user_page_id = ${owned.value}`;
    if ((count.rows[0]?.n ?? 0) >= GIFT_MAX_PARTICIPANTS) return { ok: false, error: `The gift exchange is limited to ${GIFT_MAX_PARTICIPANTS} people.` };
    const res = await sql`
      INSERT INTO page_gift_exchange (user_page_id, name, email, phone, wishlist)
      VALUES (${owned.value}, ${name}, ${email || null}, ${cleanPhone(phone)}, ${wishlist})
      ON CONFLICT DO NOTHING
    `;
    if (!res.rowCount) return { ok: false, error: 'Someone with that email is already taking part.' };
    revalidatePath('/', 'layout');
    return { ok: true, value: null };
  } catch (error) {
    console.error('Failed to add gift exchange participant:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

export async function removeGiftParticipant(pageId: number, participantId: number): Promise<PlusResult<null>> {
  try {
    if (!Number.isInteger(participantId) || participantId <= 0) return { ok: false, error: 'Participant not found.' };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    // Removing someone after the draw would leave a gap in the circle.
    if (await giftExchangeDrawn(owned.value)) return { ok: false, error: DRAWN_ERROR };
    await sql`DELETE FROM page_gift_exchange WHERE id = ${participantId} AND user_page_id = ${owned.value}`;
    revalidatePath('/', 'layout');
    return { ok: true, value: null };
  } catch (error) {
    console.error('Failed to remove gift exchange participant:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Draws names: everyone in one random circle (see drawCycle), so nobody gets
// themselves. Drawing again replaces the previous draw, and everyone has to be
// told again. Written in one statement, then re-run if someone joined from
// the page at the same moment and was left out.
export async function drawGiftNames(pageId: number): Promise<PlusResult<{ count: number }>> {
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    if (await overRateLimit(`gift-draw:${owned.value}`, 20, 60 * 60 * 1000)) {
      return { ok: false, error: 'You’ve drawn names many times in the last hour. Please try again later.' };
    }
    for (let attempt = 0; attempt < 3; attempt++) {
      const rows = await sql<{ id: number }>`SELECT id FROM page_gift_exchange WHERE user_page_id = ${owned.value} ORDER BY id`;
      const ids = rows.rows.map((r) => r.id);
      if (ids.length < GIFT_MIN_TO_DRAW) return { ok: false, error: `At least ${GIFT_MIN_TO_DRAW} people are needed to draw names.` };
      const exclusions = (await fetchGiftExclusions(owned.value)).map((e) => [e.a_id, e.b_id] as [number, number]);
      const pairs = drawCycle(ids, randomInt, exclusions);
      if (!pairs) {
        return { ok: false, error: 'No draw can keep every “don’t pair” couple apart. Remove a pair, or add more people to the gift exchange.' };
      }
      const givers = [...pairs.keys()];
      const giftees = givers.map((g) => pairs.get(g)!);
      await sql`
        UPDATE page_gift_exchange p
        SET giftee_id = v.giftee, notified_at = NULL, notified_via = NULL, updated_at = NOW()
        FROM (SELECT unnest(string_to_array(${givers.join(',')}, ',')::int[]) AS id,
                     unnest(string_to_array(${giftees.join(',')}, ',')::int[]) AS giftee) v
        WHERE p.id = v.id AND p.user_page_id = ${owned.value}
      `;
      await clearGiftMessages(owned.value);
      const left = await sql<{ n: number }>`SELECT COUNT(*)::int AS n FROM page_gift_exchange WHERE user_page_id = ${owned.value} AND giftee_id IS NULL`;
      if ((left.rows[0]?.n ?? 0) === 0) {
        revalidatePath('/', 'layout');
        return { ok: true, value: { count: ids.length } };
      }
    }
    return { ok: false, error: 'People were joining while names were drawn. Please draw again.' };
  } catch (error) {
    console.error('Failed to draw gift exchange names:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Two participants who must not draw each other (a couple, family…). Allowed
// at any time; after a draw, the host is told to draw again for it to apply.
export async function addGiftExclusion(pageId: number, aId: number, bId: number): Promise<PlusResult<{ redrawNeeded: boolean }>> {
  try {
    if (!Number.isInteger(aId) || !Number.isInteger(bId) || aId === bId) return { ok: false, error: 'Choose two different people.' };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const [a, b] = aId < bId ? [aId, bId] : [bId, aId];
    const people = await sql<{ id: number; giftee_id: number | null }>`
      SELECT id, giftee_id FROM page_gift_exchange WHERE user_page_id = ${owned.value} AND id IN (${a}, ${b})`;
    if (people.rows.length !== 2) return { ok: false, error: 'Those people aren’t in this gift exchange.' };
    const res = await sql`
      INSERT INTO page_gift_exclusions (user_page_id, a_id, b_id) VALUES (${owned.value}, ${a}, ${b})
      ON CONFLICT (user_page_id, a_id, b_id) DO NOTHING`;
    if (!res.rowCount) return { ok: false, error: 'Those two are already kept apart.' };
    // Does the current draw (if any) put them together?
    const redrawNeeded = people.rows.some((p) => p.giftee_id === a || p.giftee_id === b);
    revalidatePath('/', 'layout');
    return { ok: true, value: { redrawNeeded } };
  } catch (error) {
    console.error('Failed to add gift exchange exclusion:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

export async function removeGiftExclusion(pageId: number, exclusionId: number): Promise<PlusResult<null>> {
  try {
    if (!Number.isInteger(exclusionId)) return { ok: false, error: 'Not found.' };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    await sql`DELETE FROM page_gift_exclusions WHERE id = ${exclusionId} AND user_page_id = ${owned.value}`;
    revalidatePath('/', 'layout');
    return { ok: true, value: null };
  } catch (error) {
    console.error('Failed to remove gift exchange exclusion:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Undoes the draw, reopening sign-ups and letting the host change who's in.
export async function clearGiftDraw(pageId: number): Promise<PlusResult<null>> {
  try {
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    await sql`UPDATE page_gift_exchange SET giftee_id = NULL, notified_at = NULL, notified_via = NULL, updated_at = NOW() WHERE user_page_id = ${owned.value}`;
    await clearGiftMessages(owned.value);
    revalidatePath('/', 'layout');
    return { ok: true, value: null };
  } catch (error) {
    console.error('Failed to clear the gift exchange draw:', error);
    return { ok: false, error: GENERIC_PLUS_ERROR };
  }
}

// Emails each participant (all with an email, or the ones chosen) who they're
// the Secret Santa for, with a private link to see it again. Sent in batches,
// marking each batch as told once it's accepted.
export async function sendGiftExchangeEmails(pageId: number, participantIds?: number[]): Promise<PlusResult<{ sent: number; skipped: number }>> {
  try {
    if (!(await isEmailVerified())) return { ok: false, error: VERIFY_EMAIL_FIRST };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return owned;
    const session = await auth();
    const userId = session?.user?.id;
    const page = userId ? await fetchOwnedPage(userId, owned.value) : undefined;
    if (!page) return { ok: false, error: 'Page not found.' };
    if (await overRateLimit(`gift-email:${owned.value}`, 10, 60 * 60 * 1000)) {
      return { ok: false, error: 'You’ve sent the gift exchange emails many times in the last hour. Please try again later.' };
    }
    const [participants, settings, user] = await Promise.all([
      fetchGiftParticipants(owned.value),
      fetchPageSettings(owned.value),
      sql<{ name: string | null; email: string | null }>`SELECT name, email FROM users WHERE id = ${userId}`,
    ]);
    if (!participants.some((p) => p.giftee_id)) return { ok: false, error: 'Draw names first.' };
    const byId = new Map(participants.map((p) => [p.id, p]));
    const wanted = Array.isArray(participantIds) && participantIds.length ? new Set(participantIds.filter((n) => Number.isInteger(n))) : null;
    const chosen = participants.filter((p) => (wanted ? wanted.has(p.id) : true));
    const recipients = chosen.filter((p) => p.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email) && p.giftee_id && byId.get(p.giftee_id));
    if (!recipients.length) return { ok: false, error: 'None of these participants have an email address.' };

    const hostName = user.rows[0]?.name?.trim() || page.heading || 'Your host';
    const hostEmail = user.rows[0]?.email ?? null;
    const details = giftExchangeDetails(settings);
    const eventName = page.heading || 'the event';
    const eventUrl = publicPageUrl(page);
    const messages: MailMessage[] = recipients.map((p) => {
      const giftee = byId.get(p.giftee_id!)!;
      const { subject, html } = giftExchangeEmail({
        language: page.language,
        eventName,
        eventUrl,
        participantName: p.name,
        gifteeName: giftee.name,
        gifteeWishlist: giftee.wishlist,
        details,
        revealLink: giftRevealUrl(p.id),
      });
      return { to: p.email!, subject, html, from: fromName(hostName), ...(hostEmail ? { replyTo: hostEmail } : {}) };
    });

    let sent = 0;
    try {
      for (let i = 0; i < messages.length; i += 100) {
        await sendMailBatch(messages.slice(i, i + 100));
        const batchIds = recipients.slice(i, i + 100).map((p) => p.id);
        await sql`
          UPDATE page_gift_exchange SET notified_at = NOW(), notified_via = 'email'
          WHERE user_page_id = ${owned.value} AND id = ANY(string_to_array(${batchIds.join(',')}, ',')::int[])
        `;
        sent += batchIds.length;
      }
    } finally {
      if (sent) revalidatePath('/', 'layout');
    }
    return { ok: true, value: { sent, skipped: chosen.length - recipients.length } };
  } catch (error) {
    console.error('Failed to send gift exchange emails:', error);
    return { ok: false, error: 'Couldn’t send all the emails. Participants marked “Emailed” got theirs — please try again for the rest.' };
  }
}

// Records that the host opened a pre-filled text/WhatsApp message with a
// participant's private link (it goes from the host's own phone).
export async function markGiftTexted(pageId: number, participantId: number, via: 'sms' | 'whatsapp'): Promise<{ ok: boolean }> {
  try {
    if (!Number.isInteger(participantId) || (via !== 'sms' && via !== 'whatsapp')) return { ok: false };
    if (!(await isEmailVerified())) return { ok: false };
    const owned = await ownedPlusPageId(pageId, { setup: true });
    if (!owned.ok) return { ok: false };
    await sql`
      UPDATE page_gift_exchange SET notified_at = NOW(), notified_via = ${via}
      WHERE id = ${participantId} AND user_page_id = ${owned.value} AND giftee_id IS NOT NULL
    `;
    revalidatePath('/', 'layout');
    return { ok: true };
  } catch (error) {
    console.error('Failed to mark gift exchange participant texted:', error);
    return { ok: false };
  }
}

// Saves the owner's own text for one section heading (see section-text.ts).
// An empty value removes it so the theme's default shows again. Returns what
// was saved, or null when nothing was.
export async function updateSectionText(pageId: number, key: string, raw: string): Promise<string | null> {
  if (!isSectionTextKey(key)) return null;
  const value = raw.replace(/\s+/g, ' ').trim().slice(0, SECTION_TEXT_MAX_LENGTH);
  const settingName = sectionTextSettingName(key);
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return null;
  try {
    if (value) {
      const res = await sql`
        INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
        SELECT id, ${settingName}::text, ${value}::text FROM user_page WHERE id = ${pid} AND user_id = ${userId}
        ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${value}, updated_at = NOW()
      `;
      if (!res.rowCount) return null;
    } else {
      await sql`
        DELETE FROM user_page_settings
        WHERE setting_name = ${settingName}
          AND user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
      `;
    }
    if (value) await screenPage(pid, 'section');
    revalidatePath('/', 'layout');
    return value;
  } catch (error) {
    console.error('Failed to update section text:', error);
    return null;
  }
}

// Saves the owner's own background for one section (see section-background.ts),
// or removes it (null) so the theme's background shows again. Returns false
// when nothing was saved.
export async function updateSectionBackground(pageId: number, key: string, value: SectionBackground | null): Promise<boolean> {
  if (!isSectionBgKey(key)) return false;
  const bg = value === null ? null : parseSectionBackground(value);
  if (value !== null && !bg) return false;
  const settingName = sectionBgSettingName(key);
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return false;
  try {
    if (bg) {
      const json = JSON.stringify(bg);
      const res = await sql`
        INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
        SELECT id, ${settingName}::text, ${json}::text FROM user_page WHERE id = ${pid} AND user_id = ${userId}
        ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${json}, updated_at = NOW()
      `;
      if (!res.rowCount) return false;
    } else {
      await sql`
        DELETE FROM user_page_settings
        WHERE setting_name = ${settingName}
          AND user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
      `;
    }
    revalidatePath('/', 'layout');
    return true;
  } catch (error) {
    console.error('Failed to update section background:', error);
    return false;
  }
}

// A premium theme's swappable section photo (app/lib/theme-photos.ts): the
// owner's uploaded photo, or null for the theme's own.
// Where a premium theme's photo sits in its frame (dragged in the editor);
// null puts it back where the theme has it.
export async function updateThemePhotoPosition(pageId: number, key: string, pos: string | null): Promise<boolean> {
  if (!isThemePhotoKey(key)) return false;
  if (pos !== null && !isThemePhotoPos(pos)) return false;
  const settingName = themePhotoPosSettingName(key);
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return false;
  try {
    if (pos) {
      const res = await sql`
        INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
        SELECT id, ${settingName}::text, ${pos}::text FROM user_page WHERE id = ${pid} AND user_id = ${userId}
        ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${pos}, updated_at = NOW()
      `;
      if (!res.rowCount) return false;
    } else {
      await sql`
        DELETE FROM user_page_settings
        WHERE setting_name = ${settingName}
          AND user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
      `;
    }
    revalidatePath('/', 'layout');
    return true;
  } catch (error) {
    console.error('Failed to save the photo position:', error);
    return false;
  }
}

export async function updateThemePhoto(pageId: number, key: string, url: string | null): Promise<boolean> {
  if (!isThemePhotoKey(key)) return false;
  if (url !== null && !isThemePhotoUrl(url)) return false;
  const settingName = themePhotoSettingName(key);
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return false;
  try {
    if (url) {
      const res = await sql`
        INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
        SELECT id, ${settingName}::text, ${url}::text FROM user_page WHERE id = ${pid} AND user_id = ${userId}
        ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = ${url}, updated_at = NOW()
      `;
      if (!res.rowCount) return false;
    } else {
      await sql`
        DELETE FROM user_page_settings
        WHERE setting_name = ${settingName}
          AND user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
      `;
    }
    revalidatePath('/', 'layout');
    return true;
  } catch (error) {
    console.error('Failed to update theme photo:', error);
    return false;
  }
}

// Event Reminders (Live Party). Saves which lead times are ticked and the owner's
// personal note; the daily cron job (app/lib/reminder-send.ts) does the sending.
export async function saveReminderSettings(
  pageId: number,
  data: { schedule: string[]; message: string; timeZone?: string },
): Promise<{ ok: boolean; error?: string }> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return { ok: false, error: 'Not signed in.' };
  if (!Array.isArray(data?.schedule)) return { ok: false, error: 'Couldn’t save. Please try again.' };
  const schedule = parseReminderSchedule(data.schedule.join(',')).join(',');
  // For hours-before reminders: the event's time is read in this time zone.
  const timeZone = isValidTimeZone(data.timeZone) ? data.timeZone : DEFAULT_REMINDER_TIMEZONE;
  const message = (data.message ?? '').trim().slice(0, REMINDER_MESSAGE_MAX_LENGTH);
  try {
    const page = await sql`SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId}`;
    if (!page.rows[0]) return { ok: false, error: 'Page not found.' };
    // A free page can set its schedule up; the cron job only sends for Live Party pages.
    await sql`
      INSERT INTO user_page_settings (user_page_id, setting_name, setting_value)
      VALUES (${pid}, 'reminder_schedule', ${schedule}), (${pid}, 'reminder_message', ${message}), (${pid}, 'reminder_timezone', ${timeZone})
      ON CONFLICT (user_page_id, setting_name) DO UPDATE SET setting_value = EXCLUDED.setting_value, updated_at = NOW()
    `;
    return { ok: true };
  } catch (error) {
    console.error('Failed to save reminder settings:', error);
    return { ok: false, error: 'Couldn’t save. Please try again.' };
  }
}

// Sends one sample reminder to the signed-in owner, using the unsaved note
// from the form so they can check it before saving. Limited to 5 an hour.
export async function sendTestReminder(pageId: number, message: string): Promise<{ ok: boolean; message: string }> {
  const session = await auth();
  const userId = session?.user?.id;
  const email = session?.user?.email;
  const pid = parsePageId(pageId);
  if (!userId || !email || pid === null) return { ok: false, message: 'Not signed in.' };
  if (!session?.user?.verifiedEmail) return { ok: false, message: VERIFY_EMAIL_FIRST };
  const limitKey = `reminder-test:${userId}`;
  if (await isRateLimited(limitKey, 5)) return { ok: false, message: 'You’ve sent 5 tests in the last hour. Please try again later.' };
  const page = await fetchOwnedPage(userId, pid);
  if (!page) return { ok: false, message: 'Page not found.' };
  // Free pages may test too: it only goes to the host.
  await recordAttempt(limitKey, 60 * 60 * 1000);
  const { subject, html } = reminderEmail({
    page,
    reminderKey: '1w',
    message: message.slice(0, REMINDER_MESSAGE_MAX_LENGTH),
    guestName: session.user?.name?.split(/\s+/)[0],
    unsubscribeLink: `${siteUrl()}/unsubscribe`,
  });
  try {
    await sendMail({ to: email, subject: `[Test] ${subject}`, html });
    return { ok: true, message: `Test sent to ${email}.` };
  } catch (error) {
    console.error('Failed to send test reminder:', error);
    return { ok: false, message: 'Couldn’t send the test. Please try again.' };
  }
}

export type EventProgramItemInput = {
  eventDate: string;
  name: string;
  startTime?: string | null;
  endTime?: string | null;
  location?: string | null;
};

// HTML time/text inputs send "" when left blank, not null — and Postgres
// rejects "" for a TIME column ("invalid input syntax for type time").
// Treat any blank string as "no value" everywhere we touch these columns.
function emptyToNull(value?: string | null): string | null {
  return value && value.trim() !== '' ? value : null;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function addEventProgramItem(pageId: number, data: EventProgramItemInput): Promise<EventProgramItem | null> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  const name = data.name?.trim();
  // Validate at the trust boundary — this is a server action, reachable
  // directly by any authenticated client, not just our own form.
  if (!userId || pid === null || !name || !ISO_DATE_RE.test(data.eventDate)) return null;
  try {
    // The SELECT only returns a row when the page belongs to this user.
    const result = await sql<EventProgramItem>`
      INSERT INTO event_program (user_page_id, event_date, name, start_time, end_time, location)
      SELECT id, ${data.eventDate}::date, ${name}, ${emptyToNull(data.startTime)}, ${emptyToNull(data.endTime)}, ${emptyToNull(data.location)}
      FROM user_page WHERE id = ${pid} AND user_id = ${userId}
      RETURNING *
    `;
    revalidatePath('/', 'layout');
    return result.rows[0] ? normalizeEventProgramItem(result.rows[0]) : null;
  } catch (error) {
    console.error('Failed to add event program item:', error);
    return null;
  }
}

export async function updateEventProgramItem(id: number, pageId: number, data: EventProgramItemInput): Promise<EventProgramItem | null> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  const name = data.name?.trim();
  if (!userId || pid === null || !name || !ISO_DATE_RE.test(data.eventDate)) return null;
  try {
    const result = await sql<EventProgramItem>`
      UPDATE event_program SET
        event_date = ${data.eventDate}::date,
        name       = ${name},
        start_time = ${emptyToNull(data.startTime)},
        end_time   = ${emptyToNull(data.endTime)},
        location   = ${emptyToNull(data.location)}
      WHERE id = ${id} AND user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
      RETURNING *
    `;
    revalidatePath('/', 'layout');
    return result.rows[0] ? normalizeEventProgramItem(result.rows[0]) : null;
  } catch (error) {
    console.error('Failed to update event program item:', error);
    return null;
  }
}

export async function deleteEventProgramItem(id: number, pageId: number): Promise<boolean> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return false;
  try {
    const result = await sql`
      DELETE FROM event_program
      WHERE id = ${id} AND user_page_id IN (SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId})
    `;
    revalidatePath('/', 'layout');
    return (result.rowCount ?? 0) > 0;
  } catch (error) {
    console.error('Failed to delete event program item:', error);
    return false;
  }
}

export async function updateBannerImage(pageId: number, url: string) {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return;
  try {
    await sql`UPDATE user_page SET banner_image = ${url} WHERE id = ${pid} AND user_id = ${userId}`;
    revalidatePath('/', 'layout');
  } catch (error) {
    console.error('Failed to update banner image:', error);
  }
}

// Clears the uploaded banner so the page shows its theme's default hero again.
export async function resetBannerImage(pageId: number): Promise<boolean> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return false;
  try {
    const res = await sql`UPDATE user_page SET banner_image = NULL WHERE id = ${pid} AND user_id = ${userId}`;
    revalidatePath('/', 'layout');
    return !!res.rowCount;
  } catch (error) {
    console.error('Failed to reset banner image:', error);
    return false;
  }
}

export async function updateEventDateTime(pageId: number, data: {
  date?: string;
  time?: string;
  city?: string;
  country?: string;
  // Optional fields the owner can also clear: undefined = leave as is,
  // '' = remove, otherwise the new value.
  endDate?: string;
  endTime?: string;
  // The venue's full address from the editor. When present it replaces all of
  // these fields (a blank one is cleared); undefined leaves the address alone.
  address?: {
    venueName: string;
    streetAddress: string;
    unitNumber: string;
    postalCode: string;
    placeId: string;
    formattedAddress: string;
  };
  // Held at an address or online. An online event takes its link (url), and
  // its address, city and country are cleared: the themes show a saved
  // address and map whatever the location. undefined leaves it as is.
  location?: 'address' | 'virtual';
  url?: string;
}) {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return;
  if (data.location !== undefined && data.location !== 'address' && data.location !== 'virtual') return;
  if (data.endDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.endDate)) return;
  if (data.endTime && !/^\d{2}:\d{2}$/.test(data.endTime)) return;
  const setEndDate = data.endDate !== undefined;
  const setEndTime = data.endTime !== undefined;
  const endDate = data.endDate || null;
  const endTime = data.endTime || null;
  const location = data.location ?? null;
  const virtual = data.location === 'virtual';
  const setAddress = data.address !== undefined || virtual;
  const addr = (v: string | undefined) => (virtual ? null : v?.trim() || null);
  const setUrl = data.url !== undefined;
  const url = safeHttpUrl(data.url) || null;
  try {
    // The end-date check sits in WHERE so an end before the (new or existing)
    // start date rejects the whole save rather than storing a bad range.
    await sql`
      UPDATE user_page SET
        event_date     = COALESCE(${data.date ?? null}, event_date),
        event_time     = COALESCE(${data.time ?? null}, event_time),
        city           = CASE WHEN ${virtual} THEN NULL ELSE COALESCE(${data.city ?? null}, city) END,
        country        = CASE WHEN ${virtual} THEN NULL ELSE COALESCE(${data.country ?? null}, country) END,
        location       = COALESCE(${location}, location),
        url            = CASE WHEN ${setUrl} THEN ${url} ELSE url END,
        event_end_date = CASE WHEN ${setEndDate} THEN ${endDate}::date ELSE event_end_date END,
        event_end_time = CASE WHEN ${setEndTime} THEN ${endTime} ELSE event_end_time END,
        venue_name        = CASE WHEN ${setAddress} THEN ${addr(data.address?.venueName)} ELSE venue_name END,
        street_address    = CASE WHEN ${setAddress} THEN ${addr(data.address?.streetAddress)} ELSE street_address END,
        unit_number       = CASE WHEN ${setAddress} THEN ${addr(data.address?.unitNumber)} ELSE unit_number END,
        postal_code       = CASE WHEN ${setAddress} THEN ${addr(data.address?.postalCode)} ELSE postal_code END,
        place_id          = CASE WHEN ${setAddress} THEN ${addr(data.address?.placeId)} ELSE place_id END,
        formatted_address = CASE WHEN ${setAddress} THEN ${addr(data.address?.formattedAddress)} ELSE formatted_address END
      WHERE id = ${pid} AND user_id = ${userId}
        AND (${endDate}::date IS NULL OR ${endDate}::date >= COALESCE(${data.date ?? null}::date, event_date))
    `;
    if (setUrl && url) await screenPage(pid, 'links');
    revalidatePath('/', 'layout');
  } catch (error) {
    console.error('Failed to update event date/time:', error);
  }
}

// Returns the new row's id, so the editor can delete a photo added in the
// same session (it shows the upload before this finishes).
export async function addGalleryImage(pageId: number, data: { imagePath: string; imageName: string; imageType: string }): Promise<string | null> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return null;
  try {
    const page = await sql`SELECT id, plan_type FROM user_page WHERE id = ${pid} AND user_id = ${userId}`;
    const ownedPageId = page.rows[0]?.id;
    if (!ownedPageId) return null;
    const maxImages = page.rows[0]?.plan_type === 'paid' ? 100 : 8;
    const count = await sql`SELECT COUNT(*) FROM event_gallery WHERE user_page_id = ${ownedPageId}`;
    if (Number(count.rows[0].count) >= maxImages) return null;
    const inserted = await sql`
      INSERT INTO event_gallery (user_page_id, image_path, image_name, image_type)
      VALUES (${ownedPageId}, ${data.imagePath}, ${data.imageName}, ${data.imageType})
      RETURNING id
    `;
    revalidatePath('/', 'layout');
    return String(inserted.rows[0].id);
  } catch (error) {
    console.error('Failed to add gallery image:', error);
    return null;
  }
}

export async function deleteGalleryImage(imageId: string) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId || typeof imageId !== 'string' || !UUID_RE.test(imageId)) return;
  try {
    await sql`
      DELETE FROM event_gallery
      WHERE id = ${imageId}
      AND user_page_id IN (SELECT id FROM user_page WHERE user_id = ${userId})
    `;
    revalidatePath('/', 'layout');
  } catch (error) {
    console.error('Failed to delete gallery image:', error);
  }
}

export async function saveDomain(pageId: number, domain: string): Promise<{ error?: string }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { error: 'Not authenticated.' };
  if (!session?.user?.verifiedEmail) return { error: VERIFY_EMAIL_FIRST };
  const pid = parsePageId(pageId);
  if (pid === null) return { error: 'Invalid page.' };

  // Confirm the page is theirs before touching the Vercel project.
  const owned = await sql`SELECT id FROM user_page WHERE id = ${pid} AND user_id = ${userId}`;
  if (!owned.rows[0]) return { error: 'Page not found.' };

  const clean = domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/$/, '');
  if (!/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z]{2,})+$/.test(clean)) {
    return { error: 'Invalid domain format.' };
  }

  const projectId = process.env.VERCEL_PROJECT_ID;
  const token = process.env.VERCEL_API_TOKEN;
  const teamId = process.env.VERCEL_TEAM_ID;
  if (!projectId || !token) return { error: 'Vercel API not configured.' };

  const qs = teamId ? `?teamId=${teamId}` : '';
  const res = await fetch(`https://api.vercel.com/v10/projects/${projectId}/domains${qs}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: clean }),
  });
  if (!res.ok && res.status !== 409) {
    const body = await res.json().catch(() => ({}));
    return { error: body?.error?.message || 'Failed to add domain to Vercel.' };
  }

  try {
    await sql`
      UPDATE user_page
      SET custom_domain = ${clean}, domain_status = 'pending'
      WHERE id = ${pid} AND user_id = ${userId}
    `;
  } catch (error) {
    console.error('Failed to save domain:', error);
    return { error: 'Could not save the domain. Please try again.' };
  }

  revalidatePath('/dashboard/domain');
  return {};
}

// Owner-facing deactivate/reactivate — separate from the admin version
// (api/admin/pages/[id]/status), which any super admin can use on any page.
// This one only ever touches a page the signed-in user owns, and never a
// suspended one: only an admin can lift a suspension.
export async function setPageStatus(pageId: number, status: 'active' | 'inactive'): Promise<{ error?: string }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { error: 'Not authenticated.' };
  const pid = parsePageId(pageId);
  if (pid === null) return { error: 'Invalid page.' };
  if (status !== 'active' && status !== 'inactive') return { error: 'Invalid status.' };
  // Going live — from offline or a draft — needs a verified email.
  if (status === 'active' && !session?.user?.verifiedEmail) return { error: VERIFY_EMAIL_FIRST };

  const result = await sql`
    UPDATE user_page SET status = ${status}, status_changed_at = NOW()
    WHERE id = ${pid} AND user_id = ${userId} AND COALESCE(status, 'active') <> 'suspended'
    RETURNING id
  `;
  if (!result.rows[0]) {
    const owned = await sql`SELECT status FROM user_page WHERE id = ${pid} AND user_id = ${userId}`;
    if (owned.rows[0]?.status === 'suspended') {
      return { error: 'This page has been suspended by MyGala. Please contact us to have it reviewed.' };
    }
    return { error: 'Page not found.' };
  }
  revalidatePath(`/dashboard/pages/${pid}`);
  return {};
}

// Puts a draft page live (app/lib/page-status.ts). Only for a verified email.
export async function publishPage(pageId: number): Promise<{ error?: string }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { error: 'Not authenticated.' };
  const pid = parsePageId(pageId);
  if (pid === null) return { error: 'Invalid page.' };
  if (!session?.user?.verifiedEmail) return { error: VERIFY_EMAIL_FIRST };
  const result = await sql`
    UPDATE user_page SET status = 'active', status_changed_at = NOW()
    WHERE id = ${pid} AND user_id = ${userId} AND status = 'draft'
    RETURNING slug
  `;
  if (!result.rows[0]) return { error: 'This page isn’t a draft any more — refresh to see where it is.' };
  revalidatePath(`/${result.rows[0].slug}`);
  revalidatePath('/dashboard', 'layout');
  return {};
}

// Owner deletes one of their event pages. It goes to the trash (deleted_pages)
// with everything on it — guests, RSVPs, photos, settings — for 30 days, when
// an admin can still restore it; then /api/cron/purge-deleted-pages removes it
// and its files. The owner must type the page's address to confirm. A
// suspended page can't be deleted by its owner (it's under review).
export async function deletePage(pageId: number, confirmation: string): Promise<{ error?: string }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { error: 'Not authenticated.' };
  const pid = parsePageId(pageId);
  if (pid === null) return { error: 'Invalid page.' };

  const owned = await sql`SELECT slug, status FROM user_page WHERE id = ${pid} AND user_id = ${userId}`;
  const page = owned.rows[0];
  if (!page) return { error: 'Page not found.' };
  if (page.status === 'suspended') {
    return { error: 'This page has been suspended by MyGala and can’t be deleted while it’s under review. Please contact us.' };
  }
  if (typeof confirmation !== 'string' || confirmation.trim().toLowerCase() !== String(page.slug).toLowerCase()) {
    return { error: 'The page address you typed doesn’t match. Nothing was deleted.' };
  }

  const client = await db.connect();
  try {
    await runInTransaction(client, () =>
      movePageToTrash(client, pid, { userId, deletedBy: session.user?.email ?? 'owner' }),
    );
  } catch (error) {
    console.error('Failed to delete page:', error);
    return { error: 'Something went wrong — your page was not deleted. Please try again.' };
  } finally {
    client.release();
  }

  revalidatePath('/dashboard');
  return {};
}

export async function removeDomain(pageId: number): Promise<{ error?: string }> {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { error: 'Not authenticated.' };
  const pid = parsePageId(pageId);
  if (pid === null) return { error: 'Invalid page.' };

  const result = await sql`SELECT custom_domain FROM user_page WHERE id = ${pid} AND user_id = ${userId}`;
  const domain = result.rows[0]?.custom_domain;
  if (!domain) return {};

  const projectId = process.env.VERCEL_PROJECT_ID;
  const token = process.env.VERCEL_API_TOKEN;
  const teamId = process.env.VERCEL_TEAM_ID;
  if (!projectId || !token) return { error: 'Vercel API not configured.' };

  const qs = teamId ? `?teamId=${teamId}` : '';
  await fetch(`https://api.vercel.com/v10/projects/${projectId}/domains/${domain}${qs}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });

  await sql`UPDATE user_page SET custom_domain = NULL, domain_status = 'pending' WHERE id = ${pid} AND user_id = ${userId}`;
  revalidatePath('/dashboard/domain');
  return {};
}

export async function updateHeroEyebrow(pageId: number, eyebrow: string) {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return;
  try {
    const res = await sql`UPDATE user_page SET hero_eyebrow = ${eyebrow} WHERE id = ${pid} AND user_id = ${userId}`;
    if (res.rowCount) await screenPage(pid, 'banner');
    revalidatePath('/', 'layout');
  } catch (error) {
    console.error('Failed to update hero eyebrow:', error);
  }
}

export async function updateContactInfo(pageId: number, email: string, phone: string): Promise<{ error?: string }> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null) return { error: 'Not signed in.' };
  if (!isValidOptionalPhone(phone)) return { error: PHONE_INVALID_MESSAGE };
  try {
    await sql`
      UPDATE user_page
      SET user_email = ${email.trim() || null}, user_phone = ${cleanPhone(phone)}
      WHERE id = ${pid} AND user_id = ${userId}
    `;
    revalidatePath('/', 'layout');
    return {};
  } catch (error) {
    console.error('Failed to update contact info:', error);
    return { error: 'Couldn’t save. Please try again.' };
  }
}

// A theme's id in the event_themes table, by its slug. A theme the app has
// but this database doesn't yet (an environment that hasn't run /api/migrate
// since the theme was added) gets its row now, from its theme card, so a new
// theme works everywhere as soon as it's deployed. Null for an unknown slug.
async function themeIdForSlug(slug: string): Promise<string | null> {
  let themeRow = await sql`SELECT theme_id FROM event_themes WHERE slug = ${slug} LIMIT 1`;
  const card = THEME_CARDS.find((t) => t.slug === slug);
  if (!themeRow.rows[0] && card) {
    themeRow = await sql`
      INSERT INTO event_themes (name, description, slug)
      SELECT ${card.name}, ${card.desc}, ${card.slug}
      WHERE NOT EXISTS (SELECT 1 FROM event_themes WHERE slug = ${card.slug})
      RETURNING theme_id
    `;
    if (!themeRow.rows[0]) themeRow = await sql`SELECT theme_id FROM event_themes WHERE slug = ${slug} LIMIT 1`;
  }
  return themeRow.rows[0]?.theme_id ?? null;
}

// Switch a page to another theme (the editor's theme gallery), by the
// theme's slug: a theme new to this database is added on the way.
// The premium themes this page may use now (the editor's theme gallery).
export async function fetchUsablePremiumThemes(pageId: number): Promise<string[]> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null || !(await fetchOwnedPage(userId, pid))) return [];
  return usablePremiumThemes(pid);
}

// A premium theme only once the page may use it (Live Party, or bought):
// else needsPurchase, and the gallery offers to buy it instead.
export async function updateTheme(pageId: number, themeSlug: string): Promise<{ ok: boolean; needsPurchase?: boolean }> {
  const session = await auth();
  const userId = session?.user?.id;
  const pid = parsePageId(pageId);
  if (!userId || pid === null || typeof themeSlug !== 'string') return { ok: false };
  try {
    if (!(await fetchOwnedPage(userId, pid))) return { ok: false };
    if (!(await pageMayUseTheme(pid, themeSlug))) return { ok: false, needsPurchase: true };
    const themeId = await themeIdForSlug(themeSlug);
    if (themeId === null) return { ok: false };
    await sql`UPDATE user_page SET theme_id = ${themeId} WHERE id = ${pid} AND user_id = ${userId}`;
    revalidatePath('/', 'layout');
    return { ok: true };
  } catch (error) {
    console.error('Failed to update theme:', error);
    return { ok: false };
  }
}

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  const headersList = await headers();
  const ip =
    headersList.get('x-forwarded-for')?.split(',')[0].trim() ??
    headersList.get('x-real-ip') ??
    '127.0.0.1';
  const rateLimitKey = `login:${ip}`;

  // Read-only here — the real increment happens once, inside auth.ts's
  // authorize(), which is also reachable directly via the NextAuth API route
  // and so is the actual enforcement point. This check only gives a nicer
  // message for the form path without double-counting the attempt.
  if (await isRateLimited(rateLimitKey, MAX_LOGIN_ATTEMPTS)) {
    return 'Too many login attempts. Please try again in 15 minutes.';
  }

  try {
    // next: the create-event form with a "design your invitation" page's
    // choices; anywhere else goes to the dashboard as usual.
    const next = formData.get('next');
    formData.delete('next');
    await signIn('credentials', { ...Object.fromEntries(formData), redirectTo: typeof next === 'string' && next ? safeSetupPath(next) : '/dashboard' });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    // Successful login triggers a redirect — clear the attempt counter
    await clearRateLimit(rateLimitKey);
    throw error;
  }
}


// lang: the sign-up page's language, for the dashboard (rememberDashLang).
export async function GoogleSignIn(lang?: string) {
  await rememberDashLang(lang);
  await signIn("google", { redirectTo: '/dashboard' });
}

// From a "design your invitation" page: back to the create-event form with
// the visitor's choices in its address (app/lib/start-intent.ts).
export async function GoogleSignInTo(next: string, lang?: string) {
  await rememberDashLang(lang);
  await signIn("google", { redirectTo: safeSetupPath(next) });
}

export async function AppleSignIn() {
  await signIn("apple", { redirectTo: '/dashboard' });
}

export async function FacebookSignIn(lang?: string) {
  await rememberDashLang(lang);
  await signIn("facebook", { redirectTo: '/dashboard' });
}

export async function FacebookSignInTo(next: string, lang?: string) {
  await rememberDashLang(lang);
  await signIn("facebook", { redirectTo: safeSetupPath(next) });
}





// Sign-up asks only for an email and a password; names and phone can be
// added later in the profile. The form comes in English, French and Spanish
// (the French wedding landing page sends ?lang=fr, the Spanish pages
// ?lang=es), so its messages do too.
// Only the create-event form (with its query string) — never another site.
function safeSetupPath(next: string): string {
  return /^\/dashboard\/setup(\?[\w=&%.+\-]*)?$/.test(next) ? next : '/dashboard';
}

const REGISTER_MESSAGES = {
  en: {
    email: 'Please enter a valid email address.',
    password: 'Password must be at least 8 characters.',
    confirmPassword: 'Passwords don’t match.',
    fix: 'Please fix the errors below.',
    exists: 'An account with this email already exists.',
    rateLimited: 'Too many sign-ups from this connection. Please try again later.',
    lookupFailed: 'Something went wrong. Please try again.',
    createFailed: 'Something went wrong creating your account. Please try again.',
  },
  fr: {
    email: 'Veuillez entrer une adresse courriel valide.',
    password: 'Le mot de passe doit contenir au moins 8 caractères.',
    confirmPassword: 'Les mots de passe ne correspondent pas.',
    fix: 'Veuillez corriger les erreurs ci-dessous.',
    exists: 'Un compte existe déjà avec cette adresse courriel.',
    rateLimited: 'Trop d’inscriptions depuis cette connexion. Veuillez réessayer plus tard.',
    lookupFailed: 'Une erreur est survenue. Veuillez réessayer.',
    createFailed: 'Une erreur est survenue lors de la création de votre compte. Veuillez réessayer.',
  },
  es: {
    email: 'Escribe un correo electrónico válido.',
    password: 'La contraseña debe tener al menos 8 caracteres.',
    confirmPassword: 'Las contraseñas no coinciden.',
    fix: 'Corrige los errores de abajo.',
    exists: 'Ya existe una cuenta con este correo electrónico.',
    rateLimited: 'Demasiados registros desde esta conexión. Inténtalo de nuevo más tarde.',
    lookupFailed: 'Algo salió mal. Inténtalo de nuevo.',
    createFailed: 'Algo salió mal al crear tu cuenta. Inténtalo de nuevo.',
  },
} as const;

// The sign-up form's language (its hidden lang field).
const registerLang = (formData: FormData): keyof typeof REGISTER_MESSAGES => {
  const lang = formData.get('lang');
  return lang === 'fr' || lang === 'es' ? lang : 'en';
};

export type RegisterState = {
  errors?: {
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
  message?: string | null;
};

// A new email-and-password account, for the sign-up page and the "design
// your invitation" pages' own sign-up step: checks, the account, and its
// verification email. A state to show when something's wrong.
async function createCredentialsAccount(formData: FormData): Promise<{ email: string; password: string } | { state: RegisterState }> {
  const lang = registerLang(formData);
  const m = REGISTER_MESSAGES[lang];
  // The form checks this too; checked here before the rate limit so a typo
  // doesn't use up an attempt.
  if (formData.get('password') !== formData.get('confirmPassword')) {
    return { state: { errors: { confirmPassword: [m.confirmPassword] }, message: m.fix } };
  }
  // Mass sign-ups (and the verification emails they send) are capped per IP.
  if (await overRateLimit(`register:${clientIp(await headers())}`, 5, 60 * 60 * 1000)) {
    return { state: { message: m.rateLimited } };
  }
  const validatedFields = z.object({
    email: z.string().email({ message: m.email }),
    password: z.string().min(8, { message: m.password }),
  }).safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return { state: { errors: z.flattenError(validatedFields.error).fieldErrors, message: m.fix } };
  }

  const { email, password } = validatedFields.data;

  try {
    const existing = await sql`SELECT id FROM users WHERE email = ${email}`;
    if (existing.rows.length > 0) {
      return { state: { errors: { email: [m.exists] }, message: m.exists } };
    }
  } catch (error) {
    console.error('Sign-up lookup failed:', error);
    return { state: { message: m.lookupFailed } };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const date = new Date().toISOString().split('T')[0];

  let newUserId: string | undefined;
  try {
    const result = await sql`
      INSERT INTO users (name, email, password, date, given_name, family_name, provider, provider_id, picture, phone)
      VALUES ('', ${email}, ${hashedPassword}, ${date}, '', '', 'credentials', '', '', '')
      RETURNING id
    `;
    newUserId = result.rows[0]?.id;
  } catch (error) {
    console.error('Failed to create account:', error);
    return { state: { message: m.createFailed } };
  }

  if (newUserId) {
    try {
      const token = await createToken('email_verification_tokens', newUserId, EMAIL_VERIFICATION_TTL_MS);
      const link = `${siteUrl()}/api/verify-email?token=${token}${lang === 'en' ? '' : `&lang=${lang}`}`;
      await sendMail({ to: email, ...verificationEmail(link, undefined, lang) });
    } catch (error) {
      // Don't block account creation on a mail failure — the dashboard
      // banner's resend button covers this.
      console.error('Failed to send verification email:', error);
    }
  }

  // The newsletter checkbox (app/ui/newsletter-consent.tsx): only when
  // ticked (it starts unticked), saved with the wording shown. Never blocks
  // the sign-up.
  if (newUserId && formData.get('newsletter') === '1') {
    try { await subscribeToNewsletter(email.trim().toLowerCase(), 'signup', consentRecordFrom(formData)); } catch (error) { console.error('Failed to add to newsletter:', error); }
  }
  if (newUserId) await markSignUp('email');
  await rememberDashLang(lang);
  return { email, password };
}

// The "design your invitation" pages' sign-up step: the account, signed in
// without leaving the page, which then creates the event itself
// (createUserPage). ok: signed in.
// The newsletter wording the person saw and ticked (CASL proof of consent).
function consentRecordFrom(formData: FormData): string {
  const lang = formData.get('newsletter_lang');
  return newsletterConsentRecord(isConsentLang(lang) ? lang : 'en');
}

export async function registerOnTryPage(prevState: RegisterState & { ok?: boolean }, formData: FormData): Promise<RegisterState & { ok?: boolean }> {
  const account = await createCredentialsAccount(formData);
  if ('state' in account) return account.state;
  try {
    await signIn('credentials', { email: account.email, password: account.password, redirect: false });
  } catch (error) {
    if (!(error instanceof AuthError)) throw error;
    console.error('Sign-in after sign-up failed:', error);
    return { message: 'Your account is ready, but we couldn’t sign you in. Please log in to continue.' };
  }
  return { ok: true };
}

export async function registerUser(prevState: RegisterState, formData: FormData): Promise<RegisterState> {
  const lang = registerLang(formData);
  const account = await createCredentialsAccount(formData);
  if ('state' in account) return account.state;
  const { email, password } = account;
  // Signed in straight away and on to creating their event; the email can be
  // verified later (until then their page stays a draft — app/lib/require-verified.ts).
  // A successful signIn throws Next's redirect, so only AuthErrors are caught.
  try {
    await signIn('credentials', { email, password, redirectTo: '/dashboard/setup' });
  } catch (error) {
    if (!(error instanceof AuthError)) throw error;
    console.error('Sign-in after sign-up failed:', error);
  }
  redirect(`/check-email?email=${encodeURIComponent(email)}${lang === 'en' ? '' : `&lang=${lang}`}`);
}

