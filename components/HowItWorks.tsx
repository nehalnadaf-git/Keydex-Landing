'use client';

import React from 'react';
import { ShieldCheck, Zap, Send } from 'lucide-react';

const STEPS = [
  {
    title: 'Save Once',
    desc: 'Store your frequently used text, numbers, addresses, links, photos, and IDs once in Keydex\u2019s private on-device storage.',
    icon: ShieldCheck,
  },
  {
    title: 'Type Your Keyword',
    desc: 'Whenever someone asks for details in WhatsApp, Instagram, or any app, simply type your assigned keyword.',
    icon: Zap,
  },
  {
    title: 'Tap to Send',
    desc: 'Tap the suggestion pill to paste text, insert photos, or drop live payment QRs immediately. Never switch apps again.',
    icon: Send,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[11px] font-semibold tracking-wider uppercase mb-3">
            <span>How It Works</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
            Effortless by Design.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-secondary tracking-body">
            Zero learning curve. Everything lives right where you type.
          </p>
        </div>

        {/* Minimalist 3-Card Satin Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 text-left">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="rounded-3xl p-7 sm:p-8 satin-bento-interactive flex flex-col justify-start space-y-5"
              >
                <div className="w-11 h-11 rounded-xl satin-surface flex items-center justify-center text-ink">
                  <Icon size={20} className="stroke-[2]" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-ink-secondary leading-relaxed tracking-body">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
