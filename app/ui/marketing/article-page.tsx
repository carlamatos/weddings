import type { Metadata } from 'next';
import Link from 'next/link';
import { getBlogPost, postPath, type BlogPost } from '@/app/lib/marketing/blog';
import { BLOG_UI, formatPostDateIn, translatedPostPath, translationPaths, type BlogLang, type TranslatedPost } from '@/app/lib/marketing/blog-i18n';
import { appHref } from '@/app/lib/app-url';
import { articleMetadata, blogPostingJsonLd, breadcrumbJsonLd, faqPageJsonLd, webApplicationJsonLd } from '@/app/lib/marketing/seo';
import MarketingShell from '@/app/ui/marketing/marketing-shell';
import SpanishShell from '@/app/ui/marketing/es/spanish-shell';
import FrenchShell from '@/app/ui/marketing/fr/french-shell';
import { Breadcrumbs } from '@/app/ui/marketing/breadcrumbs';
import { FeatureCards, FinalCta } from '@/app/ui/marketing/content-blocks';
import { FaqList } from '@/app/ui/marketing/faq-list';
import { JsonLd } from '@/app/ui/marketing/json-ld';
import { ArticleSections } from '@/app/ui/marketing/article-blocks';

// A blog article or guide (app/lib/marketing/blog.ts), at /blog/[slug] or at
// its own path; or the same article in Spanish or French
// (app/lib/marketing/blog-i18n.ts), at /es/blog/[slug] or /fr/blog/[slug].
// Each one names the others as its versions in other languages.

const OG_LOCALE = { en: 'en_CA', es: 'es_419', fr: 'fr_CA' } as const;

function englishPathOf(enSlug: string): string {
  const en = getBlogPost(enSlug) ?? null;
  return en ? postPath(en) : `/blog/${enSlug}`;
}

export function articlePageMetadata(post: BlogPost): Metadata {
  const meta = articleMetadata(post.seo, postPath(post), post.published, { src: post.cardImage, alt: post.cardAlt ?? post.title });
  const other = translationPaths(post.slug);
  if (!other.es && !other.fr) return meta;
  return {
    ...meta,
    alternates: { ...meta.alternates, languages: { 'en-CA': postPath(post), ...(other.es ? { es: other.es } : {}), ...(other.fr ? { 'fr-CA': other.fr } : {}) } },
  };
}

export function translatedArticleMetadata(lang: BlogLang, post: TranslatedPost): Metadata {
  const path = translatedPostPath(lang, post);
  const meta = articleMetadata(post.seo, path, post.published, { src: post.cardImage, alt: post.cardAlt ?? post.title });
  const other = translationPaths(post.en);
  return {
    ...meta,
    alternates: { ...meta.alternates, languages: { 'en-CA': englishPathOf(post.en), ...(other.es ? { es: other.es } : {}), ...(other.fr ? { 'fr-CA': other.fr } : {}) } },
    openGraph: { ...meta.openGraph, locale: OG_LOCALE[lang], alternateLocale: ['en_CA'] },
  };
}

export function ArticlePage({ post, lang = 'en' }: { post: BlogPost | TranslatedPost; lang?: 'en' | BlogLang }) {
  const ui = BLOG_UI[lang];
  const translated = lang !== 'en' ? (post as TranslatedPost) : null;
  const path = translated ? translatedPostPath(lang as BlogLang, translated) : postPath(post as BlogPost);
  const crumbs = [
    { name: ui.home, path: ui.homePath },
    { name: ui.blog, path: ui.blogPath },
    { name: post.eyebrow, path },
  ];

  const body = (
    <>
      <JsonLd data={{ ...blogPostingJsonLd(post.seo, post.title, path, post.published, post.cardImage), inLanguage: lang }} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      {post.faqs && <JsonLd data={faqPageJsonLd(post.faqs)} />}
      {post.app && <JsonLd data={webApplicationJsonLd(post.app, path, post.cardImage)} />}

      <header className="mk-hero">
        <div className="wrap">
          <Breadcrumbs crumbs={crumbs} />
          <p className="eyebrow">{post.eyebrow}</p>
          <h1 className="mk-h1">{post.title}</h1>
          <p className="mk-lead">{post.lead}</p>
          <p className="mk-post-meta">
            <time dateTime={post.published}>{formatPostDateIn(lang, post.published)}</time> · {post.readMinutes} {ui.minRead}
          </p>
        </div>
      </header>

      <div className="wrap">
        <article className="mk-body" lang={lang}>
          <ArticleSections sections={post.sections} lang={lang} />

          {post.faqs && (
            <section className="mk-block" id="faq">
              <h2 className="mk-h2">{ui.faq}</h2>
              <FaqList faqs={post.faqs} />
            </section>
          )}
        </article>

        {/* The feature cards are in English: other languages link to their own pages. */}
        {lang === 'en' && (
          <section className="mk-related">
            <h2 className="mk-h2">{ui.related}</h2>
            <FeatureCards slugs={post.related} />
          </section>
        )}
        {lang === 'es' && (
          <p className="mk-note" style={{ marginTop: 32 }}>
            <Link href="/es/funciones">{ui.related} →</Link> · <Link href="/es/live-party">Live Party →</Link>
          </p>
        )}
      </div>

      {lang === 'en'
        ? <FinalCta title={post.cta.title} text={post.cta.text} />
        : (
          <div className="final-cta">
            <h2 className="section-title">{post.cta.title}</h2>
            <p className="hero-sub">{post.cta.text}</p>
            <div className="mk-cta-row">
              <Link href={appHref(ui.register)} className="btn-primary" data-cta={`${lang}-blog`}>{ui.signup}</Link>
              <Link href={ui.pricing.href} className="mk-btn-ghost">{ui.pricing.label}</Link>
            </div>
          </div>
        )}
    </>
  );

  if (lang === 'es') return <SpanishShell english={englishPathOf(translated!.en)}>{body}</SpanishShell>;
  if (lang === 'fr') return <FrenchShell english={englishPathOf(translated!.en)}>{body}</FrenchShell>;
  return <MarketingShell>{body}</MarketingShell>;
}
