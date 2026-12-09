import type { InvitationDesign, InvitationDetails } from './invitation';
import { thankYouCopy } from './thank-you';

// The invitation as a text message, for the host to send from their own
// phone (Invitations → guest list → Text / WhatsApp / Copy). Built from the
// saved design's wording, the event's details and the guest's personal note.
// Client-safe: no server imports.

type Lang = 'en' | 'fr' | 'es';

// details: the link's label when the host hid the RSVP.
const COPY: Record<Lang, { greeting: (name: string) => string; invited: string; rsvp: string; details: string }> = {
  en: { greeting: (name) => `Dear ${name},`, invited: 'You’re invited to', rsvp: 'Details & RSVP:', details: 'Details:' },
  fr: { greeting: (name) => `Bonjour ${name},`, invited: 'Nous vous invitons à', rsvp: 'Détails et réponse :', details: 'Détails :' },
  es: { greeting: (name) => `Hola, ${name}:`, invited: 'Te invitamos a', rsvp: 'Detalles y confirmación:', details: 'Detalles:' },
};

export function invitationText({
  design,
  details,
  language,
  guestName,
  note,
  hostName,
}: {
  design: Pick<InvitationDesign, 'eyebrow'>;
  details: InvitationDetails;
  language?: string | null;
  guestName?: string;
  note?: string | null;
  hostName?: string;
}): string {
  const lang: Lang = language === 'fr' || language === 'es' ? language : 'en';
  const t = COPY[lang];
  const lead = (design.eyebrow.trim() || t.invited).replace(/[\s:…]+$/, '');
  const when = [details.date, details.time].filter(Boolean).join(' · ');
  const where = [details.venue, details.address].filter(Boolean).join(', ');
  const parts = [
    guestName?.trim() ? t.greeting(guestName.trim()) : '',
    `${lang === 'es' && !lead.startsWith('¡') ? '¡' : ''}${lead} ${details.name}!`,
    [when, where].filter(Boolean).join('\n'),
    note?.trim() ?? '',
    `${details.rsvpOff ? t.details : t.rsvp} ${details.url}`,
    details.password ? `${details.passwordLabel ?? 'Page password'}: ${details.password}` : '',
    hostName?.trim() ? `— ${hostName.trim()}` : '',
  ];
  return parts.filter(Boolean).join('\n\n');
}

// The save-the-date as a text message (the Send step with "Save the date"
// chosen): the event's name, the date and city, and the save-the-date's link
// (app/lib/save-the-date.ts), where guests add it to their calendar.
const STD_COPY: Record<Lang, { saveTheDate: string; calendar: string; toFollow: string }> = {
  en: { saveTheDate: 'Save the date:', calendar: 'Add it to your calendar:', toFollow: 'Invitation to follow.' },
  fr: { saveTheDate: 'Réservez la date :', calendar: 'Ajoutez-la à votre agenda :', toFollow: 'Invitation à suivre.' },
  es: { saveTheDate: 'Reserva la fecha:', calendar: 'Agrégala a tu calendario:', toFollow: 'Invitación a continuación.' },
};

export function saveTheDateText({ name, date, place, url, language, guestName, hostName }: {
  name: string; date: string; place: string; url: string; language?: string | null; guestName?: string; hostName?: string;
}): string {
  const lang: Lang = language === 'fr' || language === 'es' ? language : 'en';
  const t = STD_COPY[lang];
  const parts = [
    guestName?.trim() ? COPY[lang].greeting(guestName.trim()) : '',
    `${lang === 'es' ? '¡' : ''}${t.saveTheDate} ${name}!`,
    [date, place].filter(Boolean).join('\n'),
    t.toFollow,
    `${t.calendar} ${url}`,
    hostName?.trim() ? `— ${hostName.trim()}` : '',
  ];
  return parts.filter(Boolean).join('\n\n');
}

// The thank-you card as a text message (the Send step with "Thank you"
// chosen): "Thank you" and the event's name, the host's message, and the
// photos and memories page (app/lib/thank-you.ts).
export function thankYouText({ name, message, photosUrl, language, guestName, hostName }: {
  name: string; message: string; photosUrl: string; language?: string | null; guestName?: string; hostName?: string;
}): string {
  const lang: Lang = language === 'fr' || language === 'es' ? language : 'en';
  const t = thankYouCopy(lang);
  const parts = [
    guestName?.trim() ? COPY[lang].greeting(guestName.trim()) : '',
    `${lang === 'es' ? '¡' : ''}${t.textIntro}!`,
    message.trim(),
    `${t.textPhotos} ${photosUrl}`,
    hostName?.trim() ? `— ${hostName.trim()}` : `— ${name}`,
  ];
  return parts.filter(Boolean).join('\n\n');
}

// A number the Messages app can dial: digits, keeping a leading +.
export function smsNumber(phone: string): string {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');
  return trimmed.startsWith('+') ? `+${digits}` : digits;
}

// `sms:<number>?&body=` opens a pre-filled message on both iPhone and Android
// (and Messages on a Mac).
export function smsHref(phone: string, body: string): string {
  return `sms:${smsNumber(phone)}?&body=${encodeURIComponent(body)}`;
}

// WhatsApp needs the full international number without + or leading zeros.
// A 10-digit number without a country code is taken as North American (+1);
// anything else unclear opens WhatsApp's contact picker with the message.
export function whatsappNumber(phone: string): string | null {
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, '');
  if (trimmed.startsWith('+') && digits.length >= 8) return digits;
  if (trimmed.startsWith('00') && digits.length >= 10) return digits.slice(2);
  if (digits.length === 10) return `1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return digits;
  return null;
}

export function whatsappHref(phone: string | null, body: string): string {
  const number = phone ? whatsappNumber(phone) : null;
  return `https://wa.me/${number ?? ''}?text=${encodeURIComponent(body)}`;
}
