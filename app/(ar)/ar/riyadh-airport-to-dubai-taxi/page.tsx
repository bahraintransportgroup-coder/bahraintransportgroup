import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('riyadh-airport-to-dubai-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="riyadh-airport-to-dubai-taxi" locale="ar" />;
}
