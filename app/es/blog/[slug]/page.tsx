import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BLOG_BY_LANG, getTranslatedPost } from '@/app/lib/marketing/blog-i18n';
import { ArticlePage, translatedArticleMetadata } from '@/app/ui/marketing/article-page';

// /es/blog/<slug>: an article of the blog, translated (app/lib/marketing/blog-es.ts).

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_BY_LANG.es.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getTranslatedPost('es', (await params).slug);
  return post ? translatedArticleMetadata('es', post) : {};
}

export default async function TranslatedPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getTranslatedPost('es', (await params).slug);
  if (!post) notFound();
  return <ArticlePage post={post} lang="es" />;
}
