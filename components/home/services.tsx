import Link from 'next/link';
import { Car, Clock, Landmark, PlaneLanding, Route } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { whatsappHref } from '@/lib/contact';

const icons = [PlaneLanding, Route, Car, Clock, Landmark];
const hrefs = ['/airport-transfer', '/saudi-causeway', '/city-taxi', '/city-tour', '/things-to-do'];

const copy = {
  en: {
    heading: 'What do you need a driver for?',
    cards: [
      ['Airport transfers', 'Your driver waits in arrivals with your name and carries on to your door.'],
      ['Saudi and Gulf trips', 'Over the King Fahd Causeway to Khobar, Dammam, Riyadh and beyond.'],
      ['City rides', 'Point to point across Manama, Muharraq, Seef and Riffa.'],
      ['Hire by the hour', 'One car and driver for 4, 8 or 12 hours, with as many stops as you like.'],
      ['Day trips', 'Bahrain Fort, the Pearling Path, the souq and the Tree of Life.'],
    ],
    quoteTitle: 'Not sure what to book?',
    quoteText: 'Tell us the plan in your own words. We suggest the car and send one fixed price.',
    quoteButton: 'Ask on WhatsApp',
    message: 'Hello Bahrain Transport Group, I need help choosing a ride. My plan is:',
    more: 'Also available',
    others: [
      ['Hotel pickup', '/hotel-pickup'], ['Private chauffeur', '/chauffeur-service'], ['Weddings and events', '/wedding-transport'],
      ['Student transport', '/student-transport'], ['Pet transport', '/pet-transport'], ['Corporate travel', '/corporate-travel'],
    ],
  },
  ar: {
    heading: 'لأي رحلة تحتاج السائق؟',
    cards: [
      ['توصيل المطار', 'ينتظرك السائق في صالة الوصول بلوحة تحمل اسمك ويوصلك إلى باب وجهتك.'],
      ['السعودية والخليج', 'عبر جسر الملك فهد إلى الخبر والدمام والرياض وما بعدها.'],
      ['مشاوير المدينة', 'من نقطة إلى أخرى في المنامة والمحرق والسيف والرفاع.'],
      ['الاستئجار بالساعة', 'سيارة وسائق لمدة 4 أو 8 أو 12 ساعة، وتتوقف حيثما تشاء.'],
      ['رحلات سياحية', 'قلعة البحرين وطريق اللؤلؤ والسوق وشجرة الحياة.'],
    ],
    quoteTitle: 'لا تعرف ماذا تحجز؟',
    quoteText: 'اكتب لنا خطتك بكلماتك، ونقترح عليك السيارة ونرسل لك سعراً واحداً ثابتاً.',
    quoteButton: 'اسألنا على واتساب',
    message: 'مرحباً بحرين ترانسبورت جروب، أحتاج مساعدة في اختيار الرحلة. خطتي هي:',
    more: 'خدمات أخرى',
    others: [
      ['التوصيل من الفندق', '/hotel-pickup'], ['السائق الخاص', '/chauffeur-service'], ['الأعراس والمناسبات', '/wedding-transport'],
      ['نقل الطلاب', '/student-transport'], ['نقل الحيوانات الأليفة', '/pet-transport'], ['نقل الشركات', '/corporate-travel'],
    ],
  },
};

export function HomeServices({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const prefix = locale === 'ar' ? '/ar' : '';
  return (
    <section className="bg-white pb-20 pt-12 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{t.heading}</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.cards.map(([title, text], i) => {
            const Icon = icons[i];
            return (
              <li key={title}>
                <Link href={`${prefix}${hrefs[i]}`} className="group flex h-full items-start justify-between gap-5 rounded-lg bg-sand p-6 transition-colors hover:bg-[#ece6d8] lg:p-7">
                  <span>
                    <span className="block font-display text-2xl text-ink group-hover:text-gold-dark rtl:font-semibold">{title}</span>
                    <span className="mt-2 block leading-relaxed text-slate-700">{text}</span>
                  </span>
                  <Icon className="mt-1 h-8 w-8 shrink-0 text-gold-dark" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
          <li className="flex flex-col items-start rounded-lg bg-ink p-6 text-white lg:p-7">
            <h3 className="font-display text-2xl rtl:font-semibold">{t.quoteTitle}</h3>
            <p className="mt-2 leading-relaxed text-slate-200">{t.quoteText}</p>
            <a href={whatsappHref(t.message)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2.5 rounded-md bg-[#0f7a43] px-5 py-3 font-semibold transition-colors hover:bg-[#0b6135]">
              <WhatsAppIcon />
              {t.quoteButton}
            </a>
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="font-semibold text-ink">{t.more}</span>
          {t.others.map(([name, href]) => (
            <Link key={href} href={`${prefix}${href}`} className="py-1 text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-gold-dark">{name}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}
