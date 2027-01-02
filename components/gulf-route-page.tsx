import { TransferPage } from './transfer-page';
import { TravelStatus } from './travel-status';
import { getGulfRoute, gulfRoutePage, routeCountries } from '@/lib/gulf-routes';

/** Road route between Saudi Arabia and another Gulf state. Content lives in lib/gulf-routes.ts. */
export function GulfRoutePage({ slug, locale = 'en' }: { slug: string; locale?: 'en' | 'ar' }) {
  const route = getGulfRoute(slug);
  const p = gulfRoutePage(route, locale);
  return (
    <TransferPage
      path={slug}
      breadcrumbs={[{ label: locale === 'ar' ? 'الطرق البرية في الخليج' : 'Gulf road trips', href: `${locale === 'ar' ? '/ar' : ''}/gulf-road-trips` }, { label: p.crumb }]}
      title={p.title}
      intro={p.intro}
      defaultPickup={p.pickup}
      defaultDropoff={p.dropoff}
      facts={p.facts}
      notice={<TravelStatus route={routeCountries(route)} locale={locale} />}
      sections={p.sections}
      faqs={p.faqs}
      related={p.related}
      // The Causeway toll and border times do not apply to these borders
      crossBorder={false}
      locale={locale}
    />
  );
}
