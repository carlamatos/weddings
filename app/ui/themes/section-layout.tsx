'use client';

import { createContext, Fragment, useCallback, useContext, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import { updatePageSetting } from '@/app/lib/actions';
import {
  mergeSectionOrder, SECTION_ORDER_SETTING, sectionShowSetting,
  type HideableSection, type SectionUnitKey,
} from '@/app/lib/section-layout';

// The page's section layout (app/lib/section-layout.ts) for the theme being
// shown. On the guests' page: hidden sections aren't rendered and the rest
// come in the owner's order. In the editor (pageId set): every section is
// rendered, a hidden one greyed out (SectionArrange.tsx), and moving or hiding
// one saves at once and shows straight away.

type Layout = {
  order: string[]; // the saved order (may name sections this theme doesn't have)
  hidden: ReadonlySet<string>;
  pageId?: number; // editor only
  setThemeKeys: (keys: string[]) => void; // this theme's sections, in its own order
  move: (key: string, dir: -1 | 1, present: (key: string) => boolean) => void;
  toggle: (key: HideableSection) => void;
  reset: () => void;
};

const LayoutContext = createContext<Layout | null>(null);

export function useSectionLayout() {
  return useContext(LayoutContext);
}

export function SectionLayoutProvider({
  order: initialOrder,
  hidden: initialHidden,
  pageId,
  children,
}: {
  order: string[];
  hidden: string[];
  pageId?: number;
  children: React.ReactNode;
}) {
  const [order, setOrder] = useState<string[]>(initialOrder);
  const [hidden, setHidden] = useState<ReadonlySet<string>>(() => new Set(initialHidden));
  const themeKeys = useRef<string[]>([]);
  const [, startTransition] = useTransition();

  const move = useCallback((key: string, dir: -1 | 1, present: (key: string) => boolean) => {
    if (!pageId) return;
    const current = mergeSectionOrder(themeKeys.current, order);
    const i = current.indexOf(key);
    if (i === -1) return;
    // Past the next section that's on the page (ones switched off are skipped).
    let j = i + dir;
    while (j >= 0 && j < current.length && !present(current[j])) j += dir;
    if (j < 0 || j >= current.length) return;
    const next = current.filter((k) => k !== key);
    next.splice(next.indexOf(current[j]) + (dir === 1 ? 1 : 0), 0, key);
    // Keep the places of sections this theme doesn't have (another theme's).
    const saved = [...next, ...order.filter((k) => !next.includes(k))];
    setOrder(saved);
    startTransition(() => updatePageSetting(pageId, SECTION_ORDER_SETTING, saved.join(',')));
  }, [order, pageId]);

  const toggle = useCallback((key: HideableSection) => {
    if (!pageId) return;
    const hide = !hidden.has(key);
    setHidden((prev) => {
      const next = new Set(prev);
      if (hide) next.add(key); else next.delete(key);
      return next;
    });
    startTransition(() => updatePageSetting(pageId, sectionShowSetting(key), hide ? 'false' : 'true'));
  }, [hidden, pageId]);

  const reset = useCallback(() => {
    if (!pageId) return;
    setOrder([]);
    startTransition(() => updatePageSetting(pageId, SECTION_ORDER_SETTING, ''));
  }, [pageId]);

  const setThemeKeys = useCallback((keys: string[]) => { themeKeys.current = keys; }, []);
  const value = useMemo(() => ({ order, hidden, pageId, setThemeKeys, move, toggle, reset }), [order, hidden, pageId, setThemeKeys, move, toggle, reset]);
  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
}

// One section of a theme (or its banner): <Sec unit="story">…</Sec>. Hidden
// ones aren't rendered on the guests' page. In the editor it is wrapped in
// two empty <template> markers so the editor's controls can find it.
// whenHidden: what the guests' page shows in its place when it's hidden
// (a banner that holds the RSVP card keeps the card).
export function Sec({ unit, whenHidden, children }: { unit: SectionUnitKey | 'banner'; whenHidden?: React.ReactNode; children?: React.ReactNode }) {
  const layout = useContext(LayoutContext);
  if (!layout) return <>{children}</>;
  const hidden = layout.hidden.has(unit);
  if (!layout.pageId) return hidden ? <>{whenHidden}</> : <>{children}</>;
  return (
    <>
      <template data-mg-unit={unit} data-mg-unit-hidden={hidden ? '' : undefined} />
      {children}
      <template data-mg-unit-end={unit} />
    </>
  );
}

// The sections of a theme in the page's order (SectionOrder.tsx hands them over).
export function OrderedSections({ units }: { units: { key: string; node: React.ReactNode }[] }) {
  const layout = useContext(LayoutContext);
  const keys = units.map((u) => u.key);
  const keyList = keys.join(',');
  const setThemeKeys = layout?.setThemeKeys;
  useEffect(() => { setThemeKeys?.(keyList ? keyList.split(',') : []); }, [setThemeKeys, keyList]);
  const order = layout ? mergeSectionOrder(keys, layout.order) : keys;
  const byKey = new Map(units.map((u) => [u.key, u.node]));
  return <>{order.map((k) => <Fragment key={k}>{byKey.get(k)}</Fragment>)}</>;
}
