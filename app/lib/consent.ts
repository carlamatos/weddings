import { RESERVED_SLUGS } from './reserved-slugs';

// Cookie consent for Google's tags (Tag Manager: Analytics, Google Ads, and
// the Pinterest tag inside the container). MyGala's own cookies (sign-in,
// language, a page's password, the staging preview, the short sign-up and
// page-made notes for Google Ads) are needed for the site to work and don't
// ask. Shared by app/ui/root-document.tsx (consent defaults, then Tag
// Manager) and app/ui/cookie-banner.tsx.
//
// Google Consent Mode v2: in Quebec (Law 25), the EU/EEA, the UK and
// Switzerland, analytics and advertising storage stay off until the visitor
// agrees; elsewhere they're on until the visitor turns them off (Reject
// optional, or a switch in Customize). Google applies the region rule from
// the visitor's location; the banner asks /api/consent-region for the same
// answer, so its switches show what's really on. With storage off, Google's
// tags only send cookieless signals, from which Google estimates conversions.
//
// Guests' pages (hosts' event pages, /i/ invitation links and hosts' own
// domains) load no Google tags and show no banner: guests didn't sign up for
// MyGala, and MyGala's own visit counts there use no cookies. Nor does the
// admin area: its visits aren't MyGala's audience, and its addresses can
// hold hosts' details (a search for an email).

export const CONSENT_COOKIE = 'mg_consent';
// The visitor's choice, per kind of optional cookie: analytics (Google
// Analytics) and advertising (Google Ads, the Pinterest tag). Saved as
// "a1-d0" (analytics on, advertising off); the first version saved "all" or
// "none", still read.
export type ConsentChoice = { analytics: boolean; ads: boolean };
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 365; // a year
export const CONSENT_SETTINGS_EVENT = 'mygala:cookie-settings';

// ISO 3166 codes where optional cookies wait for the visitor's yes.
export const OPT_IN_REGIONS = [
  // EU
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  // EEA, UK, Switzerland, Quebec
  'IS', 'LI', 'NO', 'GB', 'CH', 'CA-QC',
];

// country: two letters; region: the province or state (Vercel's "QC").
export function isOptInRegion(country: string, region: string): boolean {
  const c = country.toUpperCase();
  return OPT_IN_REGIONS.includes(c) || OPT_IN_REGIONS.includes(`${c}-${region.toUpperCase()}`);
}

// The first part of every MyGala page's address (the rest are hosts' pages),
// except /i/, the invitation links, which guests open.
const SITE_SECTIONS = [...RESERVED_SLUGS].filter((s) => s !== 'i');
// MyGala's own sections that load no Google tags either.
const NO_TAG_SECTIONS = ['admin'];

// MyGala's own hostnames; any other is a host's custom domain.
const OWN_HOST = /(^|\.)mygala\.ca$|^localhost$|^127\.0\.0\.1$|\.vercel\.app$/;

export function isGuestPath(hostname: string, pathname: string): boolean {
  if (!OWN_HOST.test(hostname)) return true;
  const first = (pathname.split('/')[1] ?? '').toLowerCase();
  return first !== '' && !SITE_SECTIONS.includes(first);
}

// No Google tags and no banner: guests' pages and the admin area.
export function isTagFreePath(hostname: string, pathname: string): boolean {
  const first = (pathname.split('/')[1] ?? '').toLowerCase();
  return isGuestPath(hostname, pathname) || (OWN_HOST.test(hostname) && NO_TAG_SECTIONS.includes(first));
}

// The script that runs first on every page (before React): the consent
// defaults and the visitor's saved choice, then, unless this is a guest's
// page, Tag Manager once the browser is idle. gtmId null: nothing loads (not
// the live site), but gtag() still queues, for the conversion events.
export function tagsBootScript(gtmId: string | null, adsId: string): string {
  const denied = "{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'}";
  const granted = "{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'}";
  return `(function(){
window.dataLayer=window.dataLayer||[];
window.gtag=function(){dataLayer.push(arguments);};
var D=${denied},G=${granted};
gtag('consent','default',Object.assign({wait_for_update:500,region:${JSON.stringify(OPT_IN_REGIONS)}},D));
gtag('consent','default',G);
var m=document.cookie.match(/(?:^|; )${CONSENT_COOKIE}=([a-z0-9-]+)/);
if(m){var v=m[1],a=v==='all'||/a1/.test(v),d=v==='all'||/d1/.test(v);
gtag('consent','update',{analytics_storage:a?'granted':'denied',ad_storage:d?'granted':'denied',ad_user_data:d?'granted':'denied',ad_personalization:d?'granted':'denied'});}
gtag('set','ads_data_redaction',true);
var h=location.hostname,f=(location.pathname.split('/')[1]||'').toLowerCase();
var own=${OWN_HOST.toString()}.test(h);
var guest=!own||(f!==''&&${JSON.stringify(SITE_SECTIONS)}.indexOf(f)<0);
window.__mgGuestPage=guest;
if(guest||${JSON.stringify(NO_TAG_SECTIONS)}.indexOf(f)>=0||!${JSON.stringify(gtmId)})return;
dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
gtag('js',new Date());
gtag('config',${JSON.stringify(adsId)});
var load=function(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+${JSON.stringify(gtmId)};document.head.appendChild(s);};
if(document.readyState==='complete'){('requestIdleCallback' in window)?requestIdleCallback(load):setTimeout(load,1);}
else addEventListener('load',function(){('requestIdleCallback' in window)?requestIdleCallback(load):setTimeout(load,1);});
})();`;
}

// Saves the visitor's choice (for www.mygala.ca and app.mygala.ca alike)
// and tells Google's tags.
export function saveConsent(choice: ConsentChoice) {
  const host = window.location.hostname;
  const domain = /(^|\.)mygala\.ca$/.test(host) ? '; domain=.mygala.ca' : '';
  const value = `a${choice.analytics ? 1 : 0}-d${choice.ads ? 1 : 0}`;
  document.cookie = `${CONSENT_COOKIE}=${value}; path=/; max-age=${CONSENT_MAX_AGE}; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}${domain}`;
  const a = choice.analytics ? 'granted' : 'denied';
  const d = choice.ads ? 'granted' : 'denied';
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.('consent', 'update', { analytics_storage: a, ad_storage: d, ad_user_data: d, ad_personalization: d });
}

export function savedConsent(): ConsentChoice | null {
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([a-z0-9-]+)`));
  if (!m) return null;
  const v = m[1];
  if (v === 'all') return { analytics: true, ads: true };
  if (v === 'none') return { analytics: false, ads: false };
  return { analytics: /a1/.test(v), ads: /d1/.test(v) };
}
