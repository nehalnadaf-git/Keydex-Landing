'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  highlight?: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'How secure are my saved shortcuts, text, and files?',
    answer:
      'Your text shortcuts and clipboard history are AES-GCM encrypted via Android Keystore, and your saved photos, PDFs, and learned words remain inside local app-private sandbox storage. Keydex has zero cloud vault sync and zero keystroke tracking; network access is used solely by Google Play Billing / RevenueCat to verify optional Pro purchases.',
    highlight: 'Local-First On-Device Storage',
  },
  {
    question: 'Do I have to switch back to Gboard or Apple Keyboard for regular typing?',
    answer:
      'No. Keydex is engineered to be your primary daily keyboard. It delivers responsive typing with tactile haptics, gesture swiping, and clean key spacing. Your saved shortcuts, photo cards, and tools stay discreetly out of the way until you type a keyword or summon them.',
    highlight: 'Designed as Your Full-Time Keyboard',
  },
  {
    question: 'Does Keydex work across all apps or only specific ones?',
    answer:
      'Everywhere you can type. Whether you are chatting in WhatsApp, replying to Instagram DMs, messaging on Telegram, composing in Gmail, or jotting notes, Keydex is right there. If a text field opens on your phone, Keydex works in it seamlessly.',
    highlight: 'Universal Compatibility',
  },
  {
    question: 'How does sending documents or photos without opening the gallery work?',
    answer:
      'Instead of interrupting your conversation, opening your photo library, and scrolling past thousands of personal photos, you link your critical cards or document slips once. From then on, you drop them straight into your active conversation with a single tap.',
    highlight: 'Zero Gallery Hunting',
  },
  {
    question: 'Can I really calculate totals and split bills without opening a calculator?',
    answer:
      'Yes. If you are discussing expenses, splitting dinner, or tallying items, you can calculate figures directly inside your message box. You get instant math totals and pre-filled payment requests on the fly without ever leaving your chat.',
    highlight: 'Live In-Chat Math & Split',
  },
  {
    question: 'Which mobile platforms are supported?',
    answer:
      'Keydex is launching natively on Android first, with full Google Play support. An iPhone keyboard version is planned next.',
    highlight: 'Android First · iOS Coming Soon',
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 sm:py-32 bg-canvas border-t border-line">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[12px] font-semibold tracking-wider uppercase mb-3">
            <HelpCircle size={13} />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-secondary tracking-body">
            Everything you need to know about Keydex, speed, and privacy.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5 text-left">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all ${
                  isOpen ? 'satin-bento-accent' : 'satin-bento-interactive'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-hidden"
                  aria-expanded={isOpen}
                >
                  <span className="text-[15px] sm:text-[17px] font-bold tracking-title text-ink">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'satin-primary rotate-180'
                        : 'satin-secondary text-ink-secondary'
                    }`}
                  >
                    <ChevronDown size={16} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-3 text-ink-secondary text-[14px] sm:text-[15px] tracking-body leading-relaxed border-t border-line">
                    <p>{faq.answer}</p>
                    {faq.highlight && (
                      <div className="mt-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#34C759]/12 dark:bg-[#30D158]/15 border border-[#34C759]/25 dark:border-[#30D158]/30 text-[#248A3D] dark:text-[#30D158] text-[11px] font-semibold font-mono">
                        <ShieldCheck size={13} />
                        <span>{faq.highlight}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
