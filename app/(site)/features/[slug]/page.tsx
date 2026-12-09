import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { appHref } from '@/app/lib/app-url';
import { FEATURES, getFeature } from '@/app/lib/marketing/features';
import { breadcrumbJsonLd, faqPageJsonLd, marketingMetadata, videoObjectJsonLd, webPageJsonLd } from '@/app/lib/marketing/seo';
import { PLAN_CURRENCY, PLAN_PRICE_PLUS_TAX, PLAN_TERM_MONTHS } from '@/app/lib/plans';
import { featurePriceLabel, SOLD_FEATURE_LIST } from '@/app/lib/plus-features';
import MarketingShell from '@/app/ui/marketing/marketing-shell';
import { Breadcrumbs } from '@/app/ui/marketing/breadcrumbs';
import { Blocks, FeatureCards, FinalCta, Steps } from '@/app/ui/marketing/content-blocks';
import { FaqList } from '@/app/ui/marketing/faq-list';
import { FeatureVideo } from '@/app/ui/marketing/feature-video';
import { JsonLd } from '@/app/ui/marketing/json-ld';
import { ZoomableScreenshot } from '@/app/ui/marketing/zoomable-screenshot';

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const feature = getFeature((await params).slug);
  return feature ? marketingMetadata(feature.seo, `/features/${feature.slug}`) : {};
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const feature = getFeature((await params).slug);
  if (!feature) notFound();
  const path = `/features/${feature.slug}`;
  // A Live Party feature also sold on its own (app/lib/plus-features.ts SOLD_FEATURES).
  const sold = SOLD_FEATURE_LIST.find((f) => f.href === path);
  const soldPrice = sold ? featurePriceLabel(sold, PLAN_CURRENCY) : '';
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/features' },
    { name: feature.navLabel, path },
  ];

  return (
    <MarketingShell>
      <JsonLd data={webPageJsonLd(feature.seo, path)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={faqPageJsonLd(feature.faqs)} />
      {feature.video && <JsonLd data={videoObjectJsonLd(feature.video, path)} />}

      <header className="mk-hero">
        <div className="wrap">
          <Breadcrumbs crumbs={crumbs} />
          <p className="eyebrow">
            {feature.eyebrow}
            {feature.plan === 'Free'
              ? <span className="mk-badge mk-badge--free">Free on every plan</span>
              : <Link href="/live-party" className="mk-badge mk-badge--link">Live Party feature</Link>}
            {sold && <a href="#on-its-own" className="mk-badge mk-badge--link">or {soldPrice} on its own</a>}
          </p>
          <h1 className="mk-h1">{feature.h1}</h1>
          <p className="mk-lead">{feature.lead}</p>
          <div className="mk-cta-row mk-cta-row--hero">
            <Link href={appHref(`/register${feature.signup?.query ?? ''}`)} className="btn-primary">{feature.signup?.label ?? 'Create your free event page'}</Link>
            {feature.video && (
              <a href="#video" className="btn-secondary mk-btn-video">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>
                Watch a video
              </a>
            )}
            <a href="#how-to" className="btn-secondary">How to set it up</a>
          </div>
        </div>
      </header>

      <div className="wrap">
        <div className="mk-highlights">
          {feature.highlights.map((h) => (
            <div className="mk-highlight" key={h.title}>
              <h2 className="mk-highlight-title">{h.title}</h2>
              <p>{h.text}</p>
            </div>
          ))}
        </div>

        {sold && (
          <section className="mk-only" id="on-its-own" aria-labelledby="on-its-own-title">
            <div>
              <h2 id="on-its-own-title">Only need {sold.name}?</h2>
              <p>
                Get it on its own for <strong>{soldPrice} + tax</strong>: one payment for one event page, for {PLAN_TERM_MONTHS} months, with no subscription.
                {' '}Or get every paid feature with <Link href="/live-party">Live Party</Link> ({PLAN_PRICE_PLUS_TAX}). If you upgrade later, what you paid for {sold.name} comes off.
              </p>
            </div>
            <Link href={appHref(`/register${feature.signup?.query ?? ''}`)} className="btn-primary">Get started free</Link>
          </section>
        )}

        {feature.video && <FeatureVideo video={feature.video} />}

        {feature.screenshot && <ZoomableScreenshot shot={feature.screenshot} />}

        <div className="mk-body">
          <Blocks blocks={feature.blocks} />

          <section className="mk-block" id="how-to">
            <h2 className="mk-h2">How to set it up</h2>
            <Steps steps={feature.steps} />
            {feature.plan === 'Live Party' && sold && (
              <p className="mk-note">
                Set it all up for free, then get {sold.name} on its own for {soldPrice} + tax, or with every paid feature in <Link href="/live-party">MyGala Live Party</Link> ({PLAN_PRICE_PLUS_TAX}).
                {' '}One payment per event page, for {PLAN_TERM_MONTHS} months. No subscription. <Link href="/pricing">Compare plans</Link>.
              </p>
            )}
            {feature.plan === 'Live Party' && !sold && (
              <p className="mk-note">
                {feature.navLabel} is part of <Link href="/live-party">MyGala Live Party</Link>: a one-time payment of {PLAN_PRICE_PLUS_TAX} per event page that unlocks every
                premium feature for 12 months. No subscription. <Link href="/pricing">Compare plans</Link>.
              </p>
            )}
          </section>

          <section className="mk-block" id="faq">
            <h2 className="mk-h2">Frequently asked questions</h2>
            <FaqList faqs={feature.faqs} />
            <p className="mk-note">More questions? Read the <Link href="/faq">MyGala FAQ</Link> or <Link href="/contact">contact us</Link>.</p>
          </section>
        </div>

        <section className="mk-related">
          <h2 className="mk-h2">More features for your event</h2>
          <FeatureCards slugs={feature.related} />
        </section>
      </div>

      <FinalCta title={feature.cta.title} text={feature.cta.text} signup={feature.signup} />
    </MarketingShell>
  );
}
