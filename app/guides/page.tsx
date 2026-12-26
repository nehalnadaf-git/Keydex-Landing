import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { FinalCTA } from '@/components/FinalCTA';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { GUIDE_PAGES } from '@/data/seo-pages';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Guides: UPI QR, Hinglish, PDFs & Splits | Keydex',
  description:
    'Step-by-step Android guides: send dynamic UPI QR codes in WhatsApp, store Aadhaar/PAN/IFSC offline, type Hinglish without bad autocorrect, and split bills in chat.',
  path: '/guides',
});

export default function GuidesHubPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-canvas text-ink pt-28 sm:pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Guides', href: '/guides' },
            ]}
          />

          <header className="max-w-3xl space-y-4 mb-12">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[11px] font-semibold uppercase tracking-wider">
              Practical Guides
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
              Shortcuts, UPI QR Billing &amp; Privacy Guides.
            </h1>
            <p className="text-[15.5px] sm:text-[17px] text-ink-secondary leading-relaxed">
              Direct, step-by-step answers for faster WhatsApp workflows, private ID storage, Hinglish typing, and zero-gallery media sharing on Android.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {GUIDE_PAGES.map((page) => (
              <Link
                key={page.slug}
                href={`/guides/${page.slug}`}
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
                  Read guide <ArrowRight size={14} />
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
