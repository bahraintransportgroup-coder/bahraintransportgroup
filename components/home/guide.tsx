import Link from 'next/link';
import { Plus } from 'lucide-react';
import { homeFaqs, homeFaqsAr } from '@/lib/home-faqs';
import { governorates } from '@/lib/locations';
import { locationsAr } from '@/lib/ar/locations';
import { ar } from '@/lib/ar/areas';

const guides = ['bahrain-taxi-prices', 'uber-vs-careem-vs-btg-bahrain', 'saudi-visa-king-fahad-causeway'];

const copy = {
  en: {
    faqs: homeFaqs,
    faqHeading: 'Questions before you book',
    faqMore: 'Something else?',
    faqLink: 'Visit the help center',
    heading: 'Taxi service in Bahrain, explained',
    intro: 'Bahrain Transport Group runs pre-booked private taxis and chauffeur cars for visitors, families and companies. If you are searching for a taxi near you, message us with your location and we send a driver, day or night.',
    airportHeading: 'Getting from Bahrain Airport to Manama',
    airport: 'A fixed-rate private taxi to central Manama is typically 12 to 15 BHD, including airport parking and tolls. Your driver meets you in arrivals with a name board.',
    priceHeading: 'What decides the price',
    price: 'The vehicle you choose and the distance. Tolls, airport parking and standard waiting time are in the quote, and it does not change for traffic, rain or Grand Prix weekend. Try the',
    calculator: 'fare calculator',
    changeHeading: 'Changing your plans',
    change: 'You can cancel up to 2 hours before pickup without a penalty.',
    compareHeading: 'Private driver or ride-hailing app?',
    feature: 'Feature',
    apps: 'Apps and street cabs',
    us: 'Bahrain Transport',
    comparison: [
      ['Price', 'Changes with demand', 'Fixed before you book'],
      ['Vehicle', 'Whichever is nearby', 'The one you choose'],
      ['Airport meet and greet', 'Not included', 'Included'],
      ['Crossing to Saudi Arabia', 'Depends on the driver', 'Same car all the way'],
    ],
    guidesHeading: 'Travel guides',
    guides: ['What a taxi in Bahrain should cost', 'Uber, Careem or a private driver?', 'Crossing the King Fahd Causeway'],
    areasHeading: 'Where we pick up',
  },
  ar: {
    faqs: homeFaqsAr,
    faqHeading: 'أسئلة قبل أن تحجز',
    faqMore: 'لديك سؤال آخر؟',
    faqLink: 'زر مركز المساعدة',
    heading: 'خدمة التاكسي في البحرين باختصار',
    intro: 'توفر بحرين ترانسبورت جروب سيارات خاصة مع سائق بحجز مسبق للزوار والعائلات والشركات. إذا كنت تبحث عن تاكسي قريب منك فأرسل موقعك على واتساب ونرسل لك سائقاً، ليلاً أو نهاراً.',
    airportHeading: 'من مطار البحرين إلى المنامة',
    airport: 'يتراوح سعر السيارة الخاصة إلى وسط المنامة عادة بين 12 و15 ديناراً، ويشمل مواقف المطار والرسوم. ينتظرك السائق في صالة الوصول ومعه لوحة باسمك.',
    priceHeading: 'ما الذي يحدد السعر؟',
    price: 'السيارة التي تختارها والمسافة. يشمل السعر الرسوم ومواقف المطار ووقت الانتظار المعتاد، ولا يتغير بسبب الزحام أو المطر أو أسبوع الفورمولا 1. جرب',
    calculator: 'حاسبة الأجرة',
    changeHeading: 'إذا تغيرت خططك',
    change: 'يمكنك الإلغاء دون رسوم حتى ساعتين قبل موعد الرحلة.',
    compareHeading: 'سائق خاص أم تطبيق توصيل؟',
    feature: 'الميزة',
    apps: 'التطبيقات وتاكسي الشارع',
    us: 'بحرين ترانسبورت',
    comparison: [
      ['السعر', 'يتغير حسب الطلب', 'ثابت قبل الحجز'],
      ['السيارة', 'أقرب سيارة متاحة', 'السيارة التي تختارها'],
      ['الاستقبال في المطار', 'غير مشمول', 'مشمول'],
      ['العبور إلى السعودية', 'حسب السائق', 'السيارة نفسها طوال الطريق'],
    ],
    guidesHeading: 'أدلة السفر',
    guides: ['كم يجب أن يكلف التاكسي في البحرين؟', 'أوبر أم كريم أم سائق خاص؟', 'عبور جسر الملك فهد'],
    areasHeading: 'المناطق التي نستقبلك منها',
  },
};

export function HomeGuide({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const prefix = locale === 'ar' ? '/ar' : '';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <section className="bg-white py-20 lg:py-28" id="comprehensive-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div>
            <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{t.faqHeading}</h2>
            <p className="mt-5 text-lg text-slate-600">
              {t.faqMore} <Link href={`${prefix}/help-center`} className="font-semibold text-gold-dark underline underline-offset-4">{t.faqLink}</Link>.
            </p>
          </div>
          <div className="border-t border-slate-200">
            {t.faqs.map((f) => (
              <details key={f.question} className="group border-b border-slate-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <Plus className="h-5 w-5 shrink-0 text-gold-dark transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-slate-700">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8 leading-relaxed text-slate-700">
            <div>
              <h2 className="font-display text-3xl text-ink">{t.heading}</h2>
              <p className="mt-4">{t.intro}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">{t.airportHeading}</h3>
              <p className="mt-2">{t.airport}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">{t.priceHeading}</h3>
              <p className="mt-2">
                {t.price}{' '}
                <Link href={`${prefix}/fare-calculator`} className="font-semibold text-gold-dark underline underline-offset-4">{t.calculator}</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">{t.changeHeading}</h3>
              <p className="mt-2">{t.change}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-ink">{t.compareHeading}</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-start">
                <thead>
                  <tr className="border-b-2 border-gold text-sm text-slate-600">
                    <th scope="col" className="py-3 pe-4 font-medium"><span className="sr-only">{t.feature}</span></th>
                    <th scope="col" className="py-3 pe-4 font-medium">{t.apps}</th>
                    <th scope="col" className="py-3 font-semibold text-ink">{t.us}</th>
                  </tr>
                </thead>
                <tbody>
                  {t.comparison.map(([feature, apps, btg]) => (
                    <tr key={feature} className="border-b border-slate-200 align-top">
                      <th scope="row" className="py-4 pe-4 text-start font-medium text-ink">{feature}</th>
                      <td className="py-4 pe-4 text-slate-600">{apps}</td>
                      <td className="py-4 font-semibold text-ink">{btg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-12 text-xl font-semibold text-ink">{t.guidesHeading}</h3>
            <ul className="mt-3 space-y-3">
              {guides.map((slug, i) => (
                <li key={slug}>
                  <Link href={`${prefix}/blog/${slug}`} className="text-gold-dark underline underline-offset-4 hover:text-ink">{t.guides[i]}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 border-t border-slate-200 pt-12">
          <h2 className="font-display text-3xl text-ink">{t.areasHeading}</h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {governorates.map((gov) => (
              <div key={gov.name}>
                <h3 className="font-semibold text-ink">{locale === 'ar' ? ar(gov.name) : gov.name}</h3>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {gov.locations.map((l) => (
                    <li key={l.slug}>
                      <Link href={`${prefix}/locations/${l.slug}`} className="text-slate-600 hover:text-gold-dark hover:underline">{locale === 'ar' ? locationsAr[l.slug][0] : l.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
