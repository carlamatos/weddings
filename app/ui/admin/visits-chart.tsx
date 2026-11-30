'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { DailyVisits } from '@/app/lib/admin-visits';
import { c } from './styles';

// Admin → Visits: guests' visitors over time (app/lib/admin-visits.ts,
// fetchDailyVisits), for the last week, month, 6 months or year, per day,
// week (Monday to Sunday) or month. One line (visitors); views are in the
// tooltip. Days before MyGala started counting are left out, not drawn as 0.

const RANGES = [
  { key: 'week', label: 'Week', days: 7 },
  { key: 'month', label: 'Month', days: 30 },
  { key: '6m', label: '6 months', days: 182 },
  { key: 'year', label: 'Year', days: 365 },
] as const;
type Group = 'day' | 'week' | 'month';
const GROUPS: { key: Group; label: string; minDays: number }[] = [
  { key: 'day', label: 'Per day', minDays: 0 },
  { key: 'week', label: 'Per week', minDays: 30 },
  { key: 'month', label: 'Per month', minDays: 182 },
];

// partial: the week or month still under way (today is in it).
type Point = { start: string; end: string; visitors: number; views: number; partial?: boolean };

const fmtDay = (d: string, opts: Intl.DateTimeFormatOptions) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', ...opts });
const mondayOf = (d: string) => {
  const t = new Date(`${d}T12:00:00Z`);
  t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 6) % 7));
  return t.toISOString().slice(0, 10);
};
function label(p: Point, group: Group, long: boolean): string {
  if (group === 'month') return fmtDay(p.start, { month: long ? 'long' : 'short', year: long ? 'numeric' : '2-digit' });
  if (group === 'week') return long ? `Week of ${fmtDay(p.start, { month: 'short', day: 'numeric', year: 'numeric' })}` : fmtDay(p.start, { month: 'short', day: 'numeric' });
  return fmtDay(p.start, long ? { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' } : { month: 'short', day: 'numeric' });
}
// Round axis steps: 1, 2, 5, 10, 20, 50…
function niceMax(max: number): { top: number; step: number } {
  if (max <= 4) return { top: Math.max(max, 1) <= 2 ? 2 : 4, step: 1 };
  const raw = max / 4, mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag;
  return { top: Math.ceil(max / step) * step, step };
}

const H = 240, PAD = { top: 14, right: 16, bottom: 28, left: 40 };

export default function VisitsChart({ days, since }: { days: DailyVisits[]; since: string | null }) {
  const [range, setRange] = useState<(typeof RANGES)[number]['key']>('month');
  const [group, setGroup] = useState<Group>('day');
  const [hover, setHover] = useState<number | null>(null);
  const [width, setWidth] = useState(800);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(320, Math.round(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const rangeDays = RANGES.find((r) => r.key === range)!.days;
  const allowed = GROUPS.filter((g) => rangeDays >= g.minDays);
  const g: Group = allowed.some((x) => x.key === group) ? group : 'day';

  const points = useMemo<Point[]>(() => {
    const inRange = days.slice(-rangeDays).filter((d) => !since || d.day >= since);
    if (g === 'day') return inRange.map((d) => ({ start: d.day, end: d.day, visitors: d.visitors, views: d.views }));
    const m = new Map<string, Point>();
    for (const d of inRange) {
      const k = g === 'week' ? mondayOf(d.day) : `${d.day.slice(0, 7)}-01`;
      const p = m.get(k) ?? { start: k, end: d.day, visitors: 0, views: 0 };
      p.visitors += d.visitors; p.views += d.views; p.end = d.day;
      m.set(k, p);
    }
    const out = [...m.values()];
    const last = out[out.length - 1], today = days[days.length - 1]?.day;
    if (last && today) {
      const t = new Date(`${today}T12:00:00Z`);
      t.setUTCDate(t.getUTCDate() + 1);
      const tomorrow = t.toISOString().slice(0, 10);
      // Not over yet: tomorrow is still in the same week or month.
      last.partial = g === 'week' ? mondayOf(tomorrow) === last.start : tomorrow.slice(0, 7) === last.start.slice(0, 7);
    }
    return out;
  }, [days, rangeDays, g, since]);

  const total = points.reduce((n, p) => n + p.visitors, 0);
  const { top, step } = niceMax(Math.max(0, ...points.map((p) => p.visitors)));
  const plotW = width - PAD.left - PAD.right, plotH = H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (points.length <= 1 ? plotW / 2 : (i / (points.length - 1)) * plotW);
  const y = (v: number) => PAD.top + plotH - (v / top) * plotH;
  const path = (pts: Point[], from: number) => pts.map((p, i) => `${i ? 'L' : 'M'}${x(from + i).toFixed(1)},${y(p.visitors).toFixed(1)}`).join('');
  const line = path(points, 0);
  const area = points.length ? `${line}L${x(points.length - 1).toFixed(1)},${y(0)}L${x(0).toFixed(1)},${y(0)}Z` : '';
  // The period still under way: its segment dashed, so a short week doesn't read as a drop.
  const partial = points.length > 1 && points[points.length - 1].partial;
  const solid = partial ? path(points.slice(0, -1), 0) : line;
  const dashed = partial ? path(points.slice(-2), points.length - 2) : '';
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
  // About one x label per 90px.
  const every = Math.max(1, Math.ceil(points.length / Math.max(2, Math.floor(plotW / 90))));
  const showDots = points.length <= 31;

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    if (!points.length) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * plotW;
    setHover(points.length <= 1 ? 0 : Math.max(0, Math.min(points.length - 1, Math.round((px / plotW) * (points.length - 1)))));
  };
  const h = hover !== null && hover < points.length ? hover : null;

  const chip = (active: boolean): React.CSSProperties => ({
    font: 'inherit', padding: '5px 12px', borderRadius: 999, fontSize: 12, fontWeight: 600, cursor: 'pointer',
    border: `1px solid ${active ? c.ink : c.line}`, background: active ? c.ink : '#fff', color: active ? '#fff' : c.ink,
  });

  return (
    <section style={{ background: '#fff', border: `1px solid ${c.line}`, borderRadius: 12, padding: '14px 16px 10px', marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap', marginBottom: 10 }}>
        <div>
          <h2 style={{ fontSize: 14, margin: 0 }}>Visitors over time</h2>
          <div style={{ fontSize: 12, color: c.soft, marginTop: 2 }}>
            {total.toLocaleString('en-CA')} visitor{total === 1 ? '' : 's'} in the last {RANGES.find((r) => r.key === range)!.label.toLowerCase()}
            {since && days.length && since > days[days.length - rangeDays]?.day ? ` · counted since ${fmtDay(since, { month: 'short', day: 'numeric', year: 'numeric' })}` : ''}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <div role="group" aria-label="Range" style={{ display: 'flex', gap: 4 }}>
            {RANGES.map((r) => <button key={r.key} type="button" aria-pressed={range === r.key} style={chip(range === r.key)} onClick={() => { setRange(r.key); setHover(null); }}>{r.label}</button>)}
          </div>
          <div role="group" aria-label="Group by" style={{ display: 'flex', gap: 4 }}>
            {allowed.map((x) => <button key={x.key} type="button" aria-pressed={g === x.key} style={chip(g === x.key)} onClick={() => { setGroup(x.key); setHover(null); }}>{x.label}</button>)}
          </div>
        </div>
      </div>

      <div ref={box} style={{ position: 'relative' }}>
        {points.length === 0 ? (
          <p style={{ margin: '40px 0', textAlign: 'center', fontSize: 13, color: c.muted }}>No visits counted in this period yet.</p>
        ) : (
          <svg width={width} height={H} role="img" aria-label={`Visitors ${label(points[0], g, true)} to ${label(points[points.length - 1], g, true)}: ${total} in all`} style={{ display: 'block' }}>
            {ticks.map((t) => (
              <g key={t}>
                <line x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} stroke={c.line} strokeWidth={1} />
                <text x={PAD.left - 8} y={y(t)} dy="0.32em" textAnchor="end" fontSize={11} fill={c.muted}>{t.toLocaleString('en-CA')}</text>
              </g>
            ))}
            {points.map((p, i) => i === points.length - 1 || (i % every === 0 && points.length - 1 - i >= every * 0.6) ? (
              <text key={p.start} x={x(i)} y={H - 8} textAnchor={points.length > 1 && i === 0 ? 'start' : points.length > 1 && i === points.length - 1 ? 'end' : 'middle'} fontSize={11} fill={c.muted}>{label(p, g, false)}</text>
            ) : null)}
            <path d={area} fill={c.accent} fillOpacity={0.1} />
            <path d={solid} fill="none" stroke={c.accent} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            {dashed && <path d={dashed} fill="none" stroke={c.accent} strokeWidth={2} strokeDasharray="4 4" strokeLinecap="round" />}
            {(showDots || points.length === 1) && points.map((p, i) => <circle key={p.start} cx={x(i)} cy={y(p.visitors)} r={3} fill={c.accent} stroke="#fff" strokeWidth={1.5} />)}
            {h !== null && (
              <>
                <line x1={x(h)} x2={x(h)} y1={PAD.top} y2={PAD.top + plotH} stroke={c.soft} strokeWidth={1} strokeDasharray="3 3" />
                <circle cx={x(h)} cy={y(points[h].visitors)} r={5} fill={c.accent} stroke="#fff" strokeWidth={2} />
              </>
            )}
            <rect x={PAD.left} y={PAD.top} width={plotW} height={plotH} fill="transparent" onPointerMove={onMove} onPointerLeave={() => setHover(null)} />
          </svg>
        )}
        {h !== null && (
          <div style={{
            position: 'absolute', pointerEvents: 'none', top: Math.max(0, y(points[h].visitors) - 70),
            left: x(h) + 202 > width ? Math.max(0, x(h) - 190) : x(h) + 12, width: 178,
            background: '#fff', border: `1px solid ${c.line}`, borderRadius: 8, padding: '8px 10px', fontSize: 12, boxShadow: '0 6px 18px -8px rgba(36,31,43,.35)',
          }}>
            <div style={{ color: c.soft, marginBottom: 4 }}>{label(points[h], g, true)}{points[h].partial ? ' (so far)' : ''}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: c.ink }}>
              <span style={{ width: 10, height: 2, background: c.accent, borderRadius: 1 }} />
              <strong>{points[h].visitors.toLocaleString('en-CA')}</strong> visitor{points[h].visitors === 1 ? '' : 's'}
            </div>
            <div style={{ color: c.soft, marginTop: 2, paddingLeft: 16 }}>{points[h].views.toLocaleString('en-CA')} view{points[h].views === 1 ? '' : 's'}</div>
          </div>
        )}
      </div>
    </section>
  );
}
