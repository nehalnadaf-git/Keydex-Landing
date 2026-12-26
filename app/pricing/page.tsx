import React from 'react';
import Link from 'next/link';
import { Check, ShieldCheck } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { FinalCTA } from '@/components/FinalCTA';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { buildPageMetadata, PLAY_STORE_URL, LAST_VERIFIED_LABEL } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Keydex Free vs Pro: Plans & Limits',
  description:
    'See exactly what is included in Keydex Free (typing, swipe, clipboard, OTP, 2 shortcuts) vs Keydex Pro (unlimited shortcuts, UPI QR, catalog, calc, Quick Wheel).',
  path: '/pricing',
});

const FREE_FEATURES = [
  'Full QWERTY daily typing & Hinglish-safe defaults (Auto-Correction OFF)',
  'Adaptive Swipe-to-Type & Spacebar cursor trackpad',
  '9-tab offline Emoji picker with keyword search & skin tones',
  'In-keyboard Clipboard Manager (24-hour auto-expiry for unpinned clips)',
  'Transient RAM Smart OTP detection chips',
  'URL tracking-tag cleaner (utm_*, igshid, si, fbclid)',
  'Up to 2 saved shortcuts (text, numbers, images, or PDFs)',
  'AES-256-GCM local encryption & password/incognito protection',
];

const PRO_FEATURES = [
  'Everything in Free, plus unlimited saved shortcuts',
  'Quick Contacts & cross-app DM teleporting (WhatsApp, Instagram, Telegram)',
  'In-keyboard Product Catalog & Cart (Bill Only, Bill +UPI / +Pay, QR)',
  'Dynamic exact-amount UPI QR codes & conversational billing ("bill 1500", "split 600 4")',
  'Global payment links across UPI, PayPal, Cash App, Venmo, Revolut & custom URLs (10 currencies)',
  '5-row BigDecimal Calculator & inline math, unit, tip, age, days & date tools',
  'Spacebar Quick Wheel 5-slot radial action dial',
  'In-keyboard Draw & Signature pad',
];

export default function PricingPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-canvas text-ink pt-28 sm:pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Pricing', href: '/pricing' },
            ]}
          />

          <header className="max-w-3xl space-y-4 mb-12">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[11px] font-semibold uppercase tracking-wider">
              Free vs. Pro
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
              Start Free. Upgrade Only If You Need More.
            </h1>
            <p className="text-[15.5px] sm:text-[17px] text-ink-secondary leading-relaxed">
              Keydex uses localized pricing directly through Google Play Billing (UPI, UPI AutoPay, cards, and wallets in India; local payment methods worldwide). Exact regional pricing and any introductory trial appear inside the app before you confirm.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Free Plan */}
            <section className="rounded-3xl p-7 sm:p-9 satin-bento flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-ink">Free</h2>
                  <p className="text-[14px] text-ink-secondary mt-1">
                    Full daily keyboard experience + 2 saved shortcuts. No ads.
                  </p>
                </div>
                <div className="text-3xl font-bold text-ink tabular-nums">
                  Free forever
                </div>
                <ul className="space-y-3 text-[14px] text-ink-secondary pt-2">
                  {FREE_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full satin-secondary text-ink flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={11} className="stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full satin-surface text-center text-[14px] font-semibold"
              >
                Download Free on Google Play
              </a>
            </section>

            {/* Keydex Pro */}
            <section className="rounded-3xl p-7 sm:p-9 satin-bento-accent flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-ink">Keydex Pro</h2>
                  <p className="text-[14px] text-ink-secondary mt-1">
                    Monthly subscription or one-time Lifetime Pass via Google Play.
                  </p>
                </div>
                <div className="text-2xl font-bold text-accent-text">
                  Localized via Google Play
                </div>
                <ul className="space-y-3 text-[14px] text-ink pt-2">
                  {PRO_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full satin-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={11} className="stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-full satin-primary text-center text-[14px] font-semibold"
              >
                View Plans in App (Google Play)
              </a>
            </section>
          </div>

          <div className="mt-8 rounded-2xl p-5 bg-surface-recessed border border-line text-[13px] text-ink-secondary flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#34C759] dark:text-[#30D158] shrink-0" />
              <span>
                Subscriptions and refunds are handled directly under Google Play policies. Verified {LAST_VERIFIED_LABEL}.
              </span>
            </div>
            <div className="flex items-center gap-4 shrink-0 font-semibold">
              <a href="/pricing.md" className="text-accent-text hover:underline">
                pricing.md
              </a>
              <Link href="/terms" className="text-ink hover:underline">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </main>
      <FinalCTA />
    </>
  );
}
