import type { SectionText as SectionTextValues, SectionTextKey } from '@/app/lib/section-text';
import { EditableSectionText } from './slots';
import { textLookStyle } from './text-look';

// What a theme passes to every <SectionText>: the page's custom heading text
// and, in the editor only, the page id that turns each heading into an
// in-place editable field.
export type SectionTextContext = {
  values?: SectionTextValues;
  pageId?: number;
};

// A section eyebrow (<p>), title (<h2>) or other short line that shows the owner's custom text,
// or the theme's default when there is none.
export function SectionText({
  ctx,
  k,
  as = 'p',
  fallback,
  className,
  style,
  icon,
}: {
  ctx?: SectionTextContext;
  k: SectionTextKey;
  as?: 'p' | 'h2';
  fallback: string;
  className?: string;
  style?: React.CSSProperties;
  icon?: React.ReactNode; // Nexus puts a small icon before its eyebrows
}) {
  const value = ctx?.values?.[k] ?? '';
  const color = ctx?.values?.colors?.[k] ?? '';
  const size = ctx?.values?.sizes?.[k];
  const font = ctx?.values?.fonts?.[k];
  // Section titles name their section, for the page's own section
  // backgrounds (SectionBackgrounds.tsx finds each section by its title).
  const section = k.endsWith('.title') ? k.slice(0, -'.title'.length) : undefined;
  if (ctx?.pageId) {
    return (
      <EditableSectionText
        pageId={ctx.pageId}
        k={k}
        as={as}
        value={value}
        initialColor={color}
        initialSize={size}
        initialFont={font}
        fallback={fallback}
        className={className}
        style={style}
        icon={icon}
        section={section}
      />
    );
  }
  const Tag = as;
  const look = textLookStyle(color, size, font);
  return <Tag className={className} style={look ? { ...style, ...look } : style} data-section-heading={section}>{icon}{value || fallback}</Tag>;
}
