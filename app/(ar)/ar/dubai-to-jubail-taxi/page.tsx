import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('dubai-to-jubail-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="dubai-to-jubail-taxi" locale="ar" />;
}
