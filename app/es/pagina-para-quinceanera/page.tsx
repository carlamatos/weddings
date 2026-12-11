import { themePageSrc } from '@/app/lib/theme-page-src';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ES_PAGES, ES_QUINCEANERA, esMetadata } from '@/app/lib/marketing/es';
import { breadcrumbJsonLd, faqPageJsonLd, webPageJsonLd } from '@/app/lib/marketing/seo';
import { JsonLd } from '@/app/ui/marketing/json-ld';
import SpanishShell from '@/app/ui/marketing/es/spanish-shell';
import { EsBreadcrumbs, EsFaq, EsFinalCta, EsThemeCards, registerHref } from '@/app/ui/marketing/es/es-blocks';

// /es/pagina-para-quinceanera: a page only for quinceañeras (the English
// one is /events/quinceaneras; birthdays and baby showers are on
// /es/cumpleanos-y-quinceaneras).
const PATH = ES_PAGES.quinceanera.path;
const D = ES_QUINCEANERA;

export function generateMetadata(): Metadata {
  return esMetadata(D.seo, PATH);
}

export default function QuinceaneraPage() {
  return (
    <SpanishShell english="/events/quinceaneras">
      <JsonLd data={webPageJsonLd(D.seo, PATH, 'es')} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Inicio', path: '/es' }, { name: ES_PAGES.quinceanera.label, path: PATH }])} />
      <JsonLd data={faqPageJsonLd(D.faqs)} />

      <header className="mk-hero">
        <div className="wrap es-split">
          <div>
            <EsBreadcrumbs current={ES_PAGES.quinceanera.label} />
            <p className="eyebrow">Página para quinceañera</p>
            <h1 className="mk-h1">La página de tus XV años, para toda la familia.</h1>
            <p className="mk-lead">
              La misa, la recepción, el vals y el baile sorpresa en un solo enlace. Tus invitados confirman con un toque, ven el
              mapa y el programa, y el día de la fiesta comparten sus fotos. Gratis para empezar, y en español.
            </p>
            <div className="mk-cta-row mk-cta-row--hero">
              <Link {...registerHref('quinceanera-hero')} className="btn-primary">Crea la página de tus XV</Link>
              <Link href="/themes/alegria?lang=es" className="btn-secondary">Ver un ejemplo</Link>
            </div>
          </div>
          <div className="es-phone" aria-hidden="true">
            <div className="es-phone-screen">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={themePageSrc('es/phone/alegria.webp')} alt="" />
            </div>
            <p className="es-phone-tag"><b>Alegría</b>Un tema para quinceañeras</p>
          </div>
        </div>
      </header>

      <div className="wrap">
        <div className="mk-highlights">
          {D.highlights.map((h) => (
            <div className="mk-highlight" key={h.title}>
              <h2 className="mk-highlight-title">{h.title}</h2>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="es-quince" aria-labelledby="es-quinceanera-day">
        <div className="wrap">
          <div className="es-quince-head">
            <div className="reveal">
              <p className="es-quince-script" aria-hidden="true">Mis XV años</p>
              <p className="eyebrow">Gratis en tu página</p>
              <h2 className="section-title" id="es-quinceanera-day">Todo lo que tus invitados necesitan saber.</h2>
              <p className="section-sub">
                Una quinceañera tiene muchos momentos y muchos invitados. Tu página los reúne, y tú ves llegar las
                confirmaciones sin perseguir a nadie por mensaje.
              </p>
            </div>
            <div className="es-phone reveal delay-1" aria-hidden="true">
              <div className="es-phone-screen">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={themePageSrc('es/phone/fun-party.webp')} alt="" style={{ animationDelay: '-6s' }} />
              </div>
              <p className="es-phone-tag"><b>Fun Party</b>Para unos XV que destacan</p>
            </div>
          </div>
          <div className="es-qgrid">
            {D.day.map((q, i) => (
              <div className={`es-qcard reveal${i % 3 ? ` delay-${i % 3}` : ''}`} key={q.title}>
                <p className="es-qnum">0{i + 1}</p>
                <h3>{q.title}</h3>
                <p>{q.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="section" style={{ paddingTop: 72 }}>
          <div className="es-split" style={{ alignItems: 'start' }}>
            <div className="reveal">
              <p className="eyebrow">Para la fiesta</p>
              <h2 className="section-title">Que nadie se quede sin bailar.</h2>
              <p className="section-sub">
                Cada función se vende por separado, desde $5.99, o todas juntas con <Link href="/es/live-party">Live Party</Link>.
                Un solo pago por evento, sin suscripción.
              </p>
            </div>
            <ul className="es-check reveal delay-1" style={{ marginTop: 8 }}>
              {D.party.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="theme-showcase">
        <div className="wrap">
          <div className="section">
            <div className="reveal" style={{ maxWidth: 640, marginBottom: 40 }}>
              <p className="eyebrow">Temas para tus XV</p>
              <h2 className="section-title">Elige el que va contigo.</h2>
              <p className="section-sub">Todos los temas son gratis y traen las mismas funciones. Ábrelos para ver una página de ejemplo completa.</p>
            </div>
            <EsThemeCards themes={D.themes} />
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="section">
          <div className="reveal" style={{ maxWidth: 640, marginBottom: 54 }}>
            <p className="eyebrow">Cómo empezar</p>
            <h2 className="section-title">Tu página, lista hoy mismo.</h2>
          </div>
          <ol className="es-steps reveal">
            <li><h3>Crea tu cuenta gratis</h3><p>Solo necesitas tu correo. No te pedimos tarjeta de crédito.</p></li>
            <li><h3>Elige tu tema</h3><p>Alegría, Fun Party o el que más te guste. Puedes cambiarlo cuando quieras.</p></li>
            <li><h3>Agrega la misa y la fiesta</h3><p>Pon tu página en español, agrega el programa del día, tu mensaje y tu mesa de regalos.</p></li>
            <li><h3>Envía tu invitación</h3><p>Por WhatsApp, mensaje de texto o correo, y mira llegar las confirmaciones.</p></li>
          </ol>
          <p className="es-fine" style={{ textAlign: 'left', margin: '36px 0 0' }}>
            ¿También tienes un cumpleaños o un baby shower? Mira <Link href={ES_PAGES.quince.path}>las páginas para cumpleaños</Link>.
          </p>
        </div>
      </div>

      <div className="wrap">
        <div className="section" style={{ maxWidth: 760, margin: '0 auto', paddingTop: 0 }}>
          <div className="reveal" style={{ marginBottom: 40 }}>
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 className="section-title">Lo que más nos preguntan</h2>
          </div>
          <EsFaq faqs={D.faqs} />
        </div>
      </div>

      <EsFinalCta title="Que tus XV empiecen desde la invitación." text="Crea la página de tu quinceañera gratis y compártela hoy mismo." cta="quinceanera-final" />
    </SpanishShell>
  );
}
