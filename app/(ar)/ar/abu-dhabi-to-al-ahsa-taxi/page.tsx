import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('abu-dhabi-to-al-ahsa-taxi', 'ar');

export default function Page() {
  return <GulfRoutePage slug="abu-dhabi-to-al-ahsa-taxi" locale="ar" />;
}
