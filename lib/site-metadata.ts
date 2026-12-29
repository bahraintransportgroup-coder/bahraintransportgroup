import type { Metadata } from 'next';

export const siteMetadata: Metadata = {
  // Stops iPhones turning the number in text into a call link
  formatDetection: { telephone: false },
  metadataBase: new URL('https://bahraintransportgroup.com'),
  title: 'Bahrain Transport Group | 24/7 Taxi & Airport Transfers',
  description: 'Fixed-rate taxi and chauffeur service in Bahrain. Airport transfers, city rides and direct trips across the King Fahd Causeway to Saudi Arabia, 24/7.',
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
    title: 'Bahrain Transport Group - Private Taxi Service',
    description: 'Fixed-rate airport transfers and Saudi Causeway crossings. No surge pricing, just reliability.',
  },
};
