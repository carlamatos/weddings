import { NextResponse } from 'next/server';
import { isOptInRegion } from '@/app/lib/consent';

// Whether the visitor is where optional cookies wait for a yes (Quebec, the
// EU/EEA, the UK, Switzerland: app/lib/consent.ts), from Vercel's location
// headers, so the cookie banner's switches start as Google's defaults do.
// Nothing is stored. Without the headers (local development) the answer is
// the cautious one: yes, off until agreed.
export function GET(req: Request) {
  const country = req.headers.get('x-vercel-ip-country') ?? '';
  const region = req.headers.get('x-vercel-ip-country-region') ?? '';
  const optIn = !/^[A-Za-z]{2}$/.test(country) || isOptInRegion(country, region);
  return NextResponse.json({ optIn }, { headers: { 'Cache-Control': 'private, no-store' } });
}
