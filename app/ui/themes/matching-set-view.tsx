import QRCode from 'qrcode';
import { InvitationCard } from '@/app/ui/dashboard/invitation-card';
import { ThemedSignPreview } from '@/app/ui/dashboard/photo-qr-card';
import { MenuPreview } from '@/app/ui/dashboard/menu-card';
import { defaultInvitation, googleFontsHref, type InvitationDesign, type InvitationDetails } from '@/app/lib/invitation';
import { SIGN_LOOKS } from '@/app/lib/sign-looks';
import { saveTheDateCopy } from '@/app/lib/save-the-date';
import { thankYouCopy } from '@/app/lib/thank-you';
import { MENU_STARTER, type MenuCard } from '@/app/lib/menu-card';
import { pickByLanguage } from '@/app/lib/translations';

// A premium theme's matching set, on its own preview page
// (/themes/<slug>/set, never on a guest's page): the invitation, save-the-date and thank-you card
// in the theme's invitation design, the table sign and the menu card in its
// sign look, all with the demo's names and date, so a host sees everything
// the theme gives them before they buy it.

type Words = { eyebrow: string; title: string; lead: string; note: string; items: Record<'invite' | 'std' | 'thanks' | 'sign' | 'menu', [string, string]>; signMessage: string; courses: [string, string][] };
const WORDS: { en: Words; fr: Words; es: Words } = {
  en: {
    eyebrow: 'Included with this theme', title: 'The matching set',
    lead: 'Your page, and everything you send and print, in one design.',
    note: 'Shown here as a preview: your guests see these in their inbox and on your tables, not on your page.',
    items: {
      invite: ['Invitation', 'Emailed in a sealed envelope, or texted, with RSVP'],
      std: ['Save the date', 'A page of its own, with “Add to calendar”'],
      thanks: ['Thank you card', 'After the day, with a link to your photos'],
      sign: ['Table sign', 'A QR code for guests to share their photos'],
      menu: ['Menu card', 'Type your courses and print one per table'],
    },
    signMessage: 'Share your photos with us!',
    courses: [['Roasted beet & goat cheese salad', 'candied walnuts, honey vinaigrette'], ['Herb-crusted beef tenderloin', 'potato gratin, glazed carrots'], ['Vanilla bean crème brûlée', 'fresh berries']],
  },
  fr: {
    eyebrow: 'Inclus avec ce thème', title: 'L’ensemble assorti',
    lead: 'Votre page, et tout ce que vous envoyez et imprimez, dans un même style.',
    note: 'Présentés ici en aperçu : vos invités les reçoivent par courriel et les voient sur vos tables, pas sur votre page.',
    items: {
      invite: ['Faire-part', 'Envoyé dans une enveloppe scellée, ou par texto, avec RSVP'],
      std: ['Réservez la date', 'Une page à part, avec « Ajouter à l’agenda »'],
      thanks: ['Carte de remerciement', 'Après le grand jour, avec un lien vers vos photos'],
      sign: ['Affiche de table', 'Un code QR pour que vos invités partagent leurs photos'],
      menu: ['Carte du menu', 'Saisissez vos plats et imprimez-en une par table'],
    },
    signMessage: 'Partagez vos photos avec nous !',
    courses: [['Salade de betteraves rôties et chèvre', 'noix confites, vinaigrette au miel'], ['Filet de bœuf en croûte d’herbes', 'gratin dauphinois, carottes glacées'], ['Crème brûlée à la vanille', 'petits fruits frais']],
  },
  es: {
    eyebrow: 'Incluido con este tema', title: 'El conjunto a juego',
    lead: 'Tu página, y todo lo que envías e imprimes, con un mismo diseño.',
    note: 'Se muestran aquí como vista previa: tus invitados los reciben por correo y los ven en tus mesas, no en tu página.',
    items: {
      invite: ['Invitación', 'Enviada en un sobre sellado, o por mensaje, con RSVP'],
      std: ['Reserva la fecha', 'Una página propia, con «Agregar al calendario»'],
      thanks: ['Tarjeta de agradecimiento', 'Después del día, con un enlace a tus fotos'],
      sign: ['Letrero de mesa', 'Un código QR para que los invitados compartan sus fotos'],
      menu: ['Tarjeta de menú', 'Escribe tus platos e imprime uno por mesa'],
    },
    signMessage: '¡Comparte tus fotos con nosotros!',
    courses: [['Ensalada de betabel asado y queso de cabra', 'nueces garapiñadas, vinagreta de miel'], ['Lomo de res en costra de hierbas', 'gratinado de papa, zanahorias glaseadas'], ['Crème brûlée de vainilla', 'frutos rojos']],
  },
};

export async function MatchingSet({ themeSlug, heading, date, place, language }: {
  themeSlug: string;
  heading: string; // the demo couple's names
  date: string; // as the page writes it
  place: string;
  language?: string;
}) {
  const w = pickByLanguage(WORDS, language);
  const look = SIGN_LOOKS[themeSlug];
  const design = defaultInvitation(themeSlug, language);
  const details: InvitationDetails = { name: heading, date, time: '', venue: '', address: place, url: '' };
  const invite: InvitationDesign = { ...design, showQr: false };
  const std: InvitationDesign = { ...design, eyebrow: saveTheDateCopy(language).saveTheDate, message: '', closing: saveTheDateCopy(language).invitationToFollow, showQr: false };
  const ty = thankYouCopy(language);
  const thanks: InvitationDesign = { ...design, eyebrow: '', message: ty.defaultMessage, closing: `${ty.withLove} ${heading}`, showQr: false };
  const thanksDetails: InvitationDetails = { name: ty.thankYou, date: '', time: '', venue: '', address: '', url: '' };
  const slug = heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const qr = look ? await QRCode.toString(`https://mygala.ca/${slug}#photos`, { type: 'svg', errorCorrectionLevel: 'M', margin: 1, color: { dark: look.ink, light: look.qrBackground } }).catch(() => '') : '';
  const starter = MENU_STARTER[language === 'fr' || language === 'es' ? language : 'en'];
  const menu: MenuCard = { title: starter.title, subtitle: [heading, date].filter(Boolean).join(' · '), courses: w.courses.map(([dish, note], i) => ({ course: starter.courses[i] ?? '', dish, note })) };

  const item = (key: keyof Words['items'], content: React.ReactNode) => (
    <figure className={`mset-item mset-${key}`} key={key}>
      <div className="mset-piece">{content}</div>
      <figcaption>
        <strong>{w.items[key][0]}</strong>
        <span>{w.items[key][1]}</span>
      </figcaption>
    </figure>
  );

  return (
    <div className="mset">
      <style>{MSET_CSS}</style>
      <link rel="stylesheet" href={googleFontsHref([design.headingFont, design.bodyFont])} />
      <div className="mset-grid">
        {item('invite', <InvitationCard design={invite} details={details} nameAs="p" />)}
        {item('std', <InvitationCard design={std} details={details} nameAs="p" />)}
        {item('thanks', <InvitationCard design={thanks} details={thanksDetails} nameAs="p" />)}
        {look && item('sign', <ThemedSignPreview look={look} title={heading} message={w.signMessage} svg={qr} error={!qr} displayUrl={`mygala.ca/${slug}`} errorText="" label={w.items.sign[0]} />)}
        {look && item('menu', <MenuPreview menu={menu} look={look} />)}
      </div>
      <p className="mset-note">{w.note}</p>
    </div>
  );
}

// Big enough to read: three across on a wide screen (the invitation, the
// save-the-date and the thank-you card), then the table sign and the tall menu.
const MSET_CSS = `
  .mset-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 48px 40px; align-items: start; max-width: 1180px; margin: 0 auto; }
  .mset-item { margin: 0; display: flex; flex-direction: column; gap: 16px; }
  .mset-piece > * { width: 100% !important; max-width: none !important; }
  .mset-sign, .mset-menu { grid-column: span 1; }
  .mset-sign { grid-column: 1 / span 1; }
  .mset-menu { grid-column: 2 / span 1; }
  .mset-item figcaption { display: flex; flex-direction: column; gap: 5px; text-align: center; }
  .mset-item figcaption strong { font-family: 'Cinzel', Georgia, serif; font-weight: 500; font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: #7D5E2B; }
  .mset-item figcaption span { font-family: 'EB Garamond', Garamond, Georgia, serif; font-size: 17px; line-height: 1.45; color: rgba(51,40,31,0.8); }
  .mset-note { font-family: 'EB Garamond', Garamond, Georgia, serif; font-style: italic; font-size: 16px; color: rgba(51,40,31,0.75); text-align: center; margin: 52px auto 0; max-width: 640px; }
  @media (max-width: 960px) { .mset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .mset-sign, .mset-menu { grid-column: auto; } }
  @media (max-width: 560px) { .mset-grid { grid-template-columns: minmax(0, 360px); justify-content: center; } }
`;
