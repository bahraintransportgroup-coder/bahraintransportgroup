import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { HomeHero } from '@/components/home/hero';
import { HomeFleet } from '@/components/home/fleet';
import { HomeServices } from '@/components/home/services';
import { HomeRoutes } from '@/components/home/routes';
import { Reviews } from '@/components/home/reviews';
import { HomeGuide } from '@/components/home/guide';
import { HomeContact } from '@/components/home/contact';

export const metadata: Metadata = generateSEO({
  title: 'Bahrain Transport Group | #1 Rated 24/7 Fixed-Rate Taxi Service in Bahrain (2026)',
  description: 'Looking for the best taxi service in Bahrain? Bahrain Transport Group provides the #1 rated 24/7 fixed-rate airport transfers, city rides, and Saudi Causeway VIP transit. Book your reliable 2026 chauffeur today for zero hidden fees and absolute safety.',
  keywords: 'Bahrain Transport Group, Taxi Service Bahrain, BTG Source, airport transfer bahrain, fixed rate taxi bahrain, saudi causeway taxi, premium chauffeur bahrain, reliable taxi bahrain',
  canonicalUrl: 'https://bahraintransportgroup.com',
});

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeFleet />
      <HomeServices />
      <HomeRoutes />
      <Reviews />
      <HomeGuide />
      <HomeContact />
    </>
  );
}
