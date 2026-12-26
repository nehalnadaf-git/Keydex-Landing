import React from 'react';
import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';
import { HOME_COMPARISON_ROWS } from '@/data/competitors';
import { LAST_VERIFIED_LABEL } from '@/lib/site';

export function ComparisonTable() {
  return (
    <section id="compare" className="py-20 sm:py-28 bg-band border-t border-line">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[11px] font-semibold tracking-wider uppercase mb-3">
            <Scale size={13} />
            <span>Compare Honestly</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
            Keydex vs. Gboard vs. Texpand
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-secondary tracking-body">
            Every tool wins at something different. Here is the verified side-by-side breakdown as of {LAST_VERIFIED_LABEL}.
          </p>
        </div>

        <div className="rounded-3xl satin-bento overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-line bg-surface-recessed">
                  <th className="py-4 px-5 text-[12px] font-bold uppercase tracking-wider text-ink-secondary w-[28%]">
                    Capability
                  </th>
                  <th className="py-4 px-5 text-[13px] font-bold text-accent-text w-[26%]">
                    Keydex (Android)
                  </th>
                  <th className="py-4 px-5 text-[13px] font-semibold text-ink w-[23%]">
                    Gboard
                  </th>
                  <th className="py-4 px-5 text-[13px] font-semibold text-ink w-[23%]">
                    Texpand
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-[13.5px]">
                {HOME_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="align-top">
                    <td className="py-3.5 px-5 font-semibold text-ink">{row.feature}</td>
                    <td className="py-3.5 px-5 font-medium text-ink bg-accent-light/40">
                      {row.keydex}
                    </td>
                    <td className="py-3.5 px-5 text-ink-secondary">{row.gboard}</td>
                    <td className="py-3.5 px-5 text-ink-secondary">{row.texpand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[13px] font-semibold">
          <Link
            href="/compare/keydex-vs-gboard"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full satin-surface hover:text-accent-text transition-colors"
          >
            <span>Full Keydex vs Gboard</span>
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/compare/keydex-vs-texpand"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full satin-surface hover:text-accent-text transition-colors"
          >
            <span>Full Keydex vs Texpand</span>
            <ArrowRight size={14} />
          </Link>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-ink-secondary hover:text-ink transition-colors"
          >
            <span>All comparisons</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
