'use client';

import { useToday } from '@/app/ui/use-today';
import { useState, useRef, useTransition, useId } from 'react';
import { updateHeading, updateDescription, updateBannerImage, resetBannerImage, resetHeroColors, updateEventDateTime, updateHeroEyebrow, updatePageSetting, updateContactInfo, updateSectionText } from '@/app/lib/actions';
import { SECTION_TEXT_MAX_LENGTH, type SectionTextKey } from '@/app/lib/section-text';
import AddressAutocomplete, { type AddressComponents } from '@/app/ui/address-autocomplete';
import { formatDateRange } from './event-when';
import { compressImageFile, isHeicFile } from '@/app/lib/compress-image';
import { isValidOptionalPhone, PHONE_INVALID_MESSAGE, PHONE_MAX_LENGTH } from '@/app/lib/phone';
import { HERO_OBJECT_POSITIONS, heroMediaStyle, type HeroObjectPosition } from './hero-media';
import { HeroOverlay, HERO_OVERLAY_DEFAULT_COLOR, HERO_THEME_SHADE_SETTING, isHeroOverlayColor, isHeroOverlayOpacity, THEME_SHADE_LAYERS } from './hero-overlay';
import { type HeroTextKey } from './hero-style';
import { FONT_CHOICES, textLookStyle, TEXT_SIZE_MAX, TEXT_SIZE_MIN, TEXT_SIZE_STEP, type FontCategory } from './text-look';
import HeroColorField from './HeroColorField';
import EditSheet, { SheetField, SheetSection, TextPreview } from './EditSheet';
import { useThemeLook, type ThemeLook } from './theme-look';
import { CalendarDaysIcon } from '@heroicons/react/24/outline';
import { useOpenEditor } from './open-editor';
import { useSectionLayout } from './section-layout';

import { useDashText } from '@/app/ui/dashboard/dash-text';
import { fill } from '@/app/lib/dash-text/fill';
import { HEADING_MAX } from '@/app/lib/page-limits';
function CameraIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function saveHeroTextColor(pageId: number, key: HeroTextKey, color: string) {
  return updatePageSetting(pageId, `hero_${key}_color`, color);
}

// A text box's size (100 = the theme's, stored as '' so the setting goes
// away) and font ('' = the theme's), app/ui/themes/text-look.ts.
function saveTextSize(pageId: number, setting: string, size: number) {
  return updatePageSetting(pageId, setting, size === 100 ? '' : String(size));
}
function saveTextFont(pageId: number, setting: string, font: string) {
  return updatePageSetting(pageId, setting, font);
}
const heroSizeSetting = (key: HeroTextKey) => `hero_${key}_size`;
const heroFontSetting = (key: HeroTextKey) => `hero_${key}_font`;

// A text box's size, as a percentage of the theme's own size.
function TextSizeField({ id, value, onChange }: { id: string; value: number; onChange: (v: number) => void }) {
  const d = useDashText();
  return (
    <SheetField label={d.editableSlots.textSize} htmlFor={id} hint={d.editableSlots.textSizeHint}>
      <div className="theme-sheet-row">
        <input
          id={id}
          type="range"
          className="theme-sheet-range"
          min={TEXT_SIZE_MIN}
          max={TEXT_SIZE_MAX}
          step={TEXT_SIZE_STEP}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-valuetext={`${value}%`}
        />
        <span className="theme-sheet-range-value">{value}%</span>
        <button type="button" className="theme-sheet-btn" onClick={() => onChange(100)} disabled={value === 100}>
          {d.editableSlots.textSizeReset}
        </button>
      </div>
    </SheetField>
  );
}

// A text box's font: the theme's own, or one of FONT_CHOICES (each listed in
// its own font where the browser allows; the preview below shows it).
function TextFontField({ id, value, onChange }: { id: string; value: string; onChange: (v: string) => void }) {
  const d = useDashText();
  const groups: [FontCategory, string][] = [
    ['serif', d.editableSlots.fontSerif],
    ['sans', d.editableSlots.fontSans],
    ['script', d.editableSlots.fontScript],
  ];
  return (
    <SheetField label={d.editableSlots.font} htmlFor={id} hint={d.editableSlots.fontHint}>
      <select id={id} className="theme-sheet-input" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{d.editableSlots.themeFont}</option>
        {groups.map(([cat, label]) => (
          <optgroup key={cat} label={label}>
            {FONT_CHOICES.filter((f) => f.category === cat).map((f) => (
              <option key={f.key} value={f.key} style={{ fontFamily: f.family }}>{f.label}</option>
            ))}
          </optgroup>
        ))}
      </select>
    </SheetField>
  );
}

// ─── TextSheet ────────────────────────────────────────────
// The full-screen editor shared by the text fields below: one text box and,
// for text that can be recoloured, the colour picker with a preview.
function TextSheet({
  title,
  intro,
  label,
  hint,
  draft,
  setDraft,
  multiline,
  rows = 3,
  maxLength,
  color,
  setColor,
  size,
  setSize,
  font,
  setFont,
  previewLarge,
  onSave,
  onClose,
  extra,
  selectAll = true,
  look,
}: {
  title: string;
  intro: string;
  label: string;
  hint: string;
  draft: string;
  setDraft: (v: string) => void;
  multiline?: boolean;
  rows?: number;
  maxLength?: number;
  color?: string;
  setColor?: (v: string) => void;
  size?: number; // text size in % (with setSize, shows the size slider)
  setSize?: (v: number) => void;
  font?: string; // font key, '' = the theme's (with setFont, shows the font list)
  setFont?: (v: string) => void;
  previewLarge?: boolean;
  onSave: () => void;
  onClose: () => void;
  extra?: React.ReactNode;
  selectAll?: boolean; // select the text on open, so typing replaces it
  look?: ThemeLook; // how the text looks with the theme's colours
}) {
  const d = useDashText();
  const id = useId();
  return (
    <EditSheet title={title} intro={intro} onClose={onClose} onSave={onSave}>
      <SheetField label={label} hint={hint} htmlFor={id}>
        {multiline ? (
          <textarea
            id={id}
            className="theme-sheet-input"
            value={draft}
            rows={rows}
            maxLength={maxLength}
            onChange={(e) => setDraft(e.target.value)}
            autoFocus
            onFocus={selectAll ? (e) => e.currentTarget.select() : undefined}
          />
        ) : (
          <input
            id={id}
            className="theme-sheet-input"
            value={draft}
            maxLength={maxLength}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') onSave(); }}
            autoFocus
            onFocus={(e) => e.currentTarget.select()}
          />
        )}
        {maxLength && <p className="theme-sheet-count">{draft.length} / {maxLength}</p>}
      </SheetField>
      {setColor && (
        <>
          <HeroColorField
            id={`${id}-color`}
            label={d.editableSlots.textColour}
            value={color ?? ''}
            onChange={setColor}
            current={look?.colorHex ?? look?.color}
            hint={d.editableSlots.clickTheColourSquareTo}
          />
          {setFont && <TextFontField id={`${id}-font`} value={font ?? ''} onChange={setFont} />}
          {setSize && <TextSizeField id={`${id}-size`} value={size ?? 100} onChange={setSize} />}
          <TextPreview text={draft} color={color ?? ''} look={look} large={previewLarge} size={size} font={font} />
        </>
      )}
      {extra}
    </EditSheet>
  );
}

// Click-to-edit: the wrapper around an editable element. Clicking the
// element opens its editor; on hover (or keyboard focus) it gets an outline
// and a small pencil label naming what it edits, drawn over the page so it
// takes no space and the page keeps its real layout (dashboard.css,
// .theme-editable). Enter or Space opens it from the keyboard.
export function editTarget(open: () => void, label: string) {
  return {
    'data-edit-label': label,
    role: 'button',
    tabIndex: 0,
    'aria-label': label,
    onKeyDown: (e: React.KeyboardEvent) => {
      // Only the wrapper itself: keys typed in its (portaled) editor bubble here too.
      if (e.target !== e.currentTarget || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      open();
    },
  } as const;
}

// ─── EditableHeroEyebrow ──────────────────────────────────
// Replaces: <p className="hero-eyebrow">...</p>
export function EditableHeroEyebrow({
  pageId,
  value,
  initialColor = '',
  initialSize = 100,
  initialFont = '',
  className = 'hero-eyebrow',
}: {
  pageId: number;
  value: string;
  initialColor?: string; // owner's text colour; '' = the theme's
  initialSize?: number; // owner's text size in %; 100 = the theme's
  initialFont?: string; // owner's font key; '' = the theme's
  className?: string;
}) {
  const d = useDashText();
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState(value);
  const [draft, setDraft] = useState(value);
  const [color, setColor] = useState(initialColor);
  const [draftColor, setDraftColor] = useState(initialColor);
  const [size, setSize] = useState(initialSize);
  const [draftSize, setDraftSize] = useState(initialSize);
  const [font, setFont] = useState(initialFont);
  const [draftFont, setDraftFont] = useState(initialFont);
  const [elRef, readLook] = useThemeLook<HTMLParagraphElement>();
  const [look, setLook] = useState<ThemeLook>();
  const [, startTransition] = useTransition();

  const startEdit = () => {
    setLook(readLook());
    setDraft(current);
    setDraftColor(color);
    setDraftSize(size);
    setDraftFont(font);
    setEditing(true);
  };

  const save = () => {
    const v = draft.trim() || current;
    setCurrent(v);
    setEditing(false);
    startTransition(() => updateHeroEyebrow(pageId, v));
    if (draftColor !== color) {
      setColor(draftColor);
      startTransition(() => saveHeroTextColor(pageId, 'eyebrow', draftColor));
    }
    if (draftSize !== size) {
      setSize(draftSize);
      startTransition(() => saveTextSize(pageId, heroSizeSetting('eyebrow'), draftSize));
    }
    if (draftFont !== font) {
      setFont(draftFont);
      startTransition(() => saveTextFont(pageId, heroFontSetting('eyebrow'), draftFont));
    }
  };

  return (
    <span className="theme-editable" style={{ display: 'block' }} {...editTarget(startEdit, d.editableSlots.editTopLine)}>
      <p ref={elRef} className={className} style={{ whiteSpace: 'pre-line', ...textLookStyle(color, size, font) }} onClick={startEdit}>{current}</p>
      {editing && (
        <TextSheet
          title={d.editableSlots.editTheLineAboveThe}
          look={look}
          intro={d.editableSlots.thisShortLineSitsAt}
          label={d.editableSlots.text}
          hint={d.editableSlots.pressEnterForANew}
          draft={draft}
          setDraft={setDraft}
          multiline
          color={draftColor}
          setColor={setDraftColor}
          size={draftSize}
          setSize={setDraftSize}
          font={draftFont}
          setFont={setDraftFont}
          onSave={save}
          onClose={() => setEditing(false)}
        />
      )}
    </span>
  );
}

// ─── EditableSectionText ──────────────────────────────────
// A section eyebrow or h2 title (rendered through <SectionText> in the
// themes). Saving an empty value, or the default itself, goes back to the
// theme's default text.
export function EditableSectionText({
  pageId,
  k,
  as: Tag,
  value,
  initialColor = '',
  initialSize = 100,
  initialFont = '',
  fallback,
  className,
  style,
  icon,
  section,
}: {
  pageId: number;
  k: SectionTextKey;
  as: 'p' | 'h2';
  value: string;
  initialColor?: string; // owner's colour for this heading; '' = the theme's
  initialSize?: number; // owner's size in %; 100 = the theme's
  initialFont?: string; // owner's font key; '' = the theme's
  fallback: string;
  className?: string;
  style?: React.CSSProperties;
  icon?: React.ReactNode;
  section?: string; // a section title names its section (SectionBackgrounds.tsx)
}) {
  const d = useDashText();
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState(value);
  const [draft, setDraft] = useState(value || fallback);
  const [color, setColor] = useState(initialColor);
  const [draftColor, setDraftColor] = useState(initialColor);
  const [size, setSize] = useState(initialSize);
  const [draftSize, setDraftSize] = useState(initialSize);
  const [font, setFont] = useState(initialFont);
  const [draftFont, setDraftFont] = useState(initialFont);
  const [elRef, readLook] = useThemeLook<HTMLParagraphElement & HTMLHeadingElement>();
  const [look, setLook] = useState<ThemeLook>();
  const [, startTransition] = useTransition();

  const startEdit = () => {
    setLook(readLook());
    setDraft(current || fallback);
    setDraftColor(color);
    setDraftSize(size);
    setDraftFont(font);
    setEditing(true);
  };

  const saveValue = (raw: string) => {
    const trimmed = raw.trim();
    const v = trimmed === fallback ? '' : trimmed;
    setCurrent(v);
    setEditing(false);
    if (draftColor !== color) {
      setColor(draftColor);
      startTransition(() => updatePageSetting(pageId, `color:${k}`, draftColor));
    }
    if (draftSize !== size) {
      setSize(draftSize);
      startTransition(() => saveTextSize(pageId, `size:${k}`, draftSize));
    }
    if (draftFont !== font) {
      setFont(draftFont);
      startTransition(() => saveTextFont(pageId, `font:${k}`, draftFont));
    }
    startTransition(async () => {
      const saved = await updateSectionText(pageId, k, v);
      if (saved !== null) setCurrent(saved);
    });
  };

  const isTitle = Tag === 'h2';

  return (
    <span className="theme-editable" style={{ display: 'block' }} {...editTarget(startEdit, Tag === 'h2' ? d.editableSlots.editSectionTitle : d.editableSlots.editHeading)}>
      <Tag ref={elRef} className={className} style={{ ...style, ...textLookStyle(color, size, font) }} onClick={startEdit} data-section-heading={section}>{icon}{current || fallback}</Tag>
      {editing && (
        <TextSheet
          title={isTitle ? d.editableSlots.editThisSectionSTitle : d.editableSlots.editThisSectionSHeading}
          look={look}
          intro={fill(d.editableSlots.youReChangingLeaveIt, { v1: current || fallback })}
          label={isTitle ? d.editableSlots.title : d.editableSlots.heading}
          hint={d.editableSlots.keepItShortItS}
          draft={draft}
          setDraft={setDraft}
          maxLength={SECTION_TEXT_MAX_LENGTH}
          color={draftColor}
          setColor={setDraftColor}
          size={draftSize}
          setSize={setDraftSize}
          font={draftFont}
          setFont={setDraftFont}
          previewLarge={isTitle}
          onSave={() => saveValue(draft)}
          onClose={() => setEditing(false)}
          extra={current ? (
            <SheetField label={d.editableSlots.themeWording} hint={fill(d.editableSlots.bringsBack, { fallback })}>
              <button type="button" className="theme-sheet-btn" onClick={() => saveValue('')}>{d.editableSlots.resetToDefault}</button>
            </SheetField>
          ) : undefined}
        />
      )}
    </span>
  );
}

// ─── EditableHeroName ─────────────────────────────────────
// Replaces: <h1 className="hero-name">{heading}</h1>
export function EditableHeroName({
  pageId,
  value,
  initialColor = '',
  initialSize = 100,
  initialFont = '',
  className = 'hero-name',
}: {
  pageId: number;
  value: string;
  initialColor?: string; // owner's text colour; '' = the theme's
  initialSize?: number; // owner's text size in %; 100 = the theme's
  initialFont?: string; // owner's font key; '' = the theme's
  className?: string;
}) {
  const d = useDashText();
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState(value);
  const [draft, setDraft] = useState(value);
  const [color, setColor] = useState(initialColor);
  const [draftColor, setDraftColor] = useState(initialColor);
  const [size, setSize] = useState(initialSize);
  const [draftSize, setDraftSize] = useState(initialSize);
  const [font, setFont] = useState(initialFont);
  const [draftFont, setDraftFont] = useState(initialFont);
  const [elRef, readLook] = useThemeLook<HTMLHeadingElement>();
  const [look, setLook] = useState<ThemeLook>();
  const [, startTransition] = useTransition();

  const startEdit = () => {
    setLook(readLook());
    setDraft(current);
    setDraftColor(color);
    setDraftSize(size);
    setDraftFont(font);
    setEditing(true);
  };

  const save = () => {
    const v = draft.trim() || current;
    setCurrent(v);
    setEditing(false);
    startTransition(() => updateHeading(pageId, v));
    if (draftColor !== color) {
      setColor(draftColor);
      startTransition(() => saveHeroTextColor(pageId, 'name', draftColor));
    }
    if (draftSize !== size) {
      setSize(draftSize);
      startTransition(() => saveTextSize(pageId, heroSizeSetting('name'), draftSize));
    }
    if (draftFont !== font) {
      setFont(draftFont);
      startTransition(() => saveTextFont(pageId, heroFontSetting('name'), draftFont));
    }
  };

  return (
    <span className="theme-editable" style={{ display: 'block' }} {...editTarget(startEdit, d.editableSlots.editTitle)}>
      <h1 ref={elRef} className={className} style={{ whiteSpace: 'pre-line', ...textLookStyle(color, size, font) }} onClick={startEdit}>{current}</h1>
      {editing && (
        <TextSheet
          title={d.editableSlots.editYourEventSMain}
          look={look}
          intro={d.editableSlots.thisIsTheBigTitle}
          label={d.editableSlots.title}
          hint={d.editableSlots.pressEnterToBreakIt}
          draft={draft}
          setDraft={setDraft}
          multiline
          maxLength={HEADING_MAX}
          color={draftColor}
          setColor={setDraftColor}
          size={draftSize}
          setSize={setDraftSize}
          font={draftFont}
          setFont={setDraftFont}
          previewLarge
          onSave={save}
          onClose={() => setEditing(false)}
        />
      )}
    </span>
  );
}

// An http(s) web address, typed with or without the scheme (the server
// stores it with https:// added, app/lib/safe-url.ts).
function isWebLink(value: string) {
  const v = value.trim();
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : `https://${v}`);
    return (u.protocol === 'https:' || u.protocol === 'http:') && u.hostname.includes('.');
  } catch {
    return false;
  }
}

// ─── EditableHeroDate ─────────────────────────────────────
// Replaces: <p className="hero-date">{formatted date}</p>
// Opens the editor with the date / time and the venue's address. The city
// and country shown in the hero come from the picked address.
export type HeroDateAddress = {
  venueName?: string;
  streetAddress?: string;
  unitNumber?: string;
  postalCode?: string;
  placeId?: string;
  formattedAddress?: string;
};

export function EditableHeroDate({
  pageId,
  className = 'hero-date',
  initialColor = '',
  initialSize = 100,
  initialFont = '',
  displayText,
  eventDate,
  eventTime,
  eventEndDate,
  eventEndTime,
  city,
  country,
  address,
  location = 'address',
  eventUrl = '',
  asButton = false,
}: {
  pageId: number;
  // A plain "Edit date & location" button (the editor bar's, in
  // app/ui/themes/EditorCanvas.tsx) instead of the banner's date.
  asButton?: boolean;
  className?: string;
  initialColor?: string; // owner's text colour; '' = the theme's
  initialSize?: number; // owner's text size in %; 100 = the theme's
  initialFont?: string; // owner's font key; '' = the theme's
  displayText: string;
  eventDate?: string;
  eventTime?: string;
  eventEndDate?: string;
  eventEndTime?: string;
  city?: string;
  country?: string;
  address?: HeroDateAddress;
  // Held at an address, or online (virtual) with a link to join.
  location?: 'address' | 'virtual';
  eventUrl?: string;
}) {
  const d = useDashText();
  const [open, setOpen] = useState(false);
  const [currentText, setCurrentText] = useState(displayText);
  const [color, setColor] = useState(initialColor);
  const [dColor, setDColor] = useState(initialColor);
  const [size, setSize] = useState(initialSize);
  const [dSize, setDSize] = useState(initialSize);
  const [font, setFont] = useState(initialFont);
  const [dFont, setDFont] = useState(initialFont);
  const [elRef, readLook] = useThemeLook<HTMLParagraphElement>();
  const [look, setLook] = useState<ThemeLook>();
  const [, startTransition] = useTransition();

  const [dDate, setDDate] = useState(eventDate ?? '');
  // Only today and later can be picked, unless the saved date has already
  // passed (then it stays, so the other details can still be saved).
  const today = useToday();
  const dateMin = today && !(eventDate && eventDate.slice(0, 10) < today) ? today : undefined;
  const [dTime, setDTime] = useState(eventTime ?? '');
  const [dEndDate, setDEndDate] = useState(eventEndDate ?? '');
  const [dEndTime, setDEndTime] = useState(eventEndTime ?? '');
  const endBeforeStart = !!dEndDate && !!dDate && dEndDate < dDate;
  // The optional extras (end date and time, venue name and unit) stay behind
  // a checkbox so the form starts short; open already when they're filled in.
  const [showEnd, setShowEnd] = useState(!!(eventEndDate || eventEndTime));
  const [showVenue, setShowVenue] = useState(!!(address?.venueName || address?.unitNumber));
  const [dLocation, setDLocation] = useState<'address' | 'virtual'>(location);
  const [dUrl, setDUrl] = useState(eventUrl);
  const virtual = dLocation === 'virtual';
  // A link the server will accept: http(s), with or without the https:// typed.
  const urlInvalid = virtual && dUrl.trim() !== '' && !isWebLink(dUrl);
  // Set only by picking an address (the editor has no city/country fields).
  const [dCity, setDCity] = useState(city ?? '');
  const [dCountry, setDCountry] = useState(country ?? '');
  const [dAddress, setDAddress] = useState<Required<HeroDateAddress>>(() => ({
    venueName: address?.venueName ?? '',
    streetAddress: address?.streetAddress ?? '',
    unitNumber: address?.unitNumber ?? '',
    postalCode: address?.postalCode ?? '',
    placeId: address?.placeId ?? '',
    formattedAddress: address?.formattedAddress ?? '',
  }));

  const handlePlaceSelect = (c: AddressComponents) => {
    setDAddress((prev) => ({
      ...prev,
      streetAddress: c.streetAddress,
      postalCode: c.postalCode,
      placeId: c.placeId,
      formattedAddress: c.formattedAddress,
    }));
    if (c.city) setDCity(c.city);
    if (c.country) setDCountry(c.country);
  };

  // What the banner will show once saved.
  const previewText = (() => {
    const parts: string[] = [];
    if (dDate) parts.push(formatDateRange(dDate, dEndDate || undefined, 'en-US', { month: 'long', day: 'numeric', year: 'numeric' }));
    // An online event's banner shows no city.
    const loc = virtual ? '' : [dCity, dCountry].filter(Boolean).join(', ');
    if (loc) parts.push(loc);
    return parts.join(' · ');
  })();

  const save = () => {
    if (endBeforeStart || urlInvalid) return;
    setOpen(false);
    if (previewText) setCurrentText(previewText);
    if (dColor !== color) {
      setColor(dColor);
      startTransition(() => saveHeroTextColor(pageId, 'date', dColor));
    }
    if (dSize !== size) {
      setSize(dSize);
      startTransition(() => saveTextSize(pageId, heroSizeSetting('date'), dSize));
    }
    if (dFont !== font) {
      setFont(dFont);
      startTransition(() => saveTextFont(pageId, heroFontSetting('date'), dFont));
    }
    startTransition(() =>
      updateEventDateTime(pageId, {
        date: dDate || undefined, time: dTime || undefined,
        city: virtual ? undefined : dCity || undefined, country: virtual ? undefined : dCountry || undefined,
        endDate: dEndDate, endTime: dEndTime,
        location: dLocation,
        // Going online clears the address on the server.
        address: virtual ? undefined : dAddress,
        url: virtual ? dUrl.trim() : undefined,
      })
    );
  };

  const openDialog = () => { if (!asButton) setLook(readLook()); setDColor(color); setDSize(size); setDFont(font); setOpen(true); };
  useOpenEditor('location', openDialog);

  return (
    <span
      {...(asButton
        ? { style: { display: 'contents' } }
        : { className: 'theme-editable', style: { display: 'block', position: 'relative' }, ...editTarget(openDialog, d.editableSlots.editDateLocation) })}
    >
      {asButton ? (
        <button type="button" className="theme-edit-date-btn" onClick={openDialog}>
          <CalendarDaysIcon aria-hidden="true" />{d.editableSlots.editDateLocation}
        </button>
      ) : (
        <p ref={elRef} className={className} style={textLookStyle(color, size, font)} onClick={openDialog}>{currentText}</p>
      )}

      {open && (
        <EditSheet
          title={d.editableSlots.editTheDateLocation}
          intro={d.editableSlots.whenAndWhereYourEvent}
          onClose={() => setOpen(false)}
          onSave={save}
          saveDisabled={endBeforeStart || urlInvalid}
        >
          <SheetSection title={d.editableSlots.dateTime}>
            <div className="theme-sheet-2col">
              <SheetField label={d.editableSlots.date} htmlFor="hd-date" hint={d.editableSlots.theDayYourEventStarts}>
                <input id="hd-date" className="theme-sheet-input" type="date" value={dDate} min={dateMin} onChange={(e) => setDDate(e.target.value)} />
              </SheetField>
              <SheetField label={d.editableSlots.startTime} htmlFor="hd-time" hint={d.editableSlots.whenGuestsShouldArrive}>
                <input id="hd-time" className="theme-sheet-input" type="time" value={dTime} onChange={(e) => setDTime(e.target.value)} />
              </SheetField>
            </div>
            <label className="theme-sheet-check">
              <input type="checkbox" checked={showEnd} onChange={(e) => {
                setShowEnd(e.target.checked);
                // Unticked: no end date or time, as the form shows.
                if (!e.target.checked) { setDEndDate(''); setDEndTime(''); }
              }} />
              {d.editableSlots.addAnEndDateOrTime}
            </label>
            {showEnd && <div className="theme-sheet-2col">
              <SheetField label={d.editableSlots.endDate} optional htmlFor="hd-end-date" hint={d.editableSlots.onlyForEventsOverSeveral}>
                <input id="hd-end-date" className="theme-sheet-input" type="date" value={dEndDate} min={dDate || dateMin} onChange={(e) => setDEndDate(e.target.value)} />
              </SheetField>
              <SheetField label={d.editableSlots.endTime} optional htmlFor="hd-end-time" hint={d.editableSlots.whenTheEventWrapsUp}>
                <input id="hd-end-time" className="theme-sheet-input" type="time" value={dEndTime} onChange={(e) => setDEndTime(e.target.value)} />
              </SheetField>
            </div>}
            {endBeforeStart && (
              <p className="theme-sheet-error" role="alert">{d.editableSlots.theEndDateCanT}</p>
            )}
          </SheetSection>

          <SheetSection title={d.editableSlots.location}>
            <div className="theme-sheet-choice" role="radiogroup" aria-label={d.editableSlots.whereTheEventHappens}>
              <label className={`theme-sheet-choice-option${!virtual ? ' is-selected' : ''}`}>
                <input type="radio" name="hd-location" value="address" checked={!virtual} onChange={() => setDLocation('address')} />
                <span><strong>{d.editableSlots.atAnAddress}</strong><small>{d.editableSlots.aVenueAHomeA}</small></span>
              </label>
              <label className={`theme-sheet-choice-option${virtual ? ' is-selected' : ''}`}>
                <input type="radio" name="hd-location" value="virtual" checked={virtual} onChange={() => setDLocation('virtual')} />
                <span><strong>{d.editableSlots.virtualOnline}</strong><small>{d.editableSlots.zoomGoogleMeetALivestream}</small></span>
              </label>
            </div>

            {virtual ? (
              <SheetField label={d.editableSlots.eventUrl} htmlFor="hd-url" hint={d.editableSlots.theLinkGuestsUseTo}>
                <input id="hd-url" className="theme-sheet-input" type="url" inputMode="url" value={dUrl} placeholder={d.editableSlots.eGHttpsZoomUs}
                  onChange={(e) => setDUrl(e.target.value)} aria-invalid={urlInvalid || undefined} />
                {urlInvalid && <p className="theme-sheet-error" role="alert">{d.editableSlots.pleaseEnterAWebLink}</p>}
                {address?.formattedAddress && <p className="theme-sheet-hint">{d.editableSlots.savingAsAnOnlineEvent}</p>}
              </SheetField>
            ) : (
              <>
                <SheetField label={d.editableSlots.address} hint={d.editableSlots.startTypingThenPickThe}>
                  <AddressAutocomplete onPlaceSelect={handlePlaceSelect} defaultValue={dAddress.formattedAddress} />
                </SheetField>
                <label className="theme-sheet-check">
                  <input type="checkbox" checked={showVenue} onChange={(e) => {
                    setShowVenue(e.target.checked);
                    if (!e.target.checked) setDAddress((prev) => ({ ...prev, venueName: '', unitNumber: '' }));
                  }} />
                  {d.editableSlots.addAVenueNameOrUnit}
                </label>
                {showVenue && <>
                <SheetField label={d.editableSlots.venueName} optional htmlFor="hd-venue" hint={d.editableSlots.theNameOfThePlace}>
                  <input id="hd-venue" className="theme-sheet-input" type="text" value={dAddress.venueName} placeholder={d.editableSlots.eGHycroftManor}
                    onChange={(e) => setDAddress((prev) => ({ ...prev, venueName: e.target.value }))} />
                </SheetField>
                <SheetField label={d.editableSlots.unit} optional htmlFor="hd-unit" hint={d.editableSlots.apartmentSuiteOrRoomNumber}>
                  <input id="hd-unit" className="theme-sheet-input" type="text" value={dAddress.unitNumber} placeholder={d.editableSlots.aptSuite}
                    onChange={(e) => setDAddress((prev) => ({ ...prev, unitNumber: e.target.value }))} />
                </SheetField>
                </>}
              </>
            )}
          </SheetSection>

          {/* The banner text's colour: from the banner's date only. */}
          {!asButton && <SheetSection title={d.editableSlots.howItLooksOnYour}>
            <HeroColorField
              id="hd-color"
              label={d.editableSlots.textColour}
              value={dColor}
              onChange={setDColor}
              current={look?.colorHex ?? look?.color}
              hint={d.editableSlots.clickTheColourSquareTo2}
            />
            <TextFontField id="hd-font" value={dFont} onChange={setDFont} />
            <TextSizeField id="hd-size" value={dSize} onChange={setDSize} />
            <TextPreview text={previewText || currentText} color={dColor} look={look} size={dSize} font={dFont} />
          </SheetSection>}
        </EditSheet>
      )}
    </span>
  );
}

// ─── EditableDescription ──────────────────────────────────
// Replaces the story/description paragraph.
export function EditableDescription({
  pageId,
  value,
  initialColor = '',
  initialSize = 100,
  initialFont = '',
  className,
  style,
}: {
  pageId: number;
  value: string;
  initialColor?: string; // owner's colour for the story text; '' = the theme's
  initialSize?: number; // owner's size in %; 100 = the theme's
  initialFont?: string; // owner's font key; '' = the theme's
  className?: string;
  style?: React.CSSProperties;
}) {
  const d = useDashText();
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState(value);
  const [draft, setDraft] = useState(value);
  const [color, setColor] = useState(initialColor);
  const [draftColor, setDraftColor] = useState(initialColor);
  const [size, setSize] = useState(initialSize);
  const [draftSize, setDraftSize] = useState(initialSize);
  const [font, setFont] = useState(initialFont);
  const [draftFont, setDraftFont] = useState(initialFont);
  const [elRef, readLook] = useThemeLook<HTMLParagraphElement>();
  const [look, setLook] = useState<ThemeLook>();
  const [, startTransition] = useTransition();

  const startEdit = () => {
    setLook(readLook());
    setDraft(current);
    setDraftColor(color);
    setDraftSize(size);
    setDraftFont(font);
    setEditing(true);
  };
  useOpenEditor('description', startEdit);

  const save = () => {
    const v = draft.trim() || current;
    setCurrent(v);
    setEditing(false);
    if (draftColor !== color) {
      setColor(draftColor);
      startTransition(() => updatePageSetting(pageId, 'story_text_color', draftColor));
    }
    if (draftSize !== size) {
      setSize(draftSize);
      startTransition(() => saveTextSize(pageId, 'story_text_size', draftSize));
    }
    if (draftFont !== font) {
      setFont(draftFont);
      startTransition(() => saveTextFont(pageId, 'story_text_font', draftFont));
    }
    startTransition(() => updateDescription(pageId, v));
  };

  return (
    <span className="theme-editable" style={{ display: 'block' }} {...editTarget(startEdit, d.editableSlots.editStory)}>
      <p ref={elRef} className={className} style={{ ...style, ...textLookStyle(color, size, font), whiteSpace: 'pre-line' }} onClick={startEdit}>
        {current || (
          // Empty: the editor shows a prompt to click (hidden in Preview). Guests
          // see the section only once it has text or the owner's own title.
          <span className="theme-edit-only theme-empty-placeholder">{d.editableSlots.addYourDescription}</span>
        )}
      </p>
      {editing && (
        <TextSheet
          title={d.editableSlots.editYourStory}
          intro={d.editableSlots.aFewWordsForYour}
          label={d.editableSlots.yourStory}
          hint={d.editableSlots.pressEnterTwiceToStart}
          draft={draft}
          setDraft={setDraft}
          multiline
          rows={12}
          selectAll={false}
          look={look}
          color={draftColor}
          setColor={setDraftColor}
          size={draftSize}
          setSize={setDraftSize}
          font={draftFont}
          setFont={setDraftFont}
          onSave={save}
          onClose={() => setEditing(false)}
        />
      )}
    </span>
  );
}

// ─── EditableBannerBg ─────────────────────────────────────
// Replaces: <img className="hero-bg" src={bannerImage} alt="" />
// Shows a camera overlay; clicking opens a file picker (images only; existing video banners still play).
function isVideoUrl(url: string) {
  return /\.(mp4|mov|webm|ogv)(\?|$)/i.test(url);
}

// Largest banner photo an owner can pick, checked before any compression.
const MAX_BANNER_BYTES = 4 * 1024 * 1024;

export function EditableBannerBg({
  pageId,
  src,
  initialObjectFit = 'cover',
  initialObjectPosition,
  initialOverlayColor,
  initialOverlayOpacity,
  initialThemeShadeOff = false,
  defaultSrc,
  fallback,
}: {
  pageId: number;
  src: string;
  initialObjectFit?: 'cover' | 'contain';
  // Vertical alignment the owner chose; unset = the theme's own default.
  initialObjectPosition?: HeroObjectPosition;
  // Saved banner overlay (hero_overlay_color / hero_overlay_opacity settings).
  initialOverlayColor?: string;
  initialOverlayOpacity?: string;
  // The owner switched off the theme's own shading over the photo (hero-overlay.tsx).
  initialThemeShadeOff?: boolean;
  // What the current theme shows when there is no banner (its default image, or
  // a custom element such as Terracotta's illustration).
  defaultSrc?: string;
  fallback?: React.ReactNode;
}) {
  const d = useDashText();
  const sectionLayout = useSectionLayout();
  const [hovered, setHovered] = useState(false);
  const [editing, setEditing] = useState(false);
  const [current, setCurrent] = useState(src);
  // Falls back to defaultSrc too — otherwise a theme whose default hero is a
  // video (no banner uploaded yet) would render it through an <img> tag.
  const [isVideo, setIsVideo] = useState(() => isVideoUrl(src || defaultSrc || ''));
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [objectFit, setObjectFit] = useState<'cover' | 'contain'>(initialObjectFit);
  const [objectPosition, setObjectPosition] = useState<HeroObjectPosition | undefined>(initialObjectPosition);
  const [overlayColor, setOverlayColor] = useState(isHeroOverlayColor(initialOverlayColor) ? initialOverlayColor : HERO_OVERLAY_DEFAULT_COLOR);
  const [overlayOpacity, setOverlayOpacity] = useState(isHeroOverlayOpacity(initialOverlayOpacity) ? Number(initialOverlayOpacity) : 0);
  const [themeShadeOff, setThemeShadeOff] = useState(initialThemeShadeOff);
  // Whether this theme draws shading of its own (found when the editor opens).
  const [themeHasShade, setThemeHasShade] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const [, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const themeRoot = () => rootRef.current?.closest<HTMLElement>('[data-mg-theme]') ?? null;
  const openEditor = () => {
    setThemeHasShade(!!themeRoot()?.querySelector(THEME_SHADE_LAYERS.join(',')));
    setEditing(true);
  };
  useOpenEditor('banner', openEditor);
  const toggleThemeShade = (on: boolean) => {
    setThemeShadeOff(!on);
    const root = themeRoot();
    if (root) { if (on) root.removeAttribute('data-theme-shade'); else root.setAttribute('data-theme-shade', 'off'); }
    startTransition(() => updatePageSetting(pageId, HERO_THEME_SHADE_SETTING, on ? '' : 'off'));
  };
  const overlaySaveTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // Back to the theme's own default hero (only offered while a custom banner is set).
  const [restoring, setRestoring] = useState(false);
  const restoreDefault = async () => {
    if (!window.confirm(d.editableSlots.restoreTheThemeSDefault)) return;
    setRestoring(true);
    setUploadError('');
    const ok = await resetBannerImage(pageId);
    setRestoring(false);
    if (!ok) {
      setUploadError(d.editableSlots.couldnTRestoreTheDefault);
      return;
    }
    setCurrent('');
    setIsVideo(isVideoUrl(defaultSrc || ''));
  };

  const toggleObjectFit = () => {
    const next = objectFit === 'cover' ? 'contain' : 'cover';
    setObjectFit(next);
    startTransition(() => updatePageSetting(pageId, 'hero_object_fit', next));
  };

  // Clicking the chosen alignment again goes back to the theme's default.
  const chooseObjectPosition = (next: HeroObjectPosition) => {
    const value = objectPosition === next ? undefined : next;
    setObjectPosition(value);
    startTransition(() => updatePageSetting(pageId, 'hero_object_position', value ?? ''));
  };

  // The colour picker and slider fire on every move; preview instantly, save
  // once the owner pauses.
  const saveOverlaySetting = (name: 'hero_overlay_color' | 'hero_overlay_opacity', value: string) => {
    clearTimeout(overlaySaveTimers.current[name]);
    overlaySaveTimers.current[name] = setTimeout(() => {
      startTransition(() => updatePageSetting(pageId, name, value));
    }, 400);
  };
  const chooseOverlayColor = (next: string) => {
    if (!isHeroOverlayColor(next)) return;
    setOverlayColor(next);
    saveOverlaySetting('hero_overlay_color', next);
    // Picking a colour while the overlay is off would show nothing — turn it on.
    if (overlayOpacity === 0) {
      setOverlayOpacity(40);
      saveOverlaySetting('hero_overlay_opacity', '40');
    }
  };
  const chooseOverlayOpacity = (next: number) => {
    setOverlayOpacity(next);
    saveOverlaySetting('hero_overlay_opacity', String(next));
  };

  // Clears the custom text, heading and button colours, then reloads so every
  // editable piece shows the theme's colours again.
  const [restoringColors, setRestoringColors] = useState(false);
  const restoreThemeColors = async () => {
    if (!window.confirm(d.editableSlots.areYouSureYouWant)) return;
    setRestoringColors(true);
    setUploadError('');
    const ok = await resetHeroColors(pageId);
    if (!ok) {
      setRestoringColors(false);
      setUploadError(d.editableSlots.couldnTRestoreTheTheme);
      return;
    }
    window.location.reload();
  };

  // Fills the banner on its own, whatever the theme's CSS does — some themes
  // position their banner image with inline styles that don't reach this one.
  const mediaStyle: React.CSSProperties = {
    position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block',
    ...heroMediaStyle(objectFit, objectPosition),
  };

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Banner videos are switched off for now — images only. Existing video
    // banners still display (see isVideoUrl above).
    if (file.type.startsWith('video/')) {
      setUploadError(d.editableSlots.videosArenTSupportedRight);
      e.target.value = '';
      return;
    }
    if (file.size > MAX_BANNER_BYTES) {
      setUploadError(d.editableSlots.thatPhotoIsLargerThan);
      e.target.value = '';
      return;
    }

    // Optimistic preview — except HEIC, which most browsers can't display;
    // that one appears once it's converted and uploaded.
    if (!isHeicFile(file)) {
      const objectUrl = URL.createObjectURL(file);
      setCurrent(objectUrl);
      setIsVideo(false);
    }
    setUploading(true);
    setUploadError('');

    try {
      // Images go through the server route for safety check + optimization.
      const compressed = await compressImageFile(file);
      const formData = new FormData();
      formData.append('file', compressed);
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      // Vercel refuses bodies over 4.5 MB with a plain-text 413 before our route runs.
      if (res.status === 413) throw new Error('That photo is too large to upload. Please choose one under 4 MB.');
      const text = await res.text();
      let data: { url?: string; error?: string };
      try { data = JSON.parse(text); } catch { data = { error: text || res.statusText }; }
      if (!data.url) throw new Error(data.error ?? 'Upload failed. Please try again.');
      const uploadedUrl = data.url;

      setCurrent(uploadedUrl);
      setIsVideo(false);
      startTransition(() => updateBannerImage(pageId, uploadedUrl));
    } catch (err) {
      setCurrent(src);
      setIsVideo(isVideoUrl(src));
      setUploadError(err instanceof Error ? err.message : d.editableSlots.uploadFailedPleaseTryAgain);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const mediaSrc = current || defaultSrc || '';

  return (
    <span
      ref={rootRef}
      style={{ position: 'absolute', inset: 0, display: 'block' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {!mediaSrc ? (
        fallback
      ) : isVideo ? (
        <video
          className="hero-bg"
          src={mediaSrc}
          autoPlay
          muted
          loop
          playsInline
          style={mediaStyle}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="hero-bg" src={mediaSrc} alt="" style={mediaStyle} />
      )}
      <HeroOverlay overlay={{ color: overlayColor, opacity: overlayOpacity }} />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.heic,.heif"
        style={{ display: 'none' }}
        onChange={handleFile}
      />

      {/* The banner's background has no text to click, so it keeps a small
          button in its corner — always shown in Edit mode (hover-only would
          hide it on touch screens), hidden in Preview. */}
      <button
        type="button"
        className="theme-banner-overlay"
        onClick={openEditor}
        title={d.editableSlots.changeTheBannerPhotoIts}
        style={{ border: 'none', font: 'inherit', opacity: hovered || uploading ? 1 : 0.85 }}
      >
        <CameraIcon />
        <span>{uploading ? d.editableSlots.uploading : d.editableSlots.changeBanner}</span>
      </button>

      {editing && (
        <EditSheet
          title={d.editableSlots.editYourBanner}
          intro={d.editableSlots.theLargePhotoAtThe}
          onClose={() => setEditing(false)}
        >
          <div className="theme-sheet-field">
            <p className="theme-sheet-label">{d.editableSlots.preview}</p>
            <div className="theme-banner-preview">
              {!mediaSrc ? (
                <span className="theme-banner-preview-empty">{d.editableSlots.theThemeSOwnDesign}</span>
              ) : isVideo ? (
                <video src={mediaSrc} autoPlay muted loop playsInline style={mediaStyle} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={mediaSrc} alt={d.editableSlots.yourBanner} style={mediaStyle} />
              )}
              <HeroOverlay overlay={{ color: overlayColor, opacity: overlayOpacity }} />
              {uploading && <span className="theme-banner-preview-busy">{d.editableSlots.uploading}</span>}
            </div>
            <p className="theme-sheet-hint">{d.editableSlots.phonesShowANarrowerSlice}</p>
          </div>

          {uploadError && <p className="theme-sheet-error" role="alert">{uploadError}</p>}

          <SheetSection title={d.editableSlots.photo}>
            <SheetField label={d.editableSlots.uploadANewOne} hint={d.editableSlots.aPhotoJpgPngHeic}>
              <div className="theme-sheet-row">
                <button type="button" className="theme-sheet-btn theme-sheet-btn--primary" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
                  <CameraIcon /> {uploading ? d.editableSlots.uploading : d.editableSlots.chooseAPhoto}
                </button>
                {current && !uploading && (
                  <button type="button" className="theme-sheet-btn" onClick={restoreDefault} disabled={restoring}>
                    {restoring ? d.editableSlots.restoring : d.editableSlots.useTheThemeSDefault}
                  </button>
                )}
              </div>
            </SheetField>
          </SheetSection>

          <SheetSection title={d.editableSlots.sizePosition}>
            <SheetField label={d.editableSlots.size} hint={d.editableSlots.fillTheBannerCropsThe}>
              <div className="theme-sheet-choices" role="group" aria-label={d.editableSlots.size}>
                <button type="button" aria-pressed={objectFit === 'cover'} onClick={() => objectFit !== 'cover' && toggleObjectFit()}>{d.editableSlots.fillTheBanner}</button>
                <button type="button" aria-pressed={objectFit === 'contain'} onClick={() => objectFit !== 'contain' && toggleObjectFit()}>{d.editableSlots.showTheWholePhoto}</button>
              </div>
            </SheetField>
            <SheetField label={d.editableSlots.whichPartToKeepIn} hint={d.editableSlots.whenThePhotoIsCropped}>
              <div className="theme-sheet-choices" role="group" aria-label={d.editableSlots.verticalAlignment}>
                {HERO_OBJECT_POSITIONS.map((pos) => (
                  <button key={pos} type="button" aria-pressed={objectPosition === pos} onClick={() => chooseObjectPosition(pos)}>
                    {pos === 'top' ? d.editableSlots.top : pos === 'center' ? d.editableSlots.middle : d.editableSlots.bottom}
                  </button>
                ))}
              </div>
            </SheetField>
          </SheetSection>

          <SheetSection title={d.editableSlots.colourOverlay}>
            <HeroColorField
              id="banner-overlay-color"
              label={d.editableSlots.overlayColour}
              value={overlayColor}
              onChange={chooseOverlayColor}
              allowDefault={false}
              hint={d.editableSlots.aSeeThroughLayerOf}
            />
            <SheetField label={d.editableSlots.overlayStrength} htmlFor="banner-overlay-opacity" hint={d.editableSlots.slideToTheLeftFor}>
              <div className="theme-sheet-row">
                <input
                  id="banner-overlay-opacity"
                  type="range"
                  className="theme-sheet-range"
                  min={0}
                  max={100}
                  step={5}
                  value={overlayOpacity}
                  onChange={(e) => chooseOverlayOpacity(Number(e.target.value))}
                  aria-valuetext={`${overlayOpacity}%`}
                />
                <span className="theme-sheet-range-value">{overlayOpacity}%</span>
              </div>
            </SheetField>
            {themeHasShade && (
              <SheetField label={d.editableSlots.themeShading} hint={d.editableSlots.themeShadingHint}>
                <label className="theme-sheet-row" style={{ cursor: 'pointer', gap: 8 }}>
                  <input type="checkbox" checked={!themeShadeOff} onChange={(e) => toggleThemeShade(e.target.checked)} />
                  <span>{d.editableSlots.themeShadingOn}</span>
                </label>
              </SheetField>
            )}
          </SheetSection>

          <SheetSection title={d.editableSlots.startOver}>
            <SheetField label={d.editableSlots.themeColours} hint={d.editableSlots.removesEveryCustomTextHeading}>
              <button type="button" className="theme-sheet-btn" onClick={restoreThemeColors} disabled={restoringColors}>
                {restoringColors ? d.editableSlots.restoring : d.editableSlots.restoreDefaultThemeColours}
              </button>
            </SheetField>
            {sectionLayout?.pageId && (
              <SheetField label={d.sectionLayout.sectionOrder} hint={d.sectionLayout.sectionOrderHint}>
                <button type="button" className="theme-sheet-btn" onClick={sectionLayout.reset} disabled={!sectionLayout.order.length}>
                  {d.sectionLayout.resetOrder}
                </button>
              </SheetField>
            )}
          </SheetSection>
        </EditSheet>
      )}

      {uploadError && !editing && (
        <div style={{
          position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
          background: '#fff', color: '#B6584A', borderRadius: 10, padding: '10px 18px',
          fontSize: 13, fontWeight: 500, fontFamily: 'system-ui, sans-serif',
          boxShadow: '0 4px 20px rgba(0,0,0,0.18)', zIndex: 20,
          whiteSpace: 'nowrap', maxWidth: '90vw', textAlign: 'center',
        }}>
          {uploadError}
          <button
            onClick={() => setUploadError('')}
            style={{ marginLeft: 10, background: 'none', border: 'none', cursor: 'pointer', color: '#B6584A', fontWeight: 700, fontSize: 14 }}
          >×</button>
        </div>
      )}
    </span>
  );
}

// ─── EditableContactInfo ──────────────────────────────────
// Replaces the contact block (email + phone) in the footer.
export function EditableContactInfo({
  pageId,
  email,
  phone,
  linkStyle,
}: {
  pageId: number;
  email?: string;
  phone?: string;
  linkStyle?: React.CSSProperties;
}) {
  const d = useDashText();
  const [editing, setEditing] = useState(false);
  const [emailVal, setEmailVal] = useState(email ?? '');
  const [phoneVal, setPhoneVal] = useState(phone ?? '');
  // What's saved, for Cancel to go back to.
  const [saved, setSaved] = useState({ email: email ?? '', phone: phone ?? '' });
  const [error, setError] = useState('');
  const [saving, startTransition] = useTransition();

  function handleSave() {
    if (!isValidOptionalPhone(phoneVal)) {
      setError(PHONE_INVALID_MESSAGE);
      return;
    }
    setError('');
    startTransition(async () => {
      let result: { error?: string };
      try {
        result = await updateContactInfo(pageId, emailVal, phoneVal);
      } catch {
        result = { error: d.editableSlots.couldnTSavePleaseTry };
      }
      if (result.error) setError(result.error);
      else { setSaved({ email: emailVal, phone: phoneVal }); setEditing(false); }
    });
  }

  const cancel = () => { setEmailVal(saved.email); setPhoneVal(saved.phone); setError(''); setEditing(false); };

  if (editing) {
    return (
      <>
        <ContactPreview email={emailVal} phone={phoneVal} linkStyle={linkStyle} />
        <EditSheet
          title={d.editableSlots.editYourContactDetails}
          intro={d.editableSlots.shownAtTheBottomOf}
          onClose={cancel}
          onSave={handleSave}
          saving={saving}
        >
          <SheetField label={d.editableSlots.email} htmlFor="ci-email" hint={d.editableSlots.guestsCanTapItTo}>
            <input id="ci-email" className="theme-sheet-input" type="email" value={emailVal} onChange={e => setEmailVal(e.target.value)} placeholder="you@example.com" autoFocus />
          </SheetField>
          <SheetField label={d.editableSlots.phone} optional htmlFor="ci-phone" hint={d.editableSlots.includeTheAreaCodeGuests}>
            <input
              id="ci-phone" className="theme-sheet-input" type="tel" value={phoneVal} onChange={e => { setPhoneVal(e.target.value); setError(''); }}
              placeholder="e.g. 604 555 0123" maxLength={PHONE_MAX_LENGTH} inputMode="tel" aria-invalid={!!error}
            />
          </SheetField>
          {error && <p className="theme-sheet-error" role="alert">{error}</p>}
        </EditSheet>
      </>
    );
  }

  return (
    // In the editor, clicking the details edits them (rather than opening
    // the mail or phone app).
    <span
      className="theme-editable"
      style={{ position: 'relative', display: 'inline-block' }}
      onClick={(e) => { e.preventDefault(); setEditing(true); }}
      {...editTarget(() => setEditing(true), d.editableSlots.editContactInfo)}
    >
      <ContactPreview email={emailVal} phone={phoneVal} linkStyle={linkStyle} />
    </span>
  );
}

function ContactPreview({ email, phone, linkStyle }: { email: string; phone: string; linkStyle?: React.CSSProperties }) {
  const d = useDashText();
  return (
    <>
      {email && <p style={{ margin: '0 0 4px' }}><a href={`mailto:${email}`} style={{ textDecoration: 'none', ...linkStyle }}>{email}</a></p>}
      {phone && <p style={{ margin: 0 }}><a href={`tel:${phone}`} style={{ textDecoration: 'none', ...linkStyle }}>{phone}</a></p>}
      {!email && !phone && <p style={{ margin: 0, opacity: 0.5, fontStyle: 'italic' }}>{d.editableSlots.addContactInfo}</p>}
    </>
  );
}
