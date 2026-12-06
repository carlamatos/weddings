'use client';

import { useState } from 'react';

import { useDashText } from '@/app/ui/dashboard/dash-text';
// Sends the owner to Stripe Checkout for Live Party. False when that failed.
// From inside a page's dashboard, checkout comes back to the same screen;
// `enable` is a Live Party setting to switch on once paid (the section the host
// was turning on).
// `feature`: one feature sold on its own (SOLD_FEATURES) instead of Live Party.
export async function startPlusCheckout(pageId?: number, { enable, feature }: { enable?: string; feature?: string } = {}): Promise<boolean> {
  try {
    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pageId !== undefined ? { pageId, returnPath: window.location.pathname, enable, feature } : {}),
    });
    const data = await res.json();
    if (data.url) { window.location.href = data.url; return true; }
  } catch {
    // Fall through.
  }
  return false;
}

export default function UpgradeButton({ pageId }: { pageId?: number }) {
  const d = useDashText();
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    if (!(await startPlusCheckout(pageId))) setLoading(false);
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="dash-upgrade-btn"
    >
      {loading ? d.upgradeButton.redirecting : d.upgradeButton.upgrade}
    </button>
  );
}
