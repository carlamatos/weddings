// The owner's layout for their page's sections: the order of the sections
// between the top banner and the footer, and which of the banner, the
// countdown and the story section are hidden. Shared by the pages that render
// a theme, the server actions and the editor, so it holds no server imports.
//
// Order: one page setting, `section_order`, a comma-separated list of section
// keys. It belongs to the page, not the theme: each theme shows its own
// sections in that order, and any of its sections the list doesn't name keep
// their place after the section they follow in the theme (mergeSectionOrder),
// so a theme with a section the list doesn't know still shows it. No setting
// = the theme's own order, exactly as before.
//
// Hidden: `show_banner`, `show_countdown` and `show_story` ('false' hides).
// The story section, before the owner chooses, shows as it always has: when
// there's a description or the owner's own title for it.

export const SECTION_ORDER_SETTING = 'section_order';

// Every section that can be moved, as themes mark them (<Sec unit="…">).
export const SECTION_UNIT_KEYS = [
  'story', 'countdown', 'details', 'livestream', 'custom', 'program', 'rsvp', 'potluck',
  'gift', 'gallery', 'registry', 'sponsors', 'photos', 'songs', 'share', 'party',
] as const;
export type SectionUnitKey = (typeof SECTION_UNIT_KEYS)[number];

// What the owner can hide (the banner isn't moved, only hidden).
export const HIDEABLE_SECTIONS = ['banner', 'countdown', 'story'] as const;
export type HideableSection = (typeof HIDEABLE_SECTIONS)[number];
export const sectionShowSetting = (key: HideableSection) => `show_${key}`;

export function isSectionUnitKey(v: unknown): v is SectionUnitKey {
  return typeof v === 'string' && (SECTION_UNIT_KEYS as readonly string[]).includes(v);
}

export function isHideableSection(v: unknown): v is HideableSection {
  return typeof v === 'string' && (HIDEABLE_SECTIONS as readonly string[]).includes(v);
}

// The saved order: known keys only, each once.
export function parseSectionOrder(v: unknown): SectionUnitKey[] {
  if (typeof v !== 'string' || !v) return [];
  const out: SectionUnitKey[] = [];
  for (const k of v.split(',')) if (isSectionUnitKey(k) && !out.includes(k)) out.push(k);
  return out;
}

// What may be saved as the order: '' (the theme's order) or known keys, each once.
export function isSectionOrderValue(v: string): boolean {
  if (v === '') return true;
  const keys = v.split(',');
  return keys.length <= SECTION_UNIT_KEYS.length && keys.every(isSectionUnitKey) && new Set(keys).size === keys.length;
}

// A theme's sections (in the theme's order) put in the saved order. Sections
// the saved order doesn't name follow the section they follow in the theme
// (or go first when nothing before them is named).
export function mergeSectionOrder(themeKeys: string[], saved: readonly string[]): string[] {
  const out = saved.filter((k) => themeKeys.includes(k));
  themeKeys.forEach((k, i) => {
    if (out.includes(k)) return;
    let at = 0;
    for (let j = i - 1; j >= 0; j--) {
      const p = out.indexOf(themeKeys[j]);
      if (p !== -1) { at = p + 1; break; }
    }
    out.splice(at, 0, k);
  });
  return out;
}

export type SectionLayout = { order: SectionUnitKey[]; hidden: HideableSection[] };

// The page's layout from its settings. hasStoryContent: the page has a
// description or the owner's own story title (the story section's default).
export function sectionLayoutFromSettings(settings: Record<string, string>, hasStoryContent: boolean): SectionLayout {
  const hidden: HideableSection[] = [];
  if (settings[sectionShowSetting('banner')] === 'false') hidden.push('banner');
  if (settings[sectionShowSetting('countdown')] === 'false') hidden.push('countdown');
  const story = settings[sectionShowSetting('story')];
  if (story === 'false' || (story !== 'true' && !hasStoryContent)) hidden.push('story');
  return { order: parseSectionOrder(settings[SECTION_ORDER_SETTING]), hidden };
}
