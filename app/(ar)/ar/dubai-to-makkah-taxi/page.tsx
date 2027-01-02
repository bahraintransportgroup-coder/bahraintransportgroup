import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('dubai-to-makkah-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="dubai-to-makkah-taxi" locale="ar" />;
}
