import Link from 'next/link';
import { appHref } from '@/app/lib/app-url';
import { EVENT_TYPES, type EventType } from '@/app/lib/marketing/events';
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from '@/app/lib/marketing/seo';
import { THEME_CARDS, themeCardsFor } from '@/app/lib/marketing/theme-cards';
import MarketingShell from '@/app/ui/marketing/marketing-shell';
import { Breadcrumbs } from '@/app/ui/marketing/breadcrumbs';
import { Blocks, FeatureCards, FinalCta } from '@/app/ui/marketing/content-blocks';
import { FaqList } from '@/app/ui/marketing/faq-list';
import { FreeToolsStrip } from '@/app/ui/marketing/free-tools-strip';
import { JsonLd } from '@/app/ui/marketing/json-ld';
import { ThemeGrid } from '@/app/ui/marketing/theme-grid';

// An event type page (/events/<slug>, and pages like /event-website-builder-canada
// that use the same layout). `themes` picks and orders the templates shown;
// otherwise every template in the type's category.
export function EventTypeView({ type, path, crumbs }: { type: EventType; path: string; crumbs: { name: string; path: string }[] }) {
  const themes = type.themes
    ? type.themes.map((slug) => THEME_CARDS.find((t) => t.slug === slug)).filter((t): t is (typeof THEME_CARDS)[number] => !!t)
    : themeCardsFor(type.category);
  // Narrower pages under this one (e.g. Birthdays under Celebrations), then any extra links.
  const related = [
    ...EVENT_TYPES.filter((c) => c.parent === type.slug).map((c) => ({ path: `/events/${c.slug}`, label: c.seo.title, text: c.seo.description })),
    ...(type.seeAlso ?? []),
  ];

  return (
    <MarketingShell>
      <JsonLd data={webPageJsonLd(type.seo, path)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqPageJsonLd(type.faqs)} />

      <header className="mk-hero">
        <div className="wrap">
          <Breadcrumbs crumbs={crumbs} />
          <p className="eyebrow">{type.eyebrow}</p>
          <h1 className="mk-h1">{type.h1}</h1>
          <p className="mk-lead">{type.lead}</p>
          <div className="mk-cta-row">
            <Link href={appHref('/register')} className="btn-primary">Create your free event page</Link>
            <a href="#templates" className="btn-secondary">See the templates</a>
          </div>
          <ul className="mk-chips" aria-label="Perfect for">
            {type.occasions.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>
      </header>

      <div className="wrap">
        <section className="mk-templates" id="templates">
          <h2 className="mk-h2">{type.templatesTitle ?? `${type.name} templates`}</h2>
          <p className="mk-sub">Open any template for a full live preview. Every template includes every feature, and you can switch at any time.</p>
          <ThemeGrid themes={themes} />
        </section>

        <div className="mk-body">
          <Blocks blocks={type.blocks} />

          {related.length > 0 && (
            <section className="mk-block">
              <h2 className="mk-h2">More pages like this</h2>
              <ul className="mk-list">
                {related.map((l) => <li key={l.path}><Link href={l.path}>{l.label}</Link>{l.text ? ` — ${l.text}` : ''}</li>)}
              </ul>
            </section>
          )}

          <section className="mk-block">
            <h2 className="mk-h2">How to create your page</h2>
            <ol className="mk-steps">
              {[
                ['Sign up free', 'Create your account with your email, Google, Apple or Facebook.'],
                ['Pick a template', `Choose one of the templates above — or any other theme.`],
                ['Add your details', 'Fill in the date, venue and description, upload a banner, and add your schedule.'],
                ['Share one link', 'Send your page link by text, email or social media, and watch the RSVPs come in.'],
              ].map(([title, text], i) => (
                <li key={title}>
                  <span className="mk-step-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="mk-step-title">{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mk-note"><Link href={appHref('/register')}>Create your page now</Link> — it’s free.</p>
          </section>

          <section className="mk-block" id="faq">
            <h2 className="mk-h2">Frequently asked questions</h2>
            <FaqList faqs={type.faqs} />
            <p className="mk-note">More questions? Read the <Link href="/faq">MyGala FAQ</Link>.</p>
          </section>
        </div>

        <section className="mk-related">
          <h2 className="mk-h2">{type.featuresTitle ?? `Features ${type.name.toLowerCase()} hosts love`}</h2>
          <FeatureCards slugs={type.featureSlugs} />
        </section>
      </div>

      {(type.slug === 'weddings' || type.parent === 'weddings') && (
        <FreeToolsStrip eyebrow="Free wedding tools" title="Plan it with our free tools" sub="Set your budget, see how many guests will come, pick your RSVP deadline and find your colours." />
      )}

      <FinalCta title={type.cta.title} text={type.cta.text} />
    </MarketingShell>
  );
}
