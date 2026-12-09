'use client';

import { useState, useTransition } from 'react';
import { updatePageSetting } from '@/app/lib/actions';
import { usePlus } from './plus-gate';

import { useDashText } from '@/app/ui/dashboard/dash-text';

// An on/off switch's look, so its state reads at a glance: green with a green
// "Visible" (on), red with a red "Hidden" (off). Shared with the password switch.
export const SWITCH_ON = '#3D6B46';
export const SWITCH_OFF = '#B8473A';
export function switchBox(on: boolean): React.CSSProperties {
  return { background: on ? '#EEF6F0' : '#FDF1EF', border: `1px solid ${on ? '#BFD9C6' : '#F0C4BC'}`, transition: 'background 0.15s ease, border-color 0.15s ease' };
}
export function switchTrack(on: boolean): React.CSSProperties {
  return { background: on ? SWITCH_ON : SWITCH_OFF, transition: 'background 0.15s ease' };
}
export function SwitchState({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '2px 9px 2px 7px', borderRadius: 999, fontSize: 13, fontWeight: 700, color: '#fff', background: on ? SWITCH_ON : SWITCH_OFF, verticalAlign: '1px' }}>
      <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff', opacity: on ? 1 : 0.85 }} />
      {children}
    </strong>
  );
}

export function SectionToggle({
  pageId,
  settingName,
  initialOn,
  label,
  plusSection,
}: {
  pageId: number;
  settingName: string;
  initialOn: boolean;
  label?: string;
  // The Live Party feature this switch shows to guests (its dashboard path). On a
  // free page it stays off and asks to upgrade — and switches on after.
  plusSection?: string;
}) {
  const d = useDashText();
  label ??= d.sectionToggle.showOnYourPage;
  const plus = usePlus();
  const locked = !!plusSection && !plus.has(plusSection);
  const [saved, setOn] = useState(initialOn);
  const on = saved && !locked;
  const [isPending, startTransition] = useTransition();

  function toggle() {
    if (locked) { plus.ask({ section: plusSection, turnOn: true }); return; }
    const next = !on;
    setOn(next);
    startTransition(() => {
      updatePageSetting(pageId, settingName, String(next));
    });
  }

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24,
      padding: '14px 18px', borderRadius: 10, ...switchBox(on),
      fontFamily: 'system-ui, sans-serif', width: 'fit-content',
    }}>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={toggle}
        disabled={isPending}
        style={{
          position: 'relative', width: 40, height: 22, borderRadius: 999, border: 'none',
          ...switchTrack(on), cursor: isPending ? 'default' : 'pointer',
          opacity: isPending ? 0.7 : 1, flexShrink: 0, padding: 0,
        }}
      >
        <span style={{
          position: 'absolute', top: 2, left: on ? 20 : 2, width: 18, height: 18, borderRadius: '50%',
          background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.25)', transition: 'left 0.15s ease',
        }} />
      </button>
      <span style={{ fontSize: 14, fontWeight: 500, color: '#241F2B' }}>
        {label} <SwitchState on={on}>{on ? d.sectionToggle.visible : d.sectionToggle.hidden}</SwitchState>
        {locked && <span style={{ color: '#6B6470' }}> {d.sectionToggle.turnsOnWithPlus}</span>}
      </span>
    </div>
  );
}
