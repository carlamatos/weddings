'use client';

import { useState, useEffect } from 'react';
import { SectionText, type SectionTextContext } from './section-text';

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

// Generic countdown, decoupled from translations.ts (whose countdown copy —
// "Until we say I do" — is wedding-specific). Any theme supplies its own
// eyebrow/heading/unit labels as props instead.
export function Countdown({
  eventDate,
  eventTime,
  eyebrow,
  heading,
  todayHeading,
  unitLabels,
  sectionText,
  ornament,
}: {
  eventDate: string;
  eventTime?: string;
  eyebrow: string;
  heading: string;
  todayHeading: string;
  unitLabels: { days: string; hours: string; mins: string; secs: string };
  sectionText?: SectionTextContext;
  // Shown between the heading and the numbers (Antique's gold divider).
  ornament?: React.ReactNode;
}) {
  const target = new Date(eventDate + (eventTime ? `T${eventTime}` : 'T17:00:00')).getTime();
  // Server-render and client-hydration happen at different wall-clock
  // moments, so Date.now() can't be read during the initial render (it would
  // make the SSR HTML and the hydrated client output disagree). Start null —
  // rendered identically on both sides — and fill in the real value on mount.
  const [diff, setDiff] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: Date.now() must not run during SSR render
    setDiff(Math.max(target - Date.now(), 0));
    const id = setInterval(() => setDiff(Math.max(target - Date.now(), 0)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const days = diff !== null ? Math.floor(diff / 86400000) : 0;
  const hours = diff !== null ? Math.floor((diff / 3600000) % 24) : 0;
  const mins = diff !== null ? Math.floor((diff / 60000) % 60) : 0;
  const secs = diff !== null ? Math.floor((diff / 1000) % 60) : 0;

  return (
    <div className="countdown-wrap">
      <SectionText ctx={sectionText} k="countdown.eyebrow" className="eyebrow on-dark" fallback={eyebrow} />
      {/* The editor always shows the countdown heading so it can be edited,
          even for a page whose date has passed. */}
      {diff !== null && diff <= 0 && !sectionText?.pageId
        ? <h2 className="countdown-heading">{todayHeading}</h2>
        : <SectionText ctx={sectionText} k="countdown.title" as="h2" className="countdown-heading" fallback={heading} />}
      {ornament}
      <div className="countdown-row">
        {([{ v: days, l: unitLabels.days }, { v: hours, l: unitLabels.hours }, { v: mins, l: unitLabels.mins }, { v: secs, l: unitLabels.secs }]).map(({ v, l }) => (
          <div key={l} className="countdown-block">
            <div className="countdown-value">{pad(v)}</div>
            <div className="countdown-label">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
