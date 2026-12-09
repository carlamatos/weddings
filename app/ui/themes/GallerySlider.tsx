'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { GalleryImage } from '@/app/lib/definitions';
import { GalleryLightbox } from './GallerySection';

// The moments as a slider (premium themes): one photo at a time in the
// middle, its neighbours peeking in at the sides. Swipe or scroll it
// (native scroll-snap), use the arrows or the arrow keys, or let it turn on
// its own every few seconds (paused while the visitor is on it, and off for
// reduced motion). Tapping the middle photo opens the full-screen viewer.
// Plain looks here; a theme dresses it through the gs-* class names.

const AUTOPLAY_MS = 5200;

export function GallerySlider({ images, label = 'Photos' }: { images: GalleryImage[]; label?: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  // The active slide for the timer and resize, without restarting them.
  const activeRef = useRef(0);
  useEffect(() => { activeRef.current = active; }, [active]);

  const goTo = useCallback((i: number, smooth = true) => {
    const track = trackRef.current;
    const n = images.length;
    if (!track || !n) return;
    const slide = track.children[((i % n) + n) % n] as HTMLElement | undefined;
    if (!slide) return;
    track.scrollTo({ left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' });
  }, [images.length]);

  // The slide nearest the middle is the active one.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bestD = Infinity;
      Array.from(track.children).forEach((el, i) => {
        const s = el as HTMLElement;
        const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      setActive(best);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    track.addEventListener('scroll', onScroll, { passive: true });
    const onResize = () => goTo(activeRef.current, false);
    window.addEventListener('resize', onResize);
    return () => { track.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); if (frame) cancelAnimationFrame(frame); };
  }, [goTo]);

  // Turns on its own, unless paused, off screen, open, or reduced motion.
  useEffect(() => {
    if (images.length < 2 || paused || open !== null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const track = trackRef.current;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 });
    if (track) io.observe(track);
    const id = window.setInterval(() => {
      if (visible && !document.hidden) goTo(activeRef.current + 1);
    }, AUTOPLAY_MS);
    return () => { window.clearInterval(id); io.disconnect(); };
  }, [images.length, paused, open, goTo]);

  if (!images.length) return null;
  const n = images.length;

  return (
    <div
      className="gallery-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={() => setPaused(true)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1); }
      }}
    >
      <style>{SLIDER_CSS}</style>
      <div className="gs-track" ref={trackRef}>
        {images.map((img, i) => (
          <button
            key={img.id}
            type="button"
            className={`gs-slide${i === active ? ' is-active' : ''}`}
            aria-label={`${i + 1} / ${n}`}
            aria-current={i === active ? 'true' : undefined}
            onClick={() => (i === active ? setOpen(i) : goTo(i))}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.image_path} alt={img.image_name} loading={i < 3 ? 'eager' : 'lazy'} draggable={false} />
          </button>
        ))}
      </div>
      {n > 1 && (
        <div className="gs-nav">
          <button type="button" className="gs-arrow" onClick={() => goTo(active - 1)} aria-label="Previous photo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <span className="gs-count" aria-live="polite">{String(active + 1).padStart(2, '0')} <span className="gs-count-sep">/</span> {String(n).padStart(2, '0')}</span>
          <button type="button" className="gs-arrow" onClick={() => goTo(active + 1)} aria-label="Next photo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
      )}
      <GalleryLightbox images={images} index={open} onChange={setOpen} />
    </div>
  );
}

// Structure only: the track scrolls sideways and snaps each photo to the
// middle; padding lets the first and last photos reach the middle too.
const SLIDER_CSS = `
  .gallery-slider { --gs-w: clamp(240px, 42vw, 520px); position: relative; }
  .gallery-slider .gs-track { display: flex; gap: clamp(18px, 3vw, 40px); overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
    padding: 28px calc(50% - var(--gs-w) / 2) 40px; overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; }
  .gallery-slider .gs-track::-webkit-scrollbar { display: none; }
  .gallery-slider .gs-slide { flex: 0 0 var(--gs-w); scroll-snap-align: center; padding: 0; border: 0; background: none; cursor: pointer; position: relative;
    transform: scale(0.86); opacity: 0.55; transition: transform 0.8s cubic-bezier(.2,.7,.2,1), opacity 0.8s ease; }
  .gallery-slider .gs-slide.is-active { transform: none; opacity: 1; cursor: zoom-in; }
  .gallery-slider .gs-slide img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; user-select: none; }
  .gallery-slider .gs-nav { display: flex; align-items: center; justify-content: center; gap: 22px; margin-top: 6px; }
  .gallery-slider .gs-arrow { width: 46px; height: 46px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid currentColor; background: none; color: inherit; cursor: pointer; padding: 0; }
  .gallery-slider .gs-count { min-width: 74px; text-align: center; font-variant-numeric: tabular-nums; }
  @media (max-width: 700px) { .gallery-slider { --gs-w: 74vw; } }
  @media (prefers-reduced-motion: reduce) { .gallery-slider .gs-slide { transition: none; } }
`;
