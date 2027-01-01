'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Search, X } from 'lucide-react';
import { searchPages, type SearchEntry } from '@/lib/search';
import { bookingHref } from '@/lib/offers';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

const copy = {
  en: {
    open: 'Search', label: 'Search routes, cities, hotels and guides', hint: 'Where to? Try Khobar or Dammam Airport', close: 'Close search',
    popular: 'People often look for', none: 'Nothing found. Ask us on WhatsApp, we may still drive there.', ask: 'Ask on WhatsApp', failed: 'Search could not load. Check your connection and open it again.',
    saved: 'Your saved trips', savedHref: '/saved',
    links: [['/bahrain-to-khobar-taxi', 'Bahrain to Khobar'], ['/bahrain-to-dammam-airport-taxi', 'Bahrain to Dammam Airport'], ['/airport-transfer', 'Bahrain Airport taxi'], ['/trip-planner', 'Trip planner'], ['/tour-plans', 'Tour plans']],
  },
  ar: {
    open: 'بحث', label: 'ابحث عن الرحلات والمدن والفنادق والأدلة', hint: 'إلى أين؟ جرّب الخبر أو مطار الدمام', close: 'إغلاق البحث',
    popular: 'الأكثر بحثاً', none: 'لا توجد نتائج. اسألنا عبر واتساب، فقد نصل إلى وجهتك.', ask: 'اسأل عبر واتساب', failed: 'تعذر تحميل البحث. تحقق من الاتصال وافتحه مرة أخرى.',
    saved: 'رحلاتك المحفوظة', savedHref: '/ar/saved',
    links: [['/ar/bahrain-to-khobar-taxi', 'البحرين إلى الخبر'], ['/ar/bahrain-to-dammam-airport-taxi', 'البحرين إلى مطار الدمام'], ['/ar/airport-transfer', 'توصيل مطار البحرين'], ['/ar/trip-planner', 'مخطط الرحلة'], ['/ar/tour-plans', 'برامج الرحلات']],
  },
};

const row = 'flex min-h-[52px] items-center justify-between gap-4 border-b border-slate-200 py-3 text-ink hover:text-gold-dark focus-visible:text-gold-dark';

export function SiteSearch({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => dialog.current?.close(), [pathname]);

  const open = () => {
    dialog.current?.showModal();
    setFailed(false);
    if (index) return;
    fetch(`/search-index/${locale}/`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(setIndex)
      .catch(() => setFailed(true));
  };

  const results = useMemo(() => (index ? searchPages(index, query) : []), [index, query]);
  const typed = query.trim().length > 1;
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" onClick={open} aria-label={t.open} className="flex h-11 w-11 items-center justify-center rounded-md text-white transition-colors hover:text-gold-light">
        <Search className="h-5 w-5" aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        aria-label={t.open}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 mx-auto h-[100dvh] max-h-none w-full max-w-none bg-white p-0 text-ink backdrop:bg-ink/70 sm:mt-16 sm:h-auto sm:max-h-[80vh] sm:max-w-2xl sm:rounded-lg"
      >
        <div className="p-4 sm:p-6">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (typed && results[0]) window.location.href = results[0].h;
            }}
            className="flex items-center gap-2"
          >
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={t.label}
              placeholder={t.hint}
              autoComplete="off"
              enterKeyHint="search"
              className="h-12 min-w-0 flex-1 rounded-md border border-slate-300 px-3 text-base placeholder:text-slate-500 focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <button type="button" onClick={close} aria-label={t.close} className="flex h-12 w-11 shrink-0 items-center justify-center rounded-md hover:bg-sand">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-5" aria-live="polite">
            {failed && typed ? (
              <p className="text-slate-700">{t.failed}</p>
            ) : typed && index && results.length === 0 ? (
              <div data-wa="search">
                <p className="text-slate-700">{t.none}</p>
                <a href={bookingHref(locale, query.trim())} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[#0f7a43] px-5 font-semibold text-white hover:bg-[#0b6135]">
                  <WhatsAppIcon />{t.ask}
                </a>
              </div>
            ) : typed ? (
              <ul className="border-t border-slate-200">
                {results.map((r) => (
                  <li key={r.h}>
                    <Link href={r.h} prefetch={false} onClick={close} className={row}>
                      <span className="font-semibold">{r.t}</span>
                      <span className="shrink-0 text-sm text-slate-600">{r.g}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <>
                <p className="text-sm font-semibold text-slate-600">{t.popular}</p>
                <ul className="mt-2 border-t border-slate-200">
                  {t.links.map(([href, name]) => (
                    <li key={href}><Link href={href} prefetch={false} onClick={close} className={`${row} font-semibold`}>{name}</Link></li>
                  ))}
                  <li><Link href={t.savedHref} prefetch={false} onClick={close} className={`${row} font-semibold`}>{t.saved}<Heart className="h-4 w-4" aria-hidden="true" /></Link></li>
                </ul>
              </>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
