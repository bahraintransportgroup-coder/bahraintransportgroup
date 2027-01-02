import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('doha-to-makkah-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="doha-to-makkah-taxi" locale="ar" />;
}
