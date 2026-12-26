import React from 'react';
import Link from 'next/link';
import {
  FileText,
  Image as ImageIcon,
  MessageCircle,
  QrCode,
  Compass,
  Calculator,
  ArrowRight,
} from 'lucide-react';

const PILLARS = [
  {
    title: 'Text & Number Shortcuts',
    desc: 'Save any text or number you repeat—addresses, quick replies, bank IFSCs, or Aadhaar IDs. Type a keyword to paste in one tap.',
    icon: FileText,
    href: '/features/text-expander-android',
  },
  {
    title: 'Zero-Gallery Photo, PDF & Draw',
    desc: 'Insert saved photos, document scans, PDFs, or handwritten signatures and sketches directly into chat in one tap.',
    icon: ImageIcon,
    href: '/features/photo-and-pdf-keyboard',
  },
  {
    title: 'Cross-App Teleporting',
    desc: 'Jump directly into WhatsApp, Instagram, or Telegram chats from the typing bar, and auto-clean tracking tags from copied links.',
    icon: MessageCircle,
    href: '/features/cross-app-contact-teleport',
  },
  {
    title: 'Dynamic QR & Global Billing',
    desc: 'Type "bill 1500" to send itemized receipts, PayPal/Venmo/Cash App/Revolut/UPI links, and live payment QR images from your cart.',
    icon: QrCode,
    href: '/features/upi-qr-billing-keyboard',
  },
  {
    title: 'Spacebar Quick Wheel',
    desc: 'Hold spacebar for 260ms to open a radial dial overlay. Slide across shortcuts, contacts, Draw pad, and tools to launch.',
    icon: Compass,
    href: '/features',
  },
  {
    title: 'In-Keyboard Calculator & Math',
    desc: 'Compute totals, convert units, and split group bills inside any chat. Insert live results in one tap without switching apps.',
    icon: Calculator,
    href: '/features/in-keyboard-calculator',
  },
];

export function FeatureVault() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-canvas border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent-light border border-accent/20 text-accent-text text-[11px] font-semibold tracking-wider uppercase mb-3">
            <span>Features</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-title text-ink leading-tight">
            Built for Pure Speed.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-ink-secondary tracking-body">
            Essential tools engineered directly into your typing surface.
          </p>
        </div>

        {/* Feature Satin Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 text-left">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="rounded-3xl p-7 sm:p-8 satin-bento-interactive flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-5">
                  <div className="w-11 h-11 rounded-xl satin-secondary flex items-center justify-center text-ink">
                    <Icon size={20} className="stroke-[2]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-ink group-hover:text-accent-text transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-[14px] text-ink-secondary leading-relaxed tracking-body">
                      {pillar.desc}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-accent-text">
                  Learn more <ArrowRight size={13} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
