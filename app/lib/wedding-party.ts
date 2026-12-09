// The wedding party (Dashboard → Wedding party): the people standing beside
// the couple, the maid of honour, bridesmaids, best man, groomsmen and more,
// each with a role, an optional photo and a line about them. A premium theme
// section (shown while the page's theme is a premium one it may use; see
// pagePremiumTheme). Saved on the page as JSON (WEDDING_PARTY_SETTING).
// Shared by client and server.

import { isSectionBgImageUrl } from './section-background';

export const WEDDING_PARTY_SETTING = 'wedding_party';
export const WEDDING_PARTY_MAX = 16;
export const WEDDING_PARTY_LIMITS = { name: 60, role: 40, note: 160 } as const;

export type PartyMember = { name: string; role: string; note: string; photo: string };

type Lang = 'en' | 'fr' | 'es';
const lang = (l?: string | null): Lang => (l === 'fr' || l === 'es' ? l : 'en');

// Roles to pick from (the host can type any other).
export const PARTY_ROLES: Record<Lang, string[]> = {
  en: ['Maid of Honour', 'Matron of Honour', 'Bridesmaid', 'Best Man', 'Groomsman', 'Man of Honour', 'Bridesman', 'Flower Girl', 'Ring Bearer', 'Officiant'],
  fr: ['Demoiselle d’honneur principale', 'Dame d’honneur', 'Demoiselle d’honneur', 'Témoin du marié', 'Garçon d’honneur', 'Témoin de la mariée', 'Bouquetière', 'Porteur des alliances', 'Officiant'],
  es: ['Dama de honor principal', 'Madrina', 'Dama de honor', 'Padrino', 'Padrino de boda', 'Caballero de honor', 'Niña de las flores', 'Paje de los anillos', 'Oficiante'],
};
export const partyRoles = (language?: string | null) => PARTY_ROLES[lang(language)];

const tidy = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

// What may be saved: known fields, trimmed and kept to their limits, photos
// from MyGala's own uploads only, at most WEDDING_PARTY_MAX people (rows with
// no name dropped). null when it isn't a list.
export function normalizeWeddingParty(v: unknown): PartyMember[] | null {
  if (!Array.isArray(v)) return null;
  return v
    .slice(0, WEDDING_PARTY_MAX)
    .map((m) => {
      const x = (m ?? {}) as Record<string, unknown>;
      return {
        name: tidy(x.name, WEDDING_PARTY_LIMITS.name),
        role: tidy(x.role, WEDDING_PARTY_LIMITS.role),
        note: tidy(x.note, WEDDING_PARTY_LIMITS.note),
        photo: isSectionBgImageUrl(x.photo) ? x.photo : '',
      };
    })
    .filter((m) => m.name);
}

// The saved wedding party, or [] when there isn't one.
export function weddingPartyFromSettings(settings: Record<string, string>): PartyMember[] {
  try { return normalizeWeddingParty(JSON.parse(settings[WEDDING_PARTY_SETTING] ?? '[]')) ?? []; } catch { return []; }
}

// The initials shown in place of a photo.
export function partyInitials(name: string): string {
  const parts = name.split(' ').filter(Boolean);
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

// The theme previews' sample party: the maid of honour with a sample photo
// (a Victorian silhouette, so hosts see a photo goes there), the others with
// their initials, as people without a photo show.
export const DEMO_WEDDING_PARTY: PartyMember[] = [
  { name: 'Charlotte Hayes', role: 'Maid of Honour', note: 'Gabriela’s sister and keeper of every secret since childhood.', photo: '/images/themes/heirloom/silhouette-lady.webp' },
  { name: 'Thomas Whitfield', role: 'Best Man', note: 'Henry’s oldest friend, from the rowing club to the altar.', photo: '' },
  { name: 'Margaret Lyle', role: 'Bridesmaid', note: 'Roommate, confidante and finder of the perfect dress.', photo: '' },
  { name: 'Edward Price', role: 'Groomsman', note: 'Cousin, co-conspirator and the one with the speech.', photo: '' },
];
