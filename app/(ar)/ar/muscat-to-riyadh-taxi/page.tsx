import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('muscat-to-riyadh-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="muscat-to-riyadh-taxi" locale="ar" />;
}
