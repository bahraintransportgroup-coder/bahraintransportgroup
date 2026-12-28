import Image from 'next/image';
import { QuickBooking } from './quick-booking';

const copy = {
  en: {
    alt: 'Black Mercedes-Benz chauffeur car on the Manama corniche at night',
    title: 'Your driver in Bahrain, at a fixed price',
    text: 'Airport transfers, city rides and Saudi Causeway crossings with Bahrain Transport Group, 24 hours a day.',
  },
  ar: {
    alt: 'سيارة مرسيدس سوداء مع سائق على كورنيش المنامة ليلاً',
    title: 'سائقك في البحرين بسعر ثابت',
    text: 'توصيل المطار ومشاوير المدينة وعبور جسر الملك فهد إلى السعودية مع بحرين ترانسبورت جروب، على مدار 24 ساعة.',
  },
};

export function HomeHero({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  return (
    <section className="bg-ink pt-[72px] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:py-12">
        <div className="flex flex-col">
          <h1 className="font-display [text-wrap:balance] text-[2.375rem] leading-[1.12] sm:text-5xl lg:text-[2.75rem] xl:text-5xl rtl:leading-[1.3]">
            {t.title}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-200">{t.text}</p>
          <div className="relative mt-7 h-48 overflow-hidden rounded-lg sm:h-80 lg:h-auto lg:min-h-[280px] lg:flex-1">
            <Image
              src="/hero/slide-5.webp"
              alt={t.alt}
              fill
              priority
              sizes="(min-width: 1280px) 625px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[12%_80%]"
            />
          </div>
        </div>

        <div id="book" className="scroll-mt-24 lg:self-center">
          <QuickBooking locale={locale} withTabs />
        </div>
      </div>
    </section>
  );
}
