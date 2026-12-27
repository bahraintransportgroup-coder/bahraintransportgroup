import Image from 'next/image';
import Link from 'next/link';

const services = [
  { name: 'City taxi', detail: 'Point-to-point rides across Manama, Muharraq and Riffa', href: '/city-taxi' },
  { name: 'Hotel pickup', detail: 'Door-to-door to and from any hotel or resort', href: '/hotel-pickup' },
  { name: 'Chauffeur service', detail: 'A private driver for the occasion or the day', href: '/chauffeur-service' },
  { name: 'Hire by the hour', detail: 'Car and driver for 4, 8 or 12 hours', href: '/city-tour' },
  { name: 'Corporate travel', detail: 'Meetings, delegations and roadshows', href: '/corporate-travel' },
  { name: 'Weddings and events', detail: 'Decorated cars and multi-car convoys', href: '/wedding-transport' },
  { name: 'Student transport', detail: 'Daily school and university runs', href: '/student-transport' },
  { name: 'Pet transport', detail: 'Vet visits, airport trips and relocations', href: '/pet-transport' },
];

const servicesAr = [
  { name: 'تاكسي المدينة', detail: 'مشاوير مباشرة في المنامة والمحرق والرفاع', href: '/ar/city-taxi' },
  { name: 'التوصيل من الفندق', detail: 'من الباب إلى الباب من وإلى أي فندق أو منتجع', href: '/ar/hotel-pickup' },
  { name: 'خدمة السائق الخاص', detail: 'سائق خاص لمناسبة أو ليوم كامل', href: '/ar/chauffeur-service' },
  { name: 'الاستئجار بالساعة', detail: 'سيارة وسائق لمدة 4 أو 8 أو 12 ساعة', href: '/ar/city-tour' },
  { name: 'نقل الشركات', detail: 'اجتماعات ووفود وجولات عمل', href: '/ar/corporate-travel' },
  { name: 'الأعراس والمناسبات', detail: 'سيارات مزينة ومواكب من عدة سيارات', href: '/ar/wedding-transport' },
  { name: 'نقل الطلاب', detail: 'توصيل يومي للمدارس والجامعات', href: '/ar/student-transport' },
  { name: 'نقل الحيوانات الأليفة', detail: 'زيارات البيطري والمطار والانتقال', href: '/ar/pet-transport' },
];

const copy = {
  en: {
    alt: 'Chauffeur holding a name board beside a black car at Bahrain International Airport',
    heading: 'Met at the airport, by name',
    text: 'Your driver tracks the flight and waits in arrivals with a name board. If you land late, the pickup moves with you at no extra charge. Parking and tolls are already in the price.',
    link: 'See airport transfers', href: '/airport-transfer', other: 'Every other kind of ride', services,
  },
  ar: {
    alt: 'سائق يحمل لوحة باسم المسافر بجانب سيارة سوداء في مطار البحرين الدولي',
    heading: 'نستقبلك في المطار باسمك',
    text: 'يتابع السائق رحلتك وينتظرك في صالة الوصول بلوحة تحمل اسمك. إذا تأخرت الطائرة يتغير موعد الاستقبال معها دون رسوم إضافية. مواقف السيارات والرسوم محسوبة ضمن السعر.',
    link: 'تفاصيل توصيل المطار', href: '/ar/airport-transfer', other: 'كل أنواع المشاوير الأخرى', services: servicesAr,
  },
};

export function HomeServices({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  return (
    <section className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-ink">
            <Image
              src="/hero/slide-4.webp"
              alt={t.alt}
              fill
              sizes="(min-width: 1024px) 660px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">{t.heading}</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-700">
              {t.text}
            </p>
            <Link href={t.href} className="mt-7 inline-block rounded-md bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-ink-light">
              {t.link}
            </Link>
          </div>
        </div>

        <h3 className="mt-20 font-display text-2xl text-ink lg:text-3xl">{t.other}</h3>
        <ul className="mt-6 grid gap-x-8 border-t border-[#dcd5c5] sm:grid-cols-2 lg:grid-cols-4">
          {t.services.map((s) => (
            <li key={s.href} className="border-b border-[#dcd5c5]">
              <Link href={s.href} className="group block h-full py-5">
                <span className="block text-lg font-semibold text-ink group-hover:text-gold-dark">{s.name}</span>
                <span className="mt-1 block text-slate-600">{s.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
