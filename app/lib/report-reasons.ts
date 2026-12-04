import { siteUrl } from '@/app/lib/site-url';

// Why someone reports a page (mygala.ca/report), in English, French and Spanish.

export const REPORT_REASONS = {
  scam: { en: 'It’s a scam or phishing (asks to verify an account, pay, or click a link)', fr: 'C’est une arnaque ou de l’hameçonnage (demande de vérifier un compte, de payer ou de cliquer sur un lien)', es: 'Es una estafa o phishing (pide verificar una cuenta, pagar o hacer clic en un enlace)' },
  money: { en: 'It asks for money for an event I don’t think is real', fr: 'Elle demande de l’argent pour un événement qui me semble faux', es: 'Pide dinero para un evento que no parece real' },
  impersonation: { en: 'It pretends to be someone else or a company', fr: 'Elle se fait passer pour quelqu’un d’autre ou une entreprise', es: 'Se hace pasar por otra persona o una empresa' },
  spam: { en: 'I got it as spam / I don’t know the sender', fr: 'Je l’ai reçue comme pourriel / je ne connais pas l’expéditeur', es: 'Me llegó como spam / no conozco al remitente' },
  inappropriate: { en: 'Offensive or inappropriate content', fr: 'Contenu offensant ou inapproprié', es: 'Contenido ofensivo o inapropiado' },
  other: { en: 'Something else', fr: 'Autre chose', es: 'Otra cosa' },
} as const;

export type ReportReason = keyof typeof REPORT_REASONS;
export const isReportReason = (v: unknown): v is ReportReason => typeof v === 'string' && v in REPORT_REASONS;

// mygala.ca/report for one page (absolute, so it works in emails and on custom domains).
export const reportUrl = (slug: string, from?: 'email') =>
  `${siteUrl()}/report?page=${encodeURIComponent(slug)}${from ? `&from=${from}` : ''}`;
