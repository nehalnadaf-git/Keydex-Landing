'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';
import { HOME_FAQS } from '@/data/faqs';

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

        {/* Accordion List — all answers stay mounted in the SSR DOM for crawlability & AI extraction */}
        <div className="space-y-3.5 text-left">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl transition-all ${
                  isOpen ? 'satin-bento-accent' : 'satin-bento-interactive'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-hidden"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="text-[15px] sm:text-[17px] font-bold tracking-title text-ink">
                      {faq.question}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'satin-primary rotate-180'
                          : 'satin-secondary text-ink-secondary'
                      }`}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-6 pt-3 text-ink-secondary text-[14px] sm:text-[15px] tracking-body leading-relaxed border-t border-line">
                      <p>{faq.answer}</p>
                      {faq.highlight && (
                        <div className="mt-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#34C759]/12 dark:bg-[#30D158]/15 border border-[#34C759]/25 dark:border-[#30D158]/30 text-[#248A3D] dark:text-[#30D158] text-[11px] font-semibold font-mono">
                          <ShieldCheck size={13} />
                          <span>{faq.highlight}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
