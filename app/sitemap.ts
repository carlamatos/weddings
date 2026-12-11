import type { MetadataRoute } from 'next';
import { siteUrl } from '@/app/lib/site-url';
import { FEATURES } from '@/app/lib/marketing/features';
import { EVENT_TYPES } from '@/app/lib/marketing/events';
import { LANDING_PAGES } from '@/app/lib/marketing/landing';
import { INVITATION_LANDING_PAGES } from '@/app/lib/marketing/invitation-landing';
import { BLOG_POSTS, postPath } from '@/app/lib/marketing/blog';
import { BLOG_BY_LANG, translatedPostPath } from '@/app/lib/marketing/blog-i18n';
import { themeRegistry } from '@/app/ui/themes/registry';
import { ES_PAGES } from '@/app/lib/marketing/es';
import { ALL_EVENT_PAGES_I18N } from '@/app/lib/marketing/event-pages-i18n';
import { HELP_GUIDES } from '@/app/lib/marketing/help';

// The sitemap is generated once per deploy, and every listed page is
// built from the code being deployed — so the deploy time is an honest
// last-modified date for them. Blog articles use their publish date.
const DEPLOYED_AT = new Date();

// Public marketing pages only. Hosts' event pages are not listed — they are
// shared by link, not promoted.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const entry = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly', lastModified = DEPLOYED_AT) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    entry('/', 1, 'weekly'),
    entry('/features', 0.9),
    entry('/events', 0.9),
    entry('/pricing', 0.9),
    entry('/live-party', 0.9),
    ...FEATURES.map((f) => entry(`/features/${f.slug}`, 0.8)),
    ...EVENT_TYPES.map((e) => entry(`/events/${e.slug}`, 0.8)),
    entry('/event-website-builder-canada', 0.8),
    ...LANDING_PAGES.map((p) => entry(`/events/${p.slug}/start`, 0.8)),
    entry('/fr', 0.9),
    entry('/fr/mariage', 0.8),
    ...ALL_EVENT_PAGES_I18N.map(({ page }) => entry(page.path, 0.7)),
    ...Object.values(ES_PAGES).map((p) => entry(p.path, p.path === '/es' ? 0.9 : 0.8)),
    // (The Spanish New Year's page is also in ES_PAGES: listed once.)
    ...Object.values(INVITATION_LANDING_PAGES).filter((p) => !Object.values(ES_PAGES).some((e) => e.path === p.path)).map((p) => entry(p.path, 0.9)),
    entry('/design-your-invitation', 0.8),
    entry('/design-your-christmas-invitation', 0.8),
    entry('/design-your-wedding-invitation', 0.8),
    entry('/design-your-party-invitation', 0.8),
    entry('/tools', 0.8),
    entry('/faq', 0.7),
    entry('/help', 0.7),
    ...HELP_GUIDES.map((g) => entry(`/help/${g.slug}`, 0.5)),
    // Articles carry their publish date; the blog index changes when the newest one is published.
    entry('/blog', 0.6, 'weekly', new Date(Math.max(...BLOG_POSTS.map((p) => Date.parse(p.published))))),
    ...BLOG_POSTS.map((p) => entry(postPath(p), 0.6, 'monthly', new Date(p.published))),
    // The blog in Spanish and French (app/lib/marketing/blog-i18n.ts).
    ...(['es', 'fr'] as const).flatMap((lang) => [
      entry(`/${lang}/blog`, 0.5, 'weekly', new Date(Math.max(...BLOG_BY_LANG[lang].map((p) => Date.parse(p.published))))),
      ...BLOG_BY_LANG[lang].map((p) => entry(translatedPostPath(lang, p), 0.5, 'monthly', new Date(p.published))),
    ]),
    ...Object.keys(themeRegistry).map((slug) => entry(`/themes/${slug}`, 0.5)),
    entry('/about', 0.5),
    entry('/contact', 0.4),
    entry('/privacy', 0.2, 'yearly'),
    entry('/terms', 0.2, 'yearly'),
    entry('/company', 0.2, 'yearly'),
    entry('/open-source', 0.1, 'yearly'),
  ];
}
