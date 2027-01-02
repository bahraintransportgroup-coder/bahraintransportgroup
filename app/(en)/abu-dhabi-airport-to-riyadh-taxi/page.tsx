import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('abu-dhabi-airport-to-riyadh-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="abu-dhabi-airport-to-riyadh-taxi" locale="en" />;
}
