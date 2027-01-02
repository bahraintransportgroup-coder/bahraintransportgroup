import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('dammam-to-doha-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="dammam-to-doha-taxi" locale="en" />;
}
