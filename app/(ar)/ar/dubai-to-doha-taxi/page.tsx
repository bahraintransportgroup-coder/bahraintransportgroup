import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('dubai-to-doha-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="dubai-to-doha-taxi" locale="ar" />;
}
