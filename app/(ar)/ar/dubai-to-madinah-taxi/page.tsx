import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('dubai-to-madinah-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="dubai-to-madinah-taxi" locale="ar" />;
}
