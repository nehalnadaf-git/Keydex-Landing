'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Layers,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Check,
} from 'lucide-react';
import { useLandingTheme } from './ThemeProvider';

interface ShowcaseSlide {
  id: string;
  title: string;
  tag: string;
  icon: React.ElementType;
  heading: string;
  desc: string;
  bulletPoints: string[];
  darkImg: string;
  lightImg: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'home',
    title: 'Shortcuts',
    tag: 'Home Dashboard',
    icon: Layers,
    heading: '2 Command Hubs & Instant Search',
    desc: 'Organize your text snippets, numbers, photos, PDFs, links, and contacts into clean hubs—ready directly inside your keyboard.',
    bulletPoints: [
      'Quick Contacts Hub: Direct triggers for WhatsApp, Telegram, and Instagram DMs',
      'Product Catalog Hub: Manage items, prices, and photos for instant checkout',
      'Smart Filters & Search: Find text, IDs, payment QRs, and PDFs in one tap',
    ],
    darkImg: '/screenshots/v2/dark/home-screen.webp',
    lightImg: '/screenshots/v2/light/home-screen.webp',
  },
  {
    id: 'add',
    title: 'Add Shortcut',
    tag: 'Template Gallery',
    icon: PlusCircle,
    heading: 'Create Shortcuts in Seconds',
    desc: 'Start from ready-made templates for IDs, UPI Payment QRs, Driving Licence, Bank Details, or build a custom hub.',
    bulletPoints: [
      'Dedicated Quick Contact and Product Catalog hubs',
      'One-tap templates for IDs, payment QRs, bank details, and vehicles',
      'Combine text, numbers, photos, PDFs, and links in one shortcut',
    ],
    darkImg: '/screenshots/v2/dark/add-shortcut-screen.webp',
    lightImg: '/screenshots/v2/light/add-shortcut-screen.webp',
  },
  {
    id: 'settings',
    title: 'Security',
    tag: '100% Secure & Private',
    icon: ShieldCheck,
    heading: 'Secure Keyboard. Zero Tracking.',
    desc: 'Keydex stores your saved text, numbers, and files securely on your phone—never uploaded to developer servers (network is used only for Play Billing verification).',
    bulletPoints: [
      'Hardware-backed Android Keystore AES-256 encryption at rest',
      'Optional password-protected encrypted backups & system clipboard masking',
      'Automatically pauses learning in password and incognito fields',
    ],
    darkImg: '/screenshots/v2/dark/settings-screen.webp',
    lightImg: '/screenshots/v2/light/settings-screen.webp',
  },
];

export function ScreenShowcase() {
  const { isDark, mounted } = useLandingTheme();
  const [activeTab, setActiveTab] = useState(0);

  const effectiveDark = mounted ? isDark : true;

  return (
    <section id="showcase" className="py-20 sm:py-32 bg-band border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[12px] font-semibold tracking-wider uppercase mb-3">
            <Sparkles size={13} />
            <span>Inside the App</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
            App Screens.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-secondary tracking-body">
            Explore every screen, exactly as it looks on your phone.
          </p>
        </div>

        {/* Single-Line Satin Screen Category Bar */}
        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="Keydex app screen showcase"
            className="p-1.5 rounded-full satin-surface inline-flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar"
          >
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const Icon = slide.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={slide.id}
                  id={`showcase-tab-${slide.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`showcase-panel-${slide.id}`}
                  onClick={() => setActiveTab(idx)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-semibold tracking-pill flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'satin-accent-pill'
                      : 'text-ink-secondary hover:text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon size={14} className={isActive ? 'opacity-100' : 'opacity-75'} />
                  <span>{slide.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feature Showcase Satin Bento Card — All tabs stay in SSR DOM */}
        <div className="rounded-[36px] p-6 sm:p-12 satin-bento">
          {SHOWCASE_SLIDES.map((slide, idx) => {
            const isActive = activeTab === idx;
            const slideImg = effectiveDark ? slide.darkImg : slide.lightImg;
            return (
              <div
                key={slide.id}
                id={`showcase-panel-${slide.id}`}
                role="tabpanel"
                aria-labelledby={`showcase-tab-${slide.id}`}
                hidden={!isActive}
                className={isActive ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center' : 'hidden'}
              >
                {/* Left: Narrative & Highlights (7 cols) */}
                <div className="lg:col-span-7 text-left space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-accent-light border border-accent/20 text-accent-text font-mono text-[11px] font-bold uppercase tracking-wider">
                    <span>{slide.tag}</span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-bold tracking-title text-ink leading-tight">
                    {slide.heading}
                  </h3>

                  <p className="text-base sm:text-lg text-ink-secondary tracking-body leading-relaxed">
                    {slide.desc}
                  </p>

                  {/* Bullet Points */}
                  <div className="space-y-3 pt-2">
                    {slide.bulletPoints.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-[#34C759]/15 dark:bg-[#30D158]/16 border border-[#34C759]/30 dark:border-[#30D158]/30 flex items-center justify-center text-[#248A3D] dark:text-[#30D158] shrink-0 mt-0.5">
                          <Check size={12} className="stroke-[3]" />
                        </div>
                        <span className="text-[14px] text-ink/90 font-medium leading-snug">{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-3 text-[12px] text-ink-muted font-medium">
                    <span>100% On-Device</span>
                    <span>·</span>
                    <span>Zero Keystroke Tracking</span>
                    <span>·</span>
                    <span>Zero App Switching</span>
                  </div>
                </div>

                {/* Right: Device Mockup */}
                <div className="lg:col-span-5 flex justify-center relative">
                  <div className="absolute inset-6 bg-[#0A84FF]/12 blur-2xl rounded-full pointer-events-none" />
                  <div className="relative w-full max-w-[280px] sm:max-w-[310px] aspect-[9/16] filter drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)] select-none">
                    <Image
                      src={slideImg}
                      alt={`Keydex ${slide.title} screen — ${slide.heading}`}
                      fill
                      sizes="(max-width: 1024px) 280px, 310px"
                      className="object-contain pointer-events-none"
                    />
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
