'use client';

import { useEffect, useState } from 'react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { fleetVehicles } from '@/lib/fleet';
import { whatsappHref } from '@/lib/contact';

const field =
  'h-12 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 text-base text-ink placeholder:text-slate-500 focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold';
const label = 'mb-1.5 block text-sm font-medium text-slate-700';

export function QuickBooking() {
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
      `Vehicle: ${data.get('vehicle')}`,
    ].join('\n');
    window.open(whatsappHref(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 text-ink sm:p-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="qb-pickup" className={label}>Pickup</label>
          <input id="qb-pickup" name="pickup" required placeholder="Bahrain Airport" className={field} />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="qb-dropoff" className={label}>Drop-off</label>
          <input id="qb-dropoff" name="dropoff" required placeholder="Hotel, address or city" className={field} />
        </div>
        <div>
          <label htmlFor="qb-date" className={label}>Date</label>
          <input id="qb-date" name="date" type="date" required min={minDate} className={field} />
        </div>
        <div>
          <label htmlFor="qb-time" className={label}>Time</label>
          <input id="qb-time" name="time" type="time" required className={field} />
        </div>
        <div className="col-span-2">
          <label htmlFor="qb-vehicle" className={label}>Vehicle</label>
          <select id="qb-vehicle" name="vehicle" defaultValue="Any suitable car" className={field}>
            <option>Any suitable car</option>
            {fleetVehicles.map((v) => (
              <option key={v.slug} value={v.name}>{`${v.name} (${v.passengers} seats)`}</option>
            ))}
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
