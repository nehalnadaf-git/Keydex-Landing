import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Keydex',
  description: 'How Keydex protects your keystrokes, shortcuts, photos, and documents strictly on your device.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-shark py-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Keydex Legal</p>
            <h1 className="text-3xl font-bold tracking-tight mt-1">Privacy Policy</h1>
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
          <h2 className="text-lg font-bold text-shark">1. On-Device Keyboard &amp; Zero Keystroke Logging</h2>
          <p>
            Keydex is built as an offline-first universal shortcut keyboard. Keydex does <strong>not</strong> collect, log, upload, sell, or transmit your keystrokes, typed messages, passwords, clipboard items, saved text shortcuts, photos, PDFs, signatures, contacts, or product catalog data to any developer server.
          </p>
          <p>
            All saved shortcuts, learned typing words (local lexicon), clipboard history, and preferences remain encrypted inside local sandboxed storage on your physical device.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-shark">2. Permissions We Request &amp; Why</h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Contacts (Optional):</strong> Only read when you explicitly tap &ldquo;Import from Contacts&rdquo; to fill a Quick Contact shortcut. Keydex never uploads or harvests your address book.
            </li>
            <li>
              <strong>Photos &amp; Files (Optional):</strong> Only accessed when you attach an image or PDF to a shortcut or product. Selected files are copied into local app storage on your phone.
            </li>
            <li>
              <strong>Network Access (Billing Only):</strong> Used strictly by Google Play Billing and RevenueCat to verify your Pro subscription or Lifetime purchase status and restore purchases across installs. Zero keystroke or shortcut data is ever transmitted.
            </li>
          </ul>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-shark">3. In-App Purchases &amp; Billing</h2>
          <p>
            Payments and subscriptions (including UPI, UPI AutoPay, cards, and regional payment methods) are processed securely by Google Play. RevenueCat receives anonymous Google Play purchase tokens and app user identifiers solely to validate and cache your Pro entitlement offline.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-shark">4. Data Deletion &amp; Control</h2>
          <p>
            Because your shortcuts and media live exclusively on your device, you have total control. You can export an encrypted local backup file, delete individual shortcuts anytime, or wipe all local data permanently using <strong>Settings → Erase All Data</strong> or by uninstalling the app.
          </p>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-slate-700">
          <h2 className="text-lg font-bold text-shark">5. Contact</h2>
          <p>
            Questions about privacy? Reach the developer (Nehal Nadaf) via X (<a href="https://x.com/NadafNehal" className="text-accent hover:underline" target="_blank" rel="noreferrer">@NadafNehal</a>) or Instagram (<a href="https://instagram.com/nehalnadaxf" className="text-accent hover:underline" target="_blank" rel="noreferrer">@nehalnadaxf</a>).
          </p>
        </section>
      </div>
    </main>
  );
}
