import Link from 'next/link';
import type { Metadata } from 'next';
import { appHref } from '@/app/lib/app-url';
import { ES_REGISTER } from '@/app/lib/marketing/es';
import { FR_REGISTER } from '@/app/lib/marketing/fr';
import { EVENT_PAGES_I18N, translationsOf, type EventPageLang, type TranslatedEventPage } from '@/app/lib/marketing/event-pages-i18n';
import { breadcrumbJsonLd, faqPageJsonLd, marketingMetadata, webPageJsonLd } from '@/app/lib/marketing/seo';
import { THEME_CARDS } from '@/app/lib/marketing/theme-cards';
import { Breadcrumbs } from '@/app/ui/marketing/breadcrumbs';
import { FaqList } from '@/app/ui/marketing/faq-list';
import { JsonLd } from '@/app/ui/marketing/json-ld';
import { Rich } from '@/app/ui/marketing/rich';
import { ThemeGrid } from '@/app/ui/marketing/theme-grid';
import SpanishShell from '@/app/ui/marketing/es/spanish-shell';
import FrenchShell from '@/app/ui/marketing/fr/french-shell';

// An event landing page in Spanish or French (app/lib/marketing/event-pages-i18n.ts):
// the same layout as the English event pages (app/ui/marketing/event-type-view.tsx).

const UI = {
  es: {
    home: 'Inicio', homePath: '/es', register: ES_REGISTER, liveParty: '/es/live-party', locale: 'es_419', hreflang: 'es',
    create: 'Crea tu página gratis', seeTemplates: 'Ver los temas', perfectFor: 'Ideal para',
    templates: 'Temas', templatesSub: 'Abre cualquier tema para ver una página de ejemplo completa. Todos los temas traen todas las funciones, y puedes cambiarlo cuando quieras.',
    how: 'Cómo crear tu página', steps: [
      ['Crea tu cuenta gratis', 'Con tu correo, Google, Apple o Facebook. No te pedimos tarjeta.'],
      ['Elige un tema', 'Uno de los temas de arriba, o cualquier otro.'],
      ['Agrega tus detalles', 'La fecha, el lugar, tu mensaje, una foto de portada y el programa.'],
      ['Comparte un solo enlace', 'Envía tu invitación por WhatsApp, mensaje o correo, y mira llegar las confirmaciones.'],
    ],
    nowFree: 'Crea tu página ahora', itsFree: 'es gratis.', faq: 'Preguntas frecuentes', more: 'Más páginas en español', pricing: 'Ver Live Party',
  },
  fr: {
    home: 'Accueil', homePath: '/fr', register: FR_REGISTER, liveParty: '/live-party', locale: 'fr_CA', hreflang: 'fr-CA',
    create: 'Créer ma page gratuitement', seeTemplates: 'Voir les thèmes', perfectFor: 'Idéal pour',
    templates: 'Thèmes', templatesSub: 'Ouvrez un thème pour voir une page d’exemple complète. Tous les thèmes incluent toutes les fonctions, et vous pouvez en changer quand vous voulez.',
    how: 'Comment créer votre page', steps: [
      ['Inscrivez-vous gratuitement', 'Avec votre courriel, Google, Apple ou Facebook. Aucune carte demandée.'],
      ['Choisissez un thème', 'Un des thèmes ci-dessus, ou n’importe quel autre.'],
      ['Ajoutez vos détails', 'La date, le lieu, votre message, une photo de couverture et l’horaire.'],
      ['Partagez un seul lien', 'Envoyez votre invitation par WhatsApp, texto ou courriel, et regardez les réponses arriver.'],
    ],
    nowFree: 'Créez votre page maintenant', itsFree: 'c’est gratuit.', faq: 'Questions fréquentes', more: 'Autres pages en français', pricing: 'Voir Live Party',
  },
} as const;

export function translatedEventMetadata(lang: EventPageLang, key: string): Metadata {
  const page = EVENT_PAGES_I18N[lang][key];
  const meta = marketingMetadata(page.seo, page.path);
  const t = translationsOf(page.english);
  return {
    ...meta,
    alternates: { ...meta.alternates, languages: { 'en-CA': page.english, ...(t.es ? { es: t.es } : {}), ...(t.fr ? { 'fr-CA': t.fr } : {}) } },
    openGraph: { ...meta.openGraph, locale: UI[lang].locale, alternateLocale: ['en_CA'] },
  };
}

export function TranslatedEventPageView({ lang, pageKey }: { lang: EventPageLang; pageKey: string }) {
  const page: TranslatedEventPage = EVENT_PAGES_I18N[lang][pageKey];
  const w = UI[lang];
  const Shell = lang === 'es' ? SpanishShell : FrenchShell;
  const crumbs = [{ name: w.home, path: w.homePath }, { name: page.label, path: page.path }];
  const themes = page.themes
    .map(({ slug, desc }) => { const t = THEME_CARDS.find((c) => c.slug === slug); return t ? { ...t, desc } : null; })
    .filter((t): t is NonNullable<typeof t> => !!t);
  const others = Object.entries(EVENT_PAGES_I18N[lang]).filter(([k]) => k !== pageKey).map(([, p]) => p);
  const register = { href: appHref(w.register), 'data-cta': `${lang}-event-${pageKey}` };

  return (
    <Shell english={page.english}>
      <JsonLd data={webPageJsonLd(page.seo, page.path, lang)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqPageJsonLd(page.faqs)} />

      <header className="mk-hero">
        <div className="wrap">
          <Breadcrumbs crumbs={crumbs} />
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className="mk-h1">{page.h1}</h1>
          <p className="mk-lead">{page.lead}</p>
          <div className="mk-cta-row">
            <Link {...register} className="btn-primary">{w.create}</Link>
            <a href="#temas" className="btn-secondary">{w.seeTemplates}</a>
          </div>
          <ul className="mk-chips" aria-label={w.perfectFor}>
            {page.occasions.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>
      </header>

      <div className="wrap">
        <section className="mk-templates" id="temas">
          <h2 className="mk-h2">{w.templates}</h2>
          <p className="mk-sub">{w.templatesSub}</p>
          <ThemeGrid themes={themes} />
        </section>

        <div className="mk-body">
          {page.blocks.map((b) => (
            <section className="mk-block" key={b.heading}>
              <h2 className="mk-h2">{b.heading}</h2>
              {b.paragraphs?.map((p) => <p key={p}><Rich text={p} liveParty={w.liveParty} /></p>)}
              {b.bullets && (
                <ul className="mk-list">
                  {b.bullets.map((li) => <li key={li}><Rich text={li} liveParty={w.liveParty} /></li>)}
                </ul>
              )}
            </section>
          ))}

          <section className="mk-block">
            <h2 className="mk-h2">{w.how}</h2>
            <ol className="mk-steps">
              {w.steps.map(([title, text], i) => (
                <li key={title}>
                  <span className="mk-step-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="mk-step-title">{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mk-note"><Link {...register}>{w.nowFree}</Link>: {w.itsFree}</p>
          </section>

          <section className="mk-block" id="preguntas">
            <h2 className="mk-h2">{w.faq}</h2>
            <FaqList faqs={page.faqs} liveParty={w.liveParty} />
          </section>

          <section className="mk-block">
            <h2 className="mk-h2">{w.more}</h2>
            <ul className="mk-list">
              {others.map((p) => <li key={p.path}><Link href={p.path}>{p.seo.title}</Link></li>)}
            </ul>
          </section>
        </div>
      </div>

      <div className="final-cta">
        <h2 className="section-title">{page.cta.title}</h2>
        <p className="hero-sub">{page.cta.text}</p>
        <div className="mk-cta-row">
          <Link {...register} className="btn-primary">{w.create}</Link>
          <Link href={w.liveParty} className="mk-btn-ghost">{w.pricing}</Link>
        </div>
      </div>
    </Shell>
  );
}
