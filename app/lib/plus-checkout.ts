import Stripe from 'stripe';
import { stripe } from '@/app/lib/stripe';
import { PLAN_CURRENCY, PLAN_TERM_MONTHS } from '@/app/lib/plans';
import { soldFeatureByKey, type FeatureKey } from '@/app/lib/plus-features';
import { livePartyPriceCents, STRIPE_PRODUCTS } from '@/app/lib/page-features';
import { PREMIUM_THEMES } from '@/app/lib/premium-themes';

// Stripe Tax product code for MyGala Live Party and the features sold on their
// own: an online service bought by individuals ("Software as a service
// (SaaS) – personal use").
const PLUS_TAX_CODE = 'txcd_10103000';

// Stripe Checkout for one event page: Live Party (every paid feature) or,
// with `feature`, one feature on its own (app/lib/plus-features.ts
// SOLD_FEATURES). A one-time payment, not a subscription. Completion is
// recorded by /api/stripe/confirm (the success redirect) and the
// checkout.session.completed webhook, both keyed on the metadata.
export async function createPlusCheckout({
  userId,
  email,
  pageId,
  origin,
  cancelPath = '/dashboard',
  returnPath,
  enable,
  feature,
  theme,
}: {
  userId: string;
  email?: string;
  pageId: number;
  origin: string;
  cancelPath?: string;
  // The dashboard screen to land on after paying (checked by the caller).
  returnPath?: string;
  // A Live Party setting to switch on once paid (checked by the caller).
  enable?: string;
  // One feature on its own instead of Live Party.
  feature?: FeatureKey;
  // A premium theme (app/lib/premium-themes.ts), bought for good, instead of Live Party.
  theme?: string;
}): Promise<string | null> {
  const premium = theme ? PREMIUM_THEMES[theme] : null;
  const sold = !premium && feature ? soldFeatureByKey(feature) : null;
  // Live Party's price takes off what this page's own features already paid.
  const unitAmount = premium ? Math.round(premium.price * 100) : sold ? Math.round(sold.price * 100) : await livePartyPriceCents(pageId);
  const productName = premium
    ? `${premium.productName} (one event page)`
    : sold
    ? `${sold.productName} — ${PLAN_TERM_MONTHS} months (one event page)`
    : `MyGala Live Party — ${PLAN_TERM_MONTHS} months (one event page)`;
  const productId = premium ? premium.stripeProduct : STRIPE_PRODUCTS[feature ?? 'live_party'];

  // Tax-exclusive pricing: Stripe Tax adds GST/HST and provincial sales
  // tax (e.g. BC PST) on top of the price, from the billing address, for the
  // provinces registered under Tax → Registrations in the Stripe dashboard.
  const params: Stripe.Checkout.SessionCreateParams = {
    mode: 'payment',
    payment_method_types: ['card'],
    customer_email: email,
    billing_address_collection: 'required',
    automatic_tax: { enabled: true },
    line_items: [
      {
        price_data: {
          currency: PLAN_CURRENCY.toLowerCase(),
          unit_amount: unitAmount,
          tax_behavior: 'exclusive',
          // The product in the Stripe catalog when there is one (its name,
          // picture and tax category come from Stripe), else named here.
          ...(productId ? { product: productId } : { product_data: { name: productName, tax_code: PLUS_TAX_CODE } }),
        },
        quantity: 1,
      },
    ],
    success_url: `${origin}/api/stripe/confirm?session_id={CHECKOUT_SESSION_ID}`,
    // ?checkout=stopped: back without paying, so the dashboard asks what
    // stopped them (app/ui/dashboard/checkout-stopped.tsx).
    cancel_url: `${origin}${cancelPath}?checkout=stopped`,
    metadata: {
      userId,
      pageId: String(pageId),
      ...(returnPath ? { returnPath } : {}),
      ...(enable ? { enable } : {}),
      ...(premium ? { theme: premium.slug } : feature ? { feature } : {}),
    },
    allow_promotion_codes: true,
  };

  let session: Stripe.Checkout.Session;
  try {
    session = await createSession(params);
  } catch (error) {
    // A catalog product Stripe doesn't know in this mode (a live product ID
    // with a test key, or one deleted in Stripe): name the product here
    // instead, so the purchase still goes through.
    if (!productId || !(error instanceof Stripe.errors.StripeInvalidRequestError) || !/product/i.test(error.message)) throw error;
    console.error(`Stripe product ${productId} unavailable — checkout names the product itself:`, error.message);
    const priceData = params.line_items![0].price_data!;
    session = await createSession({
      ...params,
      line_items: [{ quantity: 1, price_data: { currency: priceData.currency, unit_amount: priceData.unit_amount, tax_behavior: 'exclusive', product_data: { name: productName, tax_code: PLUS_TAX_CODE } } }],
    });
  }
  return session.url;
}

async function createSession(params: Stripe.Checkout.SessionCreateParams): Promise<Stripe.Checkout.Session> {
  try {
    return await stripe.checkout.sessions.create(params);
  } catch (error) {
    // If Stripe Tax isn't set up for this account or mode (e.g. no head-office
    // address), don't block the purchase: log it loudly and charge without tax.
    if (!(error instanceof Stripe.errors.StripeInvalidRequestError) || !/tax/i.test(error.message)) throw error;
    console.error('Stripe Tax unavailable — checkout created WITHOUT tax:', error.message);
    return stripe.checkout.sessions.create({ ...params, automatic_tax: { enabled: false } });
  }
}
