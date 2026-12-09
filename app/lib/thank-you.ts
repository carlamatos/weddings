// The thank-you card: after the event, the host thanks their guests in the
// invitation's own design (its colours, fonts and divider), by email from
// Guests → Invite ("Thank you" under What to send) or by text. It carries the
// host's own message (saved on the page, THANK_YOU_SETTING) and a link to the
// photos and memories page (/<slug>/memories). Sent ones are recorded on the
// guest (event_guests.thank_you_at). Shared by client and server.

export const THANK_YOU_SETTING = 'thank_you_message';
export const THANK_YOU_MAX = 600;

type Lang = 'en' | 'fr' | 'es';
const lang = (l?: string | null): Lang => (l === 'fr' || l === 'es' ? l : 'en');

export const THANK_YOU_COPY: Record<Lang, {
  thankYou: string; // the card's heading
  subject: (name: string) => string;
  defaultMessage: string; // until the host writes their own
  photos: string; // the button to the memories page
  withLove: string; // before the host's name
  textIntro: string; // the text message's first words
  textPhotos: string; // before the memories link in a text
  footer: (host: string) => string; // under the card in the email
}> = {
  en: {
    thankYou: 'Thank you',
    subject: (n) => `Thank you from ${n}`,
    defaultMessage: 'Thank you for celebrating with us. Having you there made our day all the more special, and we will treasure the memories for years to come.',
    photos: 'See the photos & memories',
    withLove: 'With love,',
    textIntro: 'Thank you',
    textPhotos: 'Photos & memories:',
    footer: (h) => `${h} sent you this thank-you card with MyGala. Reply to this email to reach them.`,
  },
  fr: {
    thankYou: 'Merci',
    subject: (n) => `Merci de la part de ${n}`,
    defaultMessage: 'Merci d’avoir célébré avec nous. Votre présence a rendu cette journée encore plus belle, et nous en garderons précieusement le souvenir.',
    photos: 'Voir les photos et souvenirs',
    withLove: 'Avec amour,',
    textIntro: 'Merci',
    textPhotos: 'Photos et souvenirs :',
    footer: (h) => `${h} vous a envoyé cette carte de remerciement avec MyGala. Répondez à ce courriel pour lui écrire.`,
  },
  es: {
    thankYou: 'Gracias',
    subject: (n) => `Gracias de parte de ${n}`,
    defaultMessage: 'Gracias por celebrar con nosotros. Tenerte allí hizo nuestro día aún más especial, y guardaremos estos recuerdos por muchos años.',
    photos: 'Ver las fotos y recuerdos',
    withLove: 'Con cariño,',
    textIntro: 'Gracias',
    textPhotos: 'Fotos y recuerdos:',
    footer: (h) => `${h} te envió esta tarjeta de agradecimiento con MyGala. Responde a este correo para escribirle.`,
  },
};
export const thankYouCopy = (language?: string | null) => THANK_YOU_COPY[lang(language)];

// The host's message as saved, or the default in the page's language.
export function thankYouMessage(saved: string | null | undefined, language?: string | null): string {
  const own = typeof saved === 'string' ? saved.trim() : '';
  return own || thankYouCopy(language).defaultMessage;
}

// The message as it may be saved: trimmed, at most THANK_YOU_MAX characters,
// '' for "use the default".
export function normalizeThankYouMessage(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const t = v.replace(/\r\n/g, '\n').trim();
  return t.length > THANK_YOU_MAX ? null : t;
}

// The photos and memories page, for the card's button.
export const memoriesUrl = (pageUrl: string) => `${pageUrl.replace(/\/+$/, '')}/memories`;

// Where the card's button goes: the memories page on Live Party (it's part of
// it), else the event page's guest photos (free on every page), so a free
// page's guests never land on "memories unavailable".
export const thankYouPhotosUrl = (pageUrl: string, liveParty: boolean) =>
  liveParty ? memoriesUrl(pageUrl) : `${pageUrl.replace(/\/+$/, '')}/#photos`;
