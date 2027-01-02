import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('kuwait-to-makkah-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="kuwait-to-makkah-taxi" locale="en" />;
}
