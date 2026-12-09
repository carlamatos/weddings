'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { appHref } from '@/app/lib/app-url';
import { signUpPath } from '@/app/lib/marketing/theme-cards';
import { PREMIUM_THEMES, premiumThemePriceLabel } from '@/app/lib/premium-themes';

// MyGala top bar (logo, login/dashboard, "Back to themes"), shown only on
// theme demos (/themes/<slug>). Live event pages and the owner's preview
// have no MyGala bar — the page belongs to the event. "Start your event
// page" (and "Sign up" on phones) opens the regular sign-up, which then goes
// to the create-event form in the theme being viewed.
export function PreviewTopBar({ isLoggedIn, backToThemes }: { isLoggedIn?: boolean; backToThemes?: boolean }) {
  const path = usePathname() ?? '';
  const slug = /^\/themes\/([a-z0-9-]+)(?:\/set)?$/.exec(path)?.[1];
  // On a premium theme's matching set page, the label leads back to the theme's page.
  const onSet = path.endsWith('/set');
  const start = appHref(slug ? signUpPath(slug) : '/register');
  // A premium theme's demo says so, with its price (app/lib/premium-themes.ts).
  const premium = slug ? PREMIUM_THEMES[slug] : undefined;
  return (
    <div
      className="mg-preview-topbar"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 28px',
        background: 'rgba(246,242,237,0.94)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #DCD3C5',
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      }}
    >
      <Link
        href="/"
        style={{ fontFamily: "'Great Vibes', cursive", fontSize: 28, fontWeight: 400, color: '#241F2B', letterSpacing: 0.5, textDecoration: 'none', lineHeight: 1 }}
      >
        My<span style={{ color: '#B6584A' }}>Gala</span>
      </Link>
      <div className="mg-topbar-actions" style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        {/* Phones show only "Log in" + "Sign up" (or "Dashboard"); "Back to
            themes" and "Start your event page" are desktop-only. */}
        <style>{'.mg-sign-up { display: none !important; } @media (max-width: 480px) { .mg-back-to-themes, .mg-start-page { display: none !important; } .mg-sign-up { display: inline-block !important; } .mg-topbar-actions { gap: 8px !important; } .mg-topbar-actions a { padding: 7px 14px !important; } }'}</style>
        {premium && (
          <a href={onSet ? `/themes/${slug}` : `/themes/${slug}/set`} className="mg-back-to-themes" style={{ fontSize: 12, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase', padding: '6px 12px', borderRadius: 999, color: '#fff', background: 'linear-gradient(100deg, #7D5E2B, #B08D4F 50%, #7D5E2B)', whiteSpace: 'nowrap', textDecoration: 'none' }}>
            Premium · {premiumThemePriceLabel(premium)} · {onSet ? 'See the page' : 'See the matching set'}
          </a>
        )}
        {backToThemes && (
          <>
            <Link
              href="/events"
              className="mg-back-to-themes"
              style={{ fontSize: 13, fontWeight: 600, color: '#6B6470', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              &larr; Back to themes
            </Link>
          </>
        )}
        {isLoggedIn ? (
          <Link
            href={appHref('/dashboard')}
            rel="nofollow"
            style={{ fontSize: 13, fontWeight: 600, letterSpacing: 0.3, padding: '8px 18px', borderRadius: 999, border: 'none', background: '#B6584A', color: '#fff', textDecoration: 'none', whiteSpace: 'nowrap' }}
          >
            Dashboard
          </Link>
        ) : (
          <>
            <Link
              href={appHref('/login')}
              rel="nofollow"
              style={{ fontSize: 13, fontWeight: 600, letterSpacing: 0.3, padding: '8px 18px', borderRadius: 999, border: '1.5px solid #241F2B', background: 'transparent', color: '#241F2B', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              Log in
            </Link>
            <Link
              href={start}
              className="mg-start-page"
              style={{ fontSize: 13, fontWeight: 600, letterSpacing: 0.3, padding: '8px 18px', borderRadius: 999, border: 'none', background: '#B6584A', color: '#fff', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              Start your event page
            </Link>
            <Link
              href={start}
              className="mg-sign-up"
              style={{ fontSize: 13, fontWeight: 600, letterSpacing: 0.3, padding: '8px 18px', borderRadius: 999, border: 'none', background: '#B6584A', color: '#fff', textDecoration: 'none', whiteSpace: 'nowrap' }}
            >
              Sign up
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
