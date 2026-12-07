'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { isHideableSection, type HideableSection } from '@/app/lib/section-layout';
import { useDashText } from '@/app/ui/dashboard/dash-text';
import { useSectionLayout } from './section-layout';
import { findSurface } from './SectionBackgrounds';
import { isEditorMutation, sectionBar } from './section-bar';
import { isSectionBgKey } from '@/app/lib/section-background';

// The editor's controls for the page's section layout
// (app/lib/section-layout.ts): ↑ / ↓ on each section, next to "Change
// background", and Hide / Show on the banner, the countdown and the story.
// A hidden section stays in the editor, greyed out, and is left out in
// Preview, as on the guests' page. Each section is found by the <template>
// markers <Sec> puts around it in the editor.

type Unit = {
  key: string;
  bar: HTMLElement;
  movable: boolean;
  first: boolean;
  last: boolean;
};

const CSS = `
  .mg-sec-tools { order: 1; display: inline-flex; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(255,255,255,0.94); box-shadow: 0 2px 10px rgba(0,0,0,0.22); }
  .mg-sec-tools button {
    display: inline-flex; align-items: center; justify-content: center; gap: 5px; min-width: 30px; height: 30px; padding: 0 9px;
    border: none; border-radius: 999px; background: transparent; cursor: pointer;
    font: 600 13px/1 system-ui, -apple-system, 'Segoe UI', sans-serif; color: #241F2B; -webkit-text-fill-color: #241F2B;
    letter-spacing: 0.2px; text-transform: none; text-shadow: none;
  }
  .mg-sec-tools button:hover:not(:disabled) { background: #F2EDE8; }
  .mg-sec-tools button:disabled { opacity: 0.35; cursor: default; }
  .mg-sec-tools button:focus-visible { outline: 3px solid #B6584A; outline-offset: 1px; }
  .mg-sec-tools svg { width: 16px; height: 16px; flex-shrink: 0; }
  .mg-hidden-veil {
    position: absolute; inset: 0; z-index: 35; pointer-events: none;
    background: rgba(236,233,229,0.72); -webkit-backdrop-filter: grayscale(1); backdrop-filter: grayscale(1);
    display: flex; align-items: flex-start; justify-content: center;
  }
  .mg-hidden-veil span {
    margin-top: 18px; padding: 6px 14px; border-radius: 999px; background: #241F2B; color: #fff; -webkit-text-fill-color: #fff;
    font: 600 13px/1.2 system-ui, -apple-system, 'Segoe UI', sans-serif; letter-spacing: 0.2px; text-transform: none;
  }
  .theme-edit-canvas[data-mode="preview"] [data-mg-hidden-el] { display: none !important; }
`;

// The elements between a section's <template> markers.
function unitElements(start: Element): HTMLElement[] {
  const key = start.getAttribute('data-mg-unit');
  const out: HTMLElement[] = [];
  for (let el = start.nextElementSibling; el; el = el.nextElementSibling) {
    if (el.matches(`template[data-mg-unit-end="${key}"]`)) break;
    if (el instanceof HTMLElement && !el.matches('template, style, script, link')) out.push(el);
  }
  return out;
}

const shown = (el: HTMLElement) => el.getBoundingClientRect().height > 0 || getComputedStyle(el).display === 'contents';

export default function SectionArrange() {
  const d = useDashText();
  const layout = useSectionLayout();
  const anchor = useRef<HTMLSpanElement>(null);
  const [units, setUnits] = useState<Unit[]>([]);
  // Sections on the page now: ↑ / ↓ skip the ones that aren't.
  const present = useRef(new Set<string>());

  // Find the sections, and again whenever the page changes.
  useEffect(() => {
    let holder = anchor.current?.previousElementSibling;
    while (holder && !holder.hasAttribute('data-mg-theme')) holder = holder.previousElementSibling;
    if (!(holder instanceof HTMLElement)) return;
    const root = [...holder.children].find((el): el is HTMLElement => el instanceof HTMLElement && !el.matches('style, link, script, meta, noscript')) ?? holder;
    let frame = 0;
    const scan = () => {
      frame = 0;
      const found: Unit[] = [];
      const on = new Set<string>();
      for (const marker of holder.querySelectorAll('template[data-mg-unit]')) {
        const key = marker.getAttribute('data-mg-unit')!;
        const els = unitElements(marker).filter(shown);
        if (!els.length) continue;
        on.add(key);
        // Where the buttons go: the section's background surface (so they
        // join "Change background"), else its first element.
        let host = els.find((el) => getComputedStyle(el).display !== 'contents') ?? els[0];
        const heading = els.map((el) => (el.matches('[data-section-heading]') ? el : el.querySelector<HTMLElement>('[data-section-heading]'))).find(Boolean);
        const hk = heading?.dataset.sectionHeading;
        if (heading && isSectionBgKey(hk)) {
          const surface = findSurface(heading, root, hk);
          if (els.some((el) => el === surface || el.contains(surface))) host = surface;
        }
        found.push({ key, bar: sectionBar(host, key === 'banner' ? 'banner' : 'section'), movable: key !== 'banner', first: false, last: false });
      }
      const movable = found.filter((u) => u.movable);
      if (movable.length) { movable[0].first = true; movable[movable.length - 1].last = true; }
      present.current = on;
      setUnits((prev) => (prev.length === found.length && prev.every((u, i) => u.key === found[i].key && u.bar === found[i].bar && u.first === found[i].first && u.last === found[i].last) ? prev : found));
    };
    scan();
    const observer = new MutationObserver((records) => {
      if (records.every(isEditorMutation)) return;
      if (!frame) frame = requestAnimationFrame(scan);
    });
    observer.observe(holder, { childList: true, subtree: true });
    return () => { observer.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, []);

  // Grey out the hidden sections (and leave them out of Preview).
  const hiddenKey = layout ? [...layout.hidden].sort().join(',') : '';
  useEffect(() => {
    let holder = anchor.current?.previousElementSibling;
    while (holder && !holder.hasAttribute('data-mg-theme')) holder = holder.previousElementSibling;
    if (!holder || !layout) return;
    const added: { el: HTMLElement; veil?: HTMLElement }[] = [];
    for (const marker of holder.querySelectorAll('template[data-mg-unit]')) {
      const key = marker.getAttribute('data-mg-unit')!;
      if (!layout.hidden.has(key)) continue;
      for (const el of unitElements(marker)) {
        el.setAttribute('data-mg-hidden-el', '');
        if (getComputedStyle(el).display === 'contents') { added.push({ el }); continue; }
        if (getComputedStyle(el).position === 'static') el.style.setProperty('position', 'relative');
        const veil = document.createElement('div');
        veil.className = 'mg-hidden-veil';
        veil.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.textContent = d.sectionLayout.hiddenFromGuests;
        veil.appendChild(label);
        el.appendChild(veil);
        added.push({ el, veil });
      }
    }
    return () => { for (const { el, veil } of added) { el.removeAttribute('data-mg-hidden-el'); veil?.remove(); } };
    // units: the sections may have been re-rendered since.
  }, [hiddenKey, units, layout, d]);

  if (!layout) return <span ref={anchor} hidden />;
  const isPresent = (k: string) => present.current.has(k);
  return (
    <>
      <span ref={anchor} hidden />
      <style>{CSS}</style>
      {units.map((u) => {
        const hideable = isHideableSection(u.key);
        if (!u.movable && !hideable) return null;
        const hidden = layout.hidden.has(u.key);
        return createPortal(
          <div className="mg-sec-tools" key={u.key} role="group" aria-label={d.sectionLayout.arrangeSection}>
            {u.movable && (
              <>
                <button type="button" disabled={u.first} title={d.sectionLayout.moveUp} aria-label={d.sectionLayout.moveUp}
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); layout.move(u.key, -1, isPresent); }}>
                  <ArrowIcon up />
                </button>
                <button type="button" disabled={u.last} title={d.sectionLayout.moveDown} aria-label={d.sectionLayout.moveDown}
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); layout.move(u.key, 1, isPresent); }}>
                  <ArrowIcon />
                </button>
              </>
            )}
            {hideable && (
              <button type="button" aria-pressed={hidden}
                title={hidden ? d.sectionLayout.showToGuests : d.sectionLayout.hideFromGuests}
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); layout.toggle(u.key as HideableSection); }}>
                <EyeIcon off={!hidden} />
                <span>{hidden ? d.sectionLayout.show : d.sectionLayout.hide}</span>
              </button>
            )}
          </div>,
          u.bar,
          `tools-${u.key}`,
        );
      })}
    </>
  );
}

function ArrowIcon({ up = false }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {up ? <path d="M12 19V5M5 12l7-7 7 7" /> : <path d="M12 5v14M19 12l-7 7-7-7" />}
    </svg>
  );
}

// An open eye ("Show") or a crossed-out one ("Hide").
function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M3 3l18 18" />}
    </svg>
  );
}
