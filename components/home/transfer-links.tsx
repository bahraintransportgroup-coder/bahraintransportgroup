import Link from 'next/link';
import { routes } from '@/lib/routes-data';
import { saudiAirportsAr } from '@/lib/ar/saudi';
import { ar } from '@/lib/ar/areas';

const extraAr: Record<string, string> = { 'Dammam Airport': 'مطار الدمام', 'Riyadh Airport': 'مطار الرياض', 'Jeddah Islamic Port': 'ميناء جدة الإسلامي', Kuwait: 'الكويت' };

function placeAr(slug: string, place: string): string {
  const airport = saudiAirportsAr.find((a) => a.out === slug || a.in === slug);
  return airport ? `مطار ${airport.city}` : extraAr[place] ?? ar(place);
}

const copy = {
  en: { heading: 'All transfers to and from Bahrain', out: 'From Bahrain', in: 'To Bahrain' },
  ar: { heading: 'كل الرحلات من البحرين وإليها', out: 'من البحرين', in: 'إلى البحرين' },
};

export function HomeTransferLinks({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const isArabic = locale === 'ar';
  const name = (slug: string, place: string, outbound: boolean) => {
    const p = isArabic ? placeAr(slug, place) : place;
    if (isArabic) return outbound ? `البحرين إلى ${p}` : `${p} إلى البحرين`;
    return outbound ? `Bahrain to ${p}` : `${p} to Bahrain`;
  };
  return (
    <section className="border-t border-slate-200 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl text-ink">{t.heading}</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          {(['outbound', 'inbound'] as const).map((direction) => (
            <div key={direction}>
              <h3 className="font-semibold text-ink">{direction === 'outbound' ? t.out : t.in}</h3>
              <ul className="mt-3 grid gap-x-6 text-[15px] sm:grid-cols-2">
                {routes.filter((r) => r.direction === direction).map((r) => (
                  <li key={r.slug}>
                    <Link href={`${isArabic ? '/ar' : ''}/${r.slug}`} className="inline-block py-1.5 text-slate-700 hover:text-gold-dark hover:underline">{name(r.slug, r.place, direction === 'outbound')}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
