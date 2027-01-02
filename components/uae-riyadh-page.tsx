import { TransferPage } from './transfer-page';
import { TravelStatus } from './travel-status';
import { uaeRiyadh, type UaeCity } from '@/lib/uae-riyadh';

/** Road trip from a UAE city to Riyadh, in English or Arabic. */
export function UaeRiyadhPage({ city, locale = 'en' }: { city: UaeCity; locale?: 'en' | 'ar' }) {
  const c = uaeRiyadh[city][locale];
  return (
    <TransferPage
      path={`${city}-to-riyadh-taxi`}
      breadcrumbs={[{ label: locale === 'ar' ? 'مدن السعودية' : 'Saudi cities', href: `${locale === 'ar' ? '/ar' : ''}/saudi-city-transfer` }, { label: c.crumb }]}
      title={c.title}
      intro={c.intro}
      defaultPickup={c.pickup}
      defaultDropoff={c.dropoff}
      facts={c.facts}
      notice={<TravelStatus route="uae" locale={locale} />}
      sections={c.sections}
      faqs={c.faqs}
      related={c.related}
      // The Causeway toll and border times do not apply to the UAE border
      crossBorder={false}
      locale={locale}
    />
  );
}
