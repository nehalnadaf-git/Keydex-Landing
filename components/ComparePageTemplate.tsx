import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Scale } from 'lucide-react';
import { Navigation } from './Navigation';
import { FinalCTA } from './FinalCTA';
import { Breadcrumbs } from './Breadcrumbs';
import { ArticleSchema } from './JsonLd';
import { WaitlistButton } from './WaitlistButton';
import { PLAY_STORE_URL } from '@/lib/site';
import type { CompetitorComparison } from '@/data/competitors';

export function ComparePageTemplate({ data }: { data: CompetitorComparison }) {
  const path = `/compare/${data.slug}`;
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Compare', href: '/compare' },
    { label: `Keydex vs ${data.shortName}`, href: path },
  ];

  return (
    <>
      <ArticleSchema headline={data.h1} description={data.metaDescription} path={path} />
      <Navigation />
      <main className="min-h-screen bg-canvas text-ink pt-28 sm:pt-32">
        <article className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
          <Breadcrumbs items={breadcrumbs} />

          <div className="space-y-5 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[11px] font-semibold uppercase tracking-wider">
              <Scale size={13} />
              <span>{data.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-[1.1]">
              {data.h1}
            </h1>

            <div className="rounded-2xl p-5 sm:p-6 satin-bento-accent">
              <p className="text-[11px] font-bold uppercase tracking-wider text-accent-text mb-1.5">
                TL;DR Summary
              </p>
              <p className="text-[15px] sm:text-[16px] text-ink leading-relaxed">{data.tldr}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full satin-primary text-[14px] font-semibold tracking-pill"
              >
                Try Keydex on Google Play
              </a>
              <WaitlistButton
                platform="ios"
                className="inline-flex items-center justify-center px-5 py-3 rounded-full satin-surface text-[14px] font-semibold tracking-pill"
              >
                Join iOS Waitlist
              </WaitlistButton>
            </div>
          </div>

          {/* Side-by-Side Comparison Table */}
          <section className="mt-14">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-title text-ink mb-2">
              At-a-Glance Comparison
            </h2>
            <p className="text-[13.5px] text-ink-secondary mb-6">
              Public feature claims verified as of {data.verifiedDate}.
            </p>
            <div className="rounded-3xl satin-bento overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-line bg-surface-recessed">
                      <th className="py-4 px-5 text-[12px] font-bold uppercase tracking-wider text-ink-secondary w-[30%]">
                        Feature
                      </th>
                      <th className="py-4 px-5 text-[13px] font-bold text-accent-text w-[35%]">
                        Keydex
                      </th>
                      <th className="py-4 px-5 text-[13px] font-semibold text-ink w-[35%]">
                        {data.competitorName}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line text-[13.5px]">
                    {data.rows.map((row) => (
                      <tr key={row.feature} className="align-top">
                        <td className="py-3.5 px-5 font-semibold text-ink">{row.feature}</td>
                        <td className="py-3.5 px-5 font-medium text-ink bg-accent-light/40">
                          {row.keydex}
                        </td>
                        <td className="py-3.5 px-5 text-ink-secondary">{row.competitor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Detailed Narrative */}
          <div className="mt-12 space-y-6">
            {data.sections.map((section) => (
              <section key={section.heading} className="rounded-3xl p-7 sm:p-8 satin-bento space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold tracking-title text-ink">
                  {section.heading}
                </h2>
                <p className="text-[15px] text-ink-secondary leading-relaxed">{section.body}</p>
              </section>
            ))}
          </div>

          {/* Honest Fit Cards */}
          <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl p-7 satin-bento-accent space-y-4">
              <h2 className="text-xl font-bold text-ink">Choose Keydex if…</h2>
              <ul className="space-y-3 text-[14px] text-ink">
                {data.bestForKeydex.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full satin-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={11} className="stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl p-7 satin-bento space-y-4">
              <h2 className="text-xl font-bold text-ink">Choose {data.shortName} if…</h2>
              <ul className="space-y-3 text-[14px] text-ink-secondary">
                {data.bestForCompetitor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full satin-secondary text-ink flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={11} className="stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Visible Q&A */}
          <section className="mt-12">
            <h2 className="text-2xl font-bold tracking-title text-ink mb-5">FAQs</h2>
            <div className="space-y-4">
              {data.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl p-6 satin-bento space-y-2">
                  <h3 className="text-[16px] font-bold text-ink">{faq.question}</h3>
                  <p className="text-[14.5px] text-ink-secondary leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Sources / Evidence Discipline */}
          <section className="mt-12 rounded-2xl p-5 bg-surface-recessed border border-line text-[12.5px] text-ink-secondary space-y-1.5">
            <div className="font-bold text-ink uppercase tracking-wider text-[11px]">
              Verification Sources
            </div>
            {data.sources.map((src) => (
              <p key={src.label}>
                <strong className="text-ink">{src.label}:</strong> {src.note}
              </p>
            ))}
          </section>

          {/* Related */}
          <section className="mt-12">
            <h2 className="text-xl font-bold text-ink mb-5">Related Pages</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {data.relatedLinks.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="rounded-2xl p-5 satin-bento-interactive flex flex-col justify-between gap-3 group"
                >
                  <div>
                    <div className="font-bold text-[15px] text-ink group-hover:text-accent-text transition-colors">
                      {rel.label}
                    </div>
                    <p className="mt-1 text-[13px] text-ink-secondary">{rel.desc}</p>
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
