import React from 'react';
import Link from 'next/link';
import { Shield, Lock, WifiOff, Smartphone, ArrowRight } from 'lucide-react';

export function OfflineSecurity() {
  return (
    <section id="security" className="py-20 sm:py-28 bg-band border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl p-8 sm:p-14 satin-bento text-center max-w-4xl mx-auto relative overflow-hidden">
          {/* Subtle Emerald Ambient Shield Glow */}
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-[#30D158]/12 rounded-full blur-3xl pointer-events-none" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full satin-secondary text-ink text-[11px] font-semibold uppercase tracking-wider mb-5 relative z-10">
            <Shield size={13} className="text-[#34C759] dark:text-[#30D158]" />
            <span>Local-First &amp; Private</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight relative z-10">
            Zero Keystroke Tracking. <br />
            Your Shortcuts Stay on Your Phone.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-ink-secondary tracking-body max-w-2xl mx-auto relative z-10">
            Third-party keyboards often monitor your typing. Keydex is architected so we never log, sync, or store your keystrokes or saved shortcuts — network access is used solely by Google Play Billing / RevenueCat for optional Pro purchases.
          </p>

          {/* 3 Core Security Pillars */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5 text-left relative z-10">
            <div className="p-5 rounded-2xl bg-surface-recessed border border-line space-y-2.5">
              <div className="w-10 h-10 rounded-xl satin-secondary flex items-center justify-center text-ink">
                <WifiOff size={18} />
              </div>
              <h3 className="font-bold text-ink text-[15px] tracking-tight">Zero Keystroke Tracking</h3>
              <p className="text-[13px] text-ink-secondary tracking-body leading-relaxed">
                Your typing, passwords, and clipboard stay on-device. No keystroke logs, no ad SDKs, and no remote shortcut servers—ever.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-recessed border border-line space-y-2.5">
              <div className="w-10 h-10 rounded-xl satin-secondary flex items-center justify-center text-ink">
                <Smartphone size={18} />
              </div>
              <h3 className="font-bold text-ink text-[15px] tracking-tight">On-Device Storage</h3>
              <p className="text-[13px] text-ink-secondary tracking-body leading-relaxed">
                Text shortcuts and clipboard history use AES-GCM encryption; saved photos and PDFs stay inside your phone&apos;s private app sandbox with zero cloud sync.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-recessed border border-line space-y-2.5">
              <div className="w-10 h-10 rounded-xl satin-secondary flex items-center justify-center text-ink">
                <Lock size={18} />
              </div>
              <h3 className="font-bold text-ink text-[15px] tracking-tight">Password Field Safe</h3>
              <p className="text-[13px] text-ink-secondary tracking-body leading-relaxed">
                Automatically pauses predictions and lexicon learning in password and incognito fields across all apps.
              </p>
            </div>
          </div>

          <div className="mt-8 relative z-10 flex flex-wrap items-center justify-center gap-4 text-[13px] font-semibold">
            <Link
              href="/features/private-offline-keyboard"
              className="inline-flex items-center gap-1.5 text-accent-text hover:underline"
            >
              <span>Read full security architecture</span>
              <ArrowRight size={14} />
            </Link>
            <span className="text-ink-muted">·</span>
            <Link
              href="/compare/keydex-vs-futo-heliboard"
              className="inline-flex items-center gap-1.5 text-ink-secondary hover:text-ink"
            >
              <span>Compare vs FUTO &amp; HeliBoard</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
