import { getTheme } from './registry';
import type { ThemeProps } from './types';
import { RsvpOptionsProvider, type OwnPageLinks } from './rsvp-options';
import { siteUrl } from '@/app/lib/site-url';
import type { RsvpFormOptions } from '@/app/lib/rsvp-form-options';
import { LiveOptionsProvider } from './live-options';
import HappeningNow from './happening-now';
import SectionBackgrounds from './SectionBackgrounds';
import { EARLY_STYLE_ID, sectionBackgroundsScript } from './section-backgrounds-early';
import type { SectionBackgrounds as SectionBgValues } from '@/app/lib/section-background';
import { THEME_SHADE_LAYERS } from './hero-overlay';
import { SectionLayoutProvider } from './section-layout';
import SectionArrange from './SectionArrange';
import type { SectionLayout } from '@/app/lib/section-layout';
import { fontFrom, googleFontsHref, textLookCss, textSizeFrom } from './text-look';

interface ThemeRendererProps extends ThemeProps {
  themeSlug?: string;
  // Only guests on the guest list can RSVP (the form says so).
  rsvpGuestListOnly?: boolean;
  // The meals guests choose from on the RSVP, or null when the host doesn't ask.
  rsvpMeals?: string[] | null;
  // Ask attending guests for a song (app/lib/rsvp-song.ts).
  rsvpAskSong?: boolean;
  // One person per reply, and the host's accept / decline wording (app/lib/rsvp-form-options.ts).
  rsvpForm?: RsvpFormOptions;
  // Guests can leave a message on the live wall (Live Party, app/lib/guest-messages.ts).
  guestMessagesOn?: boolean;
  // The page's own section backgrounds (app/lib/section-background.ts).
  sectionBackgrounds?: SectionBgValues;
  // The owner's colour for the story text (#rrggbb); unset = the theme's.
  storyTextColor?: string;
  // The owner's size (%) and font for the story text, as stored (text-look.ts).
  storyTextSize?: string;
  storyTextFont?: string;
  // The fonts the owner picked anywhere on the page, loaded from Google Fonts.
  fontKeys?: string[];
  // The owner switched off the theme's own shading over the banner photo.
  themeShadeOff?: boolean;
  // The owner's section order and hidden sections (app/lib/section-layout.ts).
  sectionLayout?: SectionLayout;
}

export default function ThemeRenderer({ themeSlug, rsvpGuestListOnly = false, rsvpMeals = null, rsvpAskSong = false, rsvpForm, guestMessagesOn = false, sectionBackgrounds, storyTextColor, storyTextSize, storyTextFont, fontKeys, themeShadeOff = false, sectionLayout, ...props }: ThemeRendererProps) {
  const { Page } = getTheme(themeSlug);
  const hasBackgrounds = !!sectionBackgrounds && Object.keys(sectionBackgrounds).length > 0;
  // On the guests' page the backgrounds go on as the page is read (before
  // it's first painted), not after it loads; the editor does it in React.
  const early = hasBackgrounds && !props.sectionTextPageId;
  const fontsHref = googleFontsHref(fontKeys ?? []);
  // The story text's colour, size and font: every theme marks its story
  // paragraph (the editor styles its own).
  const storyCss = props.sectionTextPageId ? '' : textLookCss(
    storyTextColor && /^#[0-9a-f]{6}$/i.test(storyTextColor) ? storyTextColor : undefined,
    textSizeFrom(storyTextSize),
    fontFrom(storyTextFont),
  );
  return (
    <LiveOptionsProvider messagesOn={guestMessagesOn} language={props.language || 'en'}>
    <RsvpOptionsProvider guestListOnly={rsvpGuestListOnly} meals={rsvpMeals} giftExchange={!!props.giftExchange && !props.giftExchange.drawn} askSong={rsvpAskSong} form={rsvpForm}
      ownPage={!props.isPaid && !props.sectionTextPageId && props.userPageId ? ownPageLinks(themeSlug, props.language) : null}>
      {fontsHref && <link rel="stylesheet" href={fontsHref} />}
      {/* The theme's own banner shading, while the owner has it off (the editor's switch flips the attribute live). */}
      <style>{`[data-mg-theme][data-theme-shade="off"] :is(${THEME_SHADE_LAYERS.join(',')}){display:none!important}`}</style>
      {storyCss && <style>{`[data-mg-theme] [data-story-text]{${storyCss}}`}</style>}
      {/* Filled by the early script below; emptied once SectionBackgrounds has taken over. */}
      {early && <style id={EARLY_STYLE_ID} dangerouslySetInnerHTML={{ __html: '' }} suppressHydrationWarning />}
      {/* The theme is the first element in here: the script and SectionBackgrounds find it from their place, right after. */}
      {/* lang: the page's own language (the site's <html> says English), for screen readers and search engines. */}
      <SectionLayoutProvider order={sectionLayout?.order ?? []} hidden={sectionLayout?.hidden ?? []} pageId={props.sectionTextPageId}>
        <div data-mg-theme data-theme-shade={themeShadeOff ? 'off' : undefined} lang={props.language || 'en'} style={{ display: 'contents' }}>
          <Page {...props} storyShown={sectionLayout ? !!props.sectionTextPageId || !sectionLayout.hidden.includes('story') : undefined} />
        </div>
        {/* The editor's ↑ / ↓ and hide buttons on each section. */}
        {props.sectionTextPageId && <SectionArrange />}
      </SectionLayoutProvider>
      {early && <script dangerouslySetInnerHTML={{ __html: sectionBackgroundsScript(sectionBackgrounds!) }} />}
      {/* "Happening now" on the program, on the event day (Live Party; guests' page only). */}
      {!props.sectionTextPageId && props.isPaid && props.eventProgram && props.eventProgram.length > 0 && (
        <HappeningNow items={props.eventProgram} language={props.language || 'en'} />
      )}
      {/* Section backgrounds: applied when the page has any; in the editor, also the "Change background" buttons. */}
      {(props.sectionTextPageId || hasBackgrounds) && (
        <SectionBackgrounds values={sectionBackgrounds} pageId={props.sectionTextPageId} />
      )}
    </RsvpOptionsProvider>
    </LiveOptionsProvider>
  );
}

const CHRISTMAS_THEMES = new Set(['christmas-party', 'white-christmas', 'merry', 'gnomes']);

// "Make your own" after a guest's RSVP or Secret Santa sign-up, on free pages
// only (Live Party pages never promote MyGala to their guests): MyGala's
// sign-up, starting from the same kind of event, in the page's language.
// Tagged so Analytics shows the sign-ups that came from guests.
function ownPageLinks(themeSlug: string | undefined, language: string | undefined): OwnPageLinks {
  const category = getTheme(themeSlug).category;
  const occasion = themeSlug && CHRISTMAS_THEMES.has(themeSlug) ? 'christmas' : category === 'wedding' ? 'wedding' : 'celebration';
  const lang = language === 'fr' || language === 'es' ? language : null;
  const link = (start: string, source: string, extra: Record<string, string> = {}) => {
    const q = new URLSearchParams({ start, ...extra, ...(lang ? { lang } : {}), utm_source: source, utm_medium: 'referral', utm_campaign: 'make_your_own' });
    return `${siteUrl()}/register?${q}`;
  };
  return { rsvp: link('website', 'guest_rsvp', { occasion }), santa: link('secret-santa', 'guest_santa') };
}
