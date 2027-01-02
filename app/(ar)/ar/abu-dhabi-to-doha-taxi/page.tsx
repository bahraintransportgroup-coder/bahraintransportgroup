import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('abu-dhabi-to-doha-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="abu-dhabi-to-doha-taxi" locale="ar" />;
}
