import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './whatsapp-icon';
import { TEL_HREF, whatsappHref } from '@/lib/contact';

interface WhatsAppButtonProps {
  locale?: 'en' | 'ar';
}

export function WhatsAppButton({ locale = 'en' }: WhatsAppButtonProps) {
  const isArabic = locale === 'ar';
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

      {/* Desktop: single floating button */}
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isArabic ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#0f7a43] text-white shadow-lg transition-colors hover:bg-[#0b6135] lg:flex"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  );
}
