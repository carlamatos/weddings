import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { appOrigin, isAppPath, isSplitHost, siteOrigin } from './app/lib/app-url';

const rootDomain = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? 'mygala.ca';

// Pre-launch gate (CONSTRUCTION_PASSWORD): the public site — homepage,
// marketing and legal pages, event pages — and signing in are open. Only
// signing up with email stays behind the password; entering it once sets
// the site_bypass cookie (shared with app.mygala.ca). Remove
// CONSTRUCTION_PASSWORD to open it too.
const GATED_PATHS = new Set(['/register']);

const authMiddleware = NextAuth(authConfig).auth(function middleware(req: NextRequest) {
  const constructionPassword = process.env.CONSTRUCTION_PASSWORD;
  const { pathname } = req.nextUrl;
  if (constructionPassword && GATED_PATHS.has(pathname)) {
    const bypass = req.cookies.get('site_bypass')?.value;
    if (bypass !== constructionPassword) {
      return NextResponse.rewrite(new URL('/construction', req.url));
    }
  }
}) as (req: NextRequest) => Promise<NextResponse>;

export default function proxy(req: NextRequest) {
  const rawHost = req.headers.get('host') ?? '';
  // Normalize: strip www. so matosweb.ca and www.matosweb.ca match the same record
  const host = rawHost.replace(/^www\./, '');

  const isCustomDomain =
    !host.includes('localhost') &&
    !host.endsWith('.vercel.app') &&
    !host.includes(rootDomain);

  // Custom domain pages are public — bypass NextAuth entirely. /table is
  // Find Your Table, which keeps its ?name= search; /slideshow is the live
  // photo slideshow; /save-the-date the save-the-date; /memories the
  // memories page (the thank you card's button).
  if (isCustomDomain) {
    if (req.nextUrl.pathname === '/table') {
      return NextResponse.rewrite(new URL(`/site/${host}/table${req.nextUrl.search}`, req.url));
    }
    if (req.nextUrl.pathname === '/slideshow') {
      return NextResponse.rewrite(new URL(`/site/${host}/slideshow`, req.url));
    }
    if (req.nextUrl.pathname === '/memories') {
      return NextResponse.rewrite(new URL(`/site/${host}/memories`, req.url));
    }
    if (req.nextUrl.pathname === '/save-the-date') {
      return NextResponse.rewrite(new URL(`/site/${host}/save-the-date`, req.url));
    }
    return NextResponse.rewrite(new URL(`/site/${host}`, req.url));
  }

  // Production: dashboard / sign-in screens live on app.mygala.ca, everything
  // else on mygala.ca. Send each request to the host that owns its path.
  // Other hosts (vercel.app previews, localhost) serve everything.
  if (isSplitHost) {
    const appHost = new URL(appOrigin()).host;
    const siteHost = new URL(siteOrigin()).host.replace(/^www\./, '');
    const { pathname, search } = req.nextUrl;
    if (host === appHost) {
      // The app's home is the sign-in screen, which sends signed-in hosts on
      // to their dashboard. Not /dashboard directly: robots.txt keeps
      // crawlers out of it, and Google takes a host's icon from its home
      // page, so app.mygala.ca showed in search without the MyGala icon.
      if (pathname === '/') return NextResponse.redirect(new URL('/login', appOrigin()), 308);
      if (!isAppPath(pathname)) return NextResponse.redirect(new URL(pathname + search, siteOrigin()), 308);
    } else if (host === siteHost && isAppPath(pathname)) {
      return NextResponse.redirect(new URL(pathname + search, appOrigin()), 308);
    }
  }

  // All other routes go through NextAuth
  return authMiddleware(req);
}

// Static files in public/ must skip the proxy: the auth callback redirects
// signed-in users with no page yet to /dashboard/setup (which would turn every
// image request on the setup screen into an HTML redirect), and custom-domain
// requests would otherwise rewrite /images/... to /site/<host>.
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.(?:png|jpe?g|gif|webp|avif|svg|ico|mp4|webm|mov|m4v|woff2?|ttf|otf|txt|xml|webmanifest)$).*)'],
};
