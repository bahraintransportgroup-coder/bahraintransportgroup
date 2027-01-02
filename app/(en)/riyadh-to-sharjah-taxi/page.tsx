import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('riyadh-to-sharjah-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="riyadh-to-sharjah-taxi" locale="en" />;
}
