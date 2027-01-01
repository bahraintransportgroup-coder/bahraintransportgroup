'use client';

import { usePathname } from 'next/navigation';
import { useOffer } from './hero-cta';
import { WhatsAppIcon } from './whatsapp-icon';

interface WhatsAppButtonProps {
  locale?: 'en' | 'ar';
}

export function WhatsAppButton({ locale = 'en' }: WhatsAppButtonProps) {
  const isArabic = locale === 'ar';
  const pathname = usePathname();
  const isHome = ['/', '/ar'].includes(pathname.replace(/\/$/, '') || '/');
  const { price, href } = useOffer(locale);

  return (
    <>
      {/* Mobile: fixed WhatsApp bar. No call option, bookings are taken by message only */}
      {!pathname.startsWith('/admin') && (
        <div data-wa="sticky_bar" className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-line bg-ink pb-[env(safe-area-inset-bottom)] lg:hidden">
          <div className="flex h-16 items-center gap-3 px-3">
            <p className="shrink-0 leading-tight text-white">
              <span className="block text-[15px] font-semibold">{price ?? (isArabic ? 'سعر ثابت' : 'Fixed price')}</span>
              <span className="block text-xs text-slate-300">
                {price ? (isArabic ? 'للسيارة، ذهاب فقط' : 'per car, one way') : isArabic ? 'ليلاً ونهاراً' : 'Day and night'}
              </span>
            </p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-md bg-[#0f7a43] font-semibold text-white active:bg-[#0b6135]"
            >
              <WhatsAppIcon className="h-6 w-6 shrink-0" />
              {isArabic ? 'احجز عبر واتساب' : 'Book on WhatsApp'}
            </a>
          </div>
        </div>
      )}

      {/* Homepage: large button on every screen size. Other pages: smaller, desktop only */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-wa="round_button"
        aria-label={isArabic ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        className={`fixed right-4 z-40 items-center justify-center rounded-full text-white shadow-xl transition-colors lg:bottom-6 lg:right-6 ${
          isHome
            ? 'bottom-[calc(5rem+env(safe-area-inset-bottom))] flex h-[72px] w-[72px] bg-[#25D366] ring-4 ring-white hover:bg-[#1ebe5b] lg:h-24 lg:w-24'
            : 'hidden h-14 w-14 bg-[#0f7a43] hover:bg-[#0b6135] lg:flex'
        }`}
      >
        <WhatsAppIcon className={isHome ? 'h-11 w-11 lg:h-[60px] lg:w-[60px]' : 'h-7 w-7'} />
      </a>
    </>
  );
}
