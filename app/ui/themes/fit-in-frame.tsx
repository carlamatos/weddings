'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// Words that must stay inside a drawn frame (Antique's story, on its embossed
// paper card). The card keeps the paper's shape (its aspect-ratio), so a long
// story would run over the carvings: this shrinks the words (CSS zoom, so
// the owner's own text size and the editor's box shrink too, the lines
// re-wrapping) until they fit inside the card's padding, down to MIN. A story too long even then makes the card
// taller, its padding growing with it (the frame's share of the height, from
// --frame-top and --frame-bottom on the card), so the words still sit inside
// the stretched frame.

const MIN = 0.62;

export function FitInFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const card = el?.parentElement;
    if (!el || !card) return;
    let frame = 0;
    let busy = false;

    const fit = () => {
      if (busy || !el.isConnected) return;
      busy = true;
      card.style.height = '';
      card.style.paddingTop = '';
      card.style.paddingBottom = '';
      const cs = getComputedStyle(card);
      const [w, h] = cs.aspectRatio.split('/').map((v) => parseFloat(v));
      const ratio = w && h ? w / h : 0;
      const room = ratio ? card.clientWidth / ratio - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) : 0;
      const tall = () => el.getBoundingClientRect().height;
      const set = (s: number) => { el.style.zoom = s === 1 ? '' : String(Math.round(s * 1000) / 1000); };
      set(1);
      if (room > 0 && tall() > room) {
        // The largest size that fits, by halves.
        let lo = MIN, hi = 1;
        set(MIN);
        if (tall() <= room) {
          for (let i = 0; i < 7; i++) {
            const mid = (lo + hi) / 2;
            set(mid);
            if (tall() <= room) lo = mid; else hi = mid;
          }
          set(lo);
        } else {
          // Still too long: the card grows, and the frame (stretched with it) keeps its share.
          const top = parseFloat(cs.getPropertyValue('--frame-top')) || 0.2;
          const bottom = parseFloat(cs.getPropertyValue('--frame-bottom')) || 0.2;
          const height = tall() / (1 - top - bottom);
          card.style.height = `${height}px`;
          card.style.paddingTop = `${height * top}px`;
          card.style.paddingBottom = `${height * bottom}px`;
        }
      }
      busy = false;
    };
    const later = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); };

    later();
    document.fonts?.ready.then(later).catch(() => {});
    // The card's width (the window), and the words (typed in the editor).
    let lastWidth = card.clientWidth;
    const ro = new ResizeObserver(() => { if (card.clientWidth !== lastWidth) { lastWidth = card.clientWidth; later(); } });
    ro.observe(card);
    const mo = new MutationObserver(later);
    mo.observe(el, { subtree: true, childList: true, characterData: true });
    el.addEventListener('input', later);
    return () => { cancelAnimationFrame(frame); ro.disconnect(); mo.disconnect(); el.removeEventListener('input', later); };
  }, []);

  return <div ref={ref} className="fit-in-frame">{children}</div>;
}
