'use client';

import { useRef, useState, useTransition } from 'react';
import { PhotoIcon, ArrowUturnLeftIcon, ArrowsPointingOutIcon } from '@heroicons/react/24/outline';
import { updateThemePhoto, updateThemePhotoPosition } from '@/app/lib/actions';
import { compressImageFile } from '@/app/lib/compress-image';
import { isThemePhotoUrl, themePhotoPos, THEME_PHOTO_LABELS, THEME_PHOTO_POSITIONS, type ThemePhotoKey } from '@/app/lib/theme-photos';

// In the editor: a premium theme's section photo (app/lib/theme-photos.ts)
// with "Change photo" on it, and "Use theme's photo" once it's the owner's.
// Renders the <img> the theme would (its CSS frames it), plus the buttons
// (hidden in Preview). Saved as soon as the upload finishes.
//
// The photo can be dragged to choose which part shows in its frame (its
// object-position, saved when let go). Only in editing, not in Preview: the
// buttons being shown is what tells the two apart. A new photo, or the
// theme's, starts where the theme places it.

const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

const BTN: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 6, padding: '7px 13px 7px 10px', border: 'none', borderRadius: 999,
  background: 'rgba(255,255,255,0.95)', boxShadow: '0 2px 10px rgba(0,0,0,0.22)', cursor: 'pointer',
  font: '600 13px/1.2 system-ui, -apple-system, "Segoe UI", sans-serif', color: '#241F2B', WebkitTextFillColor: '#241F2B',
  letterSpacing: 0.2, textTransform: 'none', textShadow: 'none', whiteSpace: 'nowrap',
};

const parsePos = (pos: string): [number, number] => {
  const [x, y] = pos.split(' ').map((v) => parseFloat(v));
  return [Number.isFinite(x) ? x : 50, Number.isFinite(y) ? y : 50];
};

export default function EditableThemePhoto({ pageId, photoKey, src, defaultSrc, imgClassName, centered = false, position }: {
  pageId: number;
  imgClassName?: string; // the theme's class for the picture (its CSS places it)
  centered?: boolean; // the buttons in the middle (an oval photo, whose corners are cut off)
  photoKey: ThemePhotoKey;
  src?: string; // the owner's photo, if any
  defaultSrc: string;
  position?: string; // where the owner moved it to, if they did
}) {
  const [custom, setCustom] = useState(src || '');
  const [pos, setPos] = useState(position || '');
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [, startSaving] = useTransition();
  const fileRef = useRef<HTMLInputElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; from: [number, number]; spanX: number; spanY: number; moved: boolean; before: string } | null>(null);

  const save = (url: string | null, before: string) => startSaving(async () => {
    const ok = await updateThemePhoto(pageId, photoKey, url);
    if (!ok) { setCustom(before); setError('Couldn’t save the photo. Please try again.'); }
  });
  const savePos = (value: string | null, before: string) => startSaving(async () => {
    const ok = await updateThemePhotoPosition(pageId, photoKey, value);
    if (!ok) { setPos(before); setError('Couldn’t save where the photo sits. Please try again.'); }
  });
  // A new photo (or the theme's) starts where the theme places it.
  const resetPos = () => { if (pos) { const before = pos; setPos(''); savePos(null, before); } };

  const pickFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/') && !/\.(heic|heif)$/i.test(file.name)) { setError('Please choose a photo.'); return; }
    if (file.size > MAX_PHOTO_BYTES) { setError('That photo is larger than 4 MB. Please choose a smaller one.'); return; }
    setBusy(true);
    setError('');
    try {
      const form = new FormData();
      form.append('file', await compressImageFile(file));
      const res = await fetch('/api/upload', { method: 'POST', body: form });
      if (res.status === 413) throw new Error('That photo is too large to upload. Please choose one under 4 MB.');
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!data.url || !isThemePhotoUrl(data.url)) throw new Error(data.error ?? 'Upload failed. Please try again.');
      const before = custom;
      setCustom(data.url);
      save(data.url, before);
      resetPos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const reset = () => { const before = custom; setCustom(''); setError(''); save(null, before); resetPos(); };

  // Dragging: the photo covers its frame, so it can only move along the side
  // that's cut off. A pointer move of the whole cut-off part moves it 100%.
  const editing = () => !!controlsRef.current && controlsRef.current.offsetParent !== null;
  const onPointerDown = (e: React.PointerEvent<HTMLImageElement>) => {
    if (busy || e.button !== 0 || !editing()) return;
    const img = e.currentTarget;
    const box = img.getBoundingClientRect();
    if (!img.naturalWidth || !img.naturalHeight || !box.width || !box.height) return;
    const scale = Math.max(box.width / img.naturalWidth, box.height / img.naturalHeight);
    const spanX = img.naturalWidth * scale - box.width;
    const spanY = img.naturalHeight * scale - box.height;
    if (spanX < 1 && spanY < 1) return; // nothing cut off: nothing to move
    e.preventDefault();
    img.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, from: parsePos(pos || THEME_PHOTO_POSITIONS[photoKey]), spanX, spanY, moved: false, before: pos };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLImageElement>) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.moved && Math.hypot(dx, dy) < 3) return;
    g.moved = true;
    // Moving the pointer right shows more of the left: the position goes down.
    const x = g.spanX >= 1 ? g.from[0] - (dx / g.spanX) * 100 : g.from[0];
    const y = g.spanY >= 1 ? g.from[1] - (dy / g.spanY) * 100 : g.from[1];
    setPos(themePhotoPos(x, y));
  };
  const onPointerUp = (e: React.PointerEvent<HTMLImageElement>) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    drag.current = null;
    setDragging(false);
    if (g.moved && pos && pos !== g.before) { setError(''); savePos(pos, g.before); }
  };

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`${imgClassName ? `${imgClassName} ` : ''}theme-photo-draggable`} src={custom || defaultSrc} alt="" loading="lazy" decoding="async" draggable={false}
        onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
        style={{
          ...(pos ? { objectPosition: pos } : {}),
          ...(busy ? { opacity: 0.55, transition: 'opacity 0.2s' } : {}),
          ...(dragging ? { cursor: 'grabbing' } : {}),
        }} />
      <div ref={controlsRef} className="theme-edit-only theme-photo-controls" style={centered
        ? { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, pointerEvents: dragging ? 'none' : undefined, opacity: dragging ? 0 : 1, transition: 'opacity 0.15s' }
        : { position: 'absolute', top: 18, right: 18, zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, pointerEvents: dragging ? 'none' : undefined, opacity: dragging ? 0 : 1, transition: 'opacity 0.15s' }}>
        <button type="button" style={BTN} onClick={() => fileRef.current?.click()} disabled={busy} aria-label={`Change the ${THEME_PHOTO_LABELS[photoKey].toLowerCase()}`}>
          <PhotoIcon width={16} height={16} aria-hidden="true" /> {busy ? 'Uploading…' : 'Change photo'}
        </button>
        {custom && !busy && (
          <button type="button" style={BTN} onClick={reset}>
            <ArrowUturnLeftIcon width={16} height={16} aria-hidden="true" /> Use theme’s photo
          </button>
        )}
        {!busy && (
          // A hint, not a button: the photo itself is what's dragged.
          <span style={{ ...BTN, cursor: 'default', background: 'rgba(36,31,43,0.72)', color: '#fff', WebkitTextFillColor: '#fff', fontWeight: 500, boxShadow: 'none' }}>
            <ArrowsPointingOutIcon width={15} height={15} aria-hidden="true" /> Drag the photo to move it
          </span>
        )}
        {pos && !busy && (
          <button type="button" style={BTN} onClick={resetPos}>
            <ArrowUturnLeftIcon width={16} height={16} aria-hidden="true" /> Re-centre
          </button>
        )}
        {error && (
          <span role="alert" style={{ ...BTN, cursor: 'default', background: '#FEF2F0', color: '#B6584A', WebkitTextFillColor: '#B6584A', whiteSpace: 'normal', maxWidth: 240, textAlign: 'right' }}>{error}</span>
        )}
      </div>
      <input ref={fileRef} type="file" accept="image/*,.heic,.heif" hidden onChange={pickFile} />
    </>
  );
}
