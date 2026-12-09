'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDownIcon, ArrowUpIcon, EyeIcon, PlusIcon, TrashIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { saveMenuCard } from '@/app/lib/actions';
import { MENU_LIMITS, MENU_MAX_COURSES, type MenuCard, type MenuCourse } from '@/app/lib/menu-card';
import type { SignLook } from '@/app/lib/sign-looks';
import { useDashText } from '@/app/ui/dashboard/dash-text';
import { fill } from '@/app/lib/dash-text/fill';

// The menu card editor (Dashboard → On the day → Menu card): the courses on
// the left, the card as it will print on the right, and Print. The card
// takes the page's theme look (app/lib/sign-looks.ts: its paper, divider and
// lettering), or PLAIN for themes without one. It's printed into a hidden
// iframe so the dashboard never ends up on paper.

const input: React.CSSProperties = {
  padding: '8px 11px', border: '1px solid #EDE8E3', borderRadius: 8, fontSize: 14,
  fontFamily: 'inherit', color: '#241F2B', outline: 'none', width: '100%', boxSizing: 'border-box', background: '#fff',
};
const label: React.CSSProperties = {
  display: 'block', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B6470', marginBottom: 5,
};
const btn: React.CSSProperties = {
  padding: '9px 18px', borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit',
};
const iconBtn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 30, height: 30, border: '1px solid #EDE8E3',
  borderRadius: 7, background: '#fff', color: '#6B6470', cursor: 'pointer', padding: 0,
};

// A plain, elegant card for themes without a look: white, a fine double rule.
const PLAIN: SignLook = {
  paper: '',
  box: { top: 13, right: 13, bottom: 12, left: 13 },
  divider: '',
  fontsHref: '',
  titleFont: "Georgia, 'Times New Roman', serif",
  bodyFont: "Georgia, 'Times New Roman', serif",
  ink: '#241F2B',
  accent: '#6B5B4B',
  qrBackground: '#FFFFFF',
};

type Layout = 'two' | 'one';
// The cards' sizes in inches, menu-shaped (4 : 9): two 4 × 9 menus side by
// side on a portrait page, or one large one filling it.
const CARD = { two: { w: 4, h: 9 }, one: { w: 4.6, h: 10.35 } } as const;
// The theme's menu paper and the space for its words.
const paperOf = (look: SignLook) => look.menuPaper ?? look.paper;
const boxOf = (look: SignLook) => look.menuBox ?? look.box;

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

// How much the words shrink so every course fits inside the paper's frame:
// 1 for a usual menu, less for a long one. Heights in points on a 4 × 9 menu.
function fitScale(menu: MenuCard, look: SignLook): number {
  const b = boxOf(look);
  const room = CARD.two.h * 72 * (1 - (b.top + b.bottom) / 100);
  const head = (menu.title ? 44 : 0) + (menu.subtitle ? 18 : 0) + (look.divider ? 26 : 10) + 12;
  const body = menu.courses.reduce((sum, c) => sum + (c.course ? 14 : 0) + (c.dish ? 20 : 0) + (c.note ? 15 : 0) + 14, 0);
  return Math.max(0.55, Math.min(1, room / (head + body)));
}

export function MenuCardEditor({ pageId, initial, look: themeLook, meals }: {
  pageId: number;
  initial: MenuCard;
  look?: SignLook;
  // The RSVP's meal choices, when the host asks guests to choose (rsvp-meals).
  meals: string[] | null;
}) {
  const d = useDashText();
  const t = d.menuCard;
  const look = themeLook ?? PLAIN;
  const [menu, setMenu] = useState<MenuCard>(initial);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | { error: string }>('idle');
  const [layout, setLayout] = useState<Layout>('two');
  const frameRef = useRef<HTMLIFrameElement>(null);
  const dirty = JSON.stringify(menu) !== saved;
  const k = fitScale(menu, look);

  const setCourse = (i: number, patch: Partial<MenuCourse>) => {
    setMenu((m) => ({ ...m, courses: m.courses.map((c, j) => (j === i ? { ...c, ...patch } : c)) }));
    setState('idle');
  };
  const move = (i: number, dir: -1 | 1) => {
    setMenu((m) => {
      const j = i + dir;
      if (j < 0 || j >= m.courses.length) return m;
      const courses = [...m.courses];
      [courses[i], courses[j]] = [courses[j], courses[i]];
      return { ...m, courses };
    });
    setState('idle');
  };
  const remove = (i: number) => { setMenu((m) => ({ ...m, courses: m.courses.filter((_, j) => j !== i) })); setState('idle'); };
  const add = () => { setMenu((m) => (m.courses.length >= MENU_MAX_COURSES ? m : { ...m, courses: [...m.courses, { course: '', dish: '', note: '' }] })); setState('idle'); };
  // The RSVP's meals as the main course's choices, one per line.
  const fromMeals = () => {
    if (!meals?.length) return;
    setMenu((m) => {
      const rest = m.courses.filter((c) => c.dish || c.note);
      const mains = meals.slice(0, MENU_MAX_COURSES).map((dish, i) => ({ course: i === 0 ? t.choiceOfMain : '', dish, note: '' }));
      return { ...m, courses: [...mains, ...rest].slice(0, MENU_MAX_COURSES) };
    });
    setState('idle');
  };

  async function save(): Promise<boolean> {
    setState('saving');
    let res: Awaited<ReturnType<typeof saveMenuCard>>;
    try { res = await saveMenuCard(pageId, menu); } catch { res = { ok: false, error: t.saveError }; }
    if (!res.ok) { setState({ error: res.error }); return false; }
    setMenu(res.menu);
    setSaved(JSON.stringify(res.menu));
    setState('saved');
    return true;
  }

  async function print() {
    const frame = frameRef.current;
    if (!frame) return;
    if (dirty) await save();
    frame.onload = () => {
      frame.onload = null;
      const win = frame.contentWindow;
      // Waits for the theme's fonts, so the title prints in its own lettering.
      const ready = win?.document.fonts?.ready ?? Promise.resolve();
      Promise.race([ready, new Promise((r) => setTimeout(r, 2500))]).then(() => { win?.focus(); win?.print(); });
    };
    frame.srcdoc = menuDoc(menu, look, layout, k);
  }

  const [previewing, setPreviewing] = useState(false);
  useEffect(() => {
    if (!previewing) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setPreviewing(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewing]);

  const courses = menu.courses;
  return (
    <section style={{ background: '#fff', border: '1px solid #EDE8E3', borderRadius: 12, padding: 22, marginBottom: 28, maxWidth: 940 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 28, alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 380px', minWidth: 0 }}>
          <label style={label} htmlFor="menu-title">{t.titleLabel}</label>
          <input id="menu-title" style={input} value={menu.title} maxLength={MENU_LIMITS.title} onChange={(e) => { setMenu({ ...menu, title: e.target.value }); setState('idle'); }} />
          <label style={{ ...label, marginTop: 12 }} htmlFor="menu-subtitle">{t.subtitleLabel}</label>
          <input id="menu-subtitle" style={input} value={menu.subtitle} maxLength={MENU_LIMITS.subtitle} onChange={(e) => { setMenu({ ...menu, subtitle: e.target.value }); setState('idle'); }} />

          <p style={{ ...label, marginTop: 18 }}>{t.coursesLabel}</p>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
            {courses.map((c, i) => (
              <li key={i} style={{ border: '1px solid #EDE8E3', borderRadius: 10, padding: 10, background: '#FBF9F7' }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 6 }}>
                  <input aria-label={fill(t.courseNameN, { n: i + 1 })} placeholder={t.coursePlaceholder} style={{ ...input, flex: 1, fontWeight: 600 }} value={c.course} maxLength={MENU_LIMITS.course} onChange={(e) => setCourse(i, { course: e.target.value })} />
                  <button type="button" style={iconBtn} onClick={() => move(i, -1)} disabled={i === 0} aria-label={t.moveUp}><ArrowUpIcon width={15} /></button>
                  <button type="button" style={iconBtn} onClick={() => move(i, 1)} disabled={i === courses.length - 1} aria-label={t.moveDown}><ArrowDownIcon width={15} /></button>
                  <button type="button" style={iconBtn} onClick={() => remove(i)} aria-label={t.remove}><TrashIcon width={15} /></button>
                </div>
                <input aria-label={fill(t.dishN, { n: i + 1 })} placeholder={t.dishPlaceholder} style={{ ...input, marginBottom: 6 }} value={c.dish} maxLength={MENU_LIMITS.dish} onChange={(e) => setCourse(i, { dish: e.target.value })} />
                <input aria-label={fill(t.noteN, { n: i + 1 })} placeholder={t.notePlaceholder} style={input} value={c.note} maxLength={MENU_LIMITS.note} onChange={(e) => setCourse(i, { note: e.target.value })} />
              </li>
            ))}
          </ol>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            <button type="button" onClick={add} disabled={courses.length >= MENU_MAX_COURSES} style={{ ...btn, padding: '7px 12px', fontSize: 13, border: '1px solid #DDD5CE', background: '#fff', color: '#241F2B', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <PlusIcon width={15} />{t.addCourse}
            </button>
            {meals && meals.length > 0 && (
              <button type="button" onClick={fromMeals} style={{ ...btn, padding: '7px 12px', fontSize: 13, border: '1px solid #DDD5CE', background: '#fff', color: '#241F2B' }}>{t.fromMeals}</button>
            )}
          </div>

          <fieldset style={{ border: 'none', padding: 0, margin: '18px 0 0' }}>
            <legend style={label}>{t.printLayout}</legend>
            {([['two', t.twoPerPage, t.twoPerPageSub], ['one', t.onePerPage, t.onePerPageSub]] as const).map(([value, name, sub]) => (
              <label key={value} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: '#241F2B', marginBottom: 6, cursor: 'pointer' }}>
                <input type="radio" name="menu-layout" value={value} checked={layout === value} onChange={() => setLayout(value)} style={{ marginTop: 3 }} />
                <span>{name} <span style={{ color: '#6B6470' }}>— {sub}</span></span>
              </label>
            ))}
          </fieldset>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginTop: 14 }}>
            <button type="button" onClick={print} style={{ ...btn, border: 'none', background: '#B6584A', color: '#fff' }}>{t.print}</button>
            <button type="button" onClick={save} disabled={!dirty || state === 'saving'} style={{ ...btn, border: '1px solid #DDD5CE', background: '#fff', color: '#241F2B', opacity: dirty ? 1 : 0.6 }}>
              {state === 'saving' ? t.saving : t.save}
            </button>
            <span role="status" style={{ fontSize: 13, color: typeof state === 'object' ? '#B91C1C' : '#3D6B46' }}>
              {typeof state === 'object' ? state.error : state === 'saved' && !dirty ? t.saved : ''}
            </span>
          </div>
          {k < 1 && <p style={{ fontSize: 12, color: '#6B6470', margin: '10px 0 0', lineHeight: 1.5 }}>{t.longMenuHint}</p>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          <MenuPreview menu={menu} look={look} k={k} />
          <button type="button" onClick={() => setPreviewing(true)} style={{ ...btn, padding: '7px 14px', fontSize: 13, border: '1px solid #DDD5CE', background: '#fff', color: '#241F2B', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <EyeIcon width={15} aria-hidden="true" />{t.previewLarge}
          </button>
        </div>
      </div>
      {previewing && (
        // The card at a size to read and admire, in the theme's design.
        <div role="dialog" aria-modal="true" aria-label={t.previewLarge} onClick={() => setPreviewing(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(36,31,43,0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, overflowY: 'auto' }}>
          <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
            <MenuPreview menu={menu} look={look} k={k} width="min(440px, 86vw, calc((100vh - 110px) * 4 / 9))" />
            <button type="button" autoFocus onClick={() => setPreviewing(false)} style={{ ...btn, border: 'none', background: '#fff', color: '#241F2B', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <XMarkIcon width={16} aria-hidden="true" />{t.closePreview}
            </button>
          </div>
        </div>
      )}
      <iframe ref={frameRef} title={t.printable} aria-hidden="true" tabIndex={-1} style={{ position: 'fixed', right: 0, bottom: 0, width: 0, height: 0, border: 0 }} />
    </section>
  );
}

// The card on screen, sized like a 4 × 9 menu (1pt = 100/288 of its width).
// Also shown on a premium theme's demo (app/ui/themes/matching-set-view.tsx); k defaults to the fit for this menu.
export function MenuPreview({ menu, look, k: given, width = 260 }: { menu: MenuCard; look: SignLook; k?: number; width?: number | string }) {
  const k = given ?? fitScale(menu, look);
  const b = boxOf(look);
  const paper = paperOf(look);
  const pt = (n: number) => `${(n * k * 100) / 288}cqw`;
  return (
    <div style={{ width, maxWidth: '100%', flexShrink: 0, aspectRatio: '4 / 9', position: 'relative', containerType: 'inline-size', color: look.ink, boxShadow: '0 12px 28px -14px rgba(36,31,43,0.45)', ...(paper ? { background: `url(${paper}) center / 100% 100% no-repeat` } : { background: '#fff', border: '1px solid #EDE8E3' }) }}>
      {look.fontsHref && <link rel="stylesheet" href={look.fontsHref} />}
      {!paper && <div aria-hidden="true" style={{ position: 'absolute', inset: '5.5cqw', border: `1px solid ${look.accent}55`, pointerEvents: 'none' }} />}
      <div style={{ position: 'absolute', top: `${b.top}%`, right: `${b.right}%`, bottom: `${b.bottom}%`, left: `${b.left}%`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', overflow: 'hidden' }}>
        {menu.title && <p style={{ fontFamily: look.titleFont, color: look.accent, fontSize: pt(34), lineHeight: 1.1, margin: 0 }}>{menu.title}</p>}
        {menu.subtitle && <p style={{ fontFamily: look.bodyFont, fontSize: pt(8.5), letterSpacing: '0.18em', textTransform: 'uppercase', margin: `${pt(4)} 0 0`, opacity: 0.85 }}>{menu.subtitle}</p>}
        {look.divider
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={look.divider} alt="" style={{ width: '62%', height: 'auto', display: 'block', margin: `${pt(8)} 0 ${pt(10)}` }} />
          : <span aria-hidden="true" style={{ display: 'block', width: '22%', height: 1, background: look.accent, margin: `${pt(10)} 0 ${pt(12)}` }} />}
        {menu.courses.map((c, i) => (
          <div key={i} style={{ margin: `0 0 ${pt(12)}` }}>
            {c.course && <p style={{ fontFamily: look.bodyFont, color: look.accent, fontSize: pt(8), letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600, margin: 0 }}>{c.course}</p>}
            {c.dish && <p style={{ fontFamily: look.bodyFont, fontSize: pt(13.5), lineHeight: 1.25, margin: `${pt(2)} 0 0` }}>{c.dish}</p>}
            {c.note && <p style={{ fontFamily: look.bodyFont, fontStyle: 'italic', fontSize: pt(9.5), lineHeight: 1.3, margin: `${pt(1)} 0 0`, opacity: 0.85 }}>{c.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

// The printed sheet: two 5 × 7 cards on a landscape page, or one large card;
// the same layout as the preview, in points, scaled up for the large card.
function menuDoc(menu: MenuCard, look: SignLook, layout: Layout, k: number): string {
  const abs = (path: string) => (path.startsWith('/') ? `${window.location.origin}${path}` : path);
  const size = CARD[layout];
  const s = k * (size.w / CARD.two.w); // the large card is the small one, bigger
  const pt = (n: number) => `${(n * s).toFixed(2)}pt`;
  const b = boxOf(look);
  const paper = paperOf(look);
  const courses = menu.courses.map((c) => `
    <div class="course">
      ${c.course ? `<p class="label">${escapeHtml(c.course)}</p>` : ''}
      ${c.dish ? `<p class="dish">${escapeHtml(c.dish)}</p>` : ''}
      ${c.note ? `<p class="note">${escapeHtml(c.note)}</p>` : ''}
    </div>`).join('');
  const card = `
    <div class="card">
      ${paper ? '' : '<div class="rule"></div>'}
      <div class="inner">
        ${menu.title ? `<h1>${escapeHtml(menu.title)}</h1>` : ''}
        ${menu.subtitle ? `<p class="sub">${escapeHtml(menu.subtitle)}</p>` : ''}
        ${look.divider ? `<img class="divider" src="${escapeHtml(abs(look.divider))}" alt="">` : '<span class="line"></span>'}
        ${courses}
      </div>
    </div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(menu.title || 'Menu')}</title>
    ${look.fontsHref ? `<link rel="stylesheet" href="${escapeHtml(look.fontsHref)}">` : ''}
    <style>
      @page { size: letter portrait; margin: 0.2in; }
      * { box-sizing: border-box; }
      body { margin: 0; font-family: ${look.bodyFont}; color: ${look.ink}; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .sheet { display: grid; justify-content: center; align-content: center; gap: 0.12in; grid-template-columns: repeat(${layout === 'two' ? 2 : 1}, ${size.w}in); grid-auto-rows: ${size.h}in; }
      .card { position: relative; ${paper ? `background: url("${abs(paper)}") center / 100% 100% no-repeat;` : 'background: #fff;'} break-inside: avoid; }
      .rule { position: absolute; inset: 0.27in; border: 1px solid ${look.accent}55; }
      .inner { position: absolute; top: ${b.top}%; right: ${b.right}%; bottom: ${b.bottom}%; left: ${b.left}%;
               display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; overflow: hidden; }
      p { margin: 0; }
      h1 { font-family: ${look.titleFont}; font-weight: 400; color: ${look.accent}; font-size: ${pt(34)}; line-height: 1.1; margin: 0; }
      .sub { font-size: ${pt(8.5)}; letter-spacing: 0.18em; text-transform: uppercase; margin-top: ${pt(4)}; opacity: 0.85; }
      .divider { display: block; width: 62%; height: auto; margin: ${pt(8)} 0 ${pt(10)}; }
      .line { display: block; width: 22%; height: 1px; background: ${look.accent}; margin: ${pt(10)} 0 ${pt(12)}; }
      .course { margin-bottom: ${pt(12)}; }
      .label { color: ${look.accent}; font-size: ${pt(8)}; letter-spacing: 0.2em; text-transform: uppercase; font-weight: 600; }
      .dish { font-size: ${pt(13.5)}; line-height: 1.25; margin-top: ${pt(2)}; }
      .note { font-style: italic; font-size: ${pt(9.5)}; line-height: 1.3; margin-top: ${pt(1)}; opacity: 0.85; }
    </style></head><body><div class="sheet">${layout === 'two' ? card + card : card}</div></body></html>`;
}
