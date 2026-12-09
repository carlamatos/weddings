'use client';

import { useRef, useState } from 'react';
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, TrashIcon, CameraIcon } from '@heroicons/react/20/solid';
import { saveWeddingParty } from '@/app/lib/actions';
import { compressImageFile } from '@/app/lib/compress-image';
import { isSectionBgImageUrl } from '@/app/lib/section-background';
import { WEDDING_PARTY_LIMITS, WEDDING_PARTY_MAX, partyInitials, type PartyMember } from '@/app/lib/wedding-party';
import { useDashText } from '@/app/ui/dashboard/dash-text';
import { fill } from '@/app/lib/dash-text/fill';

// Dashboard → Wedding party: the people beside the couple, in order, each
// with a role (picked from the list or typed), an optional photo and a line
// about them. Shown on the page in the premium theme's own design.

const MAX_PHOTO_BYTES = 4 * 1024 * 1024;

const input: React.CSSProperties = {
  padding: '8px 11px', border: '1px solid #EDE8E3', borderRadius: 8, fontSize: 14,
  fontFamily: 'inherit', color: '#241F2B', outline: 'none', width: '100%', boxSizing: 'border-box', background: '#fff',
};
const btn: React.CSSProperties = {
  padding: '9px 18px', borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit',
};
const iconBtn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 30, height: 30, border: '1px solid #EDE8E3',
  borderRadius: 7, background: '#fff', color: '#6B6470', cursor: 'pointer', padding: 0, flexShrink: 0,
};

type State = 'idle' | 'saving' | 'saved' | { error: string };
const blank = (): PartyMember => ({ name: '', role: '', note: '', photo: '' });

export function WeddingPartyEditor({ pageId, initial, roles, editPageHref }: {
  pageId: number;
  initial: PartyMember[];
  roles: string[]; // suggestions, in the page's language
  editPageHref: string;
}) {
  const d = useDashText();
  const t = d.weddingParty;
  const [members, setMembers] = useState<PartyMember[]>(initial.length ? initial : [blank()]);
  const [saved, setSaved] = useState(JSON.stringify(initial));
  const [state, setState] = useState<State>('idle');
  const [uploading, setUploading] = useState<number | null>(null);
  const [photoError, setPhotoError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const photoFor = useRef<number>(0);
  const named = members.filter((m) => m.name.trim());
  const dirty = JSON.stringify(named) !== saved;

  const change = (i: number, patch: Partial<PartyMember>) => { setMembers((ms) => ms.map((m, j) => (j === i ? { ...m, ...patch } : m))); setState('idle'); };
  const move = (i: number, by: number) => {
    setMembers((ms) => { const j = i + by; if (j < 0 || j >= ms.length) return ms; const next = [...ms]; [next[i], next[j]] = [next[j], next[i]]; return next; });
    setState('idle');
  };
  const remove = (i: number) => { setMembers((ms) => (ms.length === 1 ? [blank()] : ms.filter((_, j) => j !== i))); setState('idle'); };
  const add = () => { setMembers((ms) => (ms.length >= WEDDING_PARTY_MAX ? ms : [...ms, blank()])); setState('idle'); };

  const pickPhoto = (i: number) => { photoFor.current = i; setPhotoError(''); fileRef.current?.click(); };
  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const i = photoFor.current;
    if (file.size > MAX_PHOTO_BYTES) { setPhotoError(t.photoTooLarge); return; }
    setUploading(i);
    try {
      const form = new FormData();
      form.append('file', await compressImageFile(file));
      const res = await fetch('/api/upload', { method: 'POST', body: form });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!data.url || !isSectionBgImageUrl(data.url)) throw new Error(data.error ?? t.photoFailed);
      change(i, { photo: data.url });
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : t.photoFailed);
    } finally {
      setUploading(null);
    }
  };

  async function save() {
    setState('saving');
    let res: Awaited<ReturnType<typeof saveWeddingParty>>;
    try { res = await saveWeddingParty(pageId, named); } catch { res = { ok: false, error: t.saveError }; }
    if (!res.ok) { setState({ error: res.error }); return; }
    setMembers(res.members.length ? res.members : [blank()]);
    setSaved(JSON.stringify(res.members));
    setState('saved');
  }

  return (
    <section style={{ background: '#fff', border: '1px solid #EDE8E3', borderRadius: 12, padding: 22, marginBottom: 28, maxWidth: 820 }}>
      <datalist id="party-roles">{roles.map((r) => <option key={r} value={r} />)}</datalist>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 12 }}>
        {members.map((m, i) => (
          <li key={i} style={{ border: '1px solid #EDE8E3', borderRadius: 10, padding: 12, background: '#FBF9F7', display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 84 }}>
              <button type="button" onClick={() => pickPhoto(i)} disabled={uploading !== null} aria-label={fill(t.photoForN, { n: i + 1 })}
                style={{ width: 72, height: 88, borderRadius: '50%', border: '1px solid #D9C08C', background: m.photo ? `url(${m.photo}) center / cover` : '#F5EEE1', color: '#7D5E2B', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Georgia, serif', fontSize: 22, padding: 0, opacity: uploading === i ? 0.5 : 1 }}>
                {!m.photo && (m.name.trim() ? partyInitials(m.name) : <CameraIcon width={22} aria-hidden="true" />)}
              </button>
              <button type="button" onClick={() => pickPhoto(i)} disabled={uploading !== null} style={{ background: 'none', border: 'none', color: '#B6584A', fontSize: 12, fontWeight: 600, cursor: 'pointer', padding: 0, fontFamily: 'inherit' }}>
                {uploading === i ? t.uploading : m.photo ? t.changePhoto : t.addPhoto}
              </button>
              {m.photo && uploading !== i && (
                <button type="button" onClick={() => change(i, { photo: '' })} style={{ background: 'none', border: 'none', color: '#6B6470', fontSize: 12, cursor: 'pointer', padding: 0, fontFamily: 'inherit' }}>{t.removePhoto}</button>
              )}
            </div>
            <div style={{ flex: '1 1 280px', minWidth: 0, display: 'grid', gap: 6 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <input aria-label={fill(t.nameN, { n: i + 1 })} placeholder={t.namePlaceholder} style={{ ...input, fontWeight: 600 }} value={m.name} maxLength={WEDDING_PARTY_LIMITS.name} onChange={(e) => change(i, { name: e.target.value })} />
                <button type="button" style={iconBtn} onClick={() => move(i, -1)} disabled={i === 0} aria-label={t.moveUp}><ArrowUpIcon width={15} /></button>
                <button type="button" style={iconBtn} onClick={() => move(i, 1)} disabled={i === members.length - 1} aria-label={t.moveDown}><ArrowDownIcon width={15} /></button>
                <button type="button" style={iconBtn} onClick={() => remove(i)} aria-label={t.remove}><TrashIcon width={15} /></button>
              </div>
              <input list="party-roles" aria-label={fill(t.roleN, { n: i + 1 })} placeholder={t.rolePlaceholder} style={input} value={m.role} maxLength={WEDDING_PARTY_LIMITS.role} onChange={(e) => change(i, { role: e.target.value })} />
              <textarea aria-label={fill(t.noteN, { n: i + 1 })} placeholder={t.notePlaceholder} rows={2} style={{ ...input, resize: 'vertical' }} value={m.note} maxLength={WEDDING_PARTY_LIMITS.note} onChange={(e) => change(i, { note: e.target.value })} />
            </div>
          </li>
        ))}
      </ol>
      <input ref={fileRef} type="file" accept="image/*,.heic,.heif" hidden onChange={onFile} />
      {photoError && <p role="alert" style={{ color: '#B91C1C', fontSize: 13, margin: '10px 0 0' }}>{photoError}</p>}

      <button type="button" onClick={add} disabled={members.length >= WEDDING_PARTY_MAX} style={{ ...btn, marginTop: 12, padding: '7px 12px', fontSize: 13, border: '1px solid #DDD5CE', background: '#fff', color: '#241F2B', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
        <PlusIcon width={15} />{t.addPerson}
      </button>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', marginTop: 18 }}>
        <button type="button" onClick={save} disabled={!dirty || state === 'saving' || uploading !== null} style={{ ...btn, border: 'none', background: '#B6584A', color: '#fff', opacity: dirty ? 1 : 0.6 }}>
          {state === 'saving' ? t.saving : t.save}
        </button>
        <a href={editPageHref} style={{ fontSize: 14, color: '#B6584A', fontWeight: 600 }}>{t.seeOnPage}</a>
        <span role="status" style={{ fontSize: 13, color: typeof state === 'object' ? '#B91C1C' : '#3D6B46' }}>
          {typeof state === 'object' ? state.error : state === 'saved' && !dirty ? t.saved : ''}
        </span>
      </div>
    </section>
  );
}
