'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CONSENT_SETTINGS_EVENT, isTagFreePath, saveConsent, savedConsent, type ConsentChoice } from '@/app/lib/consent';
import { Mascot } from '@/app/ui/mascot';

// "Your privacy matters" (app/lib/consent.ts): essential cookies, always
// active, and analytics and advertising cookies: off until the visitor
// agrees in Quebec, the EU, the UK and Switzerland, on elsewhere until
// turned off. The switches start as they really are (/api/consent-region),
// or as last saved. Accept all, Reject optional (equal weight), or Customize
// preferences: a switch for each kind, then Save. Shown until the visitor
// chooses; "Cookie settings" in the footers opens the preferences again.
// Not on guests' pages or in the admin (no Google tags load there). In the
// page's language (<html lang>). Rendered only where Google's tags run (the
// live site, or COOKIE_BANNER_PREVIEW): elsewhere there's nothing to agree to.

const OFF: ConsentChoice = { analytics: false, ads: false };
const ON: ConsentChoice = { analytics: true, ads: true };

const TEXT = {
  en: {
    title: 'Your privacy matters',
    body: 'MyGala uses essential cookies to operate the website. With your permission, we also use analytics and advertising cookies.',
    acceptAll: 'Accept all cookies', rejectOptional: 'Reject optional cookies', customize: 'Customize preferences', save: 'Save preferences',
    essential: 'Essential cookies', essentialHint: 'Keep you signed in and remember your choices. Needed for MyGala to work.', alwaysActive: 'Always active',
    analytics: 'Analytics cookies', analyticsHint: 'Help us understand how MyGala is used, so we can improve it (Google Analytics).',
    ads: 'Advertising cookies', adsHint: 'Measure how well our ads on Google and Pinterest work.',
    on: 'On', off: 'Off', policy: 'Privacy policy',
  },
  fr: {
    title: 'Votre vie privée compte',
    body: 'MyGala utilise des témoins (cookies) essentiels pour faire fonctionner le site. Avec votre permission, nous utilisons aussi des témoins d’analyse et de publicité.',
    acceptAll: 'Accepter tous les témoins', rejectOptional: 'Refuser les témoins facultatifs', customize: 'Personnaliser mes choix', save: 'Enregistrer mes choix',
    essential: 'Témoins essentiels', essentialHint: 'Vous gardent connecté et retiennent vos choix. Nécessaires au fonctionnement de MyGala.', alwaysActive: 'Toujours actifs',
    analytics: 'Témoins d’analyse', analyticsHint: 'Nous aident à comprendre comment MyGala est utilisé, pour l’améliorer (Google Analytics).',
    ads: 'Témoins publicitaires', adsHint: 'Mesurent l’efficacité de nos publicités sur Google et Pinterest.',
    on: 'Activés', off: 'Désactivés', policy: 'Politique de confidentialité',
  },
  es: {
    title: 'Tu privacidad importa',
    body: 'MyGala usa cookies esenciales para que el sitio funcione. Con tu permiso, también usamos cookies de análisis y de publicidad.',
    acceptAll: 'Aceptar todas las cookies', rejectOptional: 'Rechazar cookies opcionales', customize: 'Personalizar preferencias', save: 'Guardar preferencias',
    essential: 'Cookies esenciales', essentialHint: 'Mantienen tu sesión iniciada y recuerdan tus elecciones. Necesarias para que MyGala funcione.', alwaysActive: 'Siempre activas',
    analytics: 'Cookies de análisis', analyticsHint: 'Nos ayudan a entender cómo se usa MyGala, para mejorarlo (Google Analytics).',
    ads: 'Cookies de publicidad', adsHint: 'Miden qué tan bien funcionan nuestros anuncios en Google y Pinterest.',
    on: 'Activadas', off: 'Desactivadas', policy: 'Política de privacidad',
  },
};

export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [lang, setLang] = useState<keyof typeof TEXT>('en');
  const [prefs, setPrefs] = useState<ConsentChoice>(OFF);
  // Optional cookies' starting state where the visitor is.
  const [defaults, setDefaults] = useState<ConsentChoice>(OFF);

  useEffect(() => {
    const l = document.documentElement.lang.slice(0, 2);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLang(l === 'fr' || l === 'es' ? l : 'en');
    // Checked from the address itself (not the boot script's note, which
    // pages such as the 404 don't run).
    // Asked only when the banner opens, not on every page.
    let region: Promise<ConsentChoice> | null = null;
    const regionDefaults = () => (region ??= fetch('/api/consent-region')
      .then((r) => r.json())
      .then((j: { optIn?: boolean }) => (j.optIn === false ? ON : OFF))
      .catch(() => OFF)
      .then((d) => { setDefaults(d); return d; }));
    if (!isTagFreePath(window.location.hostname, window.location.pathname) && !savedConsent()) {
      setOpen(true);
      void regionDefaults();
    }
    // "Cookie settings": straight to the preferences, as last saved.
    const reopen = () => {
      const saved = savedConsent();
      if (saved) setPrefs(saved);
      else void regionDefaults().then(setPrefs);
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(CONSENT_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_SETTINGS_EVENT, reopen);
  }, []);

  if (!open) return null;
  const t = TEXT[lang];
  const choose = (c: ConsentChoice) => { saveConsent(c); setOpen(false); setCustom(false); };

  return (
    <div className="mg-cookies" role="dialog" aria-labelledby="mg-cookies-title" aria-describedby="mg-cookies-body">
      <style>{`
        .mg-cookies { position: fixed; left: 16px; bottom: 16px; z-index: 2147483000; width: min(440px, calc(100vw - 32px)); max-height: calc(100dvh - 32px); overflow-y: auto;
          padding: 18px 20px; border-radius: 18px; background: #fff; color: #241F2B; border: 1px solid #EADFD3; box-shadow: 0 18px 40px -18px rgba(36,31,43,.45);
          font-family: inherit; font-size: 14px; line-height: 1.5; animation: mg-cookies-in .35s ease-out both; }
        .mg-cookies-head { display: flex; gap: 10px; align-items: center; margin-bottom: 6px; }
        .mg-cookies-head .mascot { flex: none; margin: -6px -2px -4px -6px; }
        .mg-cookies h2 { margin: 0; font-size: 16px; font-weight: 700; }
        .mg-cookies > p { margin: 0 0 14px; color: #5E5762; }
        .mg-cookies-list { list-style: none; margin: 0 0 14px; padding: 0; border: 1px solid #EFE6DC; border-radius: 12px; }
        .mg-cookies-list li { display: flex; gap: 12px; align-items: flex-start; justify-content: space-between; padding: 12px 14px; }
        .mg-cookies-list li + li { border-top: 1px solid #EFE6DC; }
        .mg-cookies-list strong { display: block; font-size: 14px; }
        .mg-cookies-list span.hint { display: block; font-size: 12.5px; color: #6B6470; margin-top: 2px; }
        .mg-cookies-always { flex: none; font-size: 12px; font-weight: 700; color: #3D6B46; background: #EAF2EC; border-radius: 999px; padding: 4px 10px; white-space: nowrap; }
        .mg-switch { flex: none; display: inline-flex; align-items: center; gap: 8px; padding: 0; border: none; background: none; cursor: pointer; font: inherit; font-size: 12px; font-weight: 700; color: #6B6470; }
        .mg-switch-track { position: relative; width: 40px; height: 22px; border-radius: 999px; background: #D8CFC6; transition: background .2s; }
        .mg-switch-track::after { content: ''; position: absolute; top: 3px; left: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.25); transition: transform .2s; }
        .mg-switch[aria-checked="true"] { color: #B6584A; }
        .mg-switch[aria-checked="true"] .mg-switch-track { background: #B6584A; }
        .mg-switch[aria-checked="true"] .mg-switch-track::after { transform: translateX(18px); }
        .mg-cookies-actions { display: flex; gap: 8px; flex-wrap: wrap; }
        .mg-cookies-actions button { flex: 1 1 auto; white-space: nowrap; padding: 10px 14px; border-radius: 999px; font: inherit; font-weight: 700; font-size: 13.5px; cursor: pointer; border: 1.5px solid #B6584A; }
        .mg-cookies .mg-primary { background: #B6584A; color: #fff; }
        .mg-cookies .mg-secondary { background: #fff; color: #B6584A; }
        .mg-cookies-foot { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-top: 10px; flex-wrap: wrap; }
        .mg-cookies .mg-link { padding: 0; border: none; background: none; font: inherit; font-size: 13px; font-weight: 700; color: #241F2B; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
        .mg-cookies a { color: #5E5762; font-size: 13px; }
        .mg-cookies button:focus-visible, .mg-cookies a:focus-visible { outline: 2px solid #241F2B; outline-offset: 2px; }
        @keyframes mg-cookies-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @media (max-width: 640px) { .mg-cookies { left: 8px; right: 8px; bottom: 8px; width: auto; padding: 16px; } }
        @media (prefers-reduced-motion: reduce) { .mg-cookies { animation: none; } .mg-switch-track, .mg-switch-track::after { transition: none; } }
      `}</style>

      <div className="mg-cookies-head">
        <Mascot pose="bubbly" size={40} eager />
        <h2 id="mg-cookies-title">{t.title}</h2>
      </div>
      <p id="mg-cookies-body">{t.body}</p>

      {custom && (
        <ul className="mg-cookies-list">
          <li>
            <div><strong>{t.essential}</strong><span className="hint">{t.essentialHint}</span></div>
            <span className="mg-cookies-always">{t.alwaysActive}</span>
          </li>
          <Toggle label={t.analytics} hint={t.analyticsHint} on={prefs.analytics} onText={t.on} offText={t.off}
            onChange={(analytics) => setPrefs((p) => ({ ...p, analytics }))} />
          <Toggle label={t.ads} hint={t.adsHint} on={prefs.ads} onText={t.on} offText={t.off}
            onChange={(ads) => setPrefs((p) => ({ ...p, ads }))} />
        </ul>
      )}

      <div className="mg-cookies-actions">
        <button type="button" className="mg-primary" onClick={() => choose(ON)}>{t.acceptAll}</button>
        {custom
          ? <button type="button" className="mg-secondary" onClick={() => choose(prefs)}>{t.save}</button>
          : <button type="button" className="mg-secondary" onClick={() => choose(OFF)}>{t.rejectOptional}</button>}
      </div>
      <div className="mg-cookies-foot">
        {custom
          ? <button type="button" className="mg-link" onClick={() => choose(OFF)}>{t.rejectOptional}</button>
          : <button type="button" className="mg-link" onClick={() => { setPrefs(savedConsent() ?? defaults); setCustom(true); }}>{t.customize}</button>}
        <Link href="/privacy#cookies">{t.policy}</Link>
      </div>
    </div>
  );
}

function Toggle({ label, hint, on, onText, offText, onChange }: { label: string; hint: string; on: boolean; onText: string; offText: string; onChange: (on: boolean) => void }) {
  return (
    <li>
      <div><strong>{label}</strong><span className="hint">{hint}</span></div>
      <button type="button" role="switch" aria-checked={on} aria-label={label} className="mg-switch" onClick={() => onChange(!on)}>
        <span>{on ? onText : offText}</span>
        <span className="mg-switch-track" aria-hidden="true" />
      </button>
    </li>
  );
}

// "Cookie settings" in the footers: opens the preferences again.
export function CookieSettingsLink({ label, className }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(CONSENT_SETTINGS_EVENT))}
      style={{ background: 'none', border: 'none', padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer', textDecoration: 'inherit', textAlign: 'inherit' }}
    >
      {label}
    </button>
  );
}
