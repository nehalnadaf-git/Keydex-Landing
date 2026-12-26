import React from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { FinalCTA } from '@/components/FinalCTA';

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main className="min-h-[70vh] bg-canvas text-ink pt-32 pb-20 px-4 sm:px-6 flex items-center justify-center">
        <div className="max-w-lg text-center satin-bento rounded-3xl p-8 sm:p-12 space-y-5">
          <div className="text-sm font-mono font-bold uppercase tracking-wider text-accent-text">
            404 · Page Not Found
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-title text-ink">
            Let&apos;s get you back to Keydex.
          </h1>
          <p className="text-[14.5px] text-ink-secondary leading-relaxed">
            The page you requested does not exist or has moved. Explore our main shortcut keyboard features, comparisons, or guides below.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="px-5 py-2.5 rounded-full satin-primary text-[13.5px] font-semibold"
            >
              Go Home
            </Link>
            <Link
              href="/features"
              className="px-5 py-2.5 rounded-full satin-surface text-[13.5px] font-semibold"
            >
              Explore Features
            </Link>
            <Link
              href="/guides"
              className="px-5 py-2.5 rounded-full satin-surface text-[13.5px] font-semibold"
            >
              Read Guides
            </Link>
          </div>
        </div>
      </main>
      <FinalCTA />
    </>
  );
}
