'use client';

import { useRef, useState } from 'react';
import type { CustomSection, CustomSectionBlock } from '@/app/lib/definitions';
import { saveCustomSection, updatePageSetting } from '@/app/lib/actions';
import { ALL_FONT_KEYS, customSectionLookKey, FONT_CHOICES, fontFamily, googleFontsHref, TEXT_SIZE_MAX, TEXT_SIZE_MIN, type FontCategory } from '@/app/ui/themes/text-look';
import {
  CUSTOM_SECTION_MAX_BLOCKS,
  CUSTOM_SECTION_TEXT_MAX,
  CUSTOM_SECTION_TITLE_MAX,
  IMAGE_ALT_MAX,
} from '@/app/lib/custom-sections';
import { uploadImage } from './upload-image';

import { useDashText } from '@/app/ui/dashboard/dash-text';
import { fill } from '@/app/lib/dash-text/fill';
const inputStyle: React.CSSProperties = {
  padding: '9px 12px', border: '1px solid #EDE8E3', borderRadius: 8, fontSize: 14,
  fontFamily: 'inherit', color: '#241F2B', outline: 'none', width: '100%', boxSizing: 'border-box',
};
const btnPrimary: React.CSSProperties = {
  padding: '9px 20px', borderRadius: 8, border: 'none', background: '#B6584A', color: '#fff',
  fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap',
};
const btnGhost: React.CSSProperties = {
  padding: '8px 14px', borderRadius: 8, border: '1px solid #EDE8E3', background: '#fff', color: '#241F2B',
  fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: 'inherit',
};
const iconBtn: React.CSSProperties = {
  width: 30, height: 30, borderRadius: 6, border: '1px solid #EDE8E3', background: '#fff', color: '#6B6470',
  cursor: 'pointer', fontSize: 14, lineHeight: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
};
const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B6470', marginBottom: 6,
};

// The owner's font and size for a section's title or text (text-look.ts).
type Look = { font: string; size: number };
type Looks = { title: Look; text: Look };
const looksOf = (s: CustomSection): Looks => ({
  title: { font: s.look?.titleFont ?? '', size: s.look?.titleSize ?? 100 },
  text: { font: s.look?.textFont ?? '', size: s.look?.textSize ?? 100 },
});
const SIZES = Array.from({ length: (TEXT_SIZE_MAX - TEXT_SIZE_MIN) / 10 + 1 }, (_, i) => TEXT_SIZE_MIN + i * 10);

function LookPicker({ id, value, onChange }: { id: string; value: Look; onChange: (v: Look) => void }) {
  const d = useDashText();
  const groups: [FontCategory, string][] = [
    ['serif', d.editableSlots.fontSerif],
    ['sans', d.editableSlots.fontSans],
    ['script', d.editableSlots.fontScript],
  ];
  const small: React.CSSProperties = { ...inputStyle, width: 'auto', padding: '6px 10px', fontSize: 13, background: '#fff' };
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0 0' }}>
      <label htmlFor={`${id}-font`} style={{ fontSize: 12, color: '#6B6470' }}>{d.editableSlots.font}</label>
      <select id={`${id}-font`} style={{ ...small, fontFamily: fontFamily(value.font) ?? 'inherit' }} value={value.font} onChange={(e) => onChange({ ...value, font: e.target.value })}>
        <option value="">{d.editableSlots.themeFont}</option>
        {groups.map(([cat, label]) => (
          <optgroup key={cat} label={label}>
            {FONT_CHOICES.filter((f) => f.category === cat).map((f) => (
              <option key={f.key} value={f.key} style={{ fontFamily: f.family }}>{f.label}</option>
            ))}
          </optgroup>
        ))}
      </select>
      <label htmlFor={`${id}-size`} style={{ fontSize: 12, color: '#6B6470', marginLeft: 6 }}>{d.editableSlots.textSize}</label>
      <select id={`${id}-size`} style={small} value={value.size} onChange={(e) => onChange({ ...value, size: Number(e.target.value) })}>
        {SIZES.map((n) => <option key={n} value={n}>{n === 100 ? `100% (${d.editableSlots.textSizeReset})` : `${n}%`}</option>)}
      </select>
    </div>
  );
}

// Blocks carry a client-only key so React can track them while they move.
type DraftBlock = CustomSectionBlock & { key: string };

let nextKey = 0;
const withKey = (b: CustomSectionBlock): DraftBlock => ({ ...b, key: `b${nextKey++}` });
const stripKey = ({ key: _key, ...b }: DraftBlock): CustomSectionBlock => b; // eslint-disable-line @typescript-eslint/no-unused-vars

export function CustomSectionsManager({ pageId, initialSections }: { pageId: number; initialSections: CustomSection[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 760 }}>
      <link rel="stylesheet" href={googleFontsHref(ALL_FONT_KEYS) ?? undefined} />
      {initialSections.map((section) => (
        <SectionEditor key={section.position} pageId={pageId} initial={section} />
      ))}
    </div>
  );
}

function SectionEditor({ pageId, initial }: { pageId: number; initial: CustomSection }) {
  const d = useDashText();
  const [title, setTitle] = useState(initial.title);
  const [blocks, setBlocks] = useState<DraftBlock[]>(() => initial.blocks.map(withKey));
  const [looks, setLooks] = useState<Looks>(() => looksOf(initial));
  const [savedLooks, setSavedLooks] = useState<Looks>(() => looksOf(initial));
  const [saved, setSaved] = useState(() => JSON.stringify({ title: initial.title, blocks: initial.blocks }));
  const [isEmpty, setIsEmpty] = useState(!initial.title && initial.blocks.length === 0);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const current = JSON.stringify({ title: title.trim(), blocks: blocks.map(stripKey) });
  const looksDirty = JSON.stringify(looks) !== JSON.stringify(savedLooks);
  const dirty = current !== saved || looksDirty;
  const atLimit = blocks.length >= CUSTOM_SECTION_MAX_BLOCKS;

  function update(key: string, patch: Partial<CustomSectionBlock>) {
    setBlocks((prev) => prev.map((b) => (b.key === key ? ({ ...b, ...patch } as DraftBlock) : b)));
    setMessage(null);
  }

  function move(index: number, delta: -1 | 1) {
    setBlocks((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setMessage(null);
  }

  function remove(key: string) {
    setBlocks((prev) => prev.filter((b) => b.key !== key));
    setMessage(null);
  }

  function addText() {
    setBlocks((prev) => [...prev, withKey({ type: 'text', text: '' })]);
    setMessage(null);
  }

  async function addImages(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).slice(0, CUSTOM_SECTION_MAX_BLOCKS - blocks.length);
    e.target.value = '';
    if (!files.length) return;
    setUploading(true);
    setMessage(null);
    try {
      for (const file of files) {
        const url = await uploadImage(file);
        setBlocks((prev) => [...prev, withKey({ type: 'image', url })]);
      }
    } catch (err) {
      setMessage({ kind: 'error', text: err instanceof Error ? err.message : d.customSectionsManager.uploadFailedPleaseTryAgain });
    } finally {
      setUploading(false);
    }
  }

  async function save() {
    setSaving(true);
    setMessage(null);
    const result = await saveCustomSection(pageId, initial.position, { title, blocks: blocks.map(stripKey) });
    setSaving(false);
    if (!result.ok) {
      setMessage({ kind: 'error', text: result.error });
      return;
    }
    // The server trims text and drops empty paragraphs; show what was stored.
    setTitle(result.value.title);
    setBlocks(result.value.blocks.map(withKey));
    setSaved(JSON.stringify({ title: result.value.title, blocks: result.value.blocks }));
    setIsEmpty(!result.value.title && result.value.blocks.length === 0);
    if (looksDirty) {
      const writes: Promise<unknown>[] = [];
      for (const part of ['title', 'text'] as const) {
        const key = customSectionLookKey(initial.position, part);
        if (looks[part].font !== savedLooks[part].font) writes.push(updatePageSetting(pageId, `font:${key}`, looks[part].font));
        if (looks[part].size !== savedLooks[part].size) writes.push(updatePageSetting(pageId, `size:${key}`, looks[part].size === 100 ? '' : String(looks[part].size)));
      }
      await Promise.all(writes);
      setSavedLooks(looks);
    }
    setMessage({ kind: 'ok', text: d.customSectionsManager.saved });
  }

  return (
    <div style={{ background: '#fff', border: '1px solid #EDE8E3', borderRadius: 12, padding: 22 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 16 }}>
        <h2 style={{ fontSize: 16, fontWeight: 600, color: '#241F2B', margin: 0 }}>{fill(d.customSectionsManager.section, { position: initial.position })}</h2>
        <span style={{ fontSize: 12, color: isEmpty ? '#6B6470' : '#3D6B46', fontWeight: 600 }}>
          {isEmpty ? d.customSectionsManager.emptyNotShownOnYour : d.customSectionsManager.shownOnYourPage}
        </span>
      </div>

      <label style={labelStyle} htmlFor={`cs-title-${initial.position}`}>{d.customSectionsManager.titleOptional}</label>
      <input
        id={`cs-title-${initial.position}`}
        style={{ ...inputStyle, fontFamily: fontFamily(looks.title.font) ?? 'inherit' }}
        value={title}
        maxLength={CUSTOM_SECTION_TITLE_MAX}
        placeholder={d.customSectionsManager.leaveEmptyForNoHeading}
        onChange={(e) => { setTitle(e.target.value); setMessage(null); }}
      />
      <div style={{ marginBottom: 18 }}>
        <LookPicker id={`cs-title-look-${initial.position}`} value={looks.title} onChange={(v) => { setLooks({ ...looks, title: v }); setMessage(null); }} />
      </div>

      <span style={labelStyle}>{d.customSectionsManager.content}</span>
      <div style={{ margin: '-4px 0 12px' }}>
        <LookPicker id={`cs-text-look-${initial.position}`} value={looks.text} onChange={(v) => { setLooks({ ...looks, text: v }); setMessage(null); }} />
      </div>
      {blocks.length === 0 && (
        <p style={{ fontSize: 13, color: '#6B6470', margin: '0 0 14px' }}>{d.customSectionsManager.addParagraphsOfTextAnd}</p>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 14 }}>
        {blocks.map((block, i) => (
          <div key={block.key} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: 12, border: '1px solid #EDE8E3', borderRadius: 10, background: '#faf8f6' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              {block.type === 'text' ? (
                <>
                  <textarea
                    style={{ ...inputStyle, minHeight: 96, resize: 'vertical', background: '#fff', fontFamily: fontFamily(looks.text.font) ?? 'inherit' }}
                    value={block.text}
                    maxLength={CUSTOM_SECTION_TEXT_MAX}
                    placeholder={d.customSectionsManager.writeAParagraph}
                    aria-label={fill(d.customSectionsManager.textBlock, { v1: i + 1 })}
                    onChange={(e) => update(block.key, { text: e.target.value })}
                  />
                  {block.text.length > CUSTOM_SECTION_TEXT_MAX - 200 && (
                    <p style={{ fontSize: 11, color: '#6B6470', margin: '4px 0 0' }}>{block.text.length} / {CUSTOM_SECTION_TEXT_MAX}</p>
                  )}
                </>
              ) : (
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={block.url} alt="" style={{ width: 140, height: 94, objectFit: 'cover', borderRadius: 6, border: '1px solid #EDE8E3', background: '#fff' }} />
                  <input
                    style={{ ...inputStyle, flex: 1, minWidth: 180, background: '#fff' }}
                    value={block.alt ?? ''}
                    maxLength={IMAGE_ALT_MAX}
                    placeholder={d.customSectionsManager.describeTheImageForScreen}
                    aria-label={fill(d.customSectionsManager.imageDescription, { v1: i + 1 })}
                    onChange={(e) => update(block.key, { alt: e.target.value })}
                  />
                </div>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <button type="button" style={iconBtn} onClick={() => move(i, -1)} disabled={i === 0} aria-label={d.customSectionsManager.moveUp} title={d.customSectionsManager.moveUp}>↑</button>
              <button type="button" style={iconBtn} onClick={() => move(i, 1)} disabled={i === blocks.length - 1} aria-label={d.customSectionsManager.moveDown} title={d.customSectionsManager.moveDown}>↓</button>
              <button type="button" style={{ ...iconBtn, color: '#B91C1C' }} onClick={() => remove(block.key)} aria-label={d.customSectionsManager.remove} title={d.customSectionsManager.remove}>✕</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <button type="button" style={btnGhost} onClick={addText} disabled={atLimit}>{d.customSectionsManager.text}</button>
        <button type="button" style={btnGhost} onClick={() => fileRef.current?.click()} disabled={atLimit || uploading}>
          {uploading ? d.customSectionsManager.uploading : d.customSectionsManager.image}
        </button>
        <input ref={fileRef} type="file" accept="image/*,.heic,.heif" multiple style={{ display: 'none' }} onChange={addImages} />
        <span style={{ flex: 1 }} />
        {message && (
          <span role="status" style={{ fontSize: 13, color: message.kind === 'ok' ? '#3D6B46' : '#B91C1C' }}>{message.text}</span>
        )}
        <button type="button" style={{ ...btnPrimary, opacity: !dirty || saving || uploading ? 0.55 : 1 }} onClick={save} disabled={!dirty || saving || uploading}>
          {saving ? d.customSectionsManager.saving : d.customSectionsManager.saveSection}
        </button>
      </div>
      {atLimit && <p style={{ fontSize: 12, color: '#6B6470', margin: '10px 0 0' }}>{fill(d.customSectionsManager.aSectionCanHoldUp, { CUSTOM_SECTION_MAX_BLOCKS })}</p>}
    </div>
  );
}
