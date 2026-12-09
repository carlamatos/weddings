import type { ComponentType } from 'react';
import type { ThemeProps, ThemePreviewProps, EventCategory } from './types';

import QuietCoastal, { HeroPreview as QCPreview } from './QuietCoastal';
import MidnightBotanical, { HeroPreview as MBPreview } from './MidnightBotanical';
import TerracottaHarvest, { HeroPreview as TCPreview, TerracottaDefaultHero } from './TerracottaHarvest';
import Vilma, { HeroPreview as VLPreview } from './Vilma';
import Summit, { HeroPreview as SummitPreview } from './Summit';
import Alegria, { HeroPreview as AlegriaPreview } from './Alegria';
import FunParty, { HeroPreview as FunPartyPreview } from './FunParty';
import Nexus, { HeroPreview as NexusPreview } from './Nexus';
import Balloons, { HeroPreview as BalloonsPreview } from './Balloons';
import DinnerGala, { HeroPreview as DinnerGalaPreview } from './DinnerGala';
import Community, { HeroPreview as CommunityPreview } from './Community';
import AntiqueCars, { HeroPreview as AntiqueCarsPreview } from './AntiqueCars';
import BabyShowerGirl, { HeroPreview as BabyShowerGirlPreview } from './BabyShowerGirl';
import BabyShowerNeutral, { HeroPreview as BabyShowerNeutralPreview } from './BabyShowerNeutral';
import BabyShowerBoy, { HeroPreview as BabyShowerBoyPreview } from './BabyShowerBoy';
import TheDay, { HeroPreview as TheDayPreview } from './TheDay';
import Love, { HeroPreview as LovePreview } from './Love';
import Nature, { HeroPreview as NaturePreview } from './Nature';
import WildFlores, { HeroPreview as WildFloresPreview } from './WildFlores';
import Forest, { HeroPreview as ForestPreview } from './Forest';
import Western, { HeroPreview as WesternPreview } from './Western';
import ChristmasParty, { HeroPreview as ChristmasPartyPreview } from './ChristmasParty';
import WhiteChristmas, { HeroPreview as WhiteChristmasPreview } from './WhiteChristmas';
import Merry, { HeroPreview as MerryPreview, MerryDefaultHero } from './Merry';
import Gnomes, { HeroPreview as GnomesPreview, GnomesDefaultHero } from './Gnomes';
import DiaDeLosMuertos, { HeroPreview as DiaDeLosMuertosPreview } from './DiaDeLosMuertos';
import HalloweenParty, { HeroPreview as HalloweenPartyPreview } from './HalloweenParty';
import Simple, { HeroPreview as SimplePreview, SimpleDefaultHero } from './Simple';
import Blessings, { HeroPreview as BlessingsPreview, BlessingsDefaultHero } from './Blessings';
import NewYearsEve, { HeroPreview as NewYearsEvePreview } from './NewYearsEve';
import Fireworks, { HeroPreview as FireworksPreview } from './Fireworks';
import Sprinkles, { HeroPreview as SprinklesPreview, SprinklesDefaultHero } from './Sprinkles';
import Champagne, { HeroPreview as ChampagnePreview } from './Champagne';
import Heirloom, { HeroPreview as HeirloomPreview } from './Heirloom';

// ─────────────────────────────────────────────────────────
// Theme registry — to add a new theme:
//   1. Create app/ui/themes/YourTheme.tsx
//      - default export: full-page component (ThemeProps)
//      - named export `HeroPreview`: dashboard card preview (ThemePreviewProps)
//      - optional named export `YourThemeDefaultHero`: hero background shown
//        when there's no uploaded banner AND no entry in hero-defaults.ts
//   2. Add one entry below with its category (drives the setup wizard's
//      category picker — see app/ui/subscribe-form.tsx) and display label;
//      `also` lists more categories it's shown under (theme-cards.ts too)
// ─────────────────────────────────────────────────────────

export interface ThemeEntry {
  Page: ComponentType<ThemeProps>;
  Preview: ComponentType<ThemePreviewProps>;
  category: EventCategory;
  also?: EventCategory[];
  label: string;
  FallbackHero?: ComponentType;
}

export const themeRegistry: Record<string, ThemeEntry> = {
  'quiet-coastal':      { Page: QuietCoastal,      Preview: QCPreview,      category: 'wedding',     label: 'Quiet Coastal' },
  'midnight-botanical': { Page: MidnightBotanical, Preview: MBPreview,      category: 'wedding',     label: 'Midnight Botanical' },
  'terracotta-harvest': { Page: TerracottaHarvest, Preview: TCPreview,      category: 'wedding',     label: 'Terracotta Harvest', FallbackHero: TerracottaDefaultHero },
  'vilma':              { Page: Vilma,             Preview: VLPreview,     category: 'wedding',     label: 'Vilma' },
  'the-day':            { Page: TheDay,            Preview: TheDayPreview, category: 'wedding',     label: 'The Day' },
  'love':               { Page: Love,              Preview: LovePreview,   category: 'wedding',     label: 'Love' },
  'nature':             { Page: Nature,            Preview: NaturePreview, category: 'wedding',     label: 'Nature' },
  'wild-flores':        { Page: WildFlores,        Preview: WildFloresPreview, category: 'wedding', label: 'Wild Flowers' },
  'forest':           { Page: Forest,            Preview: ForestPreview, category: 'wedding',     label: 'Forest' },
  'champagne':        { Page: Champagne,         Preview: ChampagnePreview, category: 'wedding',  label: 'Champagne' },
  'antique':         { Page: Heirloom,          Preview: HeirloomPreview, category: 'wedding',   label: 'Antique' },
  'western':          { Page: Western,           Preview: WesternPreview, category: 'wedding',    label: 'Western' },
  'summit':             { Page: Summit,            Preview: SummitPreview, category: 'business',    label: 'Summit' },
  'alegria':            { Page: Alegria,           Preview: AlegriaPreview, category: 'birthdays',   label: 'Alegría' },
  'fun-party':          { Page: FunParty,          Preview: FunPartyPreview, category: 'birthdays',  label: 'Fun Party' },
  'nexus':              { Page: Nexus,             Preview: NexusPreview,  category: 'business',    label: 'Nexus' },
  'sprinkles':          { Page: Sprinkles,         Preview: SprinklesPreview, category: 'birthdays', label: 'Sprinkles', FallbackHero: SprinklesDefaultHero },
  'balloons':           { Page: Balloons,          Preview: BalloonsPreview, category: 'birthdays', label: 'Balloons' },
  'dinner-gala':        { Page: DinnerGala,        Preview: DinnerGalaPreview, category: 'business', label: 'Dinner Gala' },
  'simple':             { Page: Simple,            Preview: SimplePreview, category: 'community', label: 'Simple', FallbackHero: SimpleDefaultHero },
  'blessings':          { Page: Blessings,         Preview: BlessingsPreview, category: 'community', also: ['birthdays'], label: 'Blessings', FallbackHero: BlessingsDefaultHero },
  'community':          { Page: Community,         Preview: CommunityPreview, category: 'community', label: 'Community Day' },
  'antique-cars':       { Page: AntiqueCars,       Preview: AntiqueCarsPreview, category: 'community', label: 'Antique Cars' },
  'christmas-party':    { Page: ChristmasParty,    Preview: ChristmasPartyPreview, category: 'community', also: ['birthdays'], label: 'Christmas Party' },
  'white-christmas':    { Page: WhiteChristmas,    Preview: WhiteChristmasPreview, category: 'community', also: ['birthdays'], label: 'White Christmas' },
  'merry':              { Page: Merry,             Preview: MerryPreview, category: 'community', also: ['birthdays'], label: 'Merry', FallbackHero: MerryDefaultHero },
  'gnomes':             { Page: Gnomes,            Preview: GnomesPreview, category: 'community', also: ['birthdays'], label: 'Gnomes', FallbackHero: GnomesDefaultHero },
  'new-years-eve':      { Page: NewYearsEve,       Preview: NewYearsEvePreview, category: 'community', also: ['birthdays'], label: 'New Year’s Eve' },
  'fireworks':          { Page: Fireworks,         Preview: FireworksPreview, category: 'community', also: ['birthdays'], label: 'Fireworks' },
  'dia-de-los-muertos': { Page: DiaDeLosMuertos,   Preview: DiaDeLosMuertosPreview, category: 'community', label: 'Día de los Muertos' },
  'halloween-party':    { Page: HalloweenParty,    Preview: HalloweenPartyPreview, category: 'community', label: 'Halloween Party' },
  'baby-shower-girl':   { Page: BabyShowerGirl,    Preview: BabyShowerGirlPreview, category: 'birthdays', label: 'Girl Baby Shower' },
  'baby-shower-neutral': { Page: BabyShowerNeutral, Preview: BabyShowerNeutralPreview, category: 'birthdays', label: 'Neutral Baby Shower' },
  'baby-shower-boy':    { Page: BabyShowerBoy,     Preview: BabyShowerBoyPreview, category: 'birthdays', label: 'Boy Baby Shower' },
};

export const DEFAULT_THEME = 'quiet-coastal';

export function getTheme(slug?: string): ThemeEntry {
  return themeRegistry[slug ?? ''] ?? themeRegistry[DEFAULT_THEME];
}

export function themesByCategory(category: EventCategory): Array<{ slug: string } & ThemeEntry> {
  return Object.entries(themeRegistry)
    .filter(([, entry]) => entry.category === category || entry.also?.includes(category))
    .map(([slug, entry]) => ({ slug, ...entry }));
}
