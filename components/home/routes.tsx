import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const routes = [
  { to: 'Khobar', href: '/bahrain-to-khobar-taxi' },
  { to: 'Dammam', href: '/bahrain-to-dammam-taxi' },
  { to: 'Dammam Airport (DMM)', href: '/bahrain-to-dammam-airport-taxi' },
  { to: 'Riyadh', href: '/manama-to-riyadh-taxi' },
  { to: 'Makkah for Umrah', href: '/bahrain-to-makkah-umrah-taxi' },
  { to: 'Doha', href: '/bahrain-to-doha-taxi' },
  { to: 'Kuwait', href: '/bahrain-to-kuwait-taxi' },
  { to: 'Dubai', href: '/bahrain-to-dubai-taxi' },
];

const routesAr = [
  { to: 'الخبر', href: '/ar/bahrain-to-khobar-taxi' },
  { to: 'الدمام', href: '/ar/bahrain-to-dammam-taxi' },
  { to: 'مطار الدمام', href: '/ar/bahrain-to-dammam-airport-taxi' },
  { to: 'الرياض', href: '/ar/manama-to-riyadh-taxi' },
  { to: 'مكة المكرمة للعمرة', href: '/ar/bahrain-to-makkah-umrah-taxi' },
  { to: 'الدوحة', href: '/ar/bahrain-to-doha-taxi' },
  { to: 'الكويت', href: '/ar/bahrain-to-kuwait-taxi' },
  { to: 'دبي', href: '/ar/bahrain-to-dubai-taxi' },
];

const copy = {
  en: {
    alt: 'Black SUV crossing the King Fahd Causeway at sunset',
    heading: 'Across the Causeway in one car',
    text: 'No changing vehicles at the border. The same car and driver take you from your door in Bahrain to your door in Saudi Arabia or beyond, tolls included.',
    how: 'How the crossing works', from: 'Bahrain to', all: 'See all Saudi cities', reverse: 'Saudi Arabia to Bahrain', prefix: '', routes,
  },
  ar: {
    alt: 'سيارة دفع رباعي سوداء تعبر جسر الملك فهد عند الغروب',
    heading: 'عبر الجسر في سيارة واحدة',
    text: 'لا تبديل للسيارة عند الحدود. السيارة نفسها والسائق نفسه من باب منزلك في البحرين إلى باب وجهتك في السعودية، ورسوم الجسر مشمولة.',
    how: 'كيف يتم العبور؟', from: 'من البحرين إلى', all: 'جميع المدن السعودية', reverse: 'من السعودية إلى البحرين', prefix: '/ar', routes: routesAr,
  },
};

export function HomeRoutes({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  return (
    <section className="bg-ink text-white">
      <div className="relative h-64 sm:h-96 lg:h-[460px]">
        <Image
          src="/hero/slide-3.webp"
          alt={t.alt}
          fill
          sizes="100vw"
          className="object-cover object-[50%_75%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:px-8 lg:pb-28">
        <div>
          <h2 className="[text-wrap:balance] font-display text-4xl lg:text-5xl">{t.heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-200">
            {t.text}
          </p>
          <Link href={`${t.prefix}/saudi-causeway`} className="mt-7 inline-block rounded-md bg-gold px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-gold-light">
            {t.how}
          </Link>
        </div>
        <ul className="grid content-start border-t border-ink-line sm:grid-cols-2 sm:gap-x-8">
          {t.routes.map((r) => (
            <li key={r.href} className="border-b border-ink-line">
              <Link href={r.href} className="group flex items-center justify-between gap-4 py-4 text-lg transition-colors hover:text-gold-light">
                <span>{t.from} {r.to}</span>
                <ArrowRight className="h-5 w-5 shrink-0 text-gold rtl:rotate-180" aria-hidden="true" />
              </Link>
            </li>
          ))}
          <li className="pt-5 sm:col-span-2">
            <Link href={`${t.prefix}/saudi-city-transfer`} className="font-semibold text-gold-light underline underline-offset-4 hover:text-white">
              {t.all}
            </Link>
            <Link href={`${t.prefix}/saudi-to-bahrain-taxi`} className="mt-3 block font-semibold text-gold-light underline underline-offset-4 hover:text-white sm:ms-8 sm:mt-0 sm:inline">
              {t.reverse}
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
