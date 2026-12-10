import type { BlogPost } from './blog';
import { BLOG_ES } from './blog-es';
import { BLOG_FR } from './blog-fr';

// The blog in Spanish (/es/blog) and French (/fr/blog): each article is the
// English one (app/lib/marketing/blog.ts) translated, under its own slug in
// that language, and names the English slug it stands for (`en`), for the
// language links between the three. Same order as the English blog.

export type BlogLang = 'es' | 'fr';
export type TranslatedPost = Omit<BlogPost, 'slug' | 'path'> & { slug: string; en: string };

export const BLOG_BY_LANG: Record<BlogLang, TranslatedPost[]> = { es: BLOG_ES, fr: BLOG_FR };

export const translatedPostPath = (lang: BlogLang, post: Pick<TranslatedPost, 'slug'>) => `/${lang}/blog/${post.slug}`;

export function getTranslatedPost(lang: BlogLang, slug: string): TranslatedPost | undefined {
  return BLOG_BY_LANG[lang].find((p) => p.slug === slug);
}

// The same article in Spanish and French, by its English slug.
export function translationPaths(enSlug: string): Partial<Record<BlogLang, string>> {
  const out: Partial<Record<BlogLang, string>> = {};
  for (const lang of ['es', 'fr'] as const) {
    const post = BLOG_BY_LANG[lang].find((p) => p.en === enSlug);
    if (post) out[lang] = translatedPostPath(lang, post);
  }
  return out;
}

// "15 de octubre de 2026", "15 octobre 2026", "October 15, 2026".
export function formatPostDateIn(lang: 'en' | BlogLang, date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  const locale = lang === 'es' ? 'es-MX' : lang === 'fr' ? 'fr-CA' : 'en-CA';
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

// The words around an article, in each language.
export const BLOG_UI = {
  en: {
    home: 'Home', homePath: '/', blog: 'Blog', blogPath: '/blog', minRead: 'min read', faq: 'Frequently asked questions',
    related: 'MyGala features that help', tryIt: 'Try it free', register: '/register', signup: 'Create your free event page',
    pricing: { href: '/pricing', label: 'See pricing' }, liveParty: '/live-party' as string | false,
  },
  es: {
    home: 'Inicio', homePath: '/es', blog: 'Blog', blogPath: '/es/blog', minRead: 'min de lectura', faq: 'Preguntas frecuentes',
    related: 'Todo lo que hace MyGala', tryIt: 'Pruébalo gratis', register: '/register?lang=es', signup: 'Crea tu página gratis',
    pricing: { href: '/es#precios', label: 'Ver precios' }, liveParty: '/es/live-party' as string | false,
  },
  fr: {
    home: 'Accueil', homePath: '/fr', blog: 'Blogue', blogPath: '/fr/blog', minRead: 'min de lecture', faq: 'Questions fréquentes',
    related: '', tryIt: 'Essayez gratuitement', register: '/register?lang=fr', signup: 'Créer ma page gratuite',
    pricing: { href: '/fr#tarifs', label: 'Voir les tarifs' }, liveParty: '/live-party' as string | false,
  },
} as const;

export const BLOG_INDEX_UI = {
  es: {
    seo: { title: 'Blog: ideas para planear bodas, quinceañeras y fiestas', description: 'Guías prácticas en español para planear tu boda, tus XV años o tu fiesta: listas, presupuestos, invitaciones, confirmaciones y cómo usar MyGala el gran día.' },
    eyebrow: 'Blog', title: 'Ideas para planear bodas y todo tipo de celebraciones',
    lead: 'Guías prácticas para cada paso: desde la lista de pendientes y el presupuesto hasta el plano de mesas, las fotos de tus invitados y la música de la fiesta.',
    read: 'Leer la guía', ctaTitle: 'Planéalo y compártelo en un solo enlace', ctaText: 'Crea tu página de evento gratis, con todos los detalles y las confirmaciones en un solo lugar.',
  },
  fr: {
    seo: { title: 'Blogue : conseils pour planifier un mariage ou une fête', description: 'Des guides pratiques en français pour planifier votre mariage ou votre fête : listes, budget, invitations, réponses des invités et comment utiliser MyGala le jour J.' },
    eyebrow: 'Blogue', title: 'Des conseils pour planifier votre mariage et toutes vos fêtes',
    lead: 'Des guides pratiques pour chaque étape : de la liste de préparatifs et du budget au plan de table, aux photos de vos invités et à la musique de la soirée.',
    read: 'Lire le guide', ctaTitle: 'Planifiez-le, puis partagez-le en un seul lien', ctaText: 'Créez votre page d’événement gratuite, avec tous les détails et les réponses de vos invités au même endroit.',
  },
} as const;
