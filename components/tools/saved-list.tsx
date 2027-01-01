'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { readSaved, SAVED_EVENT, toggleSaved, type SavedPage } from '@/lib/saved';
import { whatsappHref } from '@/lib/contact';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

const copy = {
  en: {
    empty: 'Nothing saved yet. Open a route, hotel or tour plan and press Save at the top of the page.',
    remove: 'Remove', ask: 'Ask for prices on WhatsApp', message: 'Hello, I would like a price for these trips:',
    start: 'Start here', links: [['/trip-planner', 'Trip planner'], ['/tour-plans', 'Tour plans'], ['/saudi-city-transfer', 'Saudi cities']],
  },
  ar: {
    empty: 'لا توجد صفحات محفوظة بعد. افتح أي رحلة أو فندق أو برنامج، ثم اضغط "حفظ" في أعلى الصفحة.',
    remove: 'إزالة', ask: 'اسأل عن الأسعار عبر واتساب', message: 'مرحباً، أريد سعر هذه الرحلات:',
    start: 'ابدأ من هنا', links: [['/ar/trip-planner', 'مخطط الرحلة'], ['/ar/tour-plans', 'برامج الرحلات'], ['/ar/saudi-city-transfer', 'مدن السعودية']],
  },
};

export function SavedList({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const [list, setList] = useState<SavedPage[] | null>(null);

  useEffect(() => {
    const sync = () => setList(readSaved());
    sync();
    window.addEventListener(SAVED_EVENT, sync);
    return () => window.removeEventListener(SAVED_EVENT, sync);
  }, []);

  if (!list) return <div className="min-h-[160px]" />;
  if (!list.length) {
    return (
      <>
        <p className="text-lg text-slate-700">{t.empty}</p>
        <h2 className="mt-10 font-display text-2xl text-ink">{t.start}</h2>
        <ul className="mt-4 border-t border-slate-200">
          {t.links.map(([href, name]) => (
            <li key={href} className="border-b border-slate-200"><Link href={href} className="block py-4 font-semibold text-ink hover:text-gold-dark">{name}</Link></li>
          ))}
        </ul>
      </>
    );
  }
  return (
    <>
      <ul className="border-t border-slate-200">
        {list.map((p) => (
          <li key={p.href} className="flex items-center justify-between gap-4 border-b border-slate-200">
            <Link href={p.href} className="flex-1 py-4 text-lg font-semibold text-ink hover:text-gold-dark">{p.title}</Link>
            <button type="button" onClick={() => toggleSaved(p)} aria-label={`${t.remove}: ${p.title}`} className="flex h-11 w-11 items-center justify-center rounded-md text-slate-600 hover:bg-sand hover:text-ink">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <a
        href={whatsappHref([t.message, ...list.slice(0, 10).map((p) => `- ${p.title}`)].join('\n'))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex min-h-[52px] items-center gap-2.5 rounded-md bg-[#0f7a43] px-6 font-semibold text-white hover:bg-[#0b6135]"
      >
        <WhatsAppIcon />
        {t.ask}
      </a>
    </>
  );
}
