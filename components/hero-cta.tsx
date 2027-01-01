'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from './whatsapp-icon';
import { bookingHref, headingIsTrip, offerFor } from '@/lib/offers';

/** Price and prefilled WhatsApp link for the page being viewed. */
export function useOffer(locale: 'en' | 'ar') {
  const pathname = usePathname();
  const offer = offerFor(pathname, locale);
  const [heading, setHeading] = useState<string>();

  useEffect(() => {
    const text = headingIsTrip(pathname) ? document.querySelector('h1')?.innerText : undefined;
    setHeading(text?.replace(/\s+/g, ' ').trim());
  }, [pathname]);

  return { price: offer.price, href: bookingHref(locale, offer.trip ?? heading) };
}

/** WhatsApp button for the top of a page on phones and tablets. Desktop headers keep their own layout. */
export function HeroCta({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const { price, href } = useOffer(locale);
  const isArabic = locale === 'ar';
  return (
    <div data-wa="page_header" className="my-6 lg:hidden">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-md bg-[#0f7a43] px-5 py-3 text-lg font-semibold text-white active:bg-[#0b6135] sm:w-fit"
      >
        <WhatsAppIcon className="h-6 w-6 shrink-0" />
        {isArabic ? 'اعرف سعرك عبر واتساب' : 'Get my price on WhatsApp'}
      </a>
      {price && (
        <p className="mt-2.5 text-base text-slate-200">
          <strong className="font-semibold text-white">{price}</strong> {isArabic ? 'للسيارة، ذهاب فقط' : 'per car, one way'}
        </p>
      )}
    </div>
  );
}
