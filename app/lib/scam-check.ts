// Wording that phishing pages use and real event pages don't. On Dec 3, 2026
// a page impersonated Poshmark ("Hello from Posh! … Please confirm the
// delivery status and ship the package to the buyer to update your account
// details") and its invitation, emailed through MyGala, sent the reader to a
// google.com/goto?url= redirect. The checks look for that kind of text:
// marketplace / delivery / account wording, payment and courier names next
// to it, and disguised links. Pure functions, used by app/lib/scam-screen.ts.
//
// A strong signal on its own flags the text; weak ones need two. Real hosts
// rarely trip it: an e-transfer for a potluck is no signal, and "click the
// link below to RSVP" a single weak one.

export type ScamSignal = { reason: string; excerpt: string };

// English, French and Spanish. The text is compared without accents
// ("vérifiez" reads as "verifiez"), so the patterns below have none.

const BRANDS = String.raw`posh(?:mark)?|paypal|venmo|zelle|interac|e-?transfer|virement interac|cash ?app|bizum|etsy|ebay|amazon|marketplace|kijiji|craigslist|mercari|depop|vinted|leboncoin|wallapop|mercado ?libre|shopify|canada ?post|postes? canada|la poste|colissimo|chronopost|correos|usps|fedex|dhl|purolator|netflix|apple ?id|icloud|microsoft|coinbase|binance`;
// Not "confirm", "account", "order" or "refund" (or their French and Spanish
// words): real pages say "send an e-transfer to confirm your spot",
// "virement Interac pour confirmer" or "refunds by e-transfer".
const ACCOUNT_WORDS = String.raw`verify|verification|log ?in|sign ?in|shipping|delivery|buyer|seller|invoice|package|parcel|suspended|locked|unlock|tracking|payout|verifi\w*|connexion|identifiants|livraison|expedition|colis|acheteu\w*|vendeu\w*|facture|suspendu|bloque|verific\w*|iniciar sesion|entrega|envio|paquete|comprador\w*|vendedor\w*|factura|rastreo|seguimiento|suspendida|bloqueada`;

const STRONG: { reason: string; re: RegExp }[] = [
  // Not "confirm your … details": "please confirm your attendance and meal details"
  // ("confirmez votre présence", "confirma tu asistencia").
  { reason: 'Asks to verify or confirm an account, payment or delivery', re: new RegExp([
    String.raw`\b(?:verify|validate|unlock|restore)\b[^.!?\n]{0,30}\b(?:account|identity|payment|bank|card|billing|login|password|delivery|shipping)\b`,
    String.raw`\b(?:confirm|update)\b[^.!?\n]{0,30}\b(?:account|identity|login|password|bank|billing|delivery|shipping)\b`,
    String.raw`\b(?:verifi\w*|valid\w*|debloqu\w*|restaur\w*)\b[^.!?\n]{0,30}\b(?:compte|identite|paiement|carte|bancaire|identifiants|mot de passe|livraison|expedition)\b`,
    String.raw`\b(?:confirm\w*|mett\w* a jour|mise a jour|actualis\w*)\b[^.!?\n]{0,30}\b(?:compte|identite|identifiants|mot de passe|bancaire|livraison|expedition)\b`,
    String.raw`\b(?:verifi\w*|valid\w*|desbloque\w*|restablec\w*)\b[^.!?\n]{0,30}\b(?:cuenta|identidad|pago|tarjeta|bancari\w*|contrasena|entrega|envio)\b`,
    String.raw`\b(?:confirm\w*|actualiz\w*)\b[^.!?\n]{0,30}\b(?:cuenta|identidad|contrasena|bancari\w*|entrega|envio)\b`,
  ].join('|')) },
  { reason: 'Talks about shipping a package or a shipping label', re: new RegExp([
    String.raw`\b(?:ship(?:ping)?\s+(?:the\s+|your\s+)?(?:package|parcel|item|order)|shipping\s+label|prepaid\s+label)\b`,
    String.raw`\b(?:expedi\w*|envoy\w*)\s+(?:le\s+|votre\s+|l'|l’)?(?:colis|article|commande)\b|\b(?:etiquette|bordereau)\s+d.?expedition\b`,
    String.raw`\b(?:envi\w*)\s+(?:el\s+|tu\s+|su\s+)?(?:paquete|articulo|pedido)\b|\b(?:etiqueta|guia)\s+de\s+envio\b`,
  ].join('|')) },
  { reason: 'Talks about a delivery or order status', re: new RegExp([
    String.raw`\b(?:delivery|shipping|order|parcel|package)\s+(?:status|update|confirmation|is\s+(?:on\s+hold|pending|held))\b`,
    String.raw`\bstatut\s+de\s+(?:la\s+|votre\s+)?(?:livraison|commande|colis|expedition)\b|\bcolis\s+(?:est\s+)?(?:en\s+attente|bloque|retenu)\b`,
    String.raw`\bestado\s+de\s+(?:la\s+|tu\s+|su\s+)?(?:entrega|envio|pedido|paquete)\b|\bpaquete\s+(?:esta\s+)?(?:retenido|en\s+espera|pendiente)\b`,
  ].join('|')) },
  // Not "sold": a gala's silent auction has items sold.
  { reason: 'Talks about an item for a buyer or seller', re: new RegExp([
    String.raw`\b(?:item|order|listing|package)\b[^.!?\n]{0,50}\b(?:buyer|seller|handover)\b|\b(?:buyer|seller)\b[^.!?\n]{0,50}\b(?:item|order|listing|package|payment)\b`,
    String.raw`\b(?:article|commande|annonce|colis)\b[^.!?\n]{0,50}\b(?:acheteu\w*|vendeu\w*)\b|\b(?:acheteu\w*|vendeu\w*)\b[^.!?\n]{0,50}\b(?:article|commande|annonce|colis|paiement)\b`,
    String.raw`\b(?:articulo|pedido|anuncio|paquete)\b[^.!?\n]{0,50}\b(?:comprador\w*|vendedor\w*)\b|\b(?:comprador\w*|vendedor\w*)\b[^.!?\n]{0,50}\b(?:articulo|pedido|anuncio|paquete|pago)\b`,
  ].join('|')) },
  { reason: 'Says an account is suspended, locked or on hold', re: new RegExp([
    String.raw`\b(?:account|payment|payout|card)\s+(?:has\s+been\s+|is\s+|was\s+)?(?:suspended|locked|limited|restricted|on\s+hold|disabled|frozen)\b`,
    String.raw`\b(?:compte|paiement|carte)\s+(?:a\s+ete\s+|est\s+)?(?:suspendu|bloque|restreint|limite|desactive|gele)e?\b`,
    String.raw`\b(?:cuenta|pago|tarjeta)\s+(?:ha\s+sido\s+|fue\s+|esta\s+)?(?:suspendid|bloquead|restringid|limitad|desactivad|congelad)[ao]\b`,
  ].join('|')) },
  { reason: 'Contains a disguised redirect link', re: /(?:\/goto\?|[?&](?:url|q|u|redirect|target)=https?|\/url\?q=|\bgoto\?url=)/ },
  { reason: 'Names a payment, marketplace or courier service next to account wording', re: new RegExp(String.raw`\b(?:${BRANDS})\b[^.!?\n]{0,80}\b(?:${ACCOUNT_WORDS})\b|\b(?:${ACCOUNT_WORDS})\b[^.!?\n]{0,80}\b(?:${BRANDS})\b`) },
];

const WEAK: { reason: string; re: RegExp }[] = [
  { reason: 'Asks to click a link', re: new RegExp([
    String.raw`\b(?:click|tap|press)\s+(?:on\s+)?(?:the\s+|this\s+)?(?:link|here|below|button)\b`,
    String.raw`\b(?:cliquez|clique|appuyez)\s+(?:sur\s+)?(?:le\s+lien|ici|ci-dessous|le\s+bouton)\b`,
    String.raw`\b(?:haz|haga|da|de)\s+clic\s+(?:en\s+)?(?:el\s+enlace|aqui|abajo|el\s+boton)\b|\b(?:pulsa|pulse|toca|toque)\s+(?:en\s+)?(?:el\s+enlace|aqui|abajo|el\s+boton)\b`,
  ].join('|')) },
  { reason: 'Contains a link shortener', re: /\b(?:bit\.ly|tinyurl\.com|t\.co|cutt\.ly|is\.gd|rebrand\.ly|shorturl\.at|t\.ly|rb\.gy|ow\.ly)\// },
  // Not gift cards: "no boxed gifts, gift cards welcome".
  { reason: 'Mentions crypto or wire transfers', re: /\b(?:crypto(?:currency|monnaie)?|criptomoneda|bitcoin|usdt|seed\s+phrase|wallet\s+address|wire\s+transfer|virement\s+bancaire|transferencia\s+bancaria|western\s+union|moneygram)\b/ },
  // Not "immediately": "dinner immediately following the ceremony".
  { reason: 'Urgent wording', re: new RegExp([
    String.raw`\b(?:within\s+24\s+hours|act\s+now|final\s+notice|to\s+avoid\s+(?:suspension|cancellation|closure))\b`,
    String.raw`\b(?:dans\s+les\s+24\s+heures|sous\s+24\s+heures|dernier\s+avis|agissez\s+maintenant|pour\s+eviter\s+(?:la\s+)?(?:suspension|fermeture|annulation))\b`,
    String.raw`\b(?:en\s+las\s+proximas\s+24\s+horas|dentro\s+de\s+24\s+horas|ultimo\s+aviso|actua\s+ahora|para\s+evitar\s+(?:la\s+)?(?:suspension|cancelacion|cierre))\b`,
  ].join('|')) },
];

// Lowercase, without accents, zero-width characters or repeated spaces, so
// "Ve​rify  ACCOUNT" reads as "verify account" and "Vérifiez" as "verifiez".
function normalize(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[​-‍⁠﻿]/g, '')
    .toLowerCase()
    .replace(/[ \t ]+/g, ' ');
}

function excerptAround(original: string, index: number, length: number): string {
  const start = Math.max(0, index - 40);
  const end = Math.min(original.length, index + length + 40);
  return `${start > 0 ? '…' : ''}${original.slice(start, end).replace(/\s+/g, ' ').trim()}${end < original.length ? '…' : ''}`;
}

// The signals in one piece of text (a page title, an invitation message…).
// Empty unless it looks like a scam: one strong signal, or two weak ones.
export function scamSignals(text: string | null | undefined): ScamSignal[] {
  if (!text || !text.trim()) return [];
  const t = normalize(text);
  const hit = (rules: { reason: string; re: RegExp }[]) =>
    rules.flatMap(({ reason, re }) => {
      const m = re.exec(t);
      return m ? [{ reason, excerpt: excerptAround(t, m.index, m[0].length) }] : [];
    });
  const strong = hit(STRONG);
  if (strong.length) return strong;
  const weak = hit(WEAK);
  return weak.length >= 2 ? weak : [];
}

// The signals across several named pieces of a page, each labelled with
// where it was found ("Page title: …").
export function scamSignalsIn(fields: { label: string; text: string | null | undefined }[]): ScamSignal[] {
  return fields.flatMap(({ label, text }) => [...scamSignals(text), ...linkSignals(text)].map((s) => ({ reason: s.reason, excerpt: `${label}: ${s.excerpt}` })));
}

// ── Links ──────────────────────────────────────────────────────────────────
// Where a page's links lead (the "Join online" link, the registry and
// livestream buttons, links in any text). A link that pretends to be a known
// service ("paypa1-secure.com", "poshmark-verify.net"), or points at a bare
// IP address, is a strong signal; a link shortener or an "xn--" look-alike
// name is weak.

const URL_RE = /\b(?:https?:\/\/)?(?:www\.)?((?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,24}|\d{1,3}(?:\.\d{1,3}){3})(?::\d+)?(?:[/?#][^\s<>"'\])]*)?/gi;
const BRAND_TOKENS = ['paypal', 'poshmark', 'amazon', 'etsy', 'ebay', 'interac', 'canadapost', 'postescanada', 'netflix', 'apple', 'icloud', 'microsoft', 'outlook', 'venmo', 'zelle', 'cashapp', 'vinted', 'depop', 'mercari', 'kijiji', 'marketplace', 'facebook', 'instagram', 'whatsapp', 'coinbase', 'binance', 'fedex', 'dhl', 'usps', 'purolator', 'correos', 'wallapop', 'mygala', 'google', 'gmail', 'bank'];
// The real sites (and their country versions): a link to these is fine.
const OFFICIAL = /(?:^|\.)(?:paypal\.(?:com|me|ca)|poshmark\.(?:com|ca)|amazon\.[a-z.]+|amzn\.to|etsy\.com|ebay\.[a-z.]+|interac\.ca|canadapost(?:-postescanada)?\.ca|postescanada\.ca|netflix\.com|apple\.com|icloud\.com|microsoft\.com|outlook\.com|live\.com|venmo\.com|zellepay\.com|cash\.app|vinted\.[a-z.]+|depop\.com|mercari\.com|kijiji\.ca|facebook\.com|fb\.me|instagram\.com|whatsapp\.com|wa\.me|coinbase\.com|binance\.com|fedex\.com|dhl\.[a-z.]+|usps\.com|purolator\.com|correos\.(?:es|com)|wallapop\.com|mygala\.ca|google\.[a-z.]+|goo\.gl|youtube\.com|youtu\.be|gmail\.com)$/;
// Banks people really link to (a registry fund, say) aren't listed: a link
// with "bank" in it that isn't one of the sites above is only weak.

function deLeet(s: string): string {
  return s.replace(/0/g, 'o').replace(/1/g, 'l').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't').replace(/rn/g, 'm').replace(/vv/g, 'w');
}
// What's glued to a brand in a fake address ("paypalsecure", "myamazon").
const LURE_WORDS = /^(?:secure|security|verify|verification|login|signin|account|accounts|support|help|service|services|update|billing|pay|payment|online|my|app|web|portal|auth|id|confirm|delivery|track|tracking|ship|shipping|center|centre|team|official|ca|us|com)$/;

export function linkSignals(text: string | null | undefined): ScamSignal[] {
  if (!text) return [];
  const out: ScamSignal[] = [];
  const seen = new Set<string>();
  for (const m of text.matchAll(URL_RE)) {
    const host = m[1].toLowerCase();
    if (seen.has(host)) continue;
    seen.add(host);
    const excerpt = m[0].length > 90 ? `${m[0].slice(0, 87)}…` : m[0];
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) { out.push({ reason: 'Links to a bare IP address', excerpt }); continue; }
    if (OFFICIAL.test(host)) continue;
    // Word by word ("secure-paypa1-login" → secure, paypal, login), so
    // "pineapple-catering.ca" or "applebees.com" aren't taken for Apple.
    const words = host.split('.').slice(0, -1).flatMap((label) => label.split('-')).map(deLeet);
    const brand = BRAND_TOKENS.find((b) => words.some((w) => w === b || (w.startsWith(b) && LURE_WORDS.test(w.slice(b.length))) || (w.endsWith(b) && LURE_WORDS.test(w.slice(0, -b.length)))));
    if (brand && brand !== 'bank') out.push({ reason: `Links to a look-alike of ${brand === 'mygala' ? 'MyGala' : brand}`, excerpt });
  }
  return out;
}

// ── Sender names ───────────────────────────────────────────────────────────
// Invitations arrive as "<host's name> via MyGala", and the host picks the
// name (with Google sign-in, whatever their Google profile says). A name
// that reads like a company or a help desk ("PayPal Support", "Service
// client Poshmark") isn't used as the sender.

const SENDER_WORDS = String.raw`support|security|billing|customer\s+(?:service|care)|help\s*desk|no-?reply|noreply|admin(?:istrator)?|verification|account|service\s+client|soporte|seguridad|atencion\s+al\s+cliente|compte|cuenta|mygala`;

export function looksLikeBrandName(name: string | null | undefined): boolean {
  if (!name || !name.trim()) return false;
  const t = normalize(name);
  return new RegExp(String.raw`\b(?:${BRANDS}|${SENDER_WORDS})\b`).test(t);
}

// ── Money requests ─────────────────────────────────────────────────────────
// A page asking guests to send money (an e-transfer, PayPal, a "donation").
// Common and fine on real pages (a potluck, a fundraiser), so it never
// suspends a page: for a new account it's only reported to the admins.

const MONEY_RE = new RegExp([
  String.raw`\b(?:e-?transfer|interac|paypal(?:\.me)?|venmo|zelle|cash ?app|bizum|western union|moneygram|bitcoin|crypto)\b`,
  String.raw`\b(?:donat(?:e|ion|ions)|send\s+(?:us\s+)?(?:money|payment|funds)|pay\s+(?:now|here|online)|tickets?\s+(?:cost|are|price)|virement|faire\s+un\s+don|dons?\b|donativo|donacion|donaciones|transferencia|pago)\b`,
].join('|'));

export function moneyRequestSignals(fields: { label: string; text: string | null | undefined }[]): ScamSignal[] {
  return fields.flatMap(({ label, text }) => {
    if (!text) return [];
    const t = normalize(text);
    const m = MONEY_RE.exec(t);
    return m ? [{ reason: 'Asks guests for money', excerpt: `${label}: ${excerptAround(t, m.index, m[0].length)}` }] : [];
  }).slice(0, 3);
}
