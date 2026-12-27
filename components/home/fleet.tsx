import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { fleetVehicles, type FleetVehicleEntry } from '@/lib/fleet';
import { fleetAr } from '@/lib/ar/fleet';

const photos: Record<string, { src: string; alt: string; position: string }> = {
  'gmc-yukon': { src: '/hero/slide-1.webp', alt: 'Black GMC Yukon with chauffeur at the Bahrain World Trade Center', position: 'object-[20%_100%]' },
  'mercedes-e-class': { src: '/hero/slide-2.webp', alt: 'Chauffeur opening the door of a black Mercedes-Benz at a Manama hotel', position: 'object-[15%_60%]' },
};

const photoAltAr: Record<string, string> = {
  'gmc-yukon': 'سيارة GMC يوكن سوداء مع سائق أمام مركز البحرين التجاري العالمي',
  'mercedes-e-class': 'سائق يفتح باب سيارة مرسيدس سوداء أمام فندق في المنامة',
};

const copy = {
  en: {
    heading: 'Choose your car',
    text: 'You book a specific vehicle, and that is the one that arrives.',
    all: 'Compare all vehicles',
    capacity: (v: FleetVehicleEntry) => `${v.passengers} passengers, ${v.luggage} bags`,
  },
  ar: {
    heading: 'اختر سيارتك',
    text: 'تحجز سيارة محددة، وهي نفسها التي تصل إليك.',
    all: 'قارن بين جميع السيارات',
    capacity: (v: FleetVehicleEntry) => `${v.passengers} ركاب، ${v.luggage} حقائب`,
  },
};

export function HomeFleet({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const isArabic = locale === 'ar';
  const base = isArabic ? '/ar/fleet' : '/fleet';
  const name = (v: FleetVehicleEntry) => (isArabic ? fleetAr[v.slug].name : v.name);
  const featured = fleetVehicles.filter((v) => photos[v.slug]);
  const others = fleetVehicles.filter((v) => !photos[v.slug]);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{t.heading}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          {t.text}
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {featured.map((v) => (
            <Link key={v.slug} href={`${base}/${v.slug}`} className="group block">
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-ink">
                <Image
                  src={photos[v.slug].src}
                  alt={isArabic ? photoAltAr[v.slug] : photos[v.slug].alt}
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none ${photos[v.slug].position}`}
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl text-ink group-hover:text-gold-dark">{name(v)}</h3>
                <span className="shrink-0 text-sm text-slate-600">{t.capacity(v)}</span>
              </div>
              <p className="mt-2 text-slate-600">{isArabic ? fleetAr[v.slug].tagline : v.tagline}</p>
            </Link>
          ))}
        </div>

        <ul className="mt-14 grid border-t border-slate-200 md:grid-cols-2 md:gap-x-8">
          {others.map((v) => (
            <li key={v.slug} className="border-b border-slate-200">
              <Link href={`${base}/${v.slug}`} className="group flex items-center justify-between gap-4 py-5">
                <span>
                  <span className="block text-lg font-semibold text-ink group-hover:text-gold-dark">{name(v)}</span>
                  <span className="mt-0.5 block text-sm text-slate-600">{t.capacity(v)}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-gold-dark rtl:rotate-180" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href={base} className="mt-8 inline-block font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">
          {t.all}
        </Link>
      </div>
    </section>
  );
}
