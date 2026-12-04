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
  return fields.flatMap(({ label, text }) => scamSignals(text).map((s) => ({ reason: s.reason, excerpt: `${label}: ${s.excerpt}` })));
}
