import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('dubai-airport-to-riyadh-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="dubai-airport-to-riyadh-taxi" locale="ar" />;
}
