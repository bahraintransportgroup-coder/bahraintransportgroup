import { BadgeCheck, CalendarX2, Clock, PlaneLanding } from 'lucide-react';

const icons = [BadgeCheck, CalendarX2, PlaneLanding, Clock];
const copy = {
  en: ['Fixed price before you book', 'Free cancellation up to 2 hours before', 'Flights tracked, late landings covered', 'Drivers day and night'],
  ar: ['سعر ثابت قبل الحجز', 'إلغاء مجاني حتى ساعتين قبل الموعد', 'نتابع رحلتك حتى لو تأخرت', 'سائقون ليلاً ونهاراً'],
};

export function HomeTrust({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  return (
    <ul className="mx-auto grid max-w-7xl gap-x-8 gap-y-4 px-4 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
      {copy[locale].map((text, i) => {
        const Icon = icons[i];
        return (
          <li key={text} className="flex items-center gap-3 text-[15px] font-medium text-ink">
            <Icon className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
            {text}
          </li>
        );
      })}
    </ul>
  );
}
