'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import { whatsappHref } from '@/lib/contact';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import type { Car } from '@/lib/cars';
import { Stepper } from './stepper';

const copy = {
  en: {
    people: 'People', bags: 'Large bags', less: 'Fewer', more: 'More', car: 'Car', type: 'Type', seats: 'Passengers', bagsCol: 'Large bags',
    best: 'Best for', fits: 'Fits', no: 'Too small', none: 'No single car fits this group. We can send two cars with one price for both.',
    some: (n: number) => (n === 1 ? '1 car fits your group.' : `${n} cars fit your group.`), only: 'Show only cars that fit', ask: 'Ask for a price',
    message: (car: string) => `Hello, I would like a price with the ${car}.`, mPeople: 'People', mBags: 'Large bags', mTrip: 'From:\nTo:\nDate and time:',
  },
  ar: {
    people: 'الأشخاص', bags: 'الحقائب الكبيرة', less: 'أقل', more: 'أكثر', car: 'السيارة', type: 'النوع', seats: 'الركاب', bagsCol: 'حقائب كبيرة',
    best: 'الأنسب لـ', fits: 'مناسبة', no: 'صغيرة', none: 'لا تكفي سيارة واحدة لهذه المجموعة. يمكننا إرسال سيارتين بسعر واحد لهما.',
    some: (n: number) => `عدد السيارات المناسبة لمجموعتك: ${n}`, only: 'اعرض السيارات المناسبة فقط', ask: 'اسأل عن السعر',
    message: (car: string) => `مرحباً، أريد سعر رحلة بسيارة ${car}.`, mPeople: 'الأشخاص', mBags: 'الحقائب الكبيرة', mTrip: 'من:\nإلى:\nالتاريخ والوقت:',
  },
};

export function CarCompare({ cars, locale = 'en' }: { cars: Car[]; locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const [people, setPeople] = useState(4);
  const [bags, setBags] = useState(3);
  const [only, setOnly] = useState(false);
  const fits = (c: Car) => c.seats >= people && c.bags >= bags;
  const count = cars.filter(fits).length;
  const shown = only && count ? cars.filter(fits) : cars;

  return (
    <>
      <div className="flex flex-wrap items-end gap-x-10 gap-y-5 rounded-lg border border-slate-200 bg-sand p-4 sm:p-6">
        <Stepper label={t.people} value={people} min={1} max={14} onChange={setPeople} less={t.less} more={t.more} />
        <Stepper label={t.bags} value={bags} min={0} max={14} onChange={setBags} less={t.less} more={t.more} />
        <label className="flex min-h-[48px] cursor-pointer items-center gap-2.5 text-[15px] text-ink">
          <input type="checkbox" checked={only} onChange={(e) => setOnly(e.target.checked)} className="h-5 w-5 accent-[#0c1526]" />
          {t.only}
        </label>
      </div>
      <p className="mt-5 text-lg font-semibold text-ink" aria-live="polite">{count ? t.some(count) : t.none}</p>

      <ul className="mt-5 border-t border-slate-200" data-wa="compare_cars">
        {shown.map((c) => {
          const ok = fits(c);
          return (
            <li key={c.slug} className={`grid gap-x-6 gap-y-3 border-b border-slate-200 py-5 lg:grid-cols-[2fr_1fr_1fr_3fr_auto] lg:items-center ${ok ? '' : 'opacity-60'}`}>
              <div className="flex items-center justify-between gap-3 lg:block">
                <Link href={`${locale === 'ar' ? '/ar' : ''}/fleet/${c.slug}`} className="text-lg font-semibold text-ink underline-offset-4 hover:text-gold-dark hover:underline">{c.name}</Link>
                <p className={`inline-flex items-center gap-1 text-sm font-semibold ${ok ? 'text-[#0b6135]' : 'text-slate-600'} lg:flex`}>
                  {ok ? <Check className="h-4 w-4" aria-hidden="true" /> : <X className="h-4 w-4" aria-hidden="true" />}
                  {ok ? t.fits : t.no}
                </p>
              </div>
              <p className="text-slate-700 lg:text-center">{t.seats}: <strong className="text-ink">{c.seats}</strong><span className="lg:hidden">{locale === 'ar' ? '، ' : ', '}{t.bagsCol}: <strong className="text-ink">{c.bags}</strong></span></p>
              <p className="hidden text-slate-700 lg:block lg:text-center">{t.bagsCol}: <strong className="text-ink">{c.bags}</strong></p>
              <p className="text-[15px] leading-relaxed text-slate-700"><span className="font-semibold text-ink">{c.type}.</span> {c.bestFor}</p>
              <a
                href={whatsappHref([t.message(c.name), `${t.mPeople}: ${people}`, `${t.mBags}: ${bags}`, t.mTrip].join('\n'))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t.ask}: ${c.name}, WhatsApp`}
                className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-md bg-[#0f7a43] px-4 text-sm font-semibold text-white hover:bg-[#0b6135]"
              >
                <WhatsAppIcon />{t.ask}
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}
