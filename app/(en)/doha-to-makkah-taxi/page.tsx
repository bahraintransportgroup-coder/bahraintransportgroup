import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('doha-to-makkah-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="doha-to-makkah-taxi" locale="en" />;
}
