import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('muscat-to-riyadh-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="muscat-to-riyadh-taxi" locale="en" />;
}
