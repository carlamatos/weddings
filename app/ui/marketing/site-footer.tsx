import Link from 'next/link';
import { FEATURES } from '@/app/lib/marketing/features';
import { EVENT_TYPES } from '@/app/lib/marketing/events';
import { COMPANY, copyrightLine } from '@/app/lib/company';
import { FREE_TOOLS } from '@/app/lib/marketing/blog';
import NewsletterForm from './newsletter-form';
import SocialLinks from '@/app/ui/marketing/social-links';
import { CookieSettingsLink } from '@/app/ui/cookie-banner';

// Footer for every marketing page: links to each feature and event type
// page, the free planning tools and the company pages, under the newsletter sign-up.
export default function SiteFooter() {
  return (
    <footer className="footer site-footer">
      <NewsletterForm />
      <div className="site-footer-cols">
        <div>
          <p className="site-footer-heading">Features</p>
          {FEATURES.map((f) => <Link key={f.slug} href={`/features/${f.slug}`}>{f.navLabel}</Link>)}
          <Link href="/design-your-invitation">Invitation Maker</Link>
          <Link href="/design-your-christmas-invitation">Christmas Invitation Maker</Link>
        </div>
        <div>
          <p className="site-footer-heading">Events</p>
          {EVENT_TYPES.map((e) => <Link key={e.slug} href={`/events/${e.slug}`}>{e.name}</Link>)}
          <Link href="/event-website-builder-canada">Event websites in Canada</Link>
          <Link href="/events">All event types</Link>
        </div>
        <div>
          <p className="site-footer-heading">Free tools</p>
          {FREE_TOOLS.map((t) => <Link key={t.path} href={t.path}>{t.name}</Link>)}
          <Link href="/tools">All free tools</Link>
        </div>
        <div>
          <p className="site-footer-heading">MyGala</p>
          <Link href="/live-party">Live Party</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
          <Link href="/help">Help centre</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <CookieSettingsLink label="Cookie settings" />
          <Link href="/terms">Terms of Service</Link>
          <Link href="/terms#refunds">Refund &amp; Cancellation Policy</Link>
          <Link href="/company">Company Information</Link>
          <Link href="/open-source">Open-Source Licences</Link>
        </div>
      </div>
      <p className="footer-wordmark">My<span className="accent">Gala</span></p>
      <SocialLinks />
      <p style={{ marginTop: 6 }}>mygala.ca</p>
      {/* MyGala in French and Spanish (/fr, /es). */}
      <p style={{ marginTop: 6, display: 'flex', gap: 14, justifyContent: 'center' }}>
        <Link href="/fr" hrefLang="fr-CA" lang="fr">Français</Link>
        <Link href="/es" hrefLang="es" lang="es">Español</Link>
      </p>
      <p style={{ marginTop: 6, fontSize: 12 }}>{copyrightLine()} MyGala is operated by {COMPANY.legalName}</p>
    </footer>
  );
}
