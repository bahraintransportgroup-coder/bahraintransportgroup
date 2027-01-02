import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('sharjah-to-riyadh-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="sharjah-to-riyadh-taxi" locale="ar" />;
}
