'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  FileText,
  Image as ImageIcon,
  MessageCircle,
  PenTool,
  Calculator,
  Compass,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useLandingTheme } from './ThemeProvider';

const SHORTCUT_DEMOS = [
  {
    id: 'text',
    label: 'Text & IDs',
    trigger: 'Addr',
    icon: FileText,
    title: 'Addresses, IDs & Bank Details',
    desc: 'Paste full addresses, ID numbers, or bank IFSC with one tap. Never leave your conversation.',
    pillPreview: 'Mantur Road...',
    chatSnippet: 'Aarav: "Send your full address ASAP" → Types "Addr" → Taps "Mantur Road..." → Sent in 1.2s',
    darkImg: '/screenshots/v2/dark/text-shortcut.webp',
    lightImg: '/screenshots/v2/light/text-shortcut.webp',
  },
  {
    id: 'image',
    label: 'Photos',
    trigger: 'Me',
    icon: ImageIcon,
    title: 'Zero-Gallery Photo Insertion',
    desc: 'Send personal photos, ID cards, or passes directly into your active chat. Zero gallery hunting.',
    pillPreview: 'My Photo',
    chatSnippet: 'Aarav: "Send your photo too" → Types "Me" → Photo pill → Drops image straight into chat',
    darkImg: '/screenshots/v2/dark/my-photo.webp',
    lightImg: '/screenshots/v2/light/my-photo.webp',
  },
  {
    id: 'contact',
    label: 'Teleport',
    trigger: 'Nehal',
    icon: MessageCircle,
    title: 'Cross-App Chat Jumping',
    desc: 'Teleport directly to Instagram DMs from WhatsApp with one tap. Zero home screen navigation.',
    pillPreview: '@ Nehal',
    chatSnippet: 'Aarav: "Did Nehal confirm on Instagram?" → Types "Nehal" → 1 tap teleports straight to Instagram DM',
    darkImg: '/screenshots/v2/dark/insta-quick.webp',
    lightImg: '/screenshots/v2/light/insta-quick.webp',
  },
  {
    id: 'draw',
    label: 'Draw & Sign',
    trigger: 'Draw Pad',
    icon: PenTool,
    title: 'In-Keyboard Sketch & Signature',
    desc: 'Handwrite notes, draw quick diagrams, or sign documents directly above your keyboard and send as an image.',
    pillPreview: 'Undo · Clear · Send',
    chatSnippet: 'Opens Draw Pad from keyboard toolbar → Sketches "Hello" → Taps "Send" straight into WhatsApp',
    darkImg: '/screenshots/v2/dark/draw-sign.webp',
    lightImg: '/screenshots/v2/light/draw-sign.webp',
  },
  {
    id: 'calculator',
    label: 'Calculator',
    trigger: '2+2',
    icon: Calculator,
    title: 'In-Chat Math & Expense Splitting',
    desc: 'Calculate totals and splits directly inside the keyboard dock. Insert live results into chat with one tap.',
    pillPreview: '↳ 4  ·  ₹4  ·  2+2 = 4',
    chatSnippet: 'Opens in-keyboard calculator → Computes "2 + 2 = 4" → 1-tap insert as number, currency, or equation',
    darkImg: '/screenshots/v2/dark/calculator.webp',
    lightImg: '/screenshots/v2/light/calculator.webp',
  },
  {
    id: 'wheel',
    label: 'Quick Wheel',
    trigger: 'Hold Space',
    icon: Compass,
    title: 'Radial Action Dial',
    desc: 'Hold spacebar for 260ms to open a 5-slot radial dial. Slide your thumb across tools and release to launch.',
    pillPreview: 'Radial Action Dial',
    chatSnippet: 'Holds spacebar → Radial arc fans across keyboard → Slide to select → Release to launch',
    darkImg: '/screenshots/v2/dark/quick-wheel.webp',
    lightImg: '/screenshots/v2/light/quick-wheel.webp',
  },
  {
    id: 'catalog',
    label: 'Catalog',
    trigger: 'Catalog Dock',
    icon: ShoppingBag,
    title: 'In-Keyboard Cart & Bill +UPI',
    desc: 'Open a 3-column product grid inside your keyboard. Build orders and send itemized bills or UPI QR codes in seconds.',
    pillPreview: '6 items • ₹15,700',
    chatSnippet: 'Aarav: "Give me the total bill" → Taps bag → Picks 6 items (₹15,700) → 1-tap "Bill +UPI"',
    darkImg: '/screenshots/v2/dark/product-catalog.webp',
    lightImg: '/screenshots/v2/light/product-catalog.webp',
  },
];

export function InteractiveDemo() {
  const { isDark, mounted } = useLandingTheme();
  const [activeTab, setActiveTab] = useState(0);
  const effectiveDark = mounted ? isDark : true;

  return (
    <section id="demo" className="py-20 sm:py-32 bg-canvas border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[12px] font-semibold tracking-wider uppercase mb-3">
            <Sparkles size={13} />
            <span>Interactive Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
            Try It in Action.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-secondary tracking-body">
            Select a feature to see how Keydex eliminates app switching.
          </p>
        </div>

        {/* Single-Line Satin Segmented Filter Bar */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Keydex interactive feature demos"
            className="p-1.5 rounded-full satin-surface inline-flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar"
          >
            {SHORTCUT_DEMOS.map((demo, idx) => {
              const Icon = demo.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={demo.id}
                  id={`demo-tab-${demo.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`demo-panel-${demo.id}`}
                  onClick={() => setActiveTab(idx)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-semibold tracking-pill flex items-center gap-1.5 transition-all ${
                    isActive
                      ? 'satin-accent-pill'
                      : 'text-ink-secondary hover:text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon size={14} className={isActive ? 'opacity-100' : 'opacity-75'} />
                  <span>{demo.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Viewport Box — All tabpanels stay in SSR DOM for full crawlability */}
        <div className="mt-10 max-w-4xl mx-auto rounded-[32px] p-6 sm:p-10 satin-bento">
          {SHORTCUT_DEMOS.map((demo, idx) => {
            const isActive = activeTab === idx;
            return (
              <div
                key={demo.id}
                id={`demo-panel-${demo.id}`}
                role="tabpanel"
                aria-labelledby={`demo-tab-${demo.id}`}
                hidden={!isActive}
                className={isActive ? 'grid grid-cols-1 md:grid-cols-12 gap-8 items-center' : 'hidden'}
              >
                {/* Left: Narrative (7 cols) */}
                <div className="md:col-span-7 text-left space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-recessed border border-line text-[12px] font-semibold text-ink">
                    <span className="text-ink-secondary font-normal">Shortcut:</span>
                    <code className="text-accent-text font-mono font-bold">&quot;{demo.trigger}&quot;</code>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-title text-ink">
                    {demo.title}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] text-ink-secondary tracking-body leading-relaxed">
                    {demo.desc}
                  </p>

                  {/* Candidate Pill State */}
                  <div className="space-y-1.5 pt-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Keyboard Pill:
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 p-3 rounded-2xl bg-surface-recessed border border-line text-[13px] text-ink font-semibold">
                      <span className="text-[11px] font-mono text-ink-secondary">&quot;{demo.trigger}&quot;</span>
                      <span className="text-ink-muted">→</span>
                      <span className="px-3 py-1 rounded-full satin-secondary text-ink font-mono text-[12px] flex items-center">
                        <span>{demo.pillPreview}</span>
                      </span>
                    </div>
                  </div>

                  {/* Live Chat Snippet */}
                  <div className="p-3.5 rounded-2xl bg-surface-recessed border border-line space-y-1">
                    <div className="text-[10px] font-bold text-accent-text uppercase tracking-wider font-mono">
                      Real Interaction:
                    </div>
                    <div className="text-[12px] sm:text-[13px] text-ink/90 font-medium leading-snug">
                      {demo.chatSnippet}
                    </div>
                  </div>
                </div>

                {/* Right: Device Mockup (5 cols) */}
                <div className="md:col-span-5 flex justify-center relative">
                  <div className="absolute inset-6 bg-[#0A84FF]/12 blur-2xl rounded-full pointer-events-none" />
                  <div className="relative w-full max-w-[270px] sm:max-w-[290px] aspect-[9/16] filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)] select-none">
                    <Image
                      src={effectiveDark ? demo.darkImg : demo.lightImg}
                      alt={demo.title}
                      fill
                      sizes="(max-width: 768px) 270px, 290px"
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
