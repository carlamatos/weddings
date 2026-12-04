import { sql } from '@vercel/postgres';
import type { Metadata } from 'next';
import ReportForm from '@/app/ui/report-form';

// mygala.ca/report?page=<slug>[&from=email]: report an event page or an
// invitation as a scam or abuse (app/api/report-page). Linked under every
// event page and in invitation emails. Not indexed.

export const metadata: Metadata = { title: 'Report a page', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const T = {
  en: { title: 'Report a page', lead: (name: string) => `Tell the MyGala team what’s wrong with “${name}”. We look at every report.`, missing: 'Open this form from the “Report this page” link on the page or in the email. You can also write to info@mygala.ca.' },
  fr: { title: 'Signaler une page', lead: (name: string) => `Dites à l’équipe MyGala ce qui ne va pas avec « ${name} ». Nous examinons chaque signalement.`, missing: 'Ouvrez ce formulaire à partir du lien « Signaler cette page » sur la page ou dans le courriel. Vous pouvez aussi écrire à info@mygala.ca.' },
  es: { title: 'Denunciar una página', lead: (name: string) => `Cuéntale al equipo de MyGala qué tiene de malo «${name}». Revisamos cada denuncia.`, missing: 'Abre este formulario desde el enlace «Denunciar esta página» en la página o en el correo. También puedes escribir a info@mygala.ca.' },
} as const;

export default async function ReportPage({ searchParams }: { searchParams: Promise<{ page?: string; from?: string }> }) {
  const sp = await searchParams;
  const slug = typeof sp.page === 'string' ? sp.page.trim().slice(0, 200) : '';
  const res = slug ? await sql<{ heading: string | null; language: string | null }>`SELECT heading, language FROM user_page WHERE slug = ${slug}` : null;
  const page = res?.rows[0];
  const lang = page?.language === 'fr' || page?.language === 'es' ? page.language : 'en';
  const t = T[lang];
  return (
    <main lang={lang} style={{ minHeight: '100vh', background: '#F2EFEC', padding: '40px 16px 60px', fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif', color: '#241F2B', boxSizing: 'border-box' }}>
      <div style={{ maxWidth: 520, margin: '0 auto', background: '#fff', borderRadius: 14, padding: '28px 24px', boxShadow: '0 6px 24px rgba(36,31,43,0.08)' }}>
        <h1 style={{ fontSize: 22, margin: '0 0 8px' }}>{t.title}</h1>
        {page ? (
          <>
            <p style={{ margin: '0 0 22px', color: '#6B6470', lineHeight: 1.6 }}>{t.lead(page.heading || slug)}</p>
            <ReportForm slug={slug} lang={lang} from={sp.from === 'email' ? 'email' : undefined} />
          </>
        ) : (
          <p style={{ margin: 0, color: '#6B6470', lineHeight: 1.6 }}>{t.missing}</p>
        )}
      </div>
    </main>
  );
}
