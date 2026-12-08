'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  FileText,
  Image as ImageIcon,
  MessageCircle,
  QrCode,
  Calculator,
  Compass,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

const SHORTCUT_DEMOS = [
  {
    id: 'text',
    label: 'Text & IDs',
    trigger: 'TaxID',
    icon: FileText,
    title: 'IDs, Bank & Addresses',
    desc: 'Paste reference numbers, bank IFSC, or office addresses with one tap. Never leave your conversation.',
    pillPreview: 'XXXX XXXX 4829',
    chatSnippet: 'Aarav: "Send your office ref & address ASAP" → Types "TaxID" → Taps "XXXX XXXX 4829" → Sent in 1.2s',
    screenshot: '/screenshots/demo/Adhar number V2.webp',
  },
  {
    id: 'image',
    label: 'Photos',
    trigger: 'CardImg',
    icon: ImageIcon,
    title: 'Zero-Gallery Photo Insertion',
    desc: 'Send business cards, passes, or certificates directly into your active chat. Zero gallery hunting.',
    pillPreview: 'Sample ID Card',
    chatSnippet: 'Aarav: "Send the pass photo too" → Types "CardImg" → Photo pill → Drops image into chat',
    screenshot: '/screenshots/demo/Pan Card photo V2.webp',
  },
  {
    id: 'contact',
    label: 'Teleport',
    trigger: 'Rohan',
    icon: MessageCircle,
    title: 'Cross-App Chat Jumping',
    desc: 'Teleport directly to Instagram DMs from WhatsApp with one tap. Zero home screen navigation.',
    pillPreview: 'Rohan (Instagram)',
    chatSnippet: 'Aarav: "Did Rohan confirm on Instagram?" → Types "Rohan" → 1 tap teleports straight to Instagram DM',
    screenshot: '/screenshots/demo/Nehal Contact(insta) V2.webp',
  },
  {
    id: 'billing',
    label: 'UPI QR',
    trigger: 'bill 1500',
    icon: QrCode,
    title: 'On-The-Fly QR Billing',
    desc: 'Generate a payment QR code with the exact amount ready. Scan to pay instantly with UPI apps.',
    pillPreview: 'BILL ₹1500 + UPI',
    chatSnippet: 'Aarav: "Send payment QR" → Types "bill 1500" → Drops payment QR image in chat',
    screenshot: '/screenshots/demo/so fast.webp',
  },
  {
    id: 'calculator',
    label: 'Calculator',
    trigger: '4800+1200/4',
    icon: Calculator,
    title: 'In-Chat Expense Splitting',
    desc: 'Calculate totals and splits directly inside the keyboard dock. Insert live results into chat with one tap.',
    pillPreview: 'Insert ₹5,100',
    chatSnippet: 'Aarav: "What’s each person’s split?" → Opens in-keyboard calculator → Live "= 5,100" → Taps insert',
    screenshot: '/screenshots/demo/Calculator.webp',
  },
  {
    id: 'wheel',
    label: 'Quick Wheel',
    trigger: 'Hold Space',
    icon: Compass,
    title: 'Radial Action Dial',
    desc: 'Hold spacebar for 200ms to open a 5-slot radial dial. Slide your thumb across tools and release to launch.',
    pillPreview: 'Radial Action Dial',
    chatSnippet: 'Holds spacebar → Radial arc fans across keyboard → Slide to select → Release to launch',
    screenshot: '/screenshots/demo/Quick wheel.webp',
  },
  {
    id: 'catalog',
    label: 'Catalog',
    trigger: 'Catalog Dock',
    icon: ShoppingBag,
    title: 'In-Keyboard Cart & Quick Billing',
    desc: 'Open a 3-column product grid inside your keyboard. Build orders and generate dynamic payment QRs in seconds.',
    pillPreview: '4 items | Total: ₹8,900',
    chatSnippet: 'Aarav: "Give me the total price" → Taps bag → Adds items → Total: ₹8,900 → 1-tap "QR Image"',
    screenshot: '/screenshots/demo/products.webp',
  },
];

export function InteractiveDemo() {
  const [activeTab, setActiveTab] = useState(0);
  const currentDemo = SHORTCUT_DEMOS[activeTab];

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
          <div className="p-1.5 rounded-full satin-surface inline-flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar">
            {SHORTCUT_DEMOS.map((demo, idx) => {
              const Icon = demo.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={demo.id}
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

        {/* Viewport Box (Satin Bento Two-Column Stage) */}
        <div className="mt-10 max-w-4xl mx-auto rounded-[32px] p-6 sm:p-10 satin-bento grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left: Narrative (7 cols) */}
          <div className="md:col-span-7 text-left space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-recessed border border-line text-[12px] font-semibold text-ink">
              <span className="text-ink-secondary font-normal">Shortcut:</span>
              <code className="text-accent-text font-mono font-bold">&quot;{currentDemo.trigger}&quot;</code>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold tracking-title text-ink">
              {currentDemo.title}
            </h3>
            <p className="text-[14px] sm:text-[15px] text-ink-secondary tracking-body leading-relaxed">
              {currentDemo.desc}
            </p>

            {/* Candidate Pill State */}
            <div className="space-y-1.5 pt-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Keyboard Pill:
              </div>
              <div className="flex flex-wrap items-center gap-2.5 p-3 rounded-2xl bg-surface-recessed border border-line text-[13px] text-ink font-semibold">
                <span className="text-[11px] font-mono text-ink-secondary">&quot;{currentDemo.trigger}&quot;</span>
                <span className="text-ink-muted">→</span>
                <span className="px-3 py-1 rounded-full satin-secondary text-ink font-mono text-[12px] flex items-center">
                  <span>{currentDemo.pillPreview}</span>
                </span>
              </div>
            </div>

            {/* Live Chat Snippet */}
            <div className="p-3.5 rounded-2xl bg-surface-recessed border border-line space-y-1">
              <div className="text-[10px] font-bold text-accent-text uppercase tracking-wider font-mono">
                Real Interaction:
              </div>
              <div className="text-[12px] sm:text-[13px] text-ink/90 font-medium leading-snug">
                {currentDemo.chatSnippet}
              </div>
            </div>
          </div>

          {/* Right: Device Mockup (5 cols) */}
          <div className="md:col-span-5 flex justify-center relative">
            <div className="absolute inset-6 bg-[#0A84FF]/12 blur-2xl rounded-full pointer-events-none" />
            <div className="relative w-full max-w-[270px] sm:max-w-[290px] aspect-[9/16] filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)] select-none">
              <Image
                src={currentDemo.screenshot}
                alt={currentDemo.title}
                fill
                priority
                sizes="(max-width: 768px) 270px, 290px"
                className="object-contain pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
