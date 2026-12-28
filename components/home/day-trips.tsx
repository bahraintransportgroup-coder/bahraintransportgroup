import Image from 'next/image';
import Link from 'next/link';
import { photoFor } from '@/lib/photos';
import { placesAr } from '@/lib/ar/places';

const trips = [
  { path: 'bahrain-heritage-transfer/bahrain-fort-qalat-al-bahrain', name: 'Bahrain Fort', text: 'A UNESCO World Heritage site on the coast at Karbabad, with its own museum.' },
  { path: 'bahrain-heritage-transfer/bahrain-pearling-trail-muharraq', name: 'Pearling Path', text: 'A 3.5 km walk past the merchant houses of old Muharraq.' },
  { path: 'bahrain-heritage-transfer/bahrain-national-museum', name: 'Bahrain National Museum', text: '6,000 years of history on the Manama waterfront.' },
  { path: 'bahrain-heritage-transfer/manama-souq', name: 'Manama Souq', text: 'Spices, textiles and gold behind the Bab Al Bahrain gate.' },
  { path: 'bahrain-landmark-transfer/al-fateh-grand-mosque', name: 'Al Fateh Grand Mosque', text: 'The great mosque in Juffair, open to visitors.' },
  { path: 'bahrain-landmark-transfer/bahrain-international-circuit', name: 'Bahrain International Circuit', text: 'Home of the Bahrain Grand Prix, in the desert at Sakhir.' },
];

const copy = {
  en: {
    heading: 'See Bahrain with your own driver', text: 'Pick one place or string several together. The driver waits while you look around.',
    all: 'More things to do in Bahrain', hourTitle: 'Keep the car for the day',
    hourText: 'Book a driver for 4, 8 or 12 hours at one agreed price. Add or drop stops as you go, for meetings, shopping or sightseeing.', hourLink: 'See hourly hire',
  },
  ar: {
    heading: 'اكتشف البحرين مع سائقك الخاص', text: 'اختر مكاناً واحداً أو اجمع بين عدة أماكن، والسائق ينتظرك أثناء الزيارة.',
    all: 'أماكن أخرى تزورها في البحرين', hourTitle: 'احتفظ بالسيارة طوال اليوم',
    hourText: 'احجز سائقاً لمدة 4 أو 8 أو 12 ساعة بسعر واحد متفق عليه. أضف المحطات أو ألغها أثناء الجولة، للاجتماعات أو التسوق أو السياحة.', hourLink: 'تفاصيل الاستئجار بالساعة',
  },
};

export function HomeDayTrips({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const prefix = locale === 'ar' ? '/ar' : '';
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{t.heading}</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-700">{t.text}</p>
        <ul className="mt-10 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {trips.map((trip) => {
            const photo = photoFor(trip.path);
            const [name, text] = locale === 'ar' ? placesAr[trip.path.split('/')[1]] : [trip.name, trip.text];
            return (
              <li key={trip.path}>
                <Link href={`${prefix}/${trip.path}`} className="group block">
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-lg bg-ink">
                    <Image src={photo.src} alt={photo.alt[locale]} fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-ink group-hover:text-gold-dark">{name}</h3>
                  <p className="mt-1 leading-relaxed text-slate-700">{text}</p>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href={`${prefix}/things-to-do`} className="mt-9 inline-block font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">{t.all}</Link>

        <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-lg bg-ink p-8 text-white lg:flex-row lg:items-center lg:p-12">
          <div>
            <h3 className="font-display text-3xl lg:text-4xl">{t.hourTitle}</h3>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-200">{t.hourText}</p>
          </div>
          <Link href={`${prefix}/city-tour`} className="shrink-0 rounded-md bg-gold px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-gold-light">{t.hourLink}</Link>
        </div>
      </div>
    </section>
  );
}
