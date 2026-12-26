'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { useLandingTheme } from './ThemeProvider';

interface NavigationProps {
  onOpenWaitlist?: (platform?: 'ios' | 'android') => void;
}

export function Navigation({ onOpenWaitlist: _onOpenWaitlist }: NavigationProps) {
  void _onOpenWaitlist;
  const { isDark, toggleTheme, mounted } = useLandingTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const desktopMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close desktop popover on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        window.innerWidth >= 768 &&
        desktopMenuRef.current &&
        !desktopMenuRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const effectiveDark = mounted ? isDark : true;
  const badgeSrc = effectiveDark ? '/kd-badge-dark.webp' : '/kd-badge-light.webp';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 backdrop-blur-xl border-b border-line ${
          effectiveDark
            ? scrolled
              ? 'bg-black/90 py-3'
              : 'bg-black/75 py-3.5 sm:py-4'
            : scrolled
              ? 'bg-white/90 py-3 shadow-xs'
              : 'bg-white/75 py-3.5 sm:py-4'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-8 h-8 relative flex items-center justify-center">
              <Image
                src={badgeSrc}
                alt="Keydex Logo"
                width={32}
                height={32}
                className="object-contain"
                priority
              />
            </div>
            <span className="font-bold text-xl tracking-title text-ink">Keydex</span>
          </Link>

          {/* Center Desktop Links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7 text-[14px] font-medium tracking-body text-ink-secondary">
            <Link href="/features" className="hover:text-ink transition-colors">
              Features
            </Link>
            <Link href="/compare" className="hover:text-ink transition-colors">
              Compare
            </Link>
            <Link href="/guides" className="hover:text-ink transition-colors">
              Guides
            </Link>
            <Link href="/pricing" className="hover:text-ink transition-colors">
              Pricing
            </Link>
            <Link href="/privacy" className="hover:text-ink transition-colors">
              Privacy
            </Link>
          </nav>

          {/* Right Controls: Download CTA + Universal Home Hamburger */}
          <div className="flex items-center gap-2.5" ref={desktopMenuRef}>
            <a
              href="https://play.google.com/store/apps/details?id=com.nehalnadaf.keydex"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center px-5 py-2 rounded-full satin-accent-pill text-[13px] font-semibold tracking-pill transition-all transform active:scale-95"
            >
              Download
            </a>

            {/* Minimalist Hamburger Toggle (Desktop Popover + Mobile Drawer) */}
            <div className="relative">
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className={`p-2 rounded-full transition-all active:scale-90 ${
                  menuOpen
                    ? 'satin-surface text-ink'
                    : 'text-ink-secondary hover:text-ink hover:bg-black/[0.05] dark:hover:bg-white/[0.06]'
                }`}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={20} strokeWidth={2.2} /> : <Menu size={20} strokeWidth={2.2} />}
              </button>

              {/* Desktop Minimal Popover Menu */}
              {menuOpen && (
                <div className="hidden md:block absolute right-0 mt-3 w-64 rounded-2xl satin-bento p-2 shadow-modal z-50">
                  {/* Minimalistic Theme Switcher */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={effectiveDark}
                    aria-label="Toggle dark theme"
                    onClick={toggleTheme}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg satin-secondary flex items-center justify-center text-ink">
                        {effectiveDark ? <Moon size={14} /> : <Sun size={14} />}
                      </span>
                      <span className="text-[13.5px] font-medium text-ink tracking-tight">
                        Dark Theme
                      </span>
                    </div>

                    <span
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
                        effectiveDark ? 'satin-primary' : 'bg-[#D1D1D6]'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                          effectiveDark ? 'translate-x-[18px]' : 'translate-x-[2px]'
                        }`}
                      />
                    </span>
                  </button>

                  <div className="my-1.5 h-px bg-line" />

                  <div className="flex flex-col space-y-0.5">
                    <Link
                      href="/for"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-ink-secondary hover:text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors"
                    >
                      <span>Use Cases</span>
                      <ArrowUpRight size={13} className="opacity-60" />
                    </Link>
                    <Link
                      href="/#showcase"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-ink-secondary hover:text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors"
                    >
                      <span>App Screens</span>
                      <ArrowUpRight size={13} className="opacity-60" />
                    </Link>
                    <Link
                      href="/privacy"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-ink-secondary hover:text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors"
                    >
                      <span>Privacy Policy</span>
                      <ArrowUpRight size={13} className="opacity-60" />
                    </Link>
                    <Link
                      href="/terms"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-ink-secondary hover:text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-colors"
                    >
                      <span>Terms of Use</span>
                      <ArrowUpRight size={13} className="opacity-60" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu & Backdrop */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 top-[57px] bg-black/50 backdrop-blur-xs z-30 md:hidden"
            onClick={() => setMenuOpen(false)}
          />

          <div
            className={`fixed inset-x-0 top-[57px] z-40 backdrop-blur-2xl border-b border-line shadow-modal px-5 py-5 md:hidden ${
              effectiveDark ? 'bg-[#121214]/95' : 'bg-white/95'
            }`}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              <Link
                href="/features"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] font-semibold text-ink-secondary hover:text-ink px-3 py-2.5 rounded-xl transition-colors"
              >
                Features
              </Link>
              <Link
                href="/for"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] font-semibold text-ink-secondary hover:text-ink px-3 py-2.5 rounded-xl transition-colors"
              >
                Use Cases
              </Link>
              <Link
                href="/compare"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] font-semibold text-ink-secondary hover:text-ink px-3 py-2.5 rounded-xl transition-colors"
              >
                Compare
              </Link>
              <Link
                href="/guides"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] font-semibold text-ink-secondary hover:text-ink px-3 py-2.5 rounded-xl transition-colors"
              >
                Guides
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] font-semibold text-ink-secondary hover:text-ink px-3 py-2.5 rounded-xl transition-colors"
              >
                Pricing
              </Link>
              <Link
                href="/privacy"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] font-semibold text-ink-secondary hover:text-ink px-3 py-2.5 rounded-xl transition-colors"
              >
                Privacy
              </Link>
            </nav>

            {/* Minimalistic Dark Theme Switcher Inside Mobile Hamburger */}
            <div className="pt-3 mt-3 border-t border-line">
              <button
                type="button"
                role="switch"
                aria-checked={effectiveDark}
                aria-label="Toggle dark theme"
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-colors text-left"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg satin-secondary flex items-center justify-center text-ink">
                    {effectiveDark ? <Moon size={14} /> : <Sun size={14} />}
                  </span>
                  <span className="text-[14px] font-medium text-ink">Dark Theme</span>
                </div>

                <span
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
                    effectiveDark ? 'satin-primary' : 'bg-[#D1D1D6]'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                      effectiveDark ? 'translate-x-[18px]' : 'translate-x-[2px]'
                    }`}
                  />
                </span>
              </button>
            </div>

            {/* Mobile Download CTA */}
            <div className="pt-3 mt-2 border-t border-line">
              <a
                href="https://play.google.com/store/apps/details?id=com.nehalnadaf.keydex"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="w-full py-3 rounded-full satin-primary text-[14px] font-semibold tracking-pill transition-all transform active:scale-98 flex items-center justify-center gap-2"
              >
                <span>Download on Google Play</span>
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
