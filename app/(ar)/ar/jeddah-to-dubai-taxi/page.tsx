import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('jeddah-to-dubai-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="jeddah-to-dubai-taxi" locale="ar" />;
}
