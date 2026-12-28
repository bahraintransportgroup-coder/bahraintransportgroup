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
  title: 'تاكسي البحرين: توصيل المطار والسعودية',
  description: 'تاكسي في البحرين بسعر ثابت ليلاً ونهاراً. استقبال من المطار ورحلات داخل المدينة وسفر مباشر إلى الخبر والدمام والرياض. احجز عبر واتساب.',
  keywords: 'تاكسي البحرين, توصيل مطار البحرين, تاكسي المنامة, تاكسي جسر الملك فهد, تاكسي من البحرين إلى السعودية, سائق خاص البحرين',
  canonicalUrl: 'https://bahraintransportgroup.com/ar',
});

export default function ArabicHome() {
  return (
    <>
      <HomeHero locale="ar" />
      <HomeTrust locale="ar" />
      <HomeServices locale="ar" />
      <HomeWhy locale="ar" />
      <HomeRoutes locale="ar" />
      <HomeExplore locale="ar" />
      <HomeDayTrips locale="ar" />
      <HomeFleet locale="ar" />
      <HomeBusiness locale="ar" />
      <Reviews locale="ar" />
      <HomeGuide locale="ar" />
      <HomeTransferLinks locale="ar" />
      <HomeContact locale="ar" />
    </>
  );
}
