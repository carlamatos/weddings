'use client';

import { useEffect, useMemo, useState } from 'react';
import { BUDGET_CATEGORIES, MAX_PRIORITIES, budgetHash, parseBudgetHash, splitBudget } from '@/app/lib/marketing/wedding-budget';
import { CURRENCIES, CURRENCY_NAMES, DEFAULT_CURRENCY, currencySymbol, formatMoney, isCurrency, type Currency } from '@/app/lib/marketing/tool-money';
import { CopyLinkButton, NumberField, SavePlanButton } from './tool-fields';
import { BUDGET_CATEGORY_WORDS, BUDGET_WORDS, COMMON, CURRENCY_NAMES_I18N, type ToolLang } from '@/app/lib/marketing/tool-words';

// The wedding budget calculator in the budget guide: the couple enters their
// total and guest count, picks up to three must-haves and anything they're
// skipping, and sees what each part of the wedding gets (see
// app/lib/marketing/wedding-budget.ts). Shared with a link
// (#budget=total.guests.currency.priorities.skipped).

const CHOICES = BUDGET_CATEGORIES.filter((c) => c.id !== 'buffer');

export default function BudgetTool({ lang = 'en' }: { lang?: ToolLang }) {
  const w = BUDGET_WORDS[lang];
  const c = COMMON[lang];
  // A category's name and what it covers, in the page's language.
  const cat = (x: { id: string; label: string; covers: string }) => (lang === 'en' ? x : { ...x, ...BUDGET_CATEGORY_WORDS[lang][x.id] });
  const [total, setTotal] = useState(30000);
  const [guests, setGuests] = useState(100);
  const [currency, setCurrency] = useState<Currency>(DEFAULT_CURRENCY);
  const [priorities, setPriorities] = useState<string[]>([]);
  const [skipped, setSkipped] = useState<string[]>([]);

  // Open a shared budget.
  useEffect(() => {
    const shared = parseBudgetHash(window.location.hash);
    /* eslint-disable react-hooks/set-state-in-effect -- read once from the URL after hydration */
    if (shared) {
      setTotal(shared.total);
      setGuests(shared.guests);
      if (isCurrency(shared.currency)) setCurrency(shared.currency);
      setPriorities(shared.priorities);
      setSkipped(shared.skipped);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const lines = useMemo(() => splitBudget(total, priorities, skipped).map((l) => ({ ...l, ...(lang === 'en' ? {} : BUDGET_CATEGORY_WORDS[lang][l.id]) })), [total, priorities, skipped, lang]);
  const money = (n: number) => formatMoney(n, currency, c.locale);
  const food = lines.find((l) => l.id === 'food')!;

  const togglePriority = (id: string) => {
    setPriorities((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < MAX_PRIORITIES ? [...p, id] : p));
    setSkipped((s) => s.filter((x) => x !== id));
  };
  const toggleSkip = (id: string) => {
    setSkipped((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    setPriorities((p) => p.filter((x) => x !== id));
  };

  return (
    <div className="pt ft" id="budget-tool">
      <div className="pt-step">
        <h3 className="pt-step-title"><span>1</span> {w.step1}</h3>
        <div className="ft-fields">
          <NumberField label={w.total} value={total} onChange={setTotal} min={0} max={10000000} step={1000} prefix={currencySymbol(currency, c.locale)} />
          <NumberField label={w.guests} value={guests} onChange={setGuests} min={1} max={2000} step={5} />
          <label className="ft-field">
            <span className="ft-label">{c.currency}</span>
            <select className="ft-input" value={currency} onChange={(e) => isCurrency(e.target.value) && setCurrency(e.target.value)}>
              {CURRENCIES.map((k) => <option key={k} value={k}>{k} · {lang === 'en' ? CURRENCY_NAMES[k] : CURRENCY_NAMES_I18N[lang][k]}</option>)}
            </select>
          </label>
        </div>
      </div>

      <div className="pt-step">
        <h3 className="pt-step-title"><span>2</span> {w.step2} <em>{c.optional}</em></h3>
        <p className="pt-help">{w.help(MAX_PRIORITIES)}</p>
        <fieldset className="pt-question">
          <legend>{w.mustHaves}</legend>
          <div className="pt-chips">
            {CHOICES.map((x) => (
              <button key={x.id} type="button" className="pt-chip" aria-pressed={priorities.includes(x.id)}
                disabled={!priorities.includes(x.id) && priorities.length >= MAX_PRIORITIES}
                onClick={() => togglePriority(x.id)}>
                {cat(x).label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="pt-question">
          <legend>{w.skipping}</legend>
          <div className="pt-chips">
            {CHOICES.filter((x) => ['planner', 'music', 'transport', 'favours', 'cake', 'paper'].includes(x.id)).map((x) => (
              <button key={x.id} type="button" className="pt-chip ft-chip-skip" aria-pressed={skipped.includes(x.id)} onClick={() => toggleSkip(x.id)}>
                {cat(x).label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="pt-step">
        <h3 className="pt-step-title"><span>3</span> {w.step3}</h3>
        <div className="ft-bar" role="img" aria-label={lines.filter((l) => l.percent > 0).map((l) => `${l.label} ${Math.round(l.percent)}%`).join(', ')}>
          {lines.filter((l) => l.percent > 0).map((l) => <span key={l.id} style={{ flexGrow: l.percent, background: l.color }} title={`${l.label}: ${money(l.amount)}`} />)}
        </div>
        <div className="ft-stats">
          <p><strong>{money(total / Math.max(guests, 1))}</strong><span>{w.perGuest}</span></p>
          <p><strong>{money(food.amount / Math.max(guests, 1))}</strong><span>{w.perGuestFood}</span></p>
          <p><strong>{money((total * 5) / 100)}</strong><span>{w.surprises}</span></p>
        </div>
        <table className="ft-table">
          <thead>
            <tr><th scope="col">{w.category}</th><th scope="col" className="ft-num">{w.share}</th><th scope="col" className="ft-num">{w.amount}</th></tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.id} className={l.skipped ? 'ft-row-off' : undefined}>
                <th scope="row">
                  <span className="ft-dot" style={{ background: l.color }} aria-hidden="true" />
                  <span className="ft-cat">
                    <strong>{l.label}{l.priority && <em className="ft-tag">{w.mustHave}</em>}{l.skipped && <em className="ft-tag ft-tag--off">{w.skipped}</em>}</strong>
                    <small>{l.covers}</small>
                  </span>
                </th>
                <td className="ft-num">{Math.round(l.percent)}%</td>
                <td className="ft-num">{money(l.amount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr><th scope="row">{w.total2}</th><td className="ft-num">100%</td><td className="ft-num">{money(total)}</td></tr>
          </tfoot>
        </table>
        <p className="pt-tip">{w.tip(money(total / Math.max(guests, 1)))}</p>
        <div className="pt-actions">
          <SavePlanButton hash={budgetHash(total, guests, currency, priorities, skipped)} what={w.what} lang={lang} />
          <CopyLinkButton hash={budgetHash(total, guests, currency, priorities, skipped)} label={c.copyLink} lang={lang} />
          <button type="button" className="pt-btn" onClick={() => { setPriorities([]); setSkipped([]); }}>{w.reset}</button>
        </div>
      </div>
    </div>
  );
}
