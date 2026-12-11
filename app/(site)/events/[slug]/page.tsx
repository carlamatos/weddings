import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { EVENT_TYPES, getEventType } from '@/app/lib/marketing/events';
import { marketingMetadata } from '@/app/lib/marketing/seo';
import { EventTypeView } from '@/app/ui/marketing/event-type-view';
import { translationsOf } from '@/app/lib/marketing/event-pages-i18n';

export const dynamicParams = false;

export function generateStaticParams() {
  return EVENT_TYPES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const type = getEventType((await params).slug);
  if (!type) return {};
  const path = `/events/${type.slug}`;
  const meta = marketingMetadata(type.seo, path);
  const t = translationsOf(path);
  if (!t.es && !t.fr) return meta;
  return { ...meta, alternates: { ...meta.alternates, languages: { 'en-CA': path, ...(t.es ? { es: t.es } : {}), ...(t.fr ? { 'fr-CA': t.fr } : {}) } } };
}

export default async function EventTypePage({ params }: { params: Promise<{ slug: string }> }) {
  const type = getEventType((await params).slug);
  if (!type) notFound();
  const parent = type.parent ? getEventType(type.parent) : undefined;
  const path = `/events/${type.slug}`;
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Events', path: '/events' },
    ...(parent ? [{ name: parent.name, path: `/events/${parent.slug}` }] : []),
    { name: type.name, path },
  ];
  return <EventTypeView type={type} path={path} crumbs={crumbs} />;
}
