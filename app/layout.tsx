import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { WaitlistProvider } from '@/components/WaitlistContext';
import { GlobalEntitySchema } from '@/components/JsonLd';
import { SITE_URL, FOUNDER_NAME, buildPageMetadata } from '@/lib/site';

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

const homeMeta = buildPageMetadata({
  title: 'Offline Shortcut Keyboard & Text Expander | Keydex',
  description:
    'Private offline shortcut keyboard for Android. Paste text, photos, PDFs, contacts, dynamic UPI QR & PayPal links in 1 tap with zero keystroke tracking.',
  path: '/',
  keywords: [
    'Keydex',
    'offline shortcut keyboard',
    'Android text expander keyboard',
    'UPI QR keyboard WhatsApp',
    'photo PDF keyboard Android',
    'private keyboard AES-256',
    'Hinglish keyboard no autocorrect',
    'in-keyboard calculator',
  ],
});

export const metadata: Metadata = {
  ...homeMeta,
  metadataBase: new URL(SITE_URL),
  applicationName: 'Keydex',
  authors: [{ name: FOUNDER_NAME, url: SITE_URL }],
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
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-accent/25 selection:text-accent font-sans">
        <GlobalEntitySchema />
        <ThemeProvider>
          <WaitlistProvider>{children}</WaitlistProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
