'use client';

import { useState } from 'react';
import { REPORT_REASONS, type ReportReason } from '@/app/lib/report-reasons';

type Lang = 'en' | 'fr' | 'es';

const T = {
  en: { why: 'What’s wrong with it?', details: 'Anything else we should know? (optional)', email: 'Your email, if we may reply (optional)', send: 'Send report', sending: 'Sending…', done: 'Thank you. The MyGala team will look at this page shortly. If it asked you for a password, card or bank details, don’t enter them, and change any password you already typed.', failed: 'We couldn’t send your report. Please email info@mygala.ca.' },
  fr: { why: 'Quel est le problème?', details: 'Autre chose à nous dire? (facultatif)', email: 'Votre courriel, si nous pouvons vous répondre (facultatif)', send: 'Envoyer le signalement', sending: 'Envoi…', done: 'Merci. L’équipe MyGala va examiner cette page sous peu. Si elle vous a demandé un mot de passe, une carte ou des coordonnées bancaires, ne les entrez pas, et changez tout mot de passe déjà saisi.', failed: 'Nous n’avons pas pu envoyer votre signalement. Écrivez-nous à info@mygala.ca.' },
  es: { why: '¿Qué tiene de malo?', details: '¿Algo más que debamos saber? (opcional)', email: 'Tu correo, si podemos responderte (opcional)', send: 'Enviar denuncia', sending: 'Enviando…', done: 'Gracias. El equipo de MyGala revisará esta página en breve. Si te pidió una contraseña, tarjeta o datos bancarios, no los escribas, y cambia cualquier contraseña que ya hayas escrito.', failed: 'No pudimos enviar tu denuncia. Escríbenos a info@mygala.ca.' },
} as const;

const input: React.CSSProperties = { width: '100%', boxSizing: 'border-box', padding: '10px 12px', border: '1px solid #DCD3C5', borderRadius: 8, fontSize: 15, fontFamily: 'inherit', background: '#fff' };

export default function ReportForm({ slug, lang, from }: { slug: string; lang: Lang; from?: 'email' }) {
  const t = T[lang];
  const [reason, setReason] = useState<ReportReason>('scam');
  const [details, setDetails] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | { error: string }>('idle');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch('/api/report-page', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ page: slug, reason, details, email, website, from }) });
      const data = await res.json().catch(() => ({}));
      setState(res.ok ? 'done' : { error: data.error || t.failed });
    } catch {
      setState({ error: t.failed });
    }
  }

  if (state === 'done') return <p role="status" style={{ margin: 0, padding: 16, background: '#EAF2EC', color: '#2F5537', borderRadius: 10, lineHeight: 1.6 }}>{t.done}</p>;

  return (
    <form onSubmit={submit}>
      <fieldset style={{ border: 0, margin: '0 0 18px', padding: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: 8 }}>{t.why}</legend>
        {(Object.keys(REPORT_REASONS) as ReportReason[]).map((k) => (
          <label key={k} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '7px 0', lineHeight: 1.45, cursor: 'pointer' }}>
            <input type="radio" name="reason" value={k} checked={reason === k} onChange={() => setReason(k)} style={{ marginTop: 3 }} />
            <span>{REPORT_REASONS[k][lang]}</span>
          </label>
        ))}
      </fieldset>
      <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }} htmlFor="report-details">{t.details}</label>
      <textarea id="report-details" value={details} onChange={(e) => setDetails(e.target.value)} maxLength={2000} rows={4} style={{ ...input, resize: 'vertical', marginBottom: 16 }} />
      <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }} htmlFor="report-email">{t.email}</label>
      <input id="report-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} autoComplete="email" style={{ ...input, marginBottom: 20 }} />
      <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1 }} />
      {typeof state === 'object' && <p role="alert" style={{ color: '#8B3A2A', margin: '0 0 12px' }}>{state.error}</p>}
      <button type="submit" disabled={state === 'sending'} style={{ padding: '12px 22px', borderRadius: 999, border: 0, background: '#B6584A', color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
        {state === 'sending' ? t.sending : t.send}
      </button>
    </form>
  );
}
