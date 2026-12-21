import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Public_Sans } from 'next/font/google';
import './globals.css';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';
import FloatingActions from '@/src/components/FloatingActions';
import { OG_IMAGE_URL, SITE_NAME, SITE_URL } from '@/src/lib/site-config';

// Using standard system fonts for robust offline build reliability in containerized preview
const plusJakarta = { variable: '--font-plus-jakarta font-sans' };
const publicSans = { variable: '--font-public-sans font-sans' };

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0d2137',
};

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: `${SITE_NAME} — Precision Engineering Since 1995 | Vadodara`,
    template: `%s`,
  },
  description:
    'Precision engineering, VMC & CNC machining, wire-cut EDM, moulds, dies, jigs, fixtures, and plastic injection moulding in Makarpura GIDC, Vadodara since 1995.',
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  manifest: '/site.webmanifest',
  appleWebApp: {
    title: 'Rahul_Industries',
  },
  icons: {
    icon: [
      { url: '/favicon-96x96.png', type: 'image/png', sizes: '96x96' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: [{ url: '/favicon.ico' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: SITE_NAME,
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [OG_IMAGE_URL],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${plusJakarta.variable} ${publicSans.variable}`}>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-white text-ink-primary antialiased"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded focus:bg-navy-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="min-h-[60vh]">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
