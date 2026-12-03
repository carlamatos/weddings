'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { siteHref } from '@/app/lib/app-url';
import { answerCheckoutStopped } from '@/app/lib/plus-interest-actions';
import { useDashText } from '@/app/ui/dashboard/dash-text';
import { rich } from '@/app/ui/dashboard/rich';

// "What stopped you today?": shown once when the host comes back from the
// Live Party checkout without paying (Stripe's back link carries
// ?checkout=stopped, set in app/lib/plus-checkout.ts). One click answers it;
// the answer goes to the admin's Activity tab and inbox.
const REASONS = ['price', 'how', 'later', 'looking', 'other'] as const;
type Reason = (typeof REASONS)[number];

export default function CheckoutStopped({ pageId }: { pageId: number }) {
  const text = useDashText();
  const d = text.checkoutStopped;
  const stopped = useSearchParams().get('checkout') === 'stopped';
  const [closed, setClosed] = useState(false);
  const [reason, setReason] = useState<Reason | null>(null);
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);

  // Once answered or closed, ?checkout=stopped is taken out of the address,
  // so a reload or a bookmark doesn't ask again.
  const clearAddress = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('checkout');
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  };

  if (closed || !(stopped || sent)) return null;

  const send = (r: Reason, noteText: string) => {
    setSent(true);
    clearAddress();
    void answerCheckoutStopped(pageId, r, noteText).catch(() => {});
  };
  // A reason with nothing to add is sent on click; "Something else" waits
  // for the note (or Send).
  const choose = (r: Reason) => {
    setReason(r);
    if (r !== 'other') send(r, '');
  };

  return (
    <div className="checkout-stopped" role="region" aria-label={d.title}>
      <button type="button" className="checkout-stopped-close" aria-label={d.close} onClick={() => { setClosed(true); clearAddress(); }}>×</button>
      {sent ? (
        <p className="checkout-stopped-thanks">
          {reason === 'how'
            ? rich(d.thanksHow, { t0: (s) => <a href={siteHref(text.plusGate.livePartyPage)} target="_blank" rel="noopener">{s}</a> })
            : reason === 'later' ? d.thanksLater : d.thanks}
        </p>
      ) : (
        <>
          <p className="checkout-stopped-title">{d.title}</p>
          <p className="checkout-stopped-intro">{d.intro}</p>
          <div className="checkout-stopped-options">
            {REASONS.map((r) => (
              <button key={r} type="button" aria-pressed={reason === r} onClick={() => choose(r)}>{d[r]}</button>
            ))}
          </div>
          {reason === 'other' && (
            <form
              className="checkout-stopped-note"
              onSubmit={(e) => { e.preventDefault(); send('other', note); }}
            >
              <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={d.notePlaceholder} maxLength={500} rows={2} autoFocus />
              <button type="submit">{d.send}</button>
            </form>
          )}
        </>
      )}
    </div>
  );
}
