'use client';

import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';

import { useDashText } from '@/app/ui/dashboard/dash-text';
import { fill } from '@/app/lib/dash-text/fill';
import type { SignLook } from '@/app/lib/sign-looks';
const inputStyle: React.CSSProperties = {
  padding: '9px 12px', border: '1px solid #EDE8E3', borderRadius: 8, fontSize: 14,
  fontFamily: 'inherit', color: '#241F2B', outline: 'none', width: '100%', boxSizing: 'border-box',
};
const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B6470', marginBottom: 6,
};
const btn: React.CSSProperties = {
  padding: '9px 18px', borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit',
};

type Layout = 'four' | 'one';

const TITLE_MAX = 80;
const MESSAGE_MAX = 160;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

// A printable QR code that opens the page's Guest Photos section, for hosts
// to put on the tables.
export function PhotoQrCard({ uploadUrl, heading, sectionOn, look }: { uploadUrl: string; heading: string; sectionOn: boolean; look?: SignLook }) {
  const d = useDashText();
  return (
    <QrSignCard
      url={uploadUrl}
      heading={heading}
      sectionOn={sectionOn}
      title={d.photoQrCard.qrCodeForYourTables}
      intro={d.photoQrCard.printThisAndPlaceIt}
      offWarning={d.photoQrCard.theGuestPhotosSectionIs}
      defaultMessage="Share your photos with us!"
      how="Scan with your phone camera to upload your photos"
      fileName="photo-upload-qr-code.png"
      defaultLayout="four"
      idPrefix="qr"
      look={look}
    />
  );
}

type QrSignProps = {
  url: string; // what the code opens
  heading: string; // the event's name: the sign's title to start with
  sectionOn: boolean;
  title: string; // this card's heading in the dashboard
  intro: string;
  offWarning: string; // shown while the feature is off for guests
  defaultMessage: string;
  how: string; // printed under the code
  fileName: string;
  defaultLayout: Layout;
  idPrefix: string; // unique per screen, for the form labels
  // The page's theme dresses the sign (app/lib/sign-looks.ts); unset = the plain sign.
  look?: SignLook;
};

// A printable QR sign. Printing renders the cards into a hidden iframe so
// the dashboard itself never ends up on paper.
export function QrSignCard({ url: uploadUrl, heading, sectionOn, title: cardTitle, intro, offWarning, defaultMessage, how, fileName, defaultLayout, idPrefix, look }: QrSignProps) {
  const d = useDashText();
  const [title, setTitle] = useState(heading);
  const [message, setMessage] = useState(defaultMessage);
  const [layout, setLayout] = useState<Layout>(defaultLayout);
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    QRCode.toString(uploadUrl, { type: 'svg', errorCorrectionLevel: 'M', margin: 1, color: { dark: look?.ink ?? '#241F2B', light: look?.qrBackground ?? '#FFFFFF' } })
      .then(setSvg)
      .catch(() => setError(true));
  }, [uploadUrl, look]);

  // Shown under the code for anyone whose camera won't scan it.
  const displayUrl = uploadUrl.replace(/^https?:\/\//, '').replace(/#.*$/, '');

  function print() {
    const frame = frameRef.current;
    if (!frame || !svg) return;
    const card = `
      <div class="card">
        ${title.trim() ? `<h1>${escapeHtml(title.trim())}</h1>` : ''}
        ${message.trim() ? `<p class="msg">${escapeHtml(message.trim())}</p>` : ''}
        <div class="qr">${svg}</div>
        <p class="how">${escapeHtml(how)}</p>
        <p class="url">${escapeHtml(displayUrl)}</p>
      </div>`;
    const cards = layout === 'four' ? card.repeat(4) : card;
    const doc = look ? themedSignDoc(look, layout, title.trim() || cardTitle, title.trim(), message.trim(), svg, how, displayUrl) : `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title || cardTitle)}</title>
      <style>
        @page { margin: 0.4in; }
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Georgia, 'Times New Roman', serif; color: #241F2B; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        .sheet { display: grid; justify-content: center; align-content: start; }
        .sheet.four { grid-template-columns: repeat(2, 3.6in); grid-auto-rows: 4.9in; }
        .sheet.one { grid-template-columns: 7in; grid-auto-rows: 9.6in; }
        .card { display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
                padding: 0.3in; border: 1px dashed #BDB5AE; }
        h1 { font-weight: 400; margin: 0 0 0.08in; line-height: 1.15; }
        .msg { margin: 0 0 0.18in; color: #4A4350; }
        .qr svg { display: block; width: 100%; height: 100%; }
        .how { font-family: system-ui, sans-serif; margin: 0.16in 0 0.05in; color: #4A4350; }
        .url { font-family: system-ui, sans-serif; margin: 0; color: #6B6470; word-break: break-all; }
        .four h1 { font-size: 22pt; } .four .msg { font-size: 12pt; } .four .qr { width: 2.3in; height: 2.3in; }
        .four .how { font-size: 9pt; } .four .url { font-size: 8pt; }
        .one h1 { font-size: 40pt; } .one .msg { font-size: 20pt; } .one .qr { width: 5in; height: 5in; }
        .one .how { font-size: 14pt; } .one .url { font-size: 11pt; }
      </style></head><body><div class="sheet ${layout}">${cards}</div></body></html>`;
    frame.onload = () => {
      frame.onload = null;
      const win = frame.contentWindow;
      // A themed sign waits for its fonts, so the script title prints in its own lettering.
      const ready = win?.document.fonts?.ready ?? Promise.resolve();
      Promise.race([ready, new Promise((r) => setTimeout(r, 2500))]).then(() => {
        win?.focus();
        win?.print();
      });
    };
    frame.srcdoc = doc;
  }

  async function download() {
    try {
      const png = await QRCode.toDataURL(uploadUrl, { errorCorrectionLevel: 'M', margin: 2, width: 1200 });
      const a = document.createElement('a');
      a.href = png;
      a.download = fileName;
      a.click();
    } catch {
      setError(true);
    }
  }

  return (
    <section style={{ background: '#fff', border: '1px solid #EDE8E3', borderRadius: 12, padding: 22, marginBottom: 28, maxWidth: 760 }}>
      <h2 style={{ fontSize: 16, fontWeight: 600, color: '#241F2B', margin: '0 0 4px' }}>{cardTitle}</h2>
      <p style={{ fontSize: 13, color: '#6B6470', margin: '0 0 16px', lineHeight: 1.6 }}>{intro}</p>

      {!sectionOn && (
        <p role="alert" style={{ fontSize: 13, color: '#8A6800', background: '#FFF8E7', border: '1px solid #E8D9A8', borderRadius: 8, padding: '8px 12px', margin: '0 0 16px' }}>
          {offWarning}
        </p>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        {look ? (
          <ThemedSignPreview look={look} title={title.trim()} message={message.trim()} svg={svg} error={error} displayUrl={displayUrl} errorText={d.photoQrCard.couldnTCreateTheQr} label={fill(d.photoQrCard.qrCodeFor, { uploadUrl })} />
        ) : (
        <div
          style={{ width: 200, flexShrink: 0, border: '1px solid #EDE8E3', borderRadius: 10, padding: 16, textAlign: 'center', background: '#fff', fontFamily: 'Georgia, serif', color: '#241F2B' }}
        >
          {title.trim() && <p style={{ fontSize: 15, margin: '0 0 2px', lineHeight: 1.2, overflowWrap: 'anywhere' }}>{title.trim()}</p>}
          {message.trim() && <p style={{ fontSize: 11, color: '#4A4350', margin: '0 0 10px', overflowWrap: 'anywhere' }}>{message.trim()}</p>}
          {error ? (
            <p style={{ fontSize: 12, color: '#B91C1C' }}>{d.photoQrCard.couldnTCreateTheQr}</p>
          ) : svg ? (
            <div aria-label={fill(d.photoQrCard.qrCodeFor, { uploadUrl })} role="img" style={{ width: 150, height: 150, margin: '0 auto' }} dangerouslySetInnerHTML={{ __html: svg }} />
          ) : (
            <div style={{ width: 150, height: 150, margin: '0 auto', background: '#F4F0EC', borderRadius: 6 }} />
          )}
          <p style={{ fontSize: 9, color: '#6B6470', margin: '8px 0 0', fontFamily: 'system-ui, sans-serif', overflowWrap: 'anywhere' }}>{displayUrl}</p>
        </div>
        )}

        <div style={{ flex: '1 1 260px', minWidth: 0 }}>
          <label style={labelStyle} htmlFor={`${idPrefix}-title`}>{d.photoQrCard.title}</label>
          <input id={`${idPrefix}-title`} style={inputStyle} value={title} maxLength={TITLE_MAX} onChange={(e) => setTitle(e.target.value)} />

          <label style={{ ...labelStyle, marginTop: 14 }} htmlFor={`${idPrefix}-message`}>{d.photoQrCard.message}</label>
          <input id={`${idPrefix}-message`} style={inputStyle} value={message} maxLength={MESSAGE_MAX} onChange={(e) => setMessage(e.target.value)} />

          <fieldset style={{ border: 'none', padding: 0, margin: '14px 0 0' }}>
            <legend style={labelStyle}>{d.photoQrCard.printLayout}</legend>
            {([
              ['four', d.photoQrCard.n4TableCardsPerPage, d.photoQrCard.cutAlongTheDashedLines],
              ['one', d.photoQrCard.n1LargeSignPerPage, d.photoQrCard.forAnEntranceOrA],
            ] as const).map(([value, name, sub]) => (
              <label key={value} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: '#241F2B', marginBottom: 6, cursor: 'pointer' }}>
                <input type="radio" name={`${idPrefix}-layout`} value={value} checked={layout === value} onChange={() => setLayout(value)} style={{ marginTop: 3 }} />
                <span>{name} <span style={{ color: '#6B6470' }}>— {sub}</span></span>
              </label>
            ))}
          </fieldset>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
            <button type="button" onClick={print} disabled={!svg} style={{ ...btn, border: 'none', background: '#B6584A', color: '#fff', opacity: svg ? 1 : 0.55 }}>
              {d.photoQrCard.printQrCode}
            </button>
            <button type="button" onClick={download} disabled={!svg} style={{ ...btn, border: '1px solid #DDD5CE', background: '#fff', color: '#241F2B' }}>
              {d.photoQrCard.downloadPng}
            </button>
          </div>
        </div>
      </div>

      <iframe ref={frameRef} title={d.photoQrCard.printableQrCode} aria-hidden="true" tabIndex={-1} style={{ position: 'fixed', right: 0, bottom: 0, width: 0, height: 0, border: 0 }} />
    </section>
  );
}

// The theme's sign on screen: its paper, its divider and lettering, the words
// and the code in the paper's own space.
// Also shown on a premium theme's demo (app/ui/themes/matching-set-view.tsx).
export function ThemedSignPreview({ look, title, message, svg, error, displayUrl, errorText, label }: { look: SignLook; title: string; message: string; svg: string; error: boolean; displayUrl: string; errorText: string; label: string }) {
  const b = look.box;
  return (
    <div style={{ width: 220, flexShrink: 0, aspectRatio: '5 / 7', position: 'relative', background: `url(${look.paper}) center / 100% 100% no-repeat`, boxShadow: '0 10px 24px -12px rgba(36,31,43,0.45)', color: look.ink, containerType: 'inline-size' }}>
      <link rel="stylesheet" href={look.fontsHref} />
      <div style={{ position: 'absolute', top: `${b.top}%`, right: `${b.right}%`, bottom: `${b.bottom}%`, left: `${b.left}%`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '1.6cqw' }}>
        {title && <p style={{ fontFamily: look.titleFont, color: look.accent, fontSize: '10cqw', lineHeight: 1.1, margin: 0, overflowWrap: 'anywhere' }}>{title}</p>}
        {look.divider && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={look.divider} alt="" style={{ width: '64%', height: 'auto', display: 'block' }} />
        )}
        {message && <p style={{ fontFamily: look.bodyFont, fontStyle: 'italic', fontSize: '5.6cqw', lineHeight: 1.25, margin: '0 0 4cqw', overflowWrap: 'anywhere' }}>{message}</p>}
        {error ? (
          <p style={{ fontSize: 11, color: '#B91C1C', margin: 0 }}>{errorText}</p>
        ) : svg ? (
          <div aria-label={label} role="img" style={{ width: '52%', aspectRatio: '1', padding: '2cqw', background: look.qrBackground, outline: `1px solid ${look.accent}`, outlineOffset: '1cqw' }} dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <div style={{ width: '52%', aspectRatio: '1', background: look.qrBackground }} />
        )}
        <p style={{ fontFamily: look.bodyFont, fontSize: '3.6cqw', margin: 0, overflowWrap: 'anywhere', opacity: 0.85 }}>{displayUrl}</p>
      </div>
    </div>
  );
}

// The printed sheet for a themed sign: each card on the theme's paper (5 : 7),
// the words and the code inside the paper's frame, in the theme's lettering.
function themedSignDoc(look: SignLook, layout: Layout, docTitle: string, title: string, message: string, svg: string, how: string, displayUrl: string): string {
  const abs = (path: string) => (path.startsWith('/') ? `${window.location.origin}${path}` : path);
  const b = look.box;
  const card = `
    <div class="card">
      <div class="inner">
        ${title ? `<h1>${escapeHtml(title)}</h1>` : ''}
        ${look.divider ? `<img class="divider" src="${escapeHtml(abs(look.divider))}" alt="">` : ''}
        ${message ? `<p class="msg">${escapeHtml(message)}</p>` : ''}
        <div class="qr">${svg}</div>
        <p class="how">${escapeHtml(how)}</p>
        <p class="url">${escapeHtml(displayUrl)}</p>
      </div>
    </div>`;
  const cards = layout === 'four' ? card.repeat(4) : card;
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(docTitle)}</title>
    <link rel="stylesheet" href="${escapeHtml(look.fontsHref)}">
    <style>
      @page { margin: 0.35in; }
      * { box-sizing: border-box; }
      body { margin: 0; font-family: ${look.bodyFont}; color: ${look.ink}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .sheet { display: grid; justify-content: center; align-content: start; gap: 0.12in; }
      .sheet.four { grid-template-columns: repeat(2, 3.5in); grid-auto-rows: 4.9in; }
      .sheet.one { grid-template-columns: 7in; grid-auto-rows: 9.8in; }
      /* the paper is the card: cut along its edge */
      .card { position: relative; background: url("${abs(look.paper)}") center / 100% 100% no-repeat; break-inside: avoid; }
      .inner { position: absolute; top: ${b.top}%; right: ${b.right}%; bottom: ${b.bottom}%; left: ${b.left}%;
               display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
      h1 { font-family: ${look.titleFont}; font-weight: 400; color: ${look.accent}; margin: 0; line-height: 1.1; overflow-wrap: anywhere; }
      .divider { display: block; width: 64%; height: auto; }
      .msg { font-style: italic; margin: 0; overflow-wrap: anywhere; }
      .qr { background: ${look.qrBackground}; outline: 1px solid ${look.accent}; }
      .qr svg { display: block; width: 100%; height: 100%; }
      .how { margin: 0; }
      .url { margin: 0; opacity: 0.8; word-break: break-all; }
      .four h1 { font-size: 22pt; } .four .divider { margin: 0.04in 0 0.05in; } .four .msg { font-size: 11pt; margin-bottom: 0.2in; }
      .four .qr { width: 1in; height: 1in; padding: 0.05in; outline-offset: 0.04in; }
      .four .how { font-size: 8pt; margin-top: 0.1in; } .four .url { font-size: 7pt; }
      .one h1 { font-size: 44pt; } .one .divider { margin: 0.08in 0 0.1in; } .one .msg { font-size: 20pt; margin-bottom: 0.38in; }
      .one .qr { width: 2.3in; height: 2.3in; padding: 0.1in; outline-offset: 0.08in; }
      .one .how { font-size: 13pt; margin-top: 0.26in; } .one .url { font-size: 10pt; margin-top: 0.04in; }
    </style></head><body><div class="sheet ${layout}">${cards}</div></body></html>`;
}
