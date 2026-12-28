import Link from 'next/link';
import { governorates } from '@/lib/locations';
import { locationsAr } from '@/lib/ar/locations';
import { ar } from '@/lib/ar/areas';
import { saudiCities } from '@/lib/saudi-cities';
import { Tabs } from './tabs';
import { gulfCities, mainCity, saudiCity, type Destination, type Locale } from './route-data';

const copy = {
  en: {
    heading: 'Where we drive', text: 'Pickups in every part of Bahrain, and door-to-door trips to cities across Saudi Arabia and the Gulf.',
    label: 'Choose a region', tabs: ['Bahrain', 'Eastern Province', 'Central and north', 'West and south', 'Gulf'], km: (n: string) => `${n} km`,
    all: 'All Saudi cities', airports: 'Saudi airports', hotels: 'Bahrain hotels',
  },
  ar: {
    heading: 'إلى أين نوصلك', text: 'نستقبلك من كل مناطق البحرين، ونوصلك من الباب إلى الباب إلى مدن السعودية والخليج.',
    label: 'اختر المنطقة', tabs: ['البحرين', 'المنطقة الشرقية', 'الوسطى والشمال', 'الغرب والجنوب', 'الخليج'], km: (n: string) => `${n} كم`,
    all: 'كل المدن السعودية', airports: 'مطارات السعودية', hotels: 'فنادق البحرين',
  },
};

const central = ['Riyadh Region', 'Al Qassim Region', 'Hail Region', 'Tabuk Region', 'Al Jawf Region', 'Northern Borders Region'];

export function HomeExplore({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  const prefix = locale === 'ar' ? '/ar' : '';
  const cities = (test: (region: string) => boolean) => saudiCities.filter((c) => test(c.region)).map((c) => saudiCity(c.slug, locale));
  const east = [mainCity('Khobar', locale), mainCity('Dammam', locale), ...cities((r) => r === 'Eastern Province')];
  const middle = [mainCity('Riyadh', locale), ...cities((r) => central.includes(r))];
  const west = [mainCity('Makkah', locale), ...cities((r) => r !== 'Eastern Province' && !central.includes(r))];

  const list = (items: Destination[]) => (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((d) => (
        <li key={d.path}>
          <Link href={`${prefix}/${d.path}`} className="flex h-full min-h-[56px] flex-wrap items-center justify-between gap-x-3 rounded-lg bg-white px-4 py-3 font-semibold text-ink transition-colors hover:text-gold-dark">
            {d.name}
            {d.km && <span className="text-sm font-normal text-slate-600">{t.km(d.km.toLocaleString('en'))}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );

  const bahrain = (
    <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
      {governorates.map((gov) => (
        <div key={gov.name}>
          <h3 className="font-semibold text-ink">{locale === 'ar' ? ar(gov.name) : gov.name}</h3>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {gov.locations.map((l) => (
              <li key={l.slug}>
                <Link href={`${prefix}/locations/${l.slug}`} className="inline-block py-1 text-slate-700 hover:text-gold-dark hover:underline">{locale === 'ar' ? locationsAr[l.slug][0] : l.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  const contents = [bahrain, list(east), list(middle), list(west), list(gulfCities(locale))];
  return (
    <section className="bg-sand py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{t.heading}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-700">{t.text}</p>
        <Tabs label={t.label} tabs={contents.map((content, i) => ({ name: t.tabs[i], content }))} />
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-semibold text-gold-dark">
          <Link href={`${prefix}/saudi-city-transfer`} className="underline underline-offset-4 hover:text-ink">{t.all}</Link>
          <Link href={`${prefix}/saudi-arabia-airports`} className="underline underline-offset-4 hover:text-ink">{t.airports}</Link>
          <Link href={`${prefix}/bahrain-hotel-transfer`} className="underline underline-offset-4 hover:text-ink">{t.hotels}</Link>
        </p>
      </div>
    </section>
  );
}
