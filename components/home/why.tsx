import Image from 'next/image';
import { photoFor } from '@/lib/photos';

const photos = [
  { src: '/hero/slide-4.webp', en: 'Chauffeur holding a name board beside a black car at Bahrain International Airport', ar: 'سائق يحمل لوحة باسم المسافر بجانب سيارة سوداء في مطار البحرين الدولي' },
  { src: '/hero/slide-3.webp', en: 'Black SUV crossing the King Fahd Causeway at sunset', ar: 'سيارة دفع رباعي سوداء تعبر جسر الملك فهد عند الغروب' },
  null,
];

const copy = {
  en: {
    heading: 'What is different about a booked driver',
    cards: [
      ['Met at arrivals, by name', 'We follow your flight. If you land late, the pickup moves with you at no extra charge.'],
      ['One car across the border', 'The same car and driver take you from your door in Bahrain to your door in Saudi Arabia.'],
      ['The price you agree is the price you pay', 'Causeway tolls, airport parking and standard waiting time are already in the quote.'],
    ],
  },
  ar: {
    heading: 'ما الذي يختلف مع السائق المحجوز؟',
    cards: [
      ['نستقبلك باسمك في صالة الوصول', 'نتابع رحلتك الجوية. إذا تأخرت الطائرة يتغير موعد الاستقبال معها دون رسوم إضافية.'],
      ['سيارة واحدة عبر الحدود', 'السيارة نفسها والسائق نفسه من باب بيتك في البحرين إلى باب وجهتك في السعودية.'],
      ['السعر المتفق عليه هو ما تدفعه', 'رسوم الجسر ومواقف المطار ووقت الانتظار المعتاد كلها ضمن السعر.'],
    ],
  },
};

export function HomeWhy({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const toll = photoFor('blog/king-fahd-causeway-toll-price-2026');
  return (
    <section className="bg-sand py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{t.heading}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3 lg:gap-6">
          {t.cards.map(([title, text], i) => {
            const photo = photos[i];
            return (
              <div key={title}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-ink">
                  <Image src={photo?.src ?? toll.src} alt={photo ? photo[locale] : toll.alt[locale]} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-700">{text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
