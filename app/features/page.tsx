import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { FinalCTA } from '@/components/FinalCTA';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FEATURE_PAGES } from '@/data/seo-pages';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Features: Shortcuts, UPI QR, PDFs & Calc | Keydex',
  description:
    'Explore every Keydex Android keyboard feature: text & number shortcuts, zero-gallery photo/PDF drops, Draw & Sign, contact teleporting, dynamic UPI QR billing, and calculator.',
  path: '/features',
});

export default function FeaturesHubPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-canvas text-ink pt-28 sm:pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Features', href: '/features' },
            ]}
          />

          <header className="max-w-3xl space-y-4 mb-12">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[11px] font-semibold uppercase tracking-wider">
              Features Hub
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
              Every Tool You Switch Apps For — Built Inside Keydex.
            </h1>
            <p className="text-[15.5px] sm:text-[17px] text-ink-secondary leading-relaxed">
              Keydex replaces jumping between Notes, Gallery, File Manager, Calculator, and payment QR apps with one private, local-first Android keyboard.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {FEATURE_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={`/features/${page.slug}`}
                className="rounded-3xl p-7 satin-bento-interactive flex flex-col justify-between gap-4 group"
              >
                <div className="space-y-2.5">
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-recessed border border-line text-[11px] font-semibold text-ink-secondary">
                    {page.regionTag}
                  </div>
                  <h2 className="text-xl font-bold text-ink group-hover:text-accent-text transition-colors">
                    {page.cardTitle}
                  </h2>
                  <p className="text-[14px] text-ink-secondary leading-relaxed">{page.cardDesc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-text">
                  Explore feature <ArrowRight size={14} />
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
