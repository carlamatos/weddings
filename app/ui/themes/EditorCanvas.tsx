'use client';

import { useEffect, useState } from 'react';
import { SparklesIcon } from '@heroicons/react/24/outline';
import { useSearchParams } from 'next/navigation';
import { EyeIcon, PencilSquareIcon } from '@heroicons/react/24/outline';
import { OPEN_PARAM } from './open-editor';
import ResendVerificationButton from '@/app/ui/dashboard/resend-verification-button';

import { useDashText } from '@/app/ui/dashboard/dash-text';
import { fill } from '@/app/lib/dash-text/fill';
import { rich } from '@/app/ui/dashboard/rich';
// The page in the editor, with a bar above it: how to edit (click anything),
// and an Edit / Preview switch. Preview shows the page clean, as guests see
// it, with nothing clickable (dashboard.css, .theme-edit-canvas). The choice
// is remembered on this device. A link that opens an editor (?open=, from
// the setup checklist) always lands in Edit.
// unverified: the account's email isn't verified yet, so a slim line above
// the bar says "Verify your email to publish your event." (tap it for what's
// locked) with a Resend email button — in place of the dashboard's banner.
const KEY = 'mygala-editor-mode';

// dateButton: "Edit date & location" (EditableHeroDate as a button), before
// the Edit / Preview switch.
// premium: the page's theme is a premium one not bought for it yet
// (app/lib/premium-themes.ts): a slim line above the bar says guests see
// Champagne until it's bought, with the Buy button (Stripe Checkout).
export type PremiumNotice = { pageId: number; slug: string; name: string; price: string };
export default function EditorCanvas({ children, unverified, dateButton, premium }: { children: React.ReactNode; unverified?: { uploadsPerDay: number }; dateButton?: React.ReactNode; premium?: PremiumNotice }) {
  const d = useDashText();
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [showLocked, setShowLocked] = useState(false);
  const params = useSearchParams();
  const opening = params.has(OPEN_PARAM);

  useEffect(() => {
    if (opening) return;
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring a per-device preference after hydration
      if (localStorage.getItem(KEY) === 'preview') setMode('preview');
    } catch {
      // Storage blocked: start in Edit.
    }
    // Only on arrival: the remembered choice, unless a link opened an editor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- an editor was opened from a link
    if (opening) setMode('edit');
  }, [opening, params]);

  const choose = (next: 'edit' | 'preview') => {
    setMode(next);
    try { localStorage.setItem(KEY, next); } catch { /* not remembered */ }
  };

  return (
    <div className="theme-edit-canvas" data-mode={mode}>
      {/* Unverified: one slim line above the bar that scrolls away with the
          page (only the bar stays pinned). The link and the button stay on
          one line; phones get shorter wording. */}
      {unverified && (
        <div className="theme-edit-verify-strip">
          <div className="theme-edit-verify-row">
            <button type="button" className="theme-edit-verify" aria-expanded={showLocked} onClick={() => setShowLocked((v) => !v)}>
              <span className="theme-edit-verify-long">{d.editorCanvas.verifyYourEmailToPublish}</span>
              <span className="theme-edit-verify-short">{rich(d.editorCanvas.verifyYourEmailToPublish2, { t0: (s) => <span className="theme-edit-verify-why">{s}</span> })}</span>
            </button>
            <ResendVerificationButton label={d.editorCanvas.resendEmail} compact />
          </div>
          {showLocked && (
            <p className="theme-edit-locked">
              {fill(d.editorCanvas.untilYouClickTheLink, { uploadsPerDay: unverified.uploadsPerDay })}
            </p>
          )}
        </div>
      )}
      {premium && <PremiumStrip premium={premium} />}
      <div className="theme-edit-bar">
        {/* Phones: this hint is hidden (.theme-edit-hint), so the bar is just the buttons. */}
        <p className="theme-edit-hint">
          <strong>{mode === 'edit' ? d.editorCanvas.clickOrTapAnyText : d.editorCanvas.thisIsHowGuestsSee}</strong>
        </p>
        {dateButton}
        <div className="theme-edit-modes" role="group" aria-label={d.editorCanvas.editorMode}>
          <button type="button" aria-pressed={mode === 'edit'} onClick={() => choose('edit')}><PencilSquareIcon aria-hidden="true" />{d.editorCanvas.edit}</button>
          <button type="button" aria-pressed={mode === 'preview'} onClick={() => choose('preview')}><EyeIcon aria-hidden="true" />{d.editorCanvas.preview}</button>
        </div>
      </div>
      {children}
    </div>
  );
}

function PremiumStrip({ premium }: { premium: PremiumNotice }) {
  const d = useDashText();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const buy = async () => {
    setBusy(true);
    setError(false);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pageId: premium.pageId, theme: premium.slug, returnPath: `/dashboard/pages/${premium.pageId}` }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string };
      if (!data.url) throw new Error('No checkout');
      window.location.href = data.url;
    } catch {
      setBusy(false);
      setError(true);
    }
  };
  return (
    <div className="theme-edit-premium" role="status">
      <p>
        <SparklesIcon aria-hidden="true" />
        <span>{rich(fill(d.editorCanvas.premiumNotice, { name: premium.name }), { t0: (s) => <strong>{s}</strong> })}</span>
      </p>
      <button type="button" className="theme-edit-premium-buy" onClick={buy} disabled={busy}>
        {busy ? d.editorCanvas.premiumOpening : fill(d.editorCanvas.premiumBuy, { name: premium.name, price: premium.price })}
      </button>
      {error && <p className="theme-edit-premium-error" role="alert">{d.editorCanvas.premiumError}</p>}
    </div>
  );
}
