import { HeroCta } from '@/components/hero-cta';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { QuickBooking } from './quick-booking';

const copy = {
  en: {
    alt: 'Black GMC Yukon and its chauffeur in front of the Bahrain World Trade Center at sunset',
    title: 'Private taxi in Bahrain, at a fixed price',
    text: 'Airport pickups, city rides and door-to-door trips to Saudi Arabia, in the car you choose.',
    points: ['Price agreed before you book', 'No extra charge for late flights', 'Free cancellation up to 2 hours before', 'Drivers day and night'],
    fareRoute: 'Bahrain Airport to Manama', fare: 'Usually 12 to 15 BHD, with parking and tolls', fareLink: 'See airport transfers',
  },
  ar: {
    alt: 'سيارة GMC يوكن سوداء وسائقها أمام مركز البحرين التجاري العالمي عند الغروب',
    title: 'تاكسي خاص في البحرين بسعر ثابت',
    text: 'استقبال من المطار ومشاوير داخل المدينة ورحلات من الباب إلى الباب إلى السعودية، بالسيارة التي تختارها.',
    points: ['السعر متفق عليه قبل الحجز', 'لا رسوم إضافية إذا تأخرت الطائرة', 'إلغاء مجاني حتى ساعتين قبل الموعد', 'سائقون ليلاً ونهاراً'],
    fareRoute: 'من مطار البحرين إلى المنامة', fare: 'عادة من 12 إلى 15 ديناراً مع المواقف والرسوم', fareLink: 'تفاصيل توصيل المطار',
  },
};

export function HomeHero({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  return (
    <section className="bg-ink pt-[72px] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:py-10">
        <div className="flex flex-col">
          <h1 className="font-display [text-wrap:balance] text-[2.375rem] leading-[1.12] sm:text-5xl lg:text-[2.75rem] xl:text-[3.25rem] rtl:leading-[1.3]">
            {t.title}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-200">{t.text}</p>
          <HeroCta locale={locale} />
          <ul className="grid lg:mt-5 gap-x-6 gap-y-2.5 text-[15px] sm:grid-cols-2">
            {t.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gold" strokeWidth={2.5} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col overflow-hidden rounded-lg bg-ink-light lg:flex-1">
            <div className="relative h-44 sm:h-80 lg:h-auto lg:min-h-[250px] lg:flex-1">
              <Image
                src="/hero/slide-1.webp"
                alt={t.alt}
                fill
                priority
                sizes="(min-width: 1280px) 625px, (min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[30%_78%]"
              />
            </div>
            <Link href={`${locale === 'ar' ? '/ar' : ''}/airport-transfer`} className="group flex items-center justify-between gap-4 px-5 py-3.5">
              <span>
                <span className="block font-semibold">{t.fareRoute}</span>
                <span className="block text-[15px] text-slate-200">{t.fare}</span>
              </span>
              <span className="sr-only">{t.fareLink}</span>
              <ArrowRight className="h-5 w-5 shrink-0 text-gold transition-transform group-hover:translate-x-1 motion-reduce:transition-none rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div id="book" className="scroll-mt-24 lg:self-center">
          <QuickBooking locale={locale} withTabs />
        </div>
      </div>
    </section>
  );
}
