import Link from 'next/link';
import { fares } from '@/lib/fares';

const copy = {
  en: {
    heading: 'Taxi prices from Bahrain',
    route: 'From Bahrain to', price: 'One way, per car',
    amount: (bhd: number) => `From ${bhd} BHD`,
    note: 'These are starting prices. Your price depends on the number of passengers, the car, causeway conditions, events and public holidays. We confirm it on WhatsApp before pickup, and it does not change after that.',
    more: 'We also drive to other cities in Saudi Arabia, the UAE and Oman. Ask us for a price.',
  },
  ar: {
    heading: 'أسعار التاكسي من البحرين',
    route: 'من البحرين إلى', price: 'ذهاب فقط، للسيارة',
    amount: (bhd: number) => `من ${bhd} ديناراً`,
    note: 'هذه أسعار تبدأ منها الرحلة. يعتمد سعرك على عدد الركاب والسيارة وحالة الجسر والفعاليات والعطلات الرسمية. نؤكد السعر عبر واتساب قبل الانطلاق، ولا يتغير بعد ذلك.',
    more: 'نصل أيضاً إلى مدن أخرى في السعودية والإمارات وعُمان. اسألنا عن السعر.',
  },
};

/** Starting prices from lib/fares. `current` highlights the route of the page it is on. */
export function FareTable({ locale = 'en', current }: { locale?: 'en' | 'ar'; current?: string }) {
  const t = copy[locale];
  return (
    <section className="mb-16 text-start">
      <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">{t.heading}</h2>
      <table className="w-full border-t border-slate-200">
        <thead>
          <tr className="border-b border-slate-200 text-sm text-slate-600">
            <th scope="col" className="px-3 py-3 text-start font-semibold">{t.route}</th>
            <th scope="col" className="px-3 py-3 text-end font-semibold">{t.price}</th>
          </tr>
        </thead>
        <tbody>
          {fares.map((f) => (
            <tr key={f.id} className={`border-b border-slate-200 ${f.id === current ? 'bg-sand' : ''}`}>
              <th scope="row" className="px-3 py-3 text-start font-semibold text-ink">
                {f.href && f.id !== current ? (
                  <Link href={`${locale === 'ar' ? '/ar' : ''}${f.href}`} className="underline-offset-4 hover:text-gold-dark hover:underline">{f[locale]}</Link>
                ) : f[locale]}
              </th>
              <td className="whitespace-nowrap px-3 py-3 text-end font-semibold text-ink">{t.amount(f.bhd)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">{t.note} {t.more}</p>
    </section>
  );
}
