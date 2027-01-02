import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('dammam-to-kuwait-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="dammam-to-kuwait-taxi" locale="en" />;
}
