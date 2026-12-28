import Image from 'next/image';
import Link from 'next/link';
import { photoFor } from '@/lib/photos';
import { Tabs } from './tabs';
import { distance, gulfCities, mainCity, saudiCity, type Destination, type Locale } from './route-data';

const copy = {
  en: {
    heading: 'Popular trips from Bahrain',
    text: 'Saudi trips cross the King Fahd Causeway in one car, with the toll in your price.',
    label: 'Choose a region', tabs: ['Most booked', 'Eastern Province', 'Umrah and the west', 'Gulf cities'],
    name: (to: string) => `Bahrain to ${to}`, overland: 'By road through Saudi Arabia', price: 'Trip details and price',
    how: 'How the Causeway crossing works', reverse: 'Travelling from Saudi Arabia to Bahrain?',
  },
  ar: {
    heading: 'أكثر الرحلات طلباً من البحرين',
    text: 'رحلات السعودية تعبر جسر الملك فهد في سيارة واحدة، ورسوم الجسر ضمن السعر.',
    label: 'اختر المنطقة', tabs: ['الأكثر حجزاً', 'المنطقة الشرقية', 'العمرة وغرب المملكة', 'مدن الخليج'],
    name: (to: string) => `البحرين إلى ${to}`, overland: 'براً عبر السعودية', price: 'تفاصيل الرحلة والسعر',
    how: 'كيف يتم عبور الجسر؟', reverse: 'قادم من السعودية إلى البحرين؟',
  },
};

function Cards({ items, locale }: { items: Destination[]; locale: Locale }) {
  const t = copy[locale];
  return (
    <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((d) => {
        const photo = photoFor(d.path);
        return (
          <li key={d.path}>
            <Link href={`${locale === 'ar' ? '/ar' : ''}/${d.path}`} className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-ink">
                <Image src={photo.src} alt={photo.alt[locale]} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-ink">{t.name(d.name)}</h3>
              <span className="mt-1 block text-slate-600">{d.km ? distance(d.km, locale) : t.overland}</span>
              <span className="mt-2 block font-semibold text-gold-dark underline underline-offset-4 group-hover:text-ink">{t.price}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function HomeRoutes({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  const prefix = locale === 'ar' ? '/ar' : '';
  const main = (name: string) => mainCity(name, locale);
  const city = (slug: string) => saudiCity(slug, locale);
  const [doha, ...gulf] = gulfCities(locale);
  const groups = [
    [main('Khobar'), main('Dammam'), main('Riyadh'), main('Makkah')],
    [city('dhahran'), city('jubail'), city('al-ahsa'), city('qatif')],
    [city('madinah'), city('jeddah'), city('taif'), city('alula')],
    [doha, ...gulf],
  ];
  const popular = groups[0];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: t.heading,
    itemListElement: popular.map((d, i) => ({
      '@type': 'ListItem', position: i + 1, name: t.name(d.name), url: `https://bahraintransportgroup.com${prefix}/${d.path}/`,
    })),
  };

  return (
    <section className="bg-white py-20 lg:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{t.heading}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-700">{t.text}</p>
        <Tabs label={t.label} tabs={groups.map((items, i) => ({ name: t.tabs[i], content: <Cards items={items} locale={locale} /> }))} />
        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <Link href={`${prefix}/saudi-causeway`} className="font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">{t.how}</Link>
          <Link href={`${prefix}/saudi-to-bahrain-taxi`} className="font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">{t.reverse}</Link>
        </p>
      </div>
    </section>
  );
}
