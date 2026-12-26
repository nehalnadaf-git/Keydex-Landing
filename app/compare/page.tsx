import React from 'react';
import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { FinalCTA } from '@/components/FinalCTA';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { COMPETITOR_COMPARISONS } from '@/data/competitors';
import { buildPageMetadata, LAST_VERIFIED_LABEL } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Compare Keydex vs Gboard, Texpand & More',
  description:
    'Honest, verified Android keyboard comparisons (Dec 2026): Keydex vs Gboard, Texpand, Typing Hero, FUTO Keyboard, and HeliBoard for privacy & shortcuts.',
  path: '/compare',
});

export default function CompareHubPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-canvas text-ink pt-28 sm:pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Compare', href: '/compare' },
            ]}
          />

          <header className="max-w-3xl space-y-4 mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[11px] font-semibold uppercase tracking-wider">
              <Scale size={13} />
              <span>Verified {LAST_VERIFIED_LABEL}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
              Honest Android Keyboard &amp; Expander Comparisons.
            </h1>
            <p className="text-[15.5px] sm:text-[17px] text-ink-secondary leading-relaxed">
              Different tools fit different people. Compare Keydex side-by-side against mainstream keyboards, Accessibility text expanders, and open-source offline keyboards.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {COMPETITOR_COMPARISONS.map((comp) => (
              <Link
                key={comp.slug}
                href={`/compare/${comp.slug}`}
                className="rounded-3xl p-7 satin-bento-interactive flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-accent-text font-semibold">
                    {comp.badge}
                  </div>
                  <h2 className="text-xl font-bold text-ink group-hover:text-accent-text transition-colors">
                    Keydex vs {comp.competitorName}
                  </h2>
                  <p className="text-[14px] text-ink-secondary leading-relaxed">{comp.tldr}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-text">
                  View comparison <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <FinalCTA />
    </>
  );
}
