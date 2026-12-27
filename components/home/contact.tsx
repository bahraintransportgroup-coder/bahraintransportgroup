import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { PHONE_DISPLAY, TEL_HREF, whatsappHref } from '@/lib/contact';

const stepsEn = [
  { title: 'Send your trip', text: 'Pickup, drop-off and time, by WhatsApp or phone.' },
  { title: 'Get a fixed price', text: 'We reply with the full cost. It does not change later.' },
  { title: 'Meet your driver', text: 'You receive their contact details before pickup.' },
];

const copy = {
  en: {
    heading: 'Ready when you are', text: 'We answer day and night, in English and Arabic.', whatsapp: 'Message on WhatsApp',
    message: 'Hello Bahrain Transport Group, I would like to book a ride.', steps: stepsEn,
  },
  ar: {
    heading: 'جاهزون متى احتجت إلينا', text: 'نرد عليك ليلاً ونهاراً، بالعربية والإنجليزية.', whatsapp: 'راسلنا على واتساب',
    message: 'مرحباً بحرين ترانسبورت جروب، أرغب في حجز رحلة.',
    steps: [
      { title: 'أرسل تفاصيل رحلتك', text: 'مكان الانطلاق والوجهة والوقت، عبر واتساب أو الهاتف.' },
      { title: 'استلم سعراً ثابتاً', text: 'نرد عليك بالتكلفة كاملة، ولا تتغير بعد ذلك.' },
      { title: 'قابل سائقك', text: 'تصلك بيانات التواصل مع السائق قبل موعد الانطلاق.' },
    ],
  },
};

export function HomeContact({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  return (
    <section className="bg-ink py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <h2 className="[text-wrap:balance] font-display text-4xl lg:text-5xl">{t.heading}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-200">{t.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref(t.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-[#0f7a43] px-6 py-3.5 font-semibold transition-colors hover:bg-[#0b6135]"
            >
              <WhatsAppIcon />
              {t.whatsapp}
            </a>
            <a href={TEL_HREF} className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-md border border-slate-400 px-6 py-3.5 font-semibold transition-colors hover:border-gold hover:text-gold-light">
              <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
        <ol className="border-t border-ink-line">
          {t.steps.map((s, i) => (
            <li key={s.title} className="flex gap-6 border-b border-ink-line py-5">
              <span className="font-display text-3xl leading-none text-gold" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-slate-300">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
