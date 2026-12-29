'use client';

import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './whatsapp-icon';
import { PHONE_DISPLAY, TEL_HREF, whatsappHref } from '@/lib/contact';

const copy = {
  en: {
    heading: 'Ready when you are',
    text: 'Send us your pickup, drop-off and time. We answer day and night with one fixed price.',
    whatsapp: 'Message on WhatsApp',
    message: (url: string) => `Hello Bahrain Transport Group! I am on this page: ${url} and I would like to book a ride.`,
  },
  ar: {
    heading: 'جاهزون متى احتجت إلينا',
    text: 'أرسل لنا مكان الانطلاق والوجهة والوقت، ونرد عليك ليلاً أو نهاراً بسعر واحد ثابت.',
    whatsapp: 'راسلنا على واتساب',
    message: (url: string) => `مرحباً بحرين ترانسبورت جروب! أنا في هذه الصفحة: ${url} وأرغب في حجز رحلة.`,
  },
};

export function CTASection({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const pathname = usePathname();

  return (
    <section className="bg-ink py-16 text-white lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="font-display text-3xl lg:text-4xl">{t.heading}</h2>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-slate-200">{t.text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref(t.message(`https://bahraintransportgroup.com${pathname}`))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-[#0f7a43] px-6 py-3.5 font-semibold transition-colors hover:bg-[#0b6135]"
          >
            <WhatsAppIcon />
            {t.whatsapp}
          </a>
          <a
            href={TEL_HREF}
            className="hidden items-center justify-center gap-2.5 whitespace-nowrap rounded-md border border-slate-400 px-6 py-3.5 font-semibold transition-colors hover:border-gold hover:text-gold-light lg:flex"
          >
            <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
            <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
