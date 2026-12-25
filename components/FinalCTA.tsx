'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLandingTheme } from './ThemeProvider';

interface FinalCTAProps {
  onOpenWaitlist: (platform?: 'ios' | 'android') => void;
}

export function FinalCTA({ onOpenWaitlist }: FinalCTAProps) {
  const { isDark, mounted } = useLandingTheme();
  const effectiveDark = mounted ? isDark : true;

  return (
    <footer className="pt-20 pb-12 bg-canvas border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Call to Action Card (Theme-Aware Satin Flagship Card) */}
        <div
          className={`rounded-3xl p-8 sm:p-14 text-center relative overflow-hidden mb-16 border transition-colors ${
            effectiveDark
              ? 'text-white border-[#0A84FF]/30'
              : 'text-ink border-black/[0.08] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.08)]'
          }`}
          style={
            effectiveDark
              ? {
                  backgroundColor: '#0C1018',
                  backgroundImage:
                    'radial-gradient(65% 80% at 95% 100%, rgba(24, 79, 245, 0.36) 0%, rgba(10, 132, 255, 0.16) 45%, rgba(12, 16, 24, 0) 100%), radial-gradient(50% 50% at 5% 0%, rgba(118, 188, 255, 0.11) 0%, rgba(12, 16, 24, 0) 100%)',
                }
              : {
                  backgroundColor: '#FFFFFF',
                  backgroundImage:
                    'radial-gradient(65% 80% at 95% 100%, rgba(0, 122, 255, 0.14) 0%, rgba(90, 200, 250, 0.08) 45%, rgba(255, 255, 255, 0) 100%), radial-gradient(50% 50% at 5% 0%, rgba(0, 122, 255, 0.07) 0%, rgba(255, 255, 255, 0) 100%)',
                }
          }
        >
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <div className="w-[92px] h-[92px] sm:w-[108px] sm:h-[108px] relative mx-auto mb-4">
              <Image
                src={effectiveDark ? '/keyboard-mark-dark.webp' : '/keyboard-mark-light.webp'}
                alt="Keydex"
                fill
                className="object-contain"
              />
            </div>
            <h2
              className={`text-3xl sm:text-5xl font-bold tracking-hero leading-tight ${
                effectiveDark ? 'text-white' : 'text-ink'
              }`}
            >
              Never Switch <br /> Apps Again.
            </h2>
            <p
              className={`text-base sm:text-lg tracking-body ${
                effectiveDark ? 'text-[#AEAEB2]' : 'text-ink-secondary'
              }`}
            >
              Now live on Google Play for Android. Join the waitlist for iOS.
            </p>

            {/* Install Badges */}
            <div className="pt-4 flex flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-[350px] mx-auto">
              <button
                onClick={() => onOpenWaitlist('ios')}
                className="flex-1 h-[48px] min-w-[146px] px-3.5 sm:px-4 rounded-xl satin-surface font-semibold text-[12.5px] sm:text-[13.5px] transition-all transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  width={20}
                  height={20}
                  aria-hidden="true"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.64 1.35-.56.64-.99 1.7-0.86 2.72.99.08 2-.48 2.58-1.22z" />
                </svg>
                <span className="whitespace-nowrap">iOS Waitlist</span>
              </button>

              <a
                href="https://play.google.com/store/apps/details?id=com.nehalnadaf.keydex"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-[48px] min-w-[146px] px-3.5 sm:px-4 rounded-xl satin-accent-pill font-semibold text-[12.5px] sm:text-[13.5px] transition-all transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5 shrink-0"
                  viewBox="0 0 24 24"
                  width={20}
                  height={20}
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M3.609 1.814L13.792 12 3.61 22.186a2.054 2.054 0 0 1-.36-.936V2.75c0-.348.125-.668.359-.936z"
                  />
                  <path
                    fill="#34A853"
                    d="M17.16 8.632l-3.368 3.368L3.61 1.814A1.97 1.97 0 0 1 4.796 1.5c.629 0 1.222.25 1.664.695l10.7 6.437z"
                  />
                  <path
                    fill="#EA4335"
                    d="M17.16 15.368L6.46 21.805a2.015 2.015 0 0 1-1.664.695 1.97 1.97 0 0 1-1.186-.314l10.182-10.186 3.368 3.368z"
                  />
                  <path
                    fill="#FBBC04"
                    d="M21.285 10.771c.715.422.715 1.109 0 1.531l-4.125 2.477-3.368-3.368 3.368-3.368 4.125 2.728z"
                  />
                </svg>
                <span>Google Play</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-line text-[13px] text-ink-secondary">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 relative flex items-center justify-center">
              <Image
                src={effectiveDark ? '/kd-badge-dark.webp' : '/kd-badge-light.webp'}
                alt="Keydex"
                fill
                className="object-contain"
              />
            </div>
            <span className="font-semibold text-ink">Keydex</span>
            <span className="text-ink-muted">·</span>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 font-medium">
            <Link href="/#how-it-works" className="hover:text-ink transition-colors">
              How It Works
            </Link>
            <Link href="/#features" className="hover:text-ink transition-colors">
              Features
            </Link>
            <Link href="/#showcase" className="hover:text-ink transition-colors">
              Screens
            </Link>
            <Link href="/privacy" className="hover:text-ink transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-ink transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
