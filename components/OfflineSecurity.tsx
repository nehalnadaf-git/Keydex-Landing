'use client';

import React from 'react';
import { Shield, Lock, WifiOff, Smartphone } from 'lucide-react';

export function OfflineSecurity() {
  return (
    <section id="security" className="py-20 sm:py-28 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl p-8 sm:p-14 bg-white border border-slate-200 shadow-porcelain-card text-center max-w-4xl mx-auto relative overflow-hidden">
          {/* Subtle Ambient Shield Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-100/50 rounded-full blur-3xl -z-10" />

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-shark border border-slate-200 text-[11px] font-semibold uppercase tracking-wider mb-5">
            <Shield size={13} />
            <span>Local-First &amp; Private</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-title text-shark leading-tight">
            Zero Keystroke Tracking. <br />
            Your Vault Stays on Your Phone.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-shark-muted tracking-body max-w-2xl mx-auto">
            Third-party keyboards often monitor your typing. Keydex is architected so we never log, sync, or store your keystrokes or vault items — network access is used solely by Google Play Billing / RevenueCat for optional Pro purchases.
          </p>

          {/* 3 Core Security Pillars */}
          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-shark shadow-2xs">
                <WifiOff size={18} />
              </div>
              <h4 className="font-bold text-shark text-[15px] tracking-tight">Zero Keystroke Tracking</h4>
              <p className="text-[13px] text-shark-muted tracking-body leading-relaxed">
                Your typing, passwords, and clipboard stay on-device. No keystroke logs, no ad SDKs, and no remote vault servers—ever.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-shark shadow-2xs">
                <Smartphone size={18} />
              </div>
              <h4 className="font-bold text-shark text-[15px] tracking-tight">On-Device Storage</h4>
              <p className="text-[13px] text-shark-muted tracking-body leading-relaxed">
                Text shortcuts and clipboard history use AES-GCM encryption; saved photos and PDFs stay inside your phone&apos;s private app sandbox with zero cloud sync.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-shark shadow-2xs">
                <Lock size={18} />
              </div>
              <h4 className="font-bold text-shark text-[15px] tracking-tight">Password Field Safe</h4>
              <p className="text-[13px] text-shark-muted tracking-body leading-relaxed">
                Automatically pauses predictions and lexicon learning in password and incognito fields across all apps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
