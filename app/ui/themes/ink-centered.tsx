'use client';

import { useEffect, useRef } from 'react';

// Text centred by its ink, not its letter boxes: script capitals lean and
// swash past their boxes (Antique's initials, in Pinyon Script), so centring
// the boxes leaves them off to one side. Once the font has loaded, measures
// where the strokes really fall and shifts the text so they sit in the
// middle of its line, both ways. Before that (and without JavaScript) it's
// centred the usual way. Needs line-height set on the element.
export function InkCentered({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let live = true;
    const center = () => {
      if (!live || !el.isConnected) return;
      const cs = getComputedStyle(el);
      const ctx = document.createElement('canvas').getContext('2d');
      if (!ctx) return;
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const m = ctx.measureText(text);
      const size = parseFloat(cs.fontSize);
      const lineHeight = cs.lineHeight === 'normal' ? size * 1.2 : parseFloat(cs.lineHeight);
      // across: the box's middle, less the strokes' middle
      const dx = m.width / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
      // down: the line's middle, less the strokes' middle (from the baseline,
      // which sits in the line as the font's ascent and descent place it)
      const baseline = (lineHeight - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
      const dy = lineHeight / 2 - (baseline + (m.actualBoundingBoxDescent - m.actualBoundingBoxAscent) / 2);
      if (Number.isFinite(dx) && Number.isFinite(dy)) el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    };
    document.fonts.ready.then(center);
    // the size changes on phones: measure again
    const ro = new ResizeObserver(() => center());
    ro.observe(el);
    return () => { live = false; ro.disconnect(); };
  }, [text]);

  return <span ref={ref} className={className} style={{ display: 'block' }}>{text}</span>;
}
