import '@/app/globals.css';
import { Inter, Cairo, Marcellus } from 'next/font/google';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { SiteStructuredData } from '@/components/structured-data';
import { Toaster } from 'sonner';

import { WhatsAppButton } from '@/components/whatsapp-button';
import { SitePrices } from '@/components/site-prices';
import { InternalLinks } from '@/components/internal-links';
import { CookieConsent } from '@/components/cookie-consent';
import { Analytics } from '@/components/analytics';

const inter = Inter({ subsets: ['latin'] });
const marcellus = Marcellus({ subsets: ['latin'], weight: '400', variable: '--font-display' });
const cairo = Cairo({ subsets: ['arabic', 'latin'] });

/** Shared <html> shell. The locale comes from the route group, so every page can be prerendered. */
export function SiteShell({ locale, children }: { locale: 'en' | 'ar'; children: React.ReactNode }) {
  const isArabic = locale === 'ar';

  return (
    <html lang={locale} dir={isArabic ? 'rtl' : 'ltr'}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <SiteStructuredData locale={locale} />
      </head>
      <body className={`${isArabic ? cairo.className : inter.className} ${marcellus.variable} bg-background text-foreground antialiased`}>
        <div id="site-header-container">
          <Navbar locale={locale} />
        </div>
        <main id="main-content-area" className="min-h-screen overflow-x-clip">
          {children}
        </main>
        <SitePrices locale={locale} />
        <InternalLinks locale={locale} />
        <div id="site-footer-container">
          <Footer locale={locale} />
        </div>
        <Toaster position="top-right" theme="light" />

        <WhatsAppButton locale={locale} />
        <CookieConsent locale={locale} />
        <Analytics />
      </body>
    </html>
  );
}
