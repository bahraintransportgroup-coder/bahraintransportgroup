'use client';

import { usePathname } from 'next/navigation';
import { FareTable } from './fare-table';

/** Pages that already show the price table in their own content, and pages where prices do not belong. */
const without = new Set([
  'bahrain-to-khobar-taxi', 'khobar-to-bahrain-taxi', 'bahrain-to-dammam-taxi', 'dammam-to-bahrain-taxi',
  'bahrain-to-dammam-airport-taxi', 'dammam-airport-to-bahrain-taxi', 'manama-to-riyadh-taxi', 'riyadh-to-bahrain-taxi',
  'saudi-causeway', 'fare-calculator', 'privacy-policy', 'terms-and-conditions', 'photo-credits',
]);

/** Price table shown above the footer links on every other page. */
export function SitePrices({ locale }: { locale: 'en' | 'ar' }) {
  const path = usePathname().replace(/^\/ar(?=\/|$)/, '').replace(/^\/|\/$/g, '');
  if (path.startsWith('admin')) return null;
  // The Arabic Khobar page is built from the shared template and has no table of its own
  if (without.has(path) && !(locale === 'ar' && path === 'khobar-to-bahrain-taxi')) return null;
  return (
    <div className="border-t border-slate-200 bg-white pt-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <FareTable locale={locale} />
      </div>
    </div>
  );
}
