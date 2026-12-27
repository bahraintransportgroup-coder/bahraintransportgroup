'use client';

import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { whatsappHref } from '@/lib/contact';

const field =
  'h-12 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 text-base text-ink placeholder:text-slate-500 focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold';
const label = 'mb-1.5 block text-sm font-medium text-slate-700';

const copy = {
  en: {
    pickup: 'Pickup', pickupHint: 'Bahrain Airport', dropoff: 'Drop-off', dropoffHint: 'Hotel, address or city',
    date: 'Date', time: 'Time', passengers: 'Passengers', luggage: 'Luggage',
    passengerOptions: ['1', '2', '3', '4', '5', '6', '7', '8 or more'],
    luggageOptions: ['No luggage', '1 bag', '2 bags', '3 bags', '4 bags', '5 bags', '6 bags', '7 or more bags'],
    submit: 'Get my price on WhatsApp',
    note: 'Opens WhatsApp with your trip details filled in.',
    message: 'Hello Bahrain Transport Group, I would like a fixed quote for this ride:',
  },
  ar: {
    pickup: 'مكان الانطلاق', pickupHint: 'مطار البحرين', dropoff: 'الوجهة', dropoffHint: 'فندق أو عنوان أو مدينة',
    date: 'التاريخ', time: 'الوقت', passengers: 'عدد الركاب', luggage: 'الأمتعة',
    passengerOptions: ['1', '2', '3', '4', '5', '6', '7', '8 أو أكثر'],
    luggageOptions: ['بدون أمتعة', 'حقيبة واحدة', 'حقيبتان', '3 حقائب', '4 حقائب', '5 حقائب', '6 حقائب', '7 حقائب أو أكثر'],
    submit: 'احصل على السعر عبر واتساب',
    note: 'يفتح واتساب وتفاصيل رحلتك مكتوبة وجاهزة للإرسال.',
    message: 'مرحباً بحرين ترانسبورت جروب، أرغب في عرض سعر ثابت لهذه الرحلة:',
  },
};

interface QuickBookingProps {
  defaultPickup?: string;
  defaultDropoff?: string;
  locale?: 'en' | 'ar';
}

export function QuickBooking({ defaultPickup, defaultDropoff, locale = 'en' }: QuickBookingProps) {
  const t = copy[locale];
  const [minDate, setMinDate] = useState<string>();

  useEffect(() => {
    // Bahrain local date, whatever timezone the visitor books from
    setMinDate(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bahrain' }).format(new Date()));
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      t.message,
      `${t.pickup}: ${data.get('pickup')}`,
      `${t.dropoff}: ${data.get('dropoff')}`,
      `${t.date}: ${data.get('date')}`,
      `${t.time}: ${data.get('time')}`,
      `${t.passengers}: ${data.get('passengers')}`,
      `${t.luggage}: ${data.get('luggage')}`,
    ].join('\n');
    window.open(whatsappHref(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 text-ink sm:p-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="qb-pickup" className={label}>{t.pickup}</label>
          <input id="qb-pickup" name="pickup" required defaultValue={defaultPickup} placeholder={t.pickupHint} className={field} />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="qb-dropoff" className={label}>{t.dropoff}</label>
          <input id="qb-dropoff" name="dropoff" required defaultValue={defaultDropoff} placeholder={t.dropoffHint} className={field} />
        </div>
        <div>
          <label htmlFor="qb-date" className={label}>{t.date}</label>
          <input id="qb-date" name="date" type="date" required min={minDate} className={field} />
        </div>
        <div>
          <label htmlFor="qb-time" className={label}>{t.time}</label>
          <input id="qb-time" name="time" type="time" required className={field} />
        </div>
        <div>
          <label htmlFor="qb-passengers" className={label}>{t.passengers}</label>
          <select id="qb-passengers" name="passengers" defaultValue="1" className={field}>
            {t.passengerOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="qb-luggage" className={label}>{t.luggage}</label>
          <select id="qb-luggage" name="luggage" defaultValue={t.luggageOptions[1]} className={field}>
            {t.luggageOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <button type="submit" className="mt-5 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-md bg-[#0f7a43] text-base font-semibold text-white transition-colors hover:bg-[#0b6135]">
        <WhatsAppIcon />
        {t.submit}
      </button>
      <p className="mt-3 text-center text-sm text-slate-600">{t.note}</p>
    </form>
  );
}
