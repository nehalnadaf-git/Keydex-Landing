import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Use — Keydex',
  description: 'Terms of Use for Keydex Universal Shortcut Keyboard.',
};

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-shark py-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Keydex Legal</p>
            <h1 className="text-3xl font-bold tracking-tight mt-1">Terms of Use</h1>
            <p className="text-sm text-slate-500 mt-1">Effective Date: December 2026</p>
          </div>
          <Link
            href="/"
            className="text-sm font-semibold text-accent hover:underline"
          >
            Back to Home
          </Link>
        </div>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-shark">1. Acceptance of Terms</h2>
          <p>
            By downloading or using Keydex, you agree to these Terms of Use and our{' '}
            <Link href="/privacy" className="text-accent hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-shark">2. Free Tier &amp; Keydex Pro</h2>
          <p>
            Keydex provides core typing, swipe-to-type, and up to 2 saved shortcuts for free. Keydex Pro unlocks unlimited shortcuts and advanced keyboard tools (Quick Contacts, Calculator, inline math/smart tools, Quick Wheel, Draw &amp; Signature, Product Catalog, and Business Billing/QR).
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-shark">3. Subscriptions, Free Trials &amp; Lifetime</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Monthly Subscription:</strong> Automatically renews each billing cycle through Google Play unless cancelled before the end of the free trial or current billing period in your Google Play Subscriptions settings.
            </li>
            <li>
              <strong>Lifetime Pass:</strong> A one-time non-consumable purchase tied to your Google Play account with no recurring charges.
            </li>
            <li>
              <strong>Refunds:</strong> All payments and refund requests are handled directly by Google Play under Google Play&apos;s refund policies.
            </li>
          </ul>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-shark">4. Local Data Responsibility</h2>
          <p>
            Keydex stores your saved shortcuts, images, PDFs, and business settings exclusively on your device with zero cloud sync. You are responsible for backing up important data via <strong>Settings → Backup &amp; Storage</strong> before resetting or replacing your device.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-shark">5. Contact</h2>
          <p>
            For support or questions, contact Nehal Nadaf on X (<a href="https://x.com/NadafNehal" className="text-accent hover:underline" target="_blank" rel="noreferrer">@NadafNehal</a>) or Instagram (<a href="https://instagram.com/nehalnadaxf" className="text-accent hover:underline" target="_blank" rel="noreferrer">@nehalnadaxf</a>).
          </p>
        </section>
      </div>
    </main>
  );
}
