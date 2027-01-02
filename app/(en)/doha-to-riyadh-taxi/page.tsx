import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('doha-to-riyadh-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="doha-to-riyadh-taxi" locale="en" />;
}
