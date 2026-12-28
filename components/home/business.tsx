import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { photoFor } from '@/lib/photos';
import { whatsappHref } from '@/lib/contact';

const copy = {
  en: {
    heading: 'Transport for companies and travel agents',
    text: 'One contact for airport pickups, meetings, delegations and staff trips to Saudi Arabia.',
    points: ['Fixed quotes for each trip', 'Consolidated invoicing for business accounts', 'Sedans, SUVs and 7-seat vans', 'English and Arabic-speaking drivers'],
    ask: 'Ask about an account', message: 'Hello Bahrain Transport Group, I would like to discuss transport for my company or agency.', more: 'Corporate travel',
  },
  ar: {
    heading: 'النقل للشركات ووكلاء السفر',
    text: 'جهة تواصل واحدة لاستقبال المطار والاجتماعات والوفود ورحلات الموظفين إلى السعودية.',
    points: ['سعر ثابت لكل رحلة', 'فواتير مجمعة لحسابات الشركات', 'سيارات سيدان ودفع رباعي وفانات بسبعة مقاعد', 'سائقون يتحدثون العربية والإنجليزية'],
    ask: 'اسأل عن حساب للشركة', message: 'مرحباً بحرين ترانسبورت جروب، أرغب في مناقشة خدمات النقل لشركتي أو وكالتي.', more: 'نقل الشركات',
  },
};

export function HomeBusiness({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const photo = photoFor('bahrain-business-transfer/bahrain-financial-harbour');
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{t.heading}</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-700">{t.text}</p>
          <ul className="mt-6 space-y-3">
            {t.points.map((p) => (
              <li key={p} className="flex gap-3 text-ink"><Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />{p}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={whatsappHref(t.message)} target="_blank" rel="noopener noreferrer" className="rounded-md bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-ink-light">{t.ask}</a>
            <Link href={`${locale === 'ar' ? '/ar' : ''}/corporate-travel`} className="font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">{t.more}</Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-ink">
          <Image src={photo.src} alt={photo.alt[locale]} fill sizes="(min-width: 1024px) 590px, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
