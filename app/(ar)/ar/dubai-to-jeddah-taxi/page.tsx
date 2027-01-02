import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('dubai-to-jeddah-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="dubai-to-jeddah-taxi" locale="ar" />;
}
