import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { Navigation } from './Navigation';
import { FinalCTA } from './FinalCTA';
import { Breadcrumbs } from './Breadcrumbs';
import { ArticleSchema } from './JsonLd';
import { WaitlistButton } from './WaitlistButton';
import { PLAY_STORE_URL, LAST_VERIFIED_LABEL } from '@/lib/site';
import type { SeoPageEntry } from '@/data/seo-pages';

const CATEGORY_LABEL: Record<SeoPageEntry['category'], string> = {
  features: 'Features',
  for: 'Use Cases',
  guides: 'Guides',
};

export function SeoContentTemplate({ page }: { page: SeoPageEntry }) {
  const path = `/${page.category}/${page.slug}`;
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: CATEGORY_LABEL[page.category], href: `/${page.category}` },
    { label: page.cardTitle, href: path },
  ];

  return (
    <>
      <ArticleSchema
        headline={page.h1}
        description={page.metaDescription}
        path={path}
        image={page.darkImg}
      />
      <Navigation />
      <main className="min-h-screen bg-canvas text-ink pt-28 sm:pt-32">
        <article className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
          <Breadcrumbs items={breadcrumbs} />

          {/* Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[11px] font-semibold uppercase tracking-wider">
                <span>{page.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-[1.1]">
                {page.h1}
              </h1>

              {/* Answer-First Extractable Lead Block */}
              <p className="text-[15.5px] sm:text-[17px] text-ink-secondary leading-relaxed tracking-body">
                {page.answerFirst}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full satin-primary text-[14px] font-semibold tracking-pill transition-transform active:scale-95"
                >
                  Download on Google Play
                </a>
                <WaitlistButton
                  platform="ios"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full satin-surface text-[14px] font-semibold tracking-pill transition-transform active:scale-95"
                >
                  Join iOS Waitlist
                </WaitlistButton>
              </div>

              <p className="text-[12px] text-ink-muted flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#34C759] dark:text-[#30D158]" />
                <span>Verified {LAST_VERIFIED_LABEL} · Android Live · Zero keystroke tracking</span>
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center relative">
              <div className="absolute inset-6 bg-[#0A84FF]/15 blur-3xl rounded-full pointer-events-none" />
              <div className="relative w-full max-w-[280px] sm:max-w-[310px] aspect-[9/16] filter drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]">
                <Image
                  src={page.darkImg}
                  alt={page.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 280px, 310px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Key Highlights */}
          <section className="mt-16 sm:mt-20">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-title text-ink mb-6">
              Key Capabilities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {page.highlights.map((item) => (
                <div key={item.title} className="rounded-3xl p-6 sm:p-7 satin-bento space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full satin-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={13} className="stroke-[3]" />
                    </div>
                    <div>
                      <h3 className="text-[17px] font-bold text-ink tracking-tight">{item.title}</h3>
                      <p className="mt-1.5 text-[14px] text-ink-secondary leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Optional Step-by-Step Section */}
          {page.steps && page.steps.length > 0 && (
            <section className="mt-14 sm:mt-16">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-title text-ink mb-6">
                Step-by-Step Setup
              </h2>
              <ol className="space-y-4">
                {page.steps.map((step, idx) => (
                  <li
                    key={step.title}
                    className="rounded-2xl p-5 sm:p-6 satin-bento flex items-start gap-4"
                  >
                    <span className="w-8 h-8 rounded-full satin-secondary text-ink font-bold text-[13px] flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="text-[16px] sm:text-[17px] font-bold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-[14px] text-ink-secondary leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Deep-Dive Sections */}
          <div className="mt-14 sm:mt-16 space-y-6">
            {page.sections.map((section) => (
              <section key={section.heading} className="rounded-3xl p-7 sm:p-9 satin-bento space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-title text-ink">
                  {section.heading}
                </h2>
                <p className="text-[15px] text-ink-secondary leading-relaxed tracking-body">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          {/* Visible Q&A (Fully in DOM) */}
          <section className="mt-14 sm:mt-16">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-title text-ink mb-6">
              Common Questions
            </h2>
            <div className="space-y-4">
              {page.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl p-6 satin-bento space-y-2">
                  <h3 className="text-[16px] sm:text-[17px] font-bold text-ink">
                    {faq.question}
                  </h3>
                  <p className="text-[14.5px] text-ink-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Internal Links */}
          <section className="mt-14 sm:mt-16">
            <h2 className="text-xl sm:text-2xl font-bold tracking-title text-ink mb-5">
              Keep Exploring
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {page.related.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="rounded-2xl p-5 satin-bento-interactive flex flex-col justify-between gap-3 group"
                >
                  <div>
                    <div className="font-bold text-[15px] text-ink group-hover:text-accent-text transition-colors">
                      {rel.label}
                    </div>
                    <p className="mt-1 text-[13px] text-ink-secondary leading-snug">{rel.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-accent-text">
                    Read more <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
      <FinalCTA />
    </>
  );
}
