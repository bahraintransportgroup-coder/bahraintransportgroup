import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('kuwait-to-dammam-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="kuwait-to-dammam-taxi" locale="en" />;
}
