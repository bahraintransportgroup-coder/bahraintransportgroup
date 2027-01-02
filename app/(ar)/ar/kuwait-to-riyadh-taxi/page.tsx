import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('kuwait-to-riyadh-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="kuwait-to-riyadh-taxi" locale="ar" />;
}
