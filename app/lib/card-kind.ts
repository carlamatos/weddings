// Guests → Invite makes three cards in the one design: the invitation, the
// save-the-date and the thank-you card. The host picks which in the Design
// step; the Words step, the preview and the Send step follow it. The
// save-the-date and the thank-you card are the invitation's design worded
// for them (as the emails word them: app/lib/invitation-email.ts). Shared by
// client and server.

import type { InvitationDesign, InvitationDetails } from './invitation';
import { thankYouCopy } from './thank-you';
import { inkOn } from './invitation-envelope';

export const CARD_KINDS = ['invitation', 'save_the_date', 'thank_you'] as const;
export type CardKind = (typeof CARD_KINDS)[number];
export const isCardKind = (v: unknown): v is CardKind => typeof v === 'string' && (CARD_KINDS as readonly string[]).includes(v);

// The save-the-date's fixed lines, in the page's language (app/lib/save-the-date.ts
// saveTheDateCopy: passed in, as that file isn't for the browser).
export type SaveTheDateWords = { saveTheDate: string; invitationToFollow: string };

// The card as the guests get it.
export function cardFor(
  kind: CardKind,
  design: InvitationDesign,
  details: InvitationDetails,
  opts: { language?: string | null; saveTheDate: SaveTheDateWords; thankYouMessage: string },
): { design: InvitationDesign; details: InvitationDetails } {
  if (kind === 'invitation') return { design, details };
  // An uploaded invitation is a picture of that invitation: the other cards
  // are worded on plain paper in the envelope's colour (as their emails are).
  if (design.layout === 'own') {
    const paper = design.envelope.color;
    design = {
      ...design, layout: 'classic', divider: '', frame: '', picture: '', textColor: inkOn(paper), accentColor: inkOn(paper),
      background: { ...design.background, kind: 'color', color: paper, imageUrl: '', overlay: false },
    };
  }
  if (kind === 'save_the_date') {
    return {
      design: { ...design, eyebrow: opts.saveTheDate.saveTheDate, message: '', closing: opts.saveTheDate.invitationToFollow, showQr: false },
      details: { ...details, time: '', password: undefined, events: undefined },
    };
  }
  if (kind === 'thank_you') {
    const ty = thankYouCopy(opts.language);
    return {
      design: { ...design, eyebrow: '', message: opts.thankYouMessage, closing: `${ty.withLove} ${details.name}`, showQr: false },
      details: { name: ty.thankYou, date: '', time: '', venue: '', address: '', url: details.url, rsvpOff: true },
    };
  }
  return { design, details };
}
