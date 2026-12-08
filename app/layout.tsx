import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const inter = localFont({
  src: [
    { path: './fonts/Inter_400Regular.ttf', weight: '400', style: 'normal' },
    { path: './fonts/Inter_500Medium.ttf', weight: '500', style: 'normal' },
    { path: './fonts/Inter_600SemiBold.ttf', weight: '600', style: 'normal' },
    { path: './fonts/Inter_700Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Keydex: Keyboard, Shortcuts — Never Switch Apps Again',
  description:
    'Keydex is a private, local-first shortcut keyboard designed for speed. Instant shortcuts for text, saved snippets, photos, PDFs, contacts, and billing directly where you type.',
  metadataBase: new URL('https://keydex-landing.vercel.app'),
  applicationName: 'Keydex',
  authors: [{ name: 'Nehal Nadaf', url: 'https://keydex-landing.vercel.app' }],
  keywords: [
    'Keydex',
    'shortcuts keyboard',
    'offline keyboard',
    'text expander',
    'photo shortcuts',
    'pdf keyboard',
    'private keyboard',
    'instant billing',
    'upi keyboard',
  ],
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Keydex',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/icons/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Keydex: Keyboard, Shortcuts — Never Switch Apps Again',
    description: 'Instant shortcuts for text, photos, PDFs, contacts, and billing directly where you type. Local-first privacy, zero keystroke tracking.',
    url: 'https://keydex-landing.vercel.app',
    siteName: 'Keydex',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Keydex — never switch apps again',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Keydex: Keyboard, Shortcuts — Never Switch Apps Again',
    description: 'Instant shortcuts for text, photos, PDFs, contacts, and billing directly where you type. Local-first privacy, zero keystroke tracking.',
    images: ['/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`bg-[#F8FAFC] ${inter.variable}`} suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
      </head>
      <body className="min-h-screen text-shark antialiased selection:bg-accent/20 selection:text-accent font-sans">
        {children}
      </body>
    </html>
  );
}
