import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { HomeHero } from '@/components/home/hero';
import { HomeTrust } from '@/components/home/trust';
import { HomeServices } from '@/components/home/services';
import { HomeWhy } from '@/components/home/why';
import { HomeRoutes } from '@/components/home/routes';
import { HomeExplore } from '@/components/home/explore';
import { HomeDayTrips } from '@/components/home/day-trips';
import { HomeFleet } from '@/components/home/fleet';
import { HomeBusiness } from '@/components/home/business';
import { Reviews } from '@/components/home/reviews';
import { HomeGuide } from '@/components/home/guide';
import { HomeTransferLinks } from '@/components/home/transfer-links';
import { HomeContact } from '@/components/home/contact';

export const metadata: Metadata = generateSEO({
  title: 'Taxi in Bahrain: Airport & Saudi Transfers',
  description: 'Fixed-price taxis in Bahrain, day and night. Airport pickup, city rides and direct trips to Khobar, Dammam and Riyadh. Book on WhatsApp.',
  keywords: 'Bahrain Transport Group, Taxi Service Bahrain, BTG Source, airport transfer bahrain, fixed rate taxi bahrain, saudi causeway taxi, premium chauffeur bahrain, reliable taxi bahrain',
  canonicalUrl: 'https://bahraintransportgroup.com',
});

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeTrust />
      <HomeServices />
      <HomeWhy />
      <HomeRoutes />
      <HomeExplore />
      <HomeDayTrips />
      <HomeFleet />
      <HomeBusiness />
      <Reviews />
      <HomeGuide />
      <HomeTransferLinks />
      <HomeContact />
    </>
  );
}
