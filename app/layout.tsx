import './globals.css';
import type { Metadata } from 'next';
import { Inter, Cairo, Marcellus } from 'next/font/google';
import { headers } from 'next/headers';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { StructuredData } from '@/components/structured-data';
import { Toaster } from 'sonner';

import { WhatsAppButton } from '@/components/whatsapp-button';
import { InternalLinks } from '@/components/internal-links';
import { CookieConsent } from '@/components/cookie-consent';

const inter = Inter({ subsets: ['latin'] });
const marcellus = Marcellus({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const cairo = Cairo({ subsets: ['arabic', 'latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://bahraintransportgroup.com'),
  title: 'Bahrain Transport Group | #1 Rated 24/7 Fixed-Rate Taxi & Airport Transfers',
  description: 'Skip the Uber surge. Bahrain Transport Group offers 100% fixed-rate taxi services. Guaranteed 24/7 Airport Transfers, VIP Corporate travel, and "No-Switch" Saudi Causeway crossings since 2014.',
  keywords: 'taxi service near me, transport bahrain, taxi company near me, bah taxi, bah transportation, local cab service near me, 24 hour taxi near me, bah airport pickup, bahrain transport group, airport transfer bahrain, saudi causeway taxi, fixed rate taxi manama',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Bahrain Transport Group - Premium 24/7 Taxi & Private Hire',
    description: 'Professional, fixed-rate taxi service in Bahrain. 24/7 availability for airport transfers, city rides, and corporate VIP transport across the Saudi border.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Bahrain Transport Group - Premium Taxi Fleet',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bahrain Transport Group - #1 Private Taxi Service',
    description: 'Fixed-rate airport transfers and Saudi Causeway crossings. No surge pricing, just reliability.',
  },
};

export default async function RootLayout(
  {
    children,
  }: {
    children: React.ReactNode;
  }
) {
  const locale = (await headers()).get('x-locale') === 'ar' ? 'ar' : 'en';
  const isArabic = locale === 'ar';

  return (
    <html lang={locale} dir={isArabic ? 'rtl' : 'ltr'}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <StructuredData />
      </head>
      <body className={`${isArabic ? cairo.className : inter.className} ${marcellus.variable} bg-background text-foreground antialiased`}>
        <div id="site-header-container">
          <Navbar locale={locale} />
        </div>
        <main id="main-content-area" className="min-h-screen">
          {children}
        </main>
        <InternalLinks />
        <div id="site-footer-container">
          <Footer locale={locale} />
        </div>
        <Toaster position="top-right" theme="light" />

        <WhatsAppButton locale={locale} />
        <CookieConsent />
      </body>
    </html>
  );
}
