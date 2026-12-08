'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Smartphone,
  Layers,
  ShoppingBag,
  Calculator,
  Compass,
  Clipboard,
  ShieldCheck,
  Sun,
  Moon,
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
    darkImg: '/screenshots/dark/Home Screen.webp',
    lightImg: '/screenshots/light/Home Screen.webp',
  },
  {
    id: 'keyboard',
    title: 'Keyboard',
    tag: 'Typing Surface',
    icon: Smartphone,
    heading: 'A Keyboard You Actually Enjoy Typing On',
    desc: 'Clean flat keycaps, Glide Swipe-to-Type, tactile haptics, and optional click sounds—designed so every keystroke feels effortless.',
    bulletPoints: [
      'Swipe-to-Type & Quick Digits: Smooth glide typing plus long-press 1–0 keys or optional Number Row',
      'Instant Suggestion Bar showing real values, photo & PDF page-1 previews',
      'Spacebar Trackpad & Draw Pad: Glide your cursor or sketch signatures straight into chat',
    ],
    darkImg: '/screenshots/dark/Keyboard.webp',
    lightImg: '/screenshots/light/keyboard.webp',
  },
  {
    id: 'wheel',
    title: 'Quick Wheel',
    tag: 'Radial Gesture',
    icon: Compass,
    heading: 'The Spacebar Radial Dial',
    desc: 'Hold the spacebar to open a quick radial shortcut wheel. Slide your thumb to select and release to send instantly.',
    bulletPoints: [
      'Visual circular previews for photos and identity cards',
      'Slide-to-choose, release-to-send without lifting your thumb',
      'Dedicated center hub to cancel gestures anytime',
    ],
    darkImg: '/screenshots/demo/Quick wheel.webp',
    lightImg: '/screenshots/demo/Quick wheel.webp',
  },
  {
    id: 'products',
    title: 'Catalog',
    tag: 'In-Keyboard Commerce',
    icon: ShoppingBag,
    heading: 'Itemized Cart & Instant Invoicing',
    desc: 'Tap the catalog icon to open your product list. Pick items, view totals, and send custom payment QR codes in seconds.',
    bulletPoints: [
      'Clean product list with instant item counters',
      'One-tap bill and QR image generation',
      'Instant custom payment QRs with exact bill amounts included',
    ],
    darkImg: '/screenshots/dark/Product screen.webp',
    lightImg: '/screenshots/light/Product.webp',
  },
  {
    id: 'calc',
    title: 'Calculator',
    tag: 'Math & Splitting',
    icon: Calculator,
    heading: 'Zero App-Switching Arithmetic',
    desc: 'Solve math and split bills right above your keyboard. See live answers and tap once to insert them directly into chat.',
    bulletPoints: [
      'Live equation results without leaving your conversation',
      '1-Tap Insertion: Insert plain number, currency, or full equation',
      'Split group dinners and expenses in one touch',
    ],
    darkImg: '/screenshots/dark/Calculator.webp',
    lightImg: '/screenshots/light/Calculator.webp',
  },
  {
    id: 'clipboard',
    title: 'Clipboard',
    tag: 'Universal History',
    icon: Clipboard,
    heading: 'Recent & Pinned Clipboard',
    desc: 'Access your recent copied items, pin important snippets, and tap smart chips to paste verification codes in one touch.',
    bulletPoints: [
      'Dedicated Recent and Pinned tabs for fast lookup',
      'One-tap pin to save critical addresses or links permanently',
      'Smart code recognition chips for instant OTP pasting',
    ],
    darkImg: '/screenshots/dark/Clipboard.webp',
    lightImg: '/screenshots/light/Clipboard.webp',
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
    darkImg: '/screenshots/dark/Settings screen.webp',
    lightImg: '/screenshots/light/Settings screen.webp',
  },
];

export function ScreenShowcase() {
  const { theme, mounted } = useLandingTheme();
  const [activeTab, setActiveTab] = useState(0);
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    if (mounted) {
      setThemeMode(theme);
    }
  }, [theme, mounted]);

  const currentSlide = SHOWCASE_SLIDES[activeTab];
  const activeImage = themeMode === 'dark' ? currentSlide.darkImg : currentSlide.lightImg;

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
            Crafted to Perfection.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-secondary tracking-body">
            Explore every screen, exactly as it looks on your phone.
          </p>

          {/* Interactive App Theme Preview Switcher */}
          <div className="mt-6 inline-flex items-center p-1 rounded-full satin-surface">
            <button
              onClick={() => setThemeMode('dark')}
              className={`px-4 py-1.5 rounded-full text-[12px] font-semibold tracking-pill flex items-center gap-1.5 transition-all ${
                themeMode === 'dark'
                  ? 'satin-accent-pill'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <Moon size={13} />
              <span>Dark Theme</span>
            </button>
            <button
              onClick={() => setThemeMode('light')}
              className={`px-4 py-1.5 rounded-full text-[12px] font-semibold tracking-pill flex items-center gap-1.5 transition-all ${
                themeMode === 'light'
                  ? 'satin-primary'
                  : 'text-ink-secondary hover:text-ink'
              }`}
            >
              <Sun size={13} />
              <span>Light Theme</span>
            </button>
          </div>
        </div>

        {/* Single-Line Satin Screen Category Bar */}
        <div className="flex justify-center mb-10">
          <div className="p-1.5 rounded-full satin-surface inline-flex items-center gap-1 max-w-full overflow-x-auto no-scrollbar">
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const Icon = slide.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={slide.id}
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

        {/* Feature Showcase Satin Bento Card */}
        <div className="rounded-[36px] p-6 sm:p-12 satin-bento grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Narrative & Highlights (7 cols) */}
          <div className="lg:col-span-7 text-left space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-accent-light border border-accent/20 text-accent-text font-mono text-[11px] font-bold uppercase tracking-wider">
              <span>{currentSlide.tag}</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-bold tracking-title text-ink leading-tight">
              {currentSlide.heading}
            </h3>

            <p className="text-base sm:text-lg text-ink-secondary tracking-body leading-relaxed">
              {currentSlide.desc}
            </p>

            {/* Bullet Points */}
            <div className="space-y-3 pt-2">
              {currentSlide.bulletPoints.map((point, pIdx) => (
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
                src={activeImage}
                alt={currentSlide.title}
                fill
                priority
                sizes="(max-width: 1024px) 280px, 310px"
                className="object-contain pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
