import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('riyadh-to-kuwait-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="riyadh-to-kuwait-taxi" locale="ar" />;
}
