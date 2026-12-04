import { reportUrl } from '@/app/lib/report-reasons';

// A small "Report this page" link under every event page (not for its
// owner), in the page's language. Opens mygala.ca/report, which tells the
// MyGala team (app/api/report-page). Absolute, so it works on custom domains.

const LABEL = { en: 'Report this page', fr: 'Signaler cette page', es: 'Denunciar esta página' } as const;

export default function ReportPageLink({ slug, language }: { slug: string; language?: string | null }) {
  const lang = language === 'fr' || language === 'es' ? language : 'en';
  return (
    <p style={{ margin: 0, padding: '14px 16px 22px', textAlign: 'center', fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif', fontSize: 12, background: 'transparent' }}>
      <a href={reportUrl(slug)} rel="nofollow" style={{ color: '#8A8086', textDecoration: 'underline' }}>{LABEL[lang]}</a>
    </p>
  );
}
