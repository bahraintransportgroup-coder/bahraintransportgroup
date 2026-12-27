'use client';

import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './whatsapp-icon';
import { TEL_HREF, whatsappHref } from '@/lib/contact';

interface WhatsAppButtonProps {
  locale?: 'en' | 'ar';
}

export function WhatsAppButton({ locale = 'en' }: WhatsAppButtonProps) {
  const isArabic = locale === 'ar';
  const isHome = ['/', '/ar'].includes(usePathname().replace(/\/$/, '') || '/');
  const callLabel = isArabic ? 'اتصل' : 'Call';
  const chatLabel = isArabic ? 'واتساب' : 'WhatsApp';

  return (
    <>
      {/* Mobile: fixed action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ink-line bg-ink pb-[env(safe-area-inset-bottom)] lg:hidden">
        <a href={TEL_HREF} className="flex h-14 items-center justify-center gap-2 font-semibold text-white">
          <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
          {callLabel}
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-2 bg-[#0f7a43] font-semibold text-white"
        >
          <WhatsAppIcon />
          {chatLabel}
        </a>
      </div>

      {/* Homepage: large button on every screen size. Other pages: smaller, desktop only */}
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isArabic ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        className={`fixed right-4 z-40 items-center justify-center rounded-full text-white shadow-xl transition-colors lg:bottom-6 lg:right-6 ${
          isHome
            ? 'bottom-[calc(4.5rem+env(safe-area-inset-bottom))] flex h-[72px] w-[72px] bg-[#25D366] ring-4 ring-white hover:bg-[#1ebe5b] lg:h-24 lg:w-24'
            : 'hidden h-14 w-14 bg-[#0f7a43] hover:bg-[#0b6135] lg:flex'
        }`}
      >
        <WhatsAppIcon className={isHome ? 'h-11 w-11 lg:h-[60px] lg:w-[60px]' : 'h-7 w-7'} />
      </a>
    </>
  );
}
