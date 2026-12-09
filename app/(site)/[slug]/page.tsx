import { sectionLayoutFromSettings } from '@/app/lib/section-layout';
import { guestThemeSlug } from '@/app/lib/theme-purchases';
import { isThemeShadeOff } from '@/app/ui/themes/hero-overlay';
import { usedFontKeys, withCustomSectionLooks } from '@/app/ui/themes/text-look';
import { notFound } from 'next/navigation';
import { isDefaultHeroEyebrow } from '@/app/ui/themes/hero-eyebrow';
import { areGuestMessagesOn } from '@/app/lib/guest-messages';
import { isRsvpSongOn } from '@/app/lib/rsvp-song';
import { rsvpFormFromSettings } from '@/app/lib/rsvp-form-options';
import type { Metadata } from 'next';
import { eventPageMetadata, publicPageUrl, withSearchVisibility } from '@/app/lib/share';
import Link from 'next/link';
import { fetchUserPage, fetchUserPages, fetchGalleryImages, fetchGuestPhotos, fetchGuestSongs, fetchPageSettings, fetchEventProgram, isSectionOn, fetchPlusContent, registryProps, potluckProps, giftExchangeProps } from '@/app/lib/data';
import { auth } from '@/auth';
import { signPageId } from '@/app/lib/page-token';
import ThemeRenderer from '@/app/ui/themes/ThemeRenderer';
import PageViewBeacon from '@/app/ui/page-view-beacon';
import { livestreamFromSettings } from '@/app/lib/livestream';
import { isPageLocked } from '@/app/lib/page-password';
import { fetchPageFeatures, pageHasFeature, pageHasFeatureNow } from '@/app/lib/page-features';
import { LOCKED_PAGE_METADATA, mustShowPasswordGate } from '@/app/lib/page-gate';
import { getTranslations } from '@/app/lib/translations';
import PagePasswordGate from '@/app/ui/page-password-gate';
import { sectionTextFromSettings } from '@/app/lib/section-text';
import { themePhotosFromSettings } from '@/app/lib/theme-photos';
import { weddingPartyFromSettings } from '@/app/lib/wedding-party';
import { sectionBackgroundsFromSettings } from '@/app/lib/section-background';
import { normalizeHashtag } from '@/app/lib/hashtag';
import PageUnavailable from '@/app/ui/page-unavailable';
import '@/app/ui/wedding.css';
import { appHref } from '@/app/lib/app-url';
import { pagePath } from '@/app/lib/dashboard';
import { isPageDraft, isPageOffline } from '@/app/lib/page-status';
import { getSuperAdmin } from '@/app/lib/admin';
import { areSongRequestsOn } from '@/app/lib/song-requests';
import { isHeroObjectPosition } from '@/app/ui/themes/hero-media';
import { heroOverlayFromSettings } from '@/app/ui/themes/hero-overlay';
import { heroStyleFromSettings } from '@/app/ui/themes/hero-style';
import { isRsvpGuestListOnly } from '@/app/lib/rsvp-settings';
import { mealOptionsFromSettings } from '@/app/lib/rsvp-meals';
import { areGuestPhotosOn } from '@/app/lib/guest-photos';

interface EventData {
  id: string;
  user_id: string;
  slug: string;
  banner_image: string;
  heading: string;
  main_content: string;
  event_date: string;
  event_time?: string;
  event_end_date?: string;
  event_end_time?: string;
  location: string;
  user_email: string;
  description: string;
  created_at: string;
  theme_slug?: string;
  url?: string;
  street_address?: string;
  unit_number?: string;
  postal_code?: string;
  city?: string;
  country?: string;
  place_id?: string;
  formatted_address?: string;
  section_2_image?: string;
  section_2_description?: string;
  section_2_button_text?: string;
  section_2_button_link?: string;
  hero_eyebrow?: string;
  venue_name?: string;
  language?: string;
  plan_type?: string;
  status?: string;
  user_phone?: string;
  share_url: string;
}

async function fetchEventData(slug: string): Promise<EventData | null> {
  const res = await fetchUserPage(slug);
  if (!res) return null;
  return {
    id: res.id,
    user_id: res.user_id,
    slug: res.slug,
    banner_image: res.banner_image,
    heading: res.heading,
    main_content: res.main_content,
    event_date: res.event_date,
    event_time: res.event_time || undefined,
    event_end_date: res.event_end_date || undefined,
    event_end_time: res.event_end_time || undefined,
    location: res.location,
    user_email: res.user_email,
    description: res.description,
    created_at: res.created_at,
    theme_slug: res.theme_slug || undefined,
    url: res.url || undefined,
    street_address: res.street_address || undefined,
    unit_number: res.unit_number || undefined,
    postal_code: res.postal_code || undefined,
    city: res.city || undefined,
    country: res.country || undefined,
    place_id: res.place_id || undefined,
    formatted_address: res.formatted_address || undefined,
    section_2_image: res.section_2_image || undefined,
    section_2_description: res.section_2_description || undefined,
    section_2_button_text: res.section_2_button_text || undefined,
    section_2_button_link: res.section_2_button_link || undefined,
    hero_eyebrow: res.hero_eyebrow || undefined,
    venue_name: res.venue_name || undefined,
    language: res.language || 'en',
    plan_type: res.plan_type || undefined,
    status: res.status || 'active',
    user_phone: res.user_phone || undefined,
    share_url: publicPageUrl(res),
  };
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const slug = (await params).slug;
  const page = await fetchUserPage(slug);
  if (!page) return {};
  const settings = await fetchPageSettings(page.id);
  if (isPageLocked(settings, await pageHasFeatureNow(page, 'password'))) return LOCKED_PAGE_METADATA;
  return withSearchVisibility(eventPageMetadata(page), settings);
}

export async function generateStaticParams() {
  const res = await fetchUserPages();
  if (!res || res.length === 0) return [];
  return res.map((page) => ({ slug: page.slug }));
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const [data, session] = await Promise.all([fetchEventData(slug), auth()]);
  if (!data) notFound();
  const isOwner = session?.user?.id === data.user_id;
  // A draft is only for its owner until it's published.
  const ownDraft = isPageDraft(data.status) && isOwner;
  // A super admin (verified, past 2FA) can look at any hidden page: a draft,
  // or one deactivated or taken down, to help a host or review it.
  const adminView = isPageOffline(data.status) && !ownDraft && !!(await getSuperAdmin());
  if (isPageOffline(data.status) && !ownDraft && !adminView) return <PageUnavailable draft={isPageDraft(data.status)} />;
  const isPaid = data.plan_type === 'paid';
  const [pageSettings, features] = await Promise.all([fetchPageSettings(data.id), fetchPageFeatures(data.id)]);
  // Live Party, or each feature bought on its own (app/lib/plus-features.ts SOLD_FEATURES).
  const has = (key: Parameters<typeof pageHasFeature>[2]) => pageHasFeature(data, features, key);

  // Password protected (Live Party): nothing about the event until the guest
  // enters the password. The owner always sees the page.
  if (await mustShowPasswordGate(data.id, pageSettings, has('password'), isOwner)) {
    return <PagePasswordGate token={signPageId(data.id)} t={getTranslations(data.language)} />;
  }

  const [galleryImages, guestPhotosResult, guestSongsResult, eventProgram, potluck, giftExchange] = await Promise.all([
    fetchGalleryImages(data.id),
    fetchGuestPhotos(data.id, 0),
    has('song_requests') ? fetchGuestSongs(data.id, 0) : Promise.resolve({ songs: [], hasMore: false }),
    fetchEventProgram(data.id),
    potluckProps(data.id, isPaid, pageSettings),
    giftExchangeProps(data.id, isPaid, pageSettings),
  ]);
  const heroObjectFit = (pageSettings['hero_object_fit'] as 'cover' | 'contain') ?? 'cover';
  const heroObjectPosition = isHeroObjectPosition(pageSettings['hero_object_position']) ? pageSettings['hero_object_position'] : undefined;
  const heroOverlay = heroOverlayFromSettings(pageSettings);
  const heroStyle = heroStyleFromSettings(pageSettings);
  const showEventProgram = isSectionOn(pageSettings, 'show_event_program');
  const showSongRequests = has('song_requests') && areSongRequestsOn(pageSettings);
  // Free pages get Guest Photos too (up to FREE_GUEST_PHOTO_LIMIT).
  const showGuestPhotos = areGuestPhotosOn(pageSettings, isPaid);
  const showRsvp = isSectionOn(pageSettings, 'show_rsvp');
  const showShare = isSectionOn(pageSettings, 'show_share');
  const shareHashtag = normalizeHashtag(pageSettings['share_hashtag']) || undefined;
  const sectionText = sectionTextFromSettings(pageSettings);
  const plusContent = await fetchPlusContent(data.id, has('sponsors'), pageSettings);

  // The event page's map (Maps Embed: free, and shown on hosts' own domains
  // too) has its own key, restricted to that API only; the billed autocomplete
  // key is locked to MyGala's addresses. Falls back to that one until it's set.
  const mapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <>
      {ownDraft && (
        <div role="status" style={{ position: 'sticky', top: 0, zIndex: 50, background: '#241F2B', color: '#fff', fontFamily: 'system-ui, sans-serif', fontSize: 14, lineHeight: 1.5, padding: '10px 16px', textAlign: 'center' }}>
          <strong>Draft</strong> — only you can see this page. Guests&rsquo; forms open once it&rsquo;s published.{' '}
          <Link href={appHref(pagePath(data.id))} style={{ color: '#F2C8BF', fontWeight: 600 }}>Publish it from your dashboard</Link>
        </div>
      )}
      {adminView && (
        <div role="status" style={{ position: 'sticky', top: 0, zIndex: 50, background: '#7A2E1F', color: '#fff', fontFamily: 'system-ui, sans-serif', fontSize: 14, lineHeight: 1.5, padding: '10px 16px', textAlign: 'center' }}>
          <strong>Admin view</strong> — this page is {isPageDraft(data.status) ? 'a draft (not published yet)' : data.status === 'suspended' ? 'taken down' : 'deactivated'}. Guests can&rsquo;t see it.
        </div>
      )}
      {/* Edit button — visible to page owner only; opens this page's editor. */}
      {isOwner && (
        <Link href={appHref(pagePath(data.id))} className="edit-page-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          Edit page
        </Link>
      )}

      {/* Guest views (app/lib/page-views.ts): only people who aren't signed
          in, so the owner, admins opening it from Admin, and any other host
          looking around aren't counted. */}
      {!session?.user && <PageViewBeacon pageId={Number(data.id)} />}
      <ThemeRenderer
        rsvpGuestListOnly={isRsvpGuestListOnly(pageSettings)}
        rsvpMeals={mealOptionsFromSettings(pageSettings, data.language)}
        rsvpAskSong={isRsvpSongOn(pageSettings)}
        rsvpForm={rsvpFormFromSettings(pageSettings)}
        guestMessagesOn={has('slideshow') && areGuestMessagesOn(pageSettings)}
        // A premium theme shows once it's bought for this page (else Champagne).
        themeSlug={await guestThemeSlug(data.id, data.theme_slug)}
        heading={data.heading}
        description={data.description || undefined}
        eventDate={data.event_date || undefined}
        eventTime={data.event_time}
        eventEndDate={data.event_end_date}
        eventEndTime={data.event_end_time}
        location={data.location}
        city={data.city}
        country={data.country}
        streetAddress={data.street_address}
        unitNumber={data.unit_number}
        postalCode={data.postal_code}
        formattedAddress={data.formatted_address}
        placeId={data.place_id}
        url={data.url}
        userPageId={String(data.id)}
        galleryToken={signPageId(data.id)}
        bannerImage={data.banner_image || undefined}
        userEmail={data.user_email || undefined}
        userPhone={data.user_phone || undefined}
        mapsKey={mapsKey}
        {...registryProps(data, isPaid, pageSettings)}
        heroEyebrow={isDefaultHeroEyebrow(data.theme_slug, data.hero_eyebrow) ? undefined : data.hero_eyebrow}
        venueName={data.venue_name}
        language={data.language}
        galleryImages={galleryImages}
        isPaid={isPaid}
        guestPhotos={guestPhotosResult.photos}
        guestPhotosHasMore={guestPhotosResult.hasMore}
        guestSongs={guestSongsResult.songs}
        guestSongsHasMore={guestSongsResult.hasMore}
        heroObjectFit={heroObjectFit}
        heroObjectPosition={heroObjectPosition}
        heroOverlay={heroOverlay}
        heroStyle={heroStyle}
        eventProgram={eventProgram}
        showEventProgram={showEventProgram}
        showSongRequests={showSongRequests}
        showGuestPhotos={showGuestPhotos}
        showRsvp={showRsvp}
        showShare={showShare}
        shareHashtag={shareHashtag}
        sectionText={sectionText}
        themePhotos={themePhotosFromSettings(pageSettings)}
        weddingParty={weddingPartyFromSettings(pageSettings)}
        sectionLayout={sectionLayoutFromSettings(pageSettings, !!(data.description || sectionText['story.title']))}
        sectionBackgrounds={sectionBackgroundsFromSettings(pageSettings)}
        storyTextColor={pageSettings.story_text_color}
        storyTextSize={pageSettings.story_text_size}
        storyTextFont={pageSettings.story_text_font}
        fontKeys={usedFontKeys(pageSettings)}
        themeShadeOff={isThemeShadeOff(pageSettings)}
        customSections={withCustomSectionLooks(plusContent.customSections, pageSettings)}
        sponsors={plusContent.sponsors}
        livestream={livestreamFromSettings(pageSettings, has('livestream'))}
        potluck={potluck}
        giftExchange={giftExchange}
        shareUrl={data.share_url}
        isLoggedIn={!!session?.user}
      />
    </>
  );
}
