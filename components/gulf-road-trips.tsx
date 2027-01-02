import type { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { gulfRoutes, routeCountries, routeName, routeSlug, type Neighbour } from '@/lib/gulf-routes';
import { DirectoryPage } from './directory-page';

type Locale = 'en' | 'ar';
type Item = { href: string; name: string; detail?: string };

const copy = {
  en: {
    seo: 'Gulf Cross-Border Taxi | Saudi, Bahrain, Qatar, Kuwait, UAE',
    description: 'Private cars by road between Saudi Arabia and Bahrain, Qatar, Kuwait, the UAE and Oman. See every route with its distance and border, and get a price on WhatsApp.',
    keywords: 'gulf cross border taxi, gcc taxi by road, saudi arabia cross border taxi, doha to riyadh taxi, dubai to riyadh taxi',
    title: 'Cross-border taxi routes in the Gulf',
    intro: 'Private cars with a driver between Saudi Arabia and its Gulf neighbours. Choose a route to see the road, the border, the visa rules and the best time to leave.',
    headings: { bahrain: 'Saudi Arabia and Bahrain', qatar: 'Saudi Arabia and Qatar', uae: 'Saudi Arabia and the UAE', kuwait: 'Saudi Arabia and Kuwait', oman: 'Saudi Arabia and Oman', gulf: 'Between other Gulf states, through Saudi Arabia' },
    detail: (km: string) => `About ${km} km`,
    note: 'Borders and airports in the region can close at short notice. Check official advice on the day you travel. Going somewhere that is not listed? Send us both cities on WhatsApp.',
    bahrain: [['/manama-to-riyadh-taxi', 'Bahrain to Riyadh', '480'], ['/riyadh-to-bahrain-taxi', 'Riyadh to Bahrain', '480'], ['/bahrain-to-khobar-taxi', 'Bahrain to Khobar', '50'], ['/khobar-to-bahrain-taxi', 'Khobar to Bahrain', '50'], ['/bahrain-to-dammam-taxi', 'Bahrain to Dammam', '70'], ['/dammam-to-bahrain-taxi', 'Dammam to Bahrain', '70'], ['/saudi-city-transfer', 'Bahrain to all Saudi cities', ''], ['/saudi-to-bahrain-taxi', 'All Saudi cities to Bahrain', ''], ['/dammam-airport-taxi', 'Dammam Airport to Saudi cities', '']],
    gulf: [['/bahrain-to-doha-taxi', 'Bahrain to Doha', '370'], ['/doha-to-bahrain-taxi', 'Doha to Bahrain', '370'], ['/bahrain-to-kuwait-taxi', 'Bahrain to Kuwait', '480'], ['/kuwait-to-bahrain-taxi', 'Kuwait to Bahrain', '480']],
    uae: [['/dubai-to-riyadh-taxi', 'Dubai to Riyadh', '1,000'], ['/abu-dhabi-to-riyadh-taxi', 'Abu Dhabi to Riyadh', '900']],
  },
  ar: {
    seo: 'تاكسي بين دول الخليج براً | السعودية والبحرين وقطر',
    description: 'سيارات خاصة براً بين السعودية والبحرين وقطر والكويت والإمارات وعُمان. اطلع على كل طريق ومسافته ومنفذه، واعرف السعر عبر واتساب.',
    keywords: 'تاكسي بين دول الخليج, توصيل بري الخليج, تاكسي من الدوحة إلى الرياض, تاكسي من دبي إلى الرياض',
    title: 'تاكسي بين السعودية ودول الخليج',
    intro: 'سيارات خاصة مع سائق بين السعودية وجيرانها في الخليج. اختر الطريق لترى المسار والمنفذ وشروط التأشيرة وأفضل وقت للانطلاق.',
    headings: { bahrain: 'السعودية والبحرين', qatar: 'السعودية وقطر', uae: 'السعودية والإمارات', kuwait: 'السعودية والكويت', oman: 'السعودية وعُمان', gulf: 'بين دول الخليج الأخرى عبر السعودية' },
    detail: (km: string) => `حوالي ${km.replace(' to ', ' إلى ')} كم`,
    note: 'قد تُغلق المنافذ والمطارات في المنطقة في وقت قصير. راجع النصائح الرسمية في يوم السفر. وجهتك غير موجودة هنا؟ أرسل لنا اسم المدينتين عبر واتساب.',
    bahrain: [['/ar/manama-to-riyadh-taxi', 'البحرين إلى الرياض', '480'], ['/ar/riyadh-to-bahrain-taxi', 'الرياض إلى البحرين', '480'], ['/ar/bahrain-to-khobar-taxi', 'البحرين إلى الخبر', '50'], ['/ar/khobar-to-bahrain-taxi', 'الخبر إلى البحرين', '50'], ['/ar/bahrain-to-dammam-taxi', 'البحرين إلى الدمام', '70'], ['/ar/dammam-to-bahrain-taxi', 'الدمام إلى البحرين', '70'], ['/ar/saudi-city-transfer', 'البحرين إلى كل مدن السعودية', ''], ['/ar/saudi-to-bahrain-taxi', 'كل مدن السعودية إلى البحرين', ''], ['/ar/dammam-airport-taxi', 'مطار الدمام إلى مدن السعودية', '']],
    gulf: [['/ar/bahrain-to-doha-taxi', 'البحرين إلى الدوحة', '370'], ['/ar/doha-to-bahrain-taxi', 'الدوحة إلى البحرين', '370'], ['/ar/bahrain-to-kuwait-taxi', 'البحرين إلى الكويت', '480'], ['/ar/kuwait-to-bahrain-taxi', 'الكويت إلى البحرين', '480']],
    uae: [['/ar/dubai-to-riyadh-taxi', 'دبي إلى الرياض', '1,000'], ['/ar/abu-dhabi-to-riyadh-taxi', 'أبوظبي إلى الرياض', '900']],
  },
};

export const gulfRoadTripsMetadata = (locale: Locale): Metadata =>
  generateSEO({ title: copy[locale].seo, description: copy[locale].description, keywords: copy[locale].keywords, canonicalUrl: `https://bahraintransportgroup.com${locale === 'ar' ? '/ar' : ''}/gulf-road-trips` });

/** Hub for every cross-border road route on the site. */
export function GulfRoadTrips({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  const fixed = (list: string[][]): Item[] => list.map(([href, name, km]) => ({ href, name, detail: km ? t.detail(km) : undefined }));
  const between = (country?: Neighbour): Item[] => gulfRoutes.filter((r) => { const list = routeCountries(r); return country ? list.length === 1 && list[0] === country : list.length === 2; }).map((r) => ({ href: `${locale === 'ar' ? '/ar' : ''}/${routeSlug(r)}`, name: routeName(r, locale), detail: t.detail(r.km) }));
  return (
    <DirectoryPage
      path="gulf-road-trips"
      title={t.title}
      intro={t.intro}
      groups={[
        { heading: t.headings.uae, items: [...fixed(t.uae), ...between('uae')] },
        { heading: t.headings.bahrain, items: fixed(t.bahrain) },
        { heading: t.headings.qatar, items: between('qatar') },
        { heading: t.headings.kuwait, items: between('kuwait') },
        { heading: t.headings.oman, items: between('oman') },
        { heading: t.headings.gulf, items: [...between(), ...fixed(t.gulf)] },
      ]}
      note={t.note}
      locale={locale}
    />
  );
}
