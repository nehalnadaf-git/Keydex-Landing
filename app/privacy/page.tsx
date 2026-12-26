import type { Metadata } from 'next';
import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { buildPageMetadata } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy | Keydex',
  description:
    'Read how Keydex protects your keystrokes, shortcuts, files, and waitlist email under India’s DPDP Act, IT Rules, and GDPR local-first privacy policies.',
  path: '/privacy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-canvas text-ink pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto satin-bento rounded-3xl p-8 sm:p-12 space-y-6">
          <div className="flex items-center justify-between border-b border-line pb-6 gap-4 flex-wrap">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">Keydex Legal</p>
              <h1 className="text-3xl font-bold tracking-tight text-ink mt-1">Privacy Policy</h1>
              <p className="text-sm text-ink-secondary mt-1">Last Updated: December 8, 2026</p>
            </div>
            <Link href="/" className="text-sm font-semibold text-accent-text hover:underline">
              Back to Home
            </Link>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">1. On-Device Keyboard &amp; Zero Keystroke Logging</h2>
            <p>
              Keydex is built as a local-first shortcut keyboard for Android. Keydex does <strong className="text-ink">not</strong> log, record, monitor, sell, or transmit your keystrokes, typed messages, passwords, clipboard history, saved text shortcuts, photos, PDFs, signatures, contacts, or product catalog items to any developer server.
            </p>
            <p>
              Saved text shortcuts, quick wheels, business templates, and clipboard history are encrypted at rest on your device using Android Keystore-backed AES-256-GCM encryption. Password and numeric-sensitive fields automatically bypass predictions, typing learning, and clipboard capture. Images and PDFs you import are stored inside Android&apos;s app-private internal storage sandbox; temporary share files are cached only briefly when inserting attachments into another app and automatically pruned.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">2. Device Permissions &amp; How They Are Used</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-ink">Contacts Picker (Zero Address-Book Permission):</strong> When you tap &ldquo;Import from Contacts,&rdquo; Keydex launches the Android system Contact Picker so you choose a single entry directly. Keydex does not request <code className="px-1 py-0.5 rounded bg-surface-2 text-accent-text font-mono text-xs">READ_CONTACTS</code> or read your address book.
              </li>
              <li>
                <strong className="text-ink">Photos &amp; Documents (Optional, User-Initiated):</strong> When you attach an image or PDF, the Android system Photo Picker / Document Picker grants Keydex access strictly to the file you select. Camera access is not requested or used.
              </li>
              <li>
                <strong className="text-ink">Network Access (Billing Verification Only):</strong> The Android app contains zero advertising SDKs and zero analytics trackers. Network access is used solely by Google Play Billing and RevenueCat to fetch plans, validate your Pro subscription or Lifetime entitlement, and restore purchases.
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">3. In-App Purchases &amp; Third-Party Processors (App)</h2>
            <p>
              Purchases and recurring subscriptions (including UPI, UPI AutoPay, cards, and wallets) are processed directly by Google Play. We use <strong className="text-ink">RevenueCat</strong> to manage entitlement verification; RevenueCat receives anonymous app user IDs (<code className="px-1 py-0.5 rounded bg-surface-2 text-accent-text font-mono text-xs">$RCAnonymousID</code>), device locale/currency metadata, and Google Play purchase receipts solely to validate your Pro status. Payment instrument details stay with Google Play and are never shared with Keydex.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">4. Landing Website &amp; Waitlist Data</h2>
            <p>
              If you voluntarily join our early-access waitlist on this website, we collect your <strong className="text-ink">email address</strong>, selected <strong className="text-ink">platform</strong> (Android/iOS), referrer URL, User-Agent header, and request IP address:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-ink">Purpose:</strong> Sending early-access release notifications and preventing automated spam/abuse.
              </li>
              <li>
                <strong className="text-ink">Service Providers:</strong> Rate-limiting logs pass through <strong className="text-ink">Upstash Redis</strong> (transient security cache), waitlist submissions are stored via <strong className="text-ink">Google Forms / Google Sheets</strong>, and website traffic/logs are served through <strong className="text-ink">Vercel</strong>. Fonts on this website are self-hosted with zero requests sent to third-party font CDNs.
              </li>
              <li>
                <strong className="text-ink">Retention &amp; Withdrawal:</strong> Waitlist records are kept only until early-access invitations conclude or until you request removal. You may withdraw consent and request permanent erasure anytime by emailing{' '}
                <a href="mailto:nehalnadaff@gmail.com" className="text-accent-text hover:underline">
                  nehalnadaff@gmail.com
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">5. Data Control, Backups &amp; Erasure</h2>
            <p>
              In the Keydex app, you control your local data at all times: use <strong className="text-ink">Settings → Backup &amp; Storage</strong> (password-encrypted ZIP export is strongly recommended; saving without a password leaves the exported file readable), delete individual entries, or tap <strong className="text-ink">Settings → Erase All Data</strong> to wipe local data and hardware encryption keys permanently. Uninstalling the app also deletes app-private data.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">6. Children&apos;s Privacy</h2>
            <p>
              Keydex and its waitlist are not directed to children under 18 years of age (or the applicable age of digital consent in your jurisdiction). We do not knowingly collect personal data from minors without verifiable parental/guardian consent. If you believe a minor submitted waitlist information, email{' '}
              <a href="mailto:nehalnadaff@gmail.com" className="text-accent-text hover:underline">
                nehalnadaff@gmail.com
              </a>{' '}
              for prompt removal.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-ink-secondary">
            <h2 className="text-lg font-bold text-ink">7. Your Rights &amp; Grievance Officer (DPDP Act &amp; GDPR)</h2>
            <p>
              Depending on your jurisdiction (including under India&apos;s Digital Personal Data Protection Act, 2023 and Rules, and EU/UK GDPR), you have the right to access, correct, withdraw consent for, or request deletion of personal data we process (such as waitlist records), as well as file grievances or nominate an authorized representative under DPDP rules.
            </p>
            <div className="rounded-2xl bg-surface-recessed border border-line p-4 space-y-1 text-ink-secondary">
              <p>
                <strong className="text-ink">Grievance Officer &amp; Data Contact:</strong> Nehal Nadaf
              </p>
              <p>
                <strong className="text-ink">Email:</strong>{' '}
                <a href="mailto:nehalnadaff@gmail.com" className="text-accent-text hover:underline">
                  nehalnadaff@gmail.com
                </a>
              </p>
              <p>
                <strong className="text-ink">Jurisdiction:</strong> Karnataka, India
              </p>
              <p>
                <strong className="text-ink">Response Timeline:</strong> Grievances are acknowledged within <strong className="text-ink">48 hours</strong> and resolved within <strong className="text-ink">1 month</strong> of receipt.
              </p>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
