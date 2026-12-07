import { sectionLayoutFromSettings } from '@/app/lib/section-layout';
import { isThemeShadeOff } from '@/app/ui/themes/hero-overlay';
import { usedFontKeys, withCustomSectionLooks } from '@/app/ui/themes/text-look';
import { notFound } from 'next/navigation';
import { isDefaultHeroEyebrow } from '@/app/ui/themes/hero-eyebrow';
import { areGuestMessagesOn } from '@/app/lib/guest-messages';
import { isRsvpSongOn } from '@/app/lib/rsvp-song';
import { rsvpFormFromSettings } from '@/app/lib/rsvp-form-options';
import type { Metadata } from 'next';
import { eventPageMetadata, publicPageUrl, withSearchVisibility } from '@/app/lib/share';
import { fetchUserPageByDomain, fetchGalleryImages, fetchGuestPhotos, fetchGuestSongs, fetchPageSettings, fetchEventProgram, isSectionOn, fetchPlusContent, registryProps, potluckProps, giftExchangeProps } from '@/app/lib/data';
import { signPageId } from '@/app/lib/page-token';
import ThemeRenderer from '@/app/ui/themes/ThemeRenderer';
import PageViewBeacon from '@/app/ui/page-view-beacon';
import { livestreamFromSettings } from '@/app/lib/livestream';
import { isPageLocked } from '@/app/lib/page-password';
import { LOCKED_PAGE_METADATA, mustShowPasswordGate } from '@/app/lib/page-gate';
import { getTranslations } from '@/app/lib/translations';
import PagePasswordGate from '@/app/ui/page-password-gate';
import { sectionTextFromSettings } from '@/app/lib/section-text';
import { sectionBackgroundsFromSettings } from '@/app/lib/section-background';
import { normalizeHashtag } from '@/app/lib/hashtag';
import PageUnavailable from '@/app/ui/page-unavailable';
import '@/app/ui/wedding.css';
import { isPageOffline } from '@/app/lib/page-status';
import { areSongRequestsOn } from '@/app/lib/song-requests';
import { isHeroObjectPosition } from '@/app/ui/themes/hero-media';
import { heroOverlayFromSettings } from '@/app/ui/themes/hero-overlay';
import { heroStyleFromSettings } from '@/app/ui/themes/hero-style';
import { isRsvpGuestListOnly } from '@/app/lib/rsvp-settings';
import { mealOptionsFromSettings } from '@/app/lib/rsvp-meals';
import { areGuestPhotosOn } from '@/app/lib/guest-photos';

export async function generateMetadata(
  { params }: { params: Promise<{ host: string }> }
): Promise<Metadata> {
  const host = decodeURIComponent((await params).host);
  const data = await fetchUserPageByDomain(host);
  if (!data) return {};
  const settings = await fetchPageSettings(data.id);
  if (isPageLocked(settings, data.plan_type === 'paid')) return LOCKED_PAGE_METADATA;
  return withSearchVisibility(eventPageMetadata(data), settings);
}

export default async function CustomDomainPage({ params }: { params: Promise<{ host: string }> }) {
  const host = decodeURIComponent((await params).host);
  const data = await fetchUserPageByDomain(host);
  if (!data) notFound();
  if (isPageOffline(data.status)) return <PageUnavailable />;

  const isPaid = data.plan_type === 'paid';
  const pageSettings = await fetchPageSettings(data.id);

  // Password protected (Live Party): the guest enters the password on this domain,
  // so the access cookie is this domain's own.
  if (await mustShowPasswordGate(data.id, pageSettings, isPaid)) {
    return <PagePasswordGate token={signPageId(data.id)} t={getTranslations(data.language)} />;
  }

  const [galleryImages, guestPhotosResult, guestSongsResult, eventProgram, potluck, giftExchange] = await Promise.all([
    fetchGalleryImages(data.id),
    fetchGuestPhotos(data.id, 0),
    isPaid ? fetchGuestSongs(data.id, 0) : Promise.resolve({ songs: [], hasMore: false }),
    fetchEventProgram(data.id),
    potluckProps(data.id, isPaid, pageSettings),
    giftExchangeProps(data.id, isPaid, pageSettings),
  ]);
  const heroObjectFit = (pageSettings['hero_object_fit'] as 'cover' | 'contain') ?? 'cover';
  const heroObjectPosition = isHeroObjectPosition(pageSettings['hero_object_position']) ? pageSettings['hero_object_position'] : undefined;
  const heroOverlay = heroOverlayFromSettings(pageSettings);
  const heroStyle = heroStyleFromSettings(pageSettings);
  const showEventProgram = isSectionOn(pageSettings, 'show_event_program');
  const showSongRequests = areSongRequestsOn(pageSettings);
  // Free pages get Guest Photos too (up to FREE_GUEST_PHOTO_LIMIT).
  const showGuestPhotos = areGuestPhotosOn(pageSettings, isPaid);
  const showRsvp = isSectionOn(pageSettings, 'show_rsvp');
  const showShare = isSectionOn(pageSettings, 'show_share');
  const shareHashtag = normalizeHashtag(pageSettings['share_hashtag']) || undefined;
  const sectionText = sectionTextFromSettings(pageSettings);
  const plusContent = await fetchPlusContent(data.id, isPaid, pageSettings);
  // The event page's map (Maps Embed: free, and shown on hosts' own domains
  // too) has its own key, restricted to that API only; the billed autocomplete
  // key is locked to MyGala's addresses. Falls back to that one until it's set.
  const mapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <>
    {/* Guest views (app/lib/page-views.ts). */}
    <PageViewBeacon pageId={Number(data.id)} />
    <ThemeRenderer
      rsvpGuestListOnly={isRsvpGuestListOnly(pageSettings)}
      rsvpMeals={mealOptionsFromSettings(pageSettings, data.language)}
      rsvpAskSong={isRsvpSongOn(pageSettings)}
      rsvpForm={rsvpFormFromSettings(pageSettings)}
      guestMessagesOn={isPaid && areGuestMessagesOn(pageSettings)}
      themeSlug={data.theme_slug}
      heading={data.heading}
      description={data.description || undefined}
      eventDate={data.event_date || undefined}
      eventTime={data.event_time || undefined}
      eventEndDate={data.event_end_date || undefined}
      eventEndTime={data.event_end_time || undefined}
      location={data.location}
      city={data.city || undefined}
      country={data.country || undefined}
      streetAddress={data.street_address || undefined}
      unitNumber={data.unit_number || undefined}
      postalCode={data.postal_code || undefined}
      formattedAddress={data.formatted_address || undefined}
      placeId={data.place_id || undefined}
      url={data.url || undefined}
      userPageId={String(data.id)}
      galleryToken={signPageId(data.id)}
      bannerImage={data.banner_image || undefined}
      userEmail={data.user_email || undefined}
      userPhone={data.user_phone || undefined}
      mapsKey={mapsKey}
      {...registryProps(data, isPaid, pageSettings)}
      heroEyebrow={isDefaultHeroEyebrow(data.theme_slug, data.hero_eyebrow) ? undefined : data.hero_eyebrow || undefined}
      venueName={data.venue_name || undefined}
      language={data.language || 'en'}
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
        sectionLayout={sectionLayoutFromSettings(pageSettings, !!(data.description || sectionText['story.title']))}
        sectionBackgrounds={sectionBackgroundsFromSettings(pageSettings)}
        storyTextColor={pageSettings.story_text_color}
        storyTextSize={pageSettings.story_text_size}
        storyTextFont={pageSettings.story_text_font}
        fontKeys={usedFontKeys(pageSettings)}
        themeShadeOff={isThemeShadeOff(pageSettings)}
        customSections={withCustomSectionLooks(plusContent.customSections, pageSettings)}
        sponsors={plusContent.sponsors}
        livestream={livestreamFromSettings(pageSettings, isPaid)}
        potluck={potluck}
        giftExchange={giftExchange}
        shareUrl={publicPageUrl(data)}
    />
    </>
  );
}
