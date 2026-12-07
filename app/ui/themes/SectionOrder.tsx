import { Children, isValidElement } from 'react';
import { OrderedSections } from './section-layout';

// Wraps a theme's sections, between its banner and its footer, so they come
// in the page's order (app/lib/section-layout.ts). Each section is marked
// with <Sec unit="…">; anything else in between (a theme's decoration, such
// as a divider) moves with the section before it, and anything before the
// first section stays first. Not a client component, so a theme rendered on
// the server hands its sections over already rendered.
export default function SectionOrder({ children }: { children: React.ReactNode }) {
  const lead: React.ReactNode[] = [];
  const units: { key: string; nodes: React.ReactNode[] }[] = [];
  for (const child of Children.toArray(children)) {
    const unit = isValidElement<{ unit?: unknown }>(child) && typeof child.props.unit === 'string' ? child.props.unit : null;
    if (unit) units.push({ key: unit, nodes: [child] });
    else if (units.length) units[units.length - 1].nodes.push(child);
    else lead.push(child);
  }
  return (
    <>
      {lead}
      <OrderedSections units={units.map((u) => ({ key: u.key, node: <>{u.nodes}</> }))} />
    </>
  );
}
