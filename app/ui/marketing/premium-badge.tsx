import { PREMIUM_THEMES, premiumThemePriceLabel } from '@/app/lib/premium-themes';

// "Premium · $9.99" over a premium theme's card (app/lib/premium-themes.ts),
// on the homepage, the Events pages and the landing pages. Nothing for free themes.
export function PremiumBadge({ slug }: { slug: string }) {
  const theme = PREMIUM_THEMES[slug];
  if (!theme) return null;
  return <span className="premium-badge">Premium · {premiumThemePriceLabel(theme).replace(' CAD', '')}</span>;
}
