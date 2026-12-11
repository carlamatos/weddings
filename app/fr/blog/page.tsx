import Link from 'next/link';
import type { Metadata } from 'next';
import { BLOG_BY_LANG, BLOG_INDEX_UI, BLOG_UI, formatPostDateIn, translatedPostPath } from '@/app/lib/marketing/blog-i18n';
import { blogJsonLd, breadcrumbJsonLd, marketingMetadata } from '@/app/lib/marketing/seo';
import { appHref } from '@/app/lib/app-url';
import { JsonLd } from '@/app/ui/marketing/json-ld';
import { Breadcrumbs } from '@/app/ui/marketing/breadcrumbs';
import { previewImage } from '@/app/ui/themes/preview-image';
import { BlogList, type BlogListCard } from '@/app/ui/marketing/blog-list';
import FrenchShell from '@/app/ui/marketing/fr/french-shell';

// /fr/blog: the blog's articles, translated (app/lib/marketing/blog-fr.ts).

const PATH = '/fr/blog';
const W = BLOG_INDEX_UI.fr;
const UI = BLOG_UI.fr;

export function generateMetadata(): Metadata {
  const meta = marketingMetadata(W.seo, PATH);
  return {
    ...meta,
    alternates: { ...meta.alternates, languages: { 'en-CA': '/blog', es: '/es/blog', 'fr-CA': '/fr/blog' } },
    openGraph: { ...meta.openGraph, locale: 'fr_CA', alternateLocale: ['en_CA'] },
  };
}

export default function TranslatedBlog() {
  const posts = BLOG_BY_LANG.fr;
  const cards: BlogListCard[] = posts.map((p, i) => ({
    href: translatedPostPath('fr', p),
    img: previewImage(p.cardImage, '(max-width: 760px) 100vw, 360px', { eager: i < 3 }),
    meta: `${p.eyebrow} · ${formatPostDateIn('fr', p.published)}`,
    title: p.title,
    summary: p.summary,
    search: [p.title, p.summary, p.eyebrow, ...(p.seo.keywords ?? [])].join(' '),
  }));
  return (
    <FrenchShell english="/blog">
      <JsonLd data={{ ...blogJsonLd(W.seo, PATH, posts.map((p) => ({ title: p.title, path: translatedPostPath('fr', p), published: p.published, image: p.cardImage }))), inLanguage: 'fr' }} />
      <JsonLd data={breadcrumbJsonLd([{ name: UI.home, path: UI.homePath }, { name: UI.blog, path: PATH }])} />
      <header className="mk-hero">
        <div className="wrap">
          <Breadcrumbs crumbs={[{ name: UI.home, path: UI.homePath }, { name: UI.blog, path: PATH }]} />
          <p className="eyebrow">{W.eyebrow}</p>
          <h1 className="mk-h1">{W.title}</h1>
          <p className="mk-lead">{W.lead}</p>
        </div>
      </header>
      <div className="wrap">
        <section className="mk-related" style={{ paddingTop: 48 }}>
          <BlogList cards={cards} lang="fr" readLabel={W.read} />
        </section>
      </div>
      <div className="final-cta">
        <h2 className="section-title">{W.ctaTitle}</h2>
        <p className="hero-sub">{W.ctaText}</p>
        <div className="mk-cta-row">
          <Link href={appHref(UI.register)} className="btn-primary" data-cta="fr-blog-index">{UI.signup}</Link>
        </div>
      </div>
    </FrenchShell>
  );
}
