'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, Check, AlertCircle, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlatform?: 'ios' | 'android';
}

export function WaitlistModal({
  isOpen,
  onClose,
  defaultPlatform = 'ios',
}: WaitlistModalProps) {
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState<'ios' | 'android'>(defaultPlatform);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (defaultPlatform) {
      setPlatform(defaultPlatform);
    }
  }, [defaultPlatform]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), platform }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setSubmitted(true);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch {
        // Fallback if canvas is unavailable
      }
    } catch (err: any) {
      setError(err.message || 'Unable to join waitlist. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[390px] satin-bento rounded-3xl p-6 sm:p-7 shadow-modal text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full satin-secondary flex items-center justify-center text-ink-secondary hover:text-ink transition-colors"
          aria-label="Close modal"
        >
          <X size={16} />
        </button>

        {!submitted ? (
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
              Join the iOS Waitlist.
            </h3>
            <p className="mt-1.5 text-[14px] text-ink-secondary leading-relaxed">
              Keydex is live now on Android. Enter your email to get notified when Keydex launches on iPhone.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Email Input Field */}
              <div>
                <label className="block text-[12px] font-medium text-ink-secondary mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  autoFocus
                  className="w-full h-11 px-3.5 rounded-xl border border-line bg-surface-2 text-ink text-[14px] placeholder:text-ink-muted focus:outline-hidden focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                />
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#FF3B30]/10 dark:bg-[#FF453A]/15 text-[#FF3B30] dark:text-[#FF6961] text-[12px] font-medium border border-[#FF3B30]/20 dark:border-[#FF453A]/30">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Satin Primary Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-full satin-primary font-semibold text-[14px] transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Joining...</span>
                  </>
                ) : (
                  <span>Notify Me for iOS</span>
                )}
              </button>

              <p className="text-[12.5px] text-ink-secondary text-center">
                On Android?{' '}
                <a
                  href="https://play.google.com/store/apps/details?id=com.nehalnadaf.keydex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent hover:underline"
                >
                  Download on Google Play
                </a>
              </p>

              <p className="text-[11.5px] text-ink-muted text-center leading-relaxed pt-0.5">
                By joining, you consent to store your email (plus rate-limit metadata via Upstash Redis and Google Forms) solely for early-access invites. Request deletion anytime at{' '}
                <a href="mailto:nehalnadaff@gmail.com" className="text-ink-secondary underline hover:text-ink">
                  nehalnadaff@gmail.com
                </a>
                . See our{' '}
                <Link href="/privacy" className="text-ink-secondary underline hover:text-ink">
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
          </div>
        ) : (
          /* Success Confirmation State */
          <div className="py-5 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#34C759]/15 dark:bg-[#30D158]/16 border border-[#34C759]/30 dark:border-[#30D158]/30 text-[#248A3D] dark:text-[#30D158] mx-auto flex items-center justify-center">
              <Check size={22} className="stroke-[2.5]" />
            </div>

            <h3 className="text-xl font-bold tracking-tight text-ink">
              You’re on the list.
            </h3>

            <p className="text-[13.5px] text-ink-secondary max-w-xs mx-auto leading-relaxed">
              We’ve reserved your spot for{' '}
              <span className="font-semibold text-ink">
                {platform === 'ios' ? 'iOS' : 'Android'}
              </span>
              . We’ll send your launch invite to:
            </p>

            <div className="inline-block px-3.5 py-1.5 rounded-lg bg-surface-2 border border-line text-ink text-[13px] font-medium font-mono">
              {email}
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="w-full h-10 rounded-full satin-accent-pill text-[13px] font-semibold transition-all"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
