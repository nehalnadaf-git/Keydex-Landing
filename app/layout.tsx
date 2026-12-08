import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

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

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('keydex-theme');var r=document.documentElement;if(t==='light'){r.classList.remove('dark');r.classList.add('light');r.style.colorScheme='light';}else{r.classList.remove('light');r.classList.add('dark');r.style.colorScheme='dark';}}catch(e){}})();`;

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
    statusBarStyle: 'black-translucent',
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
        url: '/og-dark.jpg',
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
    images: ['/og-dark.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#000000',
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
    <html lang="en" className={`dark ${inter.variable}`} suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-accent/25 selection:text-accent font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
