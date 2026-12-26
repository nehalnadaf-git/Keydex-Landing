import type { Metadata } from 'next';
import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { buildPageMetadata } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Use | Keydex',
  description:
    'Read the Keydex Terms of Use, Free vs Keydex Pro tier limits, Google Play subscription and refund rules, billing terms, and official legal disclosures.',
  path: '/terms',
});

export default function TermsOfUsePage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-canvas text-ink pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto satin-bento rounded-3xl p-8 sm:p-12 space-y-6">
          <div className="flex items-center justify-between border-b border-line pb-6 gap-4 flex-wrap">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">Keydex Legal</p>
              <h1 className="text-3xl font-bold tracking-tight text-ink mt-1">Terms of Use</h1>
              <p className="text-sm text-ink-secondary mt-1">Last Updated: December 8, 2026</p>
            </div>
            <Link href="/" className="text-sm font-semibold text-accent-text hover:underline">
              Back to Home
            </Link>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">1. Acceptance &amp; Eligibility</h2>
            <p>
              By downloading, installing, or using Keydex or joining the waitlist, you agree to these Terms of Use and our{' '}
              <Link href="/privacy" className="text-accent-text hover:underline">
                Privacy Policy
              </Link>
              . You represent that you have legal capacity (or verifiable parental/guardian consent if under 18) to accept these terms.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">2. Free Plan &amp; Keydex Pro</h2>
            <p>
              Keydex provides core keyboard typing, gesture typing, and up to 2 saved shortcuts for free. Keydex Pro unlocks unlimited shortcuts and advanced keyboard tools (Quick Contacts, Calculator &amp; inline smart tools, Quick Wheel, Draw &amp; Signature, Product Catalog, and Business Billing &amp; QR formatting).
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">3. Subscriptions, Free Trials &amp; Refunds</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-ink">Monthly Auto-Renewing Plan:</strong> Includes any introductory free trial shown in the purchase flow, then automatically renews monthly via Google Play unless cancelled before the renewal date in your <strong className="text-ink">Google Play Subscriptions</strong> settings.
              </li>
              <li>
                <strong className="text-ink">Lifetime Pass:</strong> One-time non-consumable purchase tied to your Google Play account with no recurring charges.
              </li>
              <li>
                <strong className="text-ink">Refunds &amp; Management:</strong> Payments, cancellations, and refund requests are handled directly under Google Play&apos;s billing policies.
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">4. Financial Links, UPI QRs &amp; Tax Disclaimers</h2>
            <p>
              Keydex&apos;s Business Billing tools strictly format text summaries, payment links, and QR codes on your device using information you provide. <strong className="text-ink">Keydex does not process funds, verify settlement, hold escrow, or act as a bank, Payment Aggregator, or UPI Payment Service Provider.</strong>
            </p>
            <p>
              Receipt templates (such as &ldquo;Order Bill&rdquo; or &ldquo;Invoice&rdquo; style summaries) are informal convenience messages and <strong className="text-ink">do not constitute a statutory GST tax invoice</strong>. Users and merchants are solely responsible for verifying payment amounts, VPA/handle accuracy, and complying with applicable tax or invoicing laws.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">5. Third-Party Non-Affiliation</h2>
            <p>
              Keydex is an independent utility developed by Nehal Nadaf. Keydex is <strong className="text-ink">not</strong> affiliated with, endorsed by, sponsored by, or partnered with Google LLC, Apple Inc., Meta Platforms Inc. (WhatsApp, Instagram), Telegram, NPCI (UPI), PayPal, Venmo, Cash App, or Revolut. All third-party product names belong to their respective owners and are referenced solely to describe deep-link compatibility.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">6. Local Data Responsibility &amp; Acceptable Use</h2>
            <p>
              Keydex stores your shortcuts, media, and settings exclusively on your device with no cloud sync. You are solely responsible for content you store or share and for keeping encrypted backups via <strong className="text-ink">Settings → Backup &amp; Storage</strong>.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">7. Warranty Disclaimer, Liability &amp; Governing Law</h2>
            <p>
              To the maximum extent permitted by applicable law, Keydex is provided &ldquo;as is&rdquo; without warranties of uninterrupted availability, except where statutory consumer protection rights cannot legally be waived. These Terms are governed by the laws of <strong className="text-ink">India</strong>, with jurisdiction in <strong className="text-ink">Karnataka, India</strong>, subject to mandatory consumer protections in your country of residence.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">8. Support &amp; Grievance Contact</h2>
            <p>
              For legal, privacy, refund guidance, or technical support, contact <strong className="text-ink">Nehal Nadaf</strong> at{' '}
              <a href="mailto:nehalnadaff@gmail.com" className="text-accent-text hover:underline">
                nehalnadaff@gmail.com
              </a>{' '}
              (acknowledged within 48 hours, resolved within 1 month).
            </p>
          </section>
        </div>
      </main>
    </>
  );
}
