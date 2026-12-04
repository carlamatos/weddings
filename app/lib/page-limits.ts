// How long a page's name and address can be. The longest real event name so
// far is 53 characters; 80 leaves room for "Ana-Sofía & Jean-Baptiste's
// Wedding Weekend in Niagara" while keeping a paragraph of text (a phishing
// message, say) out of the title, the page address and invitation emails.

export const HEADING_MAX = 80;
export const SLUG_MAX = 60;

// A page address cut to SLUG_MAX at a hyphen, so it doesn't end mid-word
// ("our-big-family-reunion-at-the-lake" stays whole; a very long one ends at
// the last whole word that fits). Room can be kept for a "-1234" suffix.
export function clampSlug(slug: string, max = SLUG_MAX): string {
  if (slug.length <= max) return slug;
  const cut = slug.slice(0, max);
  const lastHyphen = cut.lastIndexOf('-');
  return (lastHyphen > max / 2 ? cut.slice(0, lastHyphen) : cut).replace(/-+$/, '');
}
