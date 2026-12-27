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
  title: 'تاكسي البحرين: توصيل المطار والسعودية',
  description: 'تاكسي في البحرين بسعر ثابت ليلاً ونهاراً. استقبال من المطار ورحلات داخل المدينة وسفر مباشر إلى الخبر والدمام والرياض. احجز عبر واتساب.',
  keywords: 'تاكسي البحرين, توصيل مطار البحرين, تاكسي المنامة, تاكسي جسر الملك فهد, تاكسي من البحرين إلى السعودية, سائق خاص البحرين',
  canonicalUrl: 'https://bahraintransportgroup.com/ar',
});

export default function ArabicHome() {
  return (
    <>
      <HomeHero locale="ar" />
      <HomeFleet locale="ar" />
      <HomeServices locale="ar" />
      <HomeRoutes locale="ar" />
      <Reviews locale="ar" />
      <HomeGuide locale="ar" />
      <HomeContact locale="ar" />
    </>
  );
}
