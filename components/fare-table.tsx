import Link from 'next/link';
import { fares } from '@/lib/fares';
import { bookingHref, tripName } from '@/lib/offers';
import { WhatsAppIcon } from './whatsapp-icon';

const copy = {
  en: {
    heading: 'Taxi prices from Bahrain',
    toHeading: 'Taxi prices to Bahrain', toRoute: 'To Bahrain from',
    route: 'From Bahrain to', price: 'One way, per car',
    amount: (bhd: number) => `From ${bhd} BHD`,
    book: 'Book',
    note: 'These are starting prices, and they are the same in both directions. Your price depends on the number of passengers, the car, causeway conditions, events and public holidays. We confirm it on WhatsApp before pickup, and it does not change after that.',
    more: 'We also drive to other cities in Saudi Arabia, the UAE and Oman. Ask us for a price.',
  },
  ar: {
    heading: 'أسعار التاكسي من البحرين',
    toHeading: 'أسعار التاكسي إلى البحرين', toRoute: 'إلى البحرين من',
    route: 'من البحرين إلى', price: 'ذهاب فقط، للسيارة',
    amount: (bhd: number) => `من ${bhd} ديناراً`,
    book: 'احجز',
    note: 'هذه أسعار تبدأ منها الرحلة، وهي نفسها في الاتجاهين. يعتمد سعرك على عدد الركاب والسيارة وحالة الجسر والفعاليات والعطلات الرسمية. نؤكد السعر عبر واتساب قبل الانطلاق، ولا يتغير بعد ذلك.',
    more: 'نصل أيضاً إلى مدن أخرى في السعودية والإمارات وعُمان. اسألنا عن السعر.',
  },
};

/** Starting prices from lib/fares. `current` highlights the route of the page it is on, `toBahrain` words it for the way back. */
export function FareTable({ locale = 'en', current, toBahrain = false }: { locale?: 'en' | 'ar'; current?: string; toBahrain?: boolean }) {
  const t = copy[locale];
  return (
    <section className="mb-16 text-start">
      <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">{toBahrain ? t.toHeading : t.heading}</h2>
      <table className="w-full border-t border-slate-200">
        <thead>
          <tr className="border-b border-slate-200 text-sm text-slate-600">
            <th scope="col" className="px-3 py-3 text-start font-semibold">{toBahrain ? t.toRoute : t.route}</th>
            <th scope="col" className="px-3 py-3 text-end font-semibold">{t.price}</th>
            <th scope="col" className="py-3"><span className="sr-only">{t.book}</span></th>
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
              <td className="whitespace-nowrap px-1 py-3 text-end font-semibold text-ink sm:px-3">{t.amount(f.bhd)}</td>
              <td className="w-px py-1.5 ps-2 text-end">
                <a
                  href={bookingHref(locale, tripName(f[locale], toBahrain, locale))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.book}: ${tripName(f[locale], toBahrain, locale)}, WhatsApp`}
                  className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-md bg-[#0f7a43] text-sm font-semibold text-white hover:bg-[#0b6135] sm:px-4"
                >
                  <WhatsAppIcon />
                  <span className="hidden sm:inline">{t.book}</span>
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">{t.note} {t.more}</p>
    </section>
  );
}
