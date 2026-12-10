'use client';

import { useEffect, useMemo, useState } from 'react';
import { GUEST_GROUPS, TRAVEL, estimateGuests, guestHash, parseGuestHash, type Travel } from '@/app/lib/marketing/guest-count';
import { CURRENCIES, CURRENCY_NAMES, DEFAULT_CURRENCY, currencySymbol, formatMoney, isCurrency, type Currency } from '@/app/lib/marketing/tool-money';
import { CopyLinkButton, NumberField, SavePlanButton } from './tool-fields';
import { COMMON, CURRENCY_NAMES_I18N, GUEST_GROUP_WORDS, GUEST_WORDS, TRAVEL_WORDS, type ToolLang } from '@/app/lib/marketing/tool-words';

// The guest count planner in the guest count guide: the host enters how many
// people they'll invite from each group, and sees how many are likely to
// come, whether they fit the venue, how many tables they need and what the
// catering may cost (see app/lib/marketing/guest-count.ts). Shared with a
// link (#guests=…).

const EXAMPLE: Record<string, number> = { family: 12, extended: 30, close: 20, friends: 25, parents: 10, work: 8, plus: 15, kids: 0 };
const DEFAULT_RATES = Object.fromEntries(GUEST_GROUPS.map((g) => [g.id, g.rate]));

export default function GuestTool({ lang = 'en' }: { lang?: ToolLang }) {
  const w = GUEST_WORDS[lang];
  const c = COMMON[lang];
  const group = (g: { id: string; label: string; hint: string }) => (lang === 'en' ? g : { ...g, ...GUEST_GROUP_WORDS[lang][g.id] });
  const [counts, setCounts] = useState<Record<string, number>>(EXAMPLE);
  const [rates, setRates] = useState<Record<string, number>>(DEFAULT_RATES);
  const [travel, setTravel] = useState<Travel>('local');
  const [capacity, setCapacity] = useState(120);
  const [table, setTable] = useState(10);
  const [cost, setCost] = useState(0);
  const [currency, setCurrency] = useState<Currency>(DEFAULT_CURRENCY);

  useEffect(() => {
    const shared = parseGuestHash(window.location.hash);
    /* eslint-disable react-hooks/set-state-in-effect -- read once from the URL after hydration */
    if (shared) {
      setCounts(Object.fromEntries(GUEST_GROUPS.map((g) => [g.id, shared.counts[g.id] ?? 0])));
      setRates({ ...DEFAULT_RATES, ...shared.rates });
      setTravel(shared.travel);
      setCapacity(shared.capacity);
      setTable(Math.max(2, shared.table));
      setCost(shared.cost);
      if (isCurrency(shared.currency)) setCurrency(shared.currency);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const est = useMemo(() => estimateGuests(counts, rates, travel), [counts, rates, travel]);
  const money = (n: number) => formatMoney(n, currency, c.locale);
  const rate = Math.max(est.averageRate, 1) / 100;
  // Plan for the high end of the range, so a good turnout still fits.
  const room = capacity - est.high;
  const moreInvites = Math.floor(room / rate);
  const fewerInvites = Math.ceil(-room / rate);
  const fill = capacity ? Math.min(100, (est.high / capacity) * 100) : 0;

  return (
    <div className="pt ft" id="guest-tool">
      <div className="pt-step">
        <h3 className="pt-step-title"><span>1</span> {w.step1}</h3>
        <p className="pt-help">{w.help}</p>
        <div className="ft-groups">
          {GUEST_GROUPS.map((g) => (
            <div key={g.id} className="ft-group">
              <p className="ft-group-name"><strong>{group(g).label}</strong><small>{group(g).hint}</small></p>
              <NumberField label={w.invited} value={counts[g.id] ?? 0} onChange={(v) => setCounts((c) => ({ ...c, [g.id]: v }))} min={0} max={2000} />
              <NumberField label={w.likely} value={rates[g.id] ?? g.rate} onChange={(v) => setRates((r) => ({ ...r, [g.id]: v }))} min={0} max={100} step={5} suffix="%" />
            </div>
          ))}
        </div>
        <fieldset className="pt-question" style={{ marginTop: 18 }}>
          <legend>{w.travelLegend}</legend>
          <div className="pt-chips">
            {TRAVEL.map((t) => <button key={t.id} type="button" className="pt-chip" aria-pressed={travel === t.id} onClick={() => setTravel(t.id)}>{lang === 'en' ? t.label : TRAVEL_WORDS[lang][t.id]}</button>)}
          </div>
        </fieldset>
      </div>

      <div className="pt-step">
        <h3 className="pt-step-title"><span>2</span> {w.step2} <em>{c.optional}</em></h3>
        <div className="ft-fields">
          <NumberField label={w.capacity} value={capacity} onChange={setCapacity} min={0} max={5000} step={10} suffix={w.people} />
          <label className="ft-field">
            <span className="ft-label">{w.perTable}</span>
            <select className="ft-input" value={table} onChange={(e) => setTable(Number(e.target.value))}>
              {[6, 8, 10, 12].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <NumberField label={w.catering} value={cost} onChange={setCost} min={0} max={100000} step={5} prefix={currencySymbol(currency, c.locale)} />
          <label className="ft-field">
            <span className="ft-label">{c.currency}</span>
            <select className="ft-input" value={currency} onChange={(e) => isCurrency(e.target.value) && setCurrency(e.target.value)}>
              {CURRENCIES.map((k) => <option key={k} value={k}>{k} · {lang === 'en' ? CURRENCY_NAMES[k] : CURRENCY_NAMES_I18N[lang][k]}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="pt-step" aria-live="polite">
        <h3 className="pt-step-title"><span>3</span> {w.step3}</h3>
        <div className="ft-answer">
          <p className="ft-answer-date">{w.about(est.expected)}</p>
          <p className="ft-answer-note">{w.range(est.low, est.high, est.invited, est.averageRate)}</p>
        </div>
        {capacity > 0 && est.invited > 0 && (
          <div className="ft-capacity">
            <div className="ft-meter" role="img" aria-label={w.fillLabel(Math.round((est.high / capacity) * 100))}>
              <span style={{ width: `${fill}%` }} className={room < 0 ? 'ft-over' : undefined} />
            </div>
            <p>
              {room >= 0 ? w.fits(room, moreInvites) : w.over(-room, fewerInvites)}
            </p>
          </div>
        )}
        <div className="ft-stats">
          <p><strong>{Math.ceil(est.high / table)}</strong><span>{w.tables(table)}</span></p>
          {cost > 0
            ? <p><strong>{money(est.low * cost)} – {money(est.high * cost)}</strong><span>{w.cateringFor(est.low, est.high)}</span></p>
            : <p><strong>{est.invited - est.expected}</strong><span>{w.sayNo}</span></p>}
          <p><strong>{Math.round(est.invited * 0.15)}</strong><span>{w.late}</span></p>
        </div>
        <p className="pt-tip">{w.tip}</p>
        <div className="pt-actions">
          <SavePlanButton hash={guestHash(counts, rates, travel, capacity, table, cost, currency)} what={w.what} lang={lang} />
          <CopyLinkButton hash={guestHash(counts, rates, travel, capacity, table, cost, currency)} label={c.copyLink} lang={lang} />
          <button type="button" className="pt-btn" onClick={() => { setCounts(Object.fromEntries(GUEST_GROUPS.map((g) => [g.id, 0]))); setRates(DEFAULT_RATES); }}>{w.reset}</button>
        </div>
      </div>
    </div>
  );
}
