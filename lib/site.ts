import type { Metadata } from 'next';

export const SITE_URL = 'https://getkeydex.app';
export const SITE_NAME = 'Keydex';
export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.nehalnadaf.keydex';
export const FOUNDER_NAME = 'Nehal Nadaf';
export const FOUNDER_X_URL = 'https://x.com/NadafNehal';
export const FOUNDER_IG_URL = 'https://instagram.com/nehalnadaxf';
export const SUPPORT_EMAIL = 'nehalnadaff@gmail.com';
export const LAST_VERIFIED_DATE = '2026-12-26';
export const LAST_VERIFIED_LABEL = 'December 26, 2026';

export const DEFAULT_OG_IMAGE = {
  url: '/og-dark.jpg',
  width: 1200,
  height: 630,
  alt: 'Keydex — Private offline shortcut keyboard for Android',
  type: 'image/jpeg',
};

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  ogImage?: string;
  ogAlt?: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  modifiedTime,
  ogImage = DEFAULT_OG_IMAGE.url,
  ogAlt = DEFAULT_OG_IMAGE.alt,
  keywords,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = normalizedPath === '/' ? SITE_URL : `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: normalizedPath,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_US',
      type,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogAlt,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
