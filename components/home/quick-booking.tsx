'use client';

import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { whatsappHref } from '@/lib/contact';

const field =
  'h-12 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 text-base text-ink placeholder:text-slate-500 focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold';
const label = 'mb-1.5 block text-sm font-medium text-slate-700';

const passengerOptions = ['1', '2', '3', '4', '5', '6', '7', '8 or more'];
const luggageOptions = ['No luggage', '1 bag', '2 bags', '3 bags', '4 bags', '5 bags', '6 bags', '7 or more bags'];

interface QuickBookingProps {
  defaultPickup?: string;
  defaultDropoff?: string;
}

export function QuickBooking({ defaultPickup, defaultDropoff }: QuickBookingProps) {
  const [minDate, setMinDate] = useState<string>();

  useEffect(() => {
    // Bahrain local date, whatever timezone the visitor books from
    setMinDate(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bahrain' }).format(new Date()));
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      'Hello Bahrain Transport Group, I would like a fixed quote for this ride:',
      `Pickup: ${data.get('pickup')}`,
      `Drop-off: ${data.get('dropoff')}`,
      `Date: ${data.get('date')}`,
      `Time: ${data.get('time')}`,
      `Passengers: ${data.get('passengers')}`,
      `Luggage: ${data.get('luggage')}`,
    ].join('\n');
    window.open(whatsappHref(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 text-ink sm:p-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="qb-pickup" className={label}>Pickup</label>
          <input id="qb-pickup" name="pickup" required defaultValue={defaultPickup} placeholder="Bahrain Airport" className={field} />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="qb-dropoff" className={label}>Drop-off</label>
          <input id="qb-dropoff" name="dropoff" required defaultValue={defaultDropoff} placeholder="Hotel, address or city" className={field} />
        </div>
        <div>
          <label htmlFor="qb-date" className={label}>Date</label>
          <input id="qb-date" name="date" type="date" required min={minDate} className={field} />
        </div>
        <div>
          <label htmlFor="qb-time" className={label}>Time</label>
          <input id="qb-time" name="time" type="time" required className={field} />
        </div>
        <div>
          <label htmlFor="qb-passengers" className={label}>Passengers</label>
          <select id="qb-passengers" name="passengers" defaultValue="1" className={field}>
            {passengerOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="qb-luggage" className={label}>Luggage</label>
          <select id="qb-luggage" name="luggage" defaultValue="1 bag" className={field}>
            {luggageOptions.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <button type="submit" className="mt-5 flex h-[52px] w-full items-center justify-center gap-2.5 rounded-md bg-[#0f7a43] text-base font-semibold text-white transition-colors hover:bg-[#0b6135]">
        <WhatsAppIcon />
        Get my price on WhatsApp
      </button>
      <p className="mt-3 text-center text-sm text-slate-600">Opens WhatsApp with your trip details filled in.</p>
    </form>
  );
}
