'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { LockClosedIcon, SparklesIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { featurePriceLabel, PLUS_FEATURES, SOLD_FEATURES, sectionUnlocked } from '@/app/lib/plus-features';
import { PLAN_CURRENCY, PLAN_PRICE_LABEL, PLAN_TERM_MONTHS } from '@/app/lib/plans';
import { startPlusCheckout } from './upgrade-button';
import { siteHref } from '@/app/lib/app-url';
import { markPlusBoxOpened } from '@/app/lib/plus-interest-actions';

import { useDashText } from '@/app/ui/dashboard/dash-text';
import { fill } from '@/app/lib/dash-text/fill';
// Live Party on a free page: hosts set every Live Party feature up fully, and only the
// step that reaches guests (turning a section on, sending, connecting a
// domain) asks them to upgrade — by then the upgrade finishes their work
// instead of selling them something. usePlus().ask(section) opens that ask.

// Some Live Party features are also sold on their own (SOLD_FEATURES): the
// ask then offers that feature alone beside Live Party, and has(section) is
// true once it's bought.

type Ask = { section: string; turnOn?: boolean };
type PlusContext = {
  paid: boolean; expired: boolean; pageId?: number; ask: (a: Ask) => void;
  // Whether this section works for guests: Live Party, or bought on its own.
  has: (section: string) => boolean;
  // "$49.99 CAD", less what this page's own features already paid.
  livePartyPrice: string;
  // The page's premium theme, when it may use it (PlusProvider).
  premiumTheme?: string;
};

const Ctx = createContext<PlusContext>({ paid: true, expired: false, ask: () => {}, has: () => true, livePartyPrice: PLAN_PRICE_LABEL });

export function usePlus() {
  return useContext(Ctx);
}

export function PlusProvider({ pageId, paid, expired, features = [], livePartyPrice = PLAN_PRICE_LABEL, premiumTheme, children }: {
  pageId?: number; paid: boolean; expired: boolean;
  // The page's theme when it's a premium theme the page may use (Live Party,
  // or bought): its sections (Menu Card, Wedding party) show in the dashboard.
  premiumTheme?: string;
  // The Live Party features this page bought on its own.
  features?: string[];
  livePartyPrice?: string;
  children: React.ReactNode;
}) {
  const [asking, setAsking] = useState<Ask | null>(null);
  const ask = useCallback((a: Ask) => setAsking(a), []);
  const featureList = features.join(',');
  const has = useCallback((section: string) => sectionUnlocked(paid, featureList ? featureList.split(',') : [], section), [paid, featureList]);
  const value = useMemo(() => ({ paid, expired, pageId, ask, has, livePartyPrice, premiumTheme }), [paid, expired, pageId, ask, has, livePartyPrice, premiumTheme]);
  return (
    <Ctx.Provider value={value}>
      {children}
      {asking && pageId !== undefined && <UpgradeDialog pageId={pageId} expired={expired} livePartyPrice={livePartyPrice} {...asking} onClose={() => setAsking(null)} />}
    </Ctx.Provider>
  );
}

function UpgradeDialog({ pageId, section, turnOn, expired, livePartyPrice, onClose }: Ask & { pageId: number; expired: boolean; livePartyPrice: string; onClose: () => void }) {
  const d = useDashText();
  const feature = PLUS_FEATURES[section];
  const sold = SOLD_FEATURES[section];
  const [loading, setLoading] = useState<'plus' | 'feature' | null>(null);
  const [error, setError] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  useEffect(() => { closeRef.current = onClose; });

  // For the admin's Activity tab: who opens this box, and for what.
  useEffect(() => { void markPlusBoxOpened(pageId, section).catch(() => {}); }, [pageId, section]);

  useEffect(() => {
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeRef.current(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // Live Party, or with `only`, this feature on its own.
  async function upgrade(only = false) {
    setLoading(only ? 'feature' : 'plus');
    setError('');
    const enable = turnOn ? feature?.setting : undefined;
    if (!(await startPlusCheckout(pageId, { enable, feature: only ? sold?.key : undefined }))) {
      setLoading(null);
      setError(d.plusGate.couldnTOpenCheckoutPlease);
    }
  }

  const name = feature?.name ?? d.plusGate.thisFeature;
  const title = turnOn ? fill(d.plusGate.turnOnForYourGuests, { name }) : fill(d.plusGate.isPartOfPlus, { name });

  return createPortal(
    <div className="dash-plus-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dash-plus-dialog" role="dialog" aria-modal="true" aria-labelledby="dash-plus-title" tabIndex={-1} ref={ref}>
        <button type="button" className="dash-plus-x" onClick={onClose} aria-label={d.plusGate.close}><XMarkIcon /></button>
        <span className="dash-plus-icon" aria-hidden="true"><SparklesIcon /></span>
        <h2 id="dash-plus-title">{title}</h2>
        {/* Two choices, alike: the feature on its own (first), then Live Party. */}
        {sold && (
          <div className="dash-plus-only">
            <p>
              <strong className="dash-plus-only-name">{fill(d.plusGate.onlyName, { name: sold.name })}</strong>
              {boldPrice(d.plusGate.onlyPrice, featurePriceLabel(sold, PLAN_CURRENCY), PLAN_TERM_MONTHS)}
            </p>
            <button type="button" className="dash-plus-only-btn" onClick={() => upgrade(true)} disabled={loading !== null}>
              {loading === 'feature' ? d.plusGate.openingCheckout : fill(d.plusGate.buyOnlyThis, { name: sold.name })}
            </button>
          </div>
        )}
        <div className="dash-plus-only">
          <p>
            <strong className="dash-plus-only-name">Live Party</strong>
            {boldPrice(d.plusGate.livePartyBoxText, livePartyPrice, PLAN_TERM_MONTHS)}{' '}
            <LivePartyLink />
          </p>
          <button type="button" className="dash-plus-only-btn dash-plus-only-btn--go" onClick={() => upgrade()} disabled={loading !== null}>
            {loading === 'plus' ? d.plusGate.openingCheckout : turnOn && feature?.setting ? fill(d.plusGate.andTurnItOn, { v1: expired ? d.plusGate.extend : d.plusGate.upgrade }) : expired ? d.plusGate.extendPlus : d.plusGate.upgradeToPlus}
          </button>
        </div>
        {error && <p className="dash-plus-error" role="alert">{error}</p>}
        <div className="dash-plus-actions">
          <button type="button" className="dash-plus-later" onClick={onClose}>{d.plusGate.notNow}</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

// A price line with the price in bold: "{price} + tax, for {months} months."
function boldPrice(template: string, price: string, months: number) {
  const [before, after = ''] = fill(template, { months }).split('{price}');
  return <>{before}<strong>{price}</strong>{after}</>;
}

// At the top of a Live Party screen on a free page: it's all usable, and when it
// goes live. Nothing on a paid page.
export function PlusSetupNote({ section }: { section: string }) {
  const d = useDashText();
  const { expired, pageId, has, ask } = usePlus();
  const [loading, setLoading] = useState(false);
  if (has(section)) return null;
  const feature = PLUS_FEATURES[section];
  const sold = SOLD_FEATURES[section];
  return (
    <div className="dash-plus-note">
      <span className="dash-plus-badge">Live Party</span>
      <p>
        {expired ? <strong>{d.plusGate.yourPlusTermHasEnded} </strong> : <strong>{d.plusGate.setItAllUpNow} </strong>}
        {sold && feature
          ? fill(d.plusGate.showsOnceBoughtOrPlus, { name: feature.name, price: featurePriceLabel(sold, PLAN_CURRENCY) })
          : feature?.setting
            ? fill(d.plusGate.showsOnYourPageOnce, { name: feature.name })
            : fill(d.plusGate.worksOnceThisEventIs, { v1: feature?.name ?? d.plusGate.this })}
        {' '}<LivePartyLink />
      </p>
      <button
        type="button"
        className="dash-plus-note-btn"
        disabled={loading}
        // A feature sold on its own: the ask offers it alone or Live Party.
        onClick={async () => {
          if (sold) { ask({ section }); return; }
          setLoading(true); if (!(await startPlusCheckout(pageId))) setLoading(false);
        }}
      >
        {loading ? d.plusGate.openingCheckout : sold ? d.plusGate.seeOptions : expired ? d.plusGate.extendPlus : d.plusGate.upgradeToPlus}
      </button>
    </div>
  );
}

// "See everything in Live Party": the public page about the plan, in a new
// tab so the host doesn't lose their place in the dashboard.
export function LivePartyLink({ className = 'dash-plus-link' }: { className?: string }) {
  const d = useDashText();
  return (
    <a href={siteHref(d.plusGate.livePartyPage)} target="_blank" rel="noopener" className={className}>
      {d.plusGate.seeEverythingInPlus} →
    </a>
  );
}

// A small lock for a button that needs Live Party on a free page (or, with
// `section`, that feature, which may be bought on its own).
export function PlusLock({ section }: { section?: string } = {}) {
  const d = useDashText();
  const { paid, has } = usePlus();
  if (section ? has(section) : paid) return null;
  return <LockClosedIcon aria-label={d.plusGate.needsPlus} style={{ width: 14, height: 14, marginRight: 6, verticalAlign: '-2px' }} />;
}
