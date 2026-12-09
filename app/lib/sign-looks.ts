// How a theme dresses its printed QR signs (app/ui/dashboard/photo-qr-card.tsx:
// the guest-photos table cards and the Find Your Table entrance sign), so the
// printouts match the event page and the invitation. Themes without a look
// print the plain sign. Shared by client and server.

export type SignLook = {
  // The card's paper, stretched to the card (5 : 7, like the invitation).
  paper: string;
  // Where the words and the code go on that paper, in % of the card.
  box: { top: number; right: number; bottom: number; left: number };
  // A divider image under the title ('' for none).
  divider: string;
  fontsHref: string;
  titleFont: string; // CSS font-family
  bodyFont: string;
  ink: string; // body text and the code
  accent: string; // the title
  qrBackground: string; // behind the code: light enough to scan
  // The menu card's own, taller paper (4 : 9) and where its words go; else the paper above.
  menuPaper?: string;
  menuBox?: { top: number; right: number; bottom: number; left: number };
};

export const SIGN_LOOKS: Record<string, SignLook> = {
  // Antique: its invitation paper (the carved double frame), its gold
  // acanthus divider, Pinyon Script and Cormorant Garamond in sepia ink.
  antique: {
    paper: '/images/invitations/heirloom-frame.jpg',
    box: { top: 22, right: 18, bottom: 20.5, left: 18 },
    divider: '/images/themes/heirloom/divider.webp',
    fontsHref: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Pinyon+Script&display=swap',
    titleFont: "'Pinyon Script', 'Great Vibes', cursive",
    bodyFont: "'Cormorant Garamond', Garamond, Georgia, serif",
    ink: '#33281F',
    accent: '#7D5E2B',
    qrBackground: '#FBF7EF',
    // the same carved frame, menu-shaped: its sides lengthened, corners as they are
    menuPaper: '/images/themes/heirloom/menu-paper.webp',
    menuBox: { top: 14, right: 19, bottom: 12, left: 19 },
  },
};

// The look for a page's theme: only the theme guests actually see (a premium
// theme counts once it's bought; see guestThemeSlug), else none.
export function signLookFor(themeSlug: string | null | undefined): SignLook | undefined {
  return themeSlug ? SIGN_LOOKS[themeSlug] : undefined;
}
