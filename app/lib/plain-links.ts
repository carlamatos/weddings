// Web addresses in text a host wrote (the invitation message, a note to a
// guest…) are taken out before it goes into an email, unless they lead to
// mygala.ca: "verify here: google.com/goto?url=…" becomes "verify here:".
// Email apps turn anything that looks like a link into one, and MyGala's
// good name would carry a phishing link to the guest's inbox (Dec 3, 2026).
// The email's own buttons (open the invitation, RSVP) are untouched; email
// addresses stay. Everything else a guest needs is on the event page.

const TLDS = 'com|ca|net|org|io|co|ly|me|app|link|info|biz|xyz|us|uk|shop|site|online|top|click|live|store|page|gl|to|cc|ru|cn|tk|ml|ga|cf|gq|ws|su|in|de|fr|es|mx|br|au|nz|ie|eu|tv|gd|at|vip|win|bid|icu|cyou|sbs|cfd|lol|zip|mov|dev|ai';
// A scheme URL, a www. address, or a bare domain with a known ending.
const LINK_RE = new RegExp(
  String.raw`\b(?:https?|ftp):\/\/[^\s<>"']+|\bwww\.[^\s<>"']+|(?<![@\w.-])(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:${TLDS})\b(?:[/?#][^\s<>"']*)?`,
  'gi',
);

const OWN = /^(?:www\.)?mygala\.ca$/i;

export function plainLinks(text: string): string {
  return text
    .replace(LINK_RE, (match) => {
      // Punctuation right after the address belongs to the sentence (or to
      // brackets around it): "…at www.zola.com." → "…at.".
      const [, link, tail] = match.match(/^(.*?)([.,;:!?)\]]*)$/) ?? [match, match, ''];
      const host = link.replace(/^(?:https?|ftp):\/\//i, '').split(/[/?#]/)[0];
      return OWN.test(host) ? match : tail;
    })
    // Tidy what's left: empty brackets, doubled spaces, spaces before punctuation.
    .replace(/[([]\s*[)\]]/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/ +([.,;:!?])/g, '$1')
    .replace(/([:;,])[.,;:]+/g, '$1')
    .replace(/[ \t]+$/gm, '')
    .replace(/\n{3,}/g, '\n\n');
}
