import React from 'react';
import {
  SITE_URL,
  SITE_NAME,
  PLAY_STORE_URL,
  FOUNDER_NAME,
  FOUNDER_X_URL,
  FOUNDER_IG_URL,
  LAST_VERIFIED_DATE,
} from '@/lib/site';

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function GlobalEntitySchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icons/android-chrome-512x512.png`,
          width: 512,
          height: 512,
        },
        founder: { '@id': `${SITE_URL}/#founder` },
        sameAs: [PLAY_STORE_URL, FOUNDER_X_URL, FOUNDER_IG_URL],
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#founder`,
        name: FOUNDER_NAME,
        jobTitle: 'Founder',
        url: SITE_URL,
        worksFor: { '@id': `${SITE_URL}/#organization` },
        sameAs: [FOUNDER_X_URL, FOUNDER_IG_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#app`,
        name: 'Keydex: Keyboard, Shortcuts',
        alternateName: 'Keydex Keyboard',
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'Mobile Keyboard & Text Expander',
        operatingSystem: 'Android',
        url: SITE_URL,
        installUrl: PLAY_STORE_URL,
        downloadUrl: PLAY_STORE_URL,
        image: `${SITE_URL}/og-dark.jpg`,
        description:
          'Private, local-first shortcut keyboard for Android with text, number, photo, PDF, and signature shortcuts, cross-app contact teleporting, dynamic UPI QR and global payment billing, product catalog, and an in-keyboard calculator.',
        publisher: { '@id': `${SITE_URL}/#organization` },
        dateModified: LAST_VERIFIED_DATE,
        featureList: [
          'Text and number shortcuts with word-boundary previews',
          'Zero-gallery photo, PDF (offline Page-1 preview), and Draw & Signature insertion',
          'Cross-app contact teleporting for WhatsApp, Instagram, and Telegram',
          'Dynamic UPI QR code generation, itemized billing receipts, and split engine',
          'Multi-rail payment links for UPI, PayPal, Venmo, Cash App, Revolut, and custom URLs across 10 currencies',
          'In-keyboard product catalog and cart',
          'Spacebar Quick Wheel 5-slot radial action dial',
          '5-row BigDecimal in-keyboard calculator plus inline math, unit, tip, age, and days tools',
          'Local-first AES-256-GCM encrypted storage with zero keystroke tracking and no Accessibility permission',
          'Hinglish-safe typing with auto-correction OFF by default',
        ],
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          description:
            'Free plan includes full typing, swipe-to-type, clipboard manager, OTP detection, link cleaner, emoji picker, and 2 saved shortcuts. Optional Keydex Pro unlocks unlimited shortcuts and advanced tools via localized Google Play pricing.',
          url: `${SITE_URL}/pricing`,
        },
      },
    ],
  };

  return <JsonLd data={schema} />;
}

export interface BreadcrumbEntry {
  name: string;
  url: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbEntry[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_URL}${item.url}`,
    })),
  };

  return <JsonLd data={schema} />;
}

export function ArticleSchema({
  headline,
  description,
  path,
  image,
  datePublished = LAST_VERIFIED_DATE,
  dateModified = LAST_VERIFIED_DATE,
}: {
  headline: string;
  description: string;
  path: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const url = `${SITE_URL}${path}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    mainEntityOfPage: url,
    url,
    image: image ? `${SITE_URL}${image}` : `${SITE_URL}/og-dark.jpg`,
    datePublished,
    dateModified,
    author: { '@id': `${SITE_URL}/#founder` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return <JsonLd data={schema} />;
}
