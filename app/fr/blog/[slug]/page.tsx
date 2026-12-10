import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BLOG_BY_LANG, getTranslatedPost } from '@/app/lib/marketing/blog-i18n';
import { ArticlePage, translatedArticleMetadata } from '@/app/ui/marketing/article-page';

// /fr/blog/<slug>: an article of the blog, translated (app/lib/marketing/blog-fr.ts).

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_BY_LANG.fr.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getTranslatedPost('fr', (await params).slug);
  return post ? translatedArticleMetadata('fr', post) : {};
}

export default async function TranslatedPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getTranslatedPost('fr', (await params).slug);
  if (!post) notFound();
  return <ArticlePage post={post} lang="fr" />;
}
