'use client';

import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { whatsappHref } from '@/lib/contact';
import { trackWhatsApp } from '@/lib/analytics';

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
    tabsLabel: 'Type of ride', tabs: { transfer: 'Transfer', hourly: 'By the hour', trip: 'Day trip' },
    type: 'Type of ride', length: 'Hire length', lengths: ['4 hours', '8 hours', '12 hours'],
    place: 'Where to', places: ['Bahrain Fort', 'Bahrain National Museum', 'Pearling Path, Muharraq', 'Manama Souq', 'Tree of Life', 'Bahrain International Circuit', 'Several places'],
    addReturn: 'Add a return trip', returnDate: 'Return date', returnTime: 'Return time',
  },
  ar: {
    pickup: 'مكان الانطلاق', pickupHint: 'مطار البحرين', dropoff: 'الوجهة', dropoffHint: 'فندق أو عنوان أو مدينة',
    date: 'التاريخ', time: 'الوقت', passengers: 'عدد الركاب', luggage: 'الأمتعة',
    passengerOptions: ['1', '2', '3', '4', '5', '6', '7', '8 أو أكثر'],
    luggageOptions: ['بدون أمتعة', 'حقيبة واحدة', 'حقيبتان', '3 حقائب', '4 حقائب', '5 حقائب', '6 حقائب', '7 حقائب أو أكثر'],
    submit: 'احصل على السعر عبر واتساب',
    note: 'يفتح واتساب وتفاصيل رحلتك مكتوبة وجاهزة للإرسال.',
    message: 'مرحباً بحرين ترانسبورت جروب، أرغب في عرض سعر ثابت لهذه الرحلة:',
    tabsLabel: 'نوع الرحلة', tabs: { transfer: 'توصيل', hourly: 'بالساعة', trip: 'رحلة سياحية' },
    type: 'نوع الرحلة', length: 'مدة الاستئجار', lengths: ['4 ساعات', '8 ساعات', '12 ساعة'],
    place: 'المكان', places: ['قلعة البحرين', 'متحف البحرين الوطني', 'طريق اللؤلؤ في المحرق', 'سوق المنامة', 'شجرة الحياة', 'حلبة البحرين الدولية', 'أكثر من مكان'],
    addReturn: 'أضف رحلة العودة', returnDate: 'تاريخ العودة', returnTime: 'وقت العودة',
  },
};

type Mode = 'transfer' | 'hourly' | 'trip';

interface QuickBookingProps {
  /** Lets visitors switch to hourly hire or a day trip */
  withTabs?: boolean;
  defaultPickup?: string;
  defaultDropoff?: string;
  locale?: 'en' | 'ar';
}

export function QuickBooking({ defaultPickup, defaultDropoff, locale = 'en', withTabs = false }: QuickBookingProps) {
  const t = copy[locale];
  const [minDate, setMinDate] = useState<string>();
  const [date, setDate] = useState('');
  const [mode, setMode] = useState<Mode>('transfer');
  const [hasReturn, setHasReturn] = useState(false);

  useEffect(() => {
    // Bahrain local date, whatever timezone the visitor books from
    setMinDate(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bahrain' }).format(new Date()));
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const line = (name: string, text: string) => data.get(name) && `${text}: ${data.get(name)}`;
    const message = [
      t.message,
      withTabs && `${t.type}: ${t.tabs[mode]}`,
      line('pickup', t.pickup),
      line('dropoff', t.dropoff),
      line('place', t.place),
      line('length', t.length),
      line('date', t.date),
      line('time', t.time),
      line('returnDate', t.returnDate),
      line('returnTime', t.returnTime),
      line('passengers', t.passengers),
      line('luggage', t.luggage),
    ].filter(Boolean).join('\n');
    trackWhatsApp('booking_form');
    window.open(whatsappHref(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 text-ink sm:p-6">
      {withTabs && (
        <fieldset className="mb-5">
          <legend className="sr-only">{t.tabsLabel}</legend>
          <div className="grid grid-cols-3 gap-1 rounded-md bg-sand p-1">
            {(Object.keys(t.tabs) as Mode[]).map((m) => (
              <label key={m} className="cursor-pointer">
                <input type="radio" name="mode" value={m} checked={mode === m} onChange={() => setMode(m)} className="peer sr-only" />
                <span className="flex h-11 items-center justify-center rounded text-center text-sm font-semibold text-slate-700 transition-colors hover:text-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-gold sm:text-[15px]">
                  {t.tabs[m]}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="qb-pickup" className={label}>{t.pickup}</label>
          <input id="qb-pickup" name="pickup" required defaultValue={defaultPickup} placeholder={t.pickupHint} className={field} />
        </div>
        {mode === 'transfer' && (
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor="qb-dropoff" className={label}>{t.dropoff}</label>
            <input id="qb-dropoff" name="dropoff" required defaultValue={defaultDropoff} placeholder={t.dropoffHint} className={field} />
          </div>
        )}
        {mode === 'trip' && (
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor="qb-place" className={label}>{t.place}</label>
            <select id="qb-place" name="place" className={field}>
              {t.places.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        )}
        {mode === 'hourly' && (
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor="qb-length" className={label}>{t.length}</label>
            <select id="qb-length" name="length" className={field}>
              {t.lengths.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        )}
        <div>
          <label htmlFor="qb-date" className={label}>{t.date}</label>
          <input id="qb-date" name="date" type="date" required min={minDate} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="qb-time" className={label}>{t.time}</label>
          <input id="qb-time" name="time" type="time" required className={field} />
        </div>
        {withTabs && mode === 'transfer' && (
          <div className="col-span-2">
            <label className="flex w-fit cursor-pointer items-center gap-2.5 py-1 text-[15px] font-medium text-ink">
              <input type="checkbox" checked={hasReturn} onChange={(e) => setHasReturn(e.target.checked)} className="h-5 w-5 accent-[#0c1526]" />
              {t.addReturn}
            </label>
          </div>
        )}
        {withTabs && mode === 'transfer' && hasReturn && (
          <>
            <div>
              <label htmlFor="qb-return-date" className={label}>{t.returnDate}</label>
              <input id="qb-return-date" name="returnDate" type="date" required min={date || minDate} className={field} />
            </div>
            <div>
              <label htmlFor="qb-return-time" className={label}>{t.returnTime}</label>
              <input id="qb-return-time" name="returnTime" type="time" required className={field} />
            </div>
          </>
        )}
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
