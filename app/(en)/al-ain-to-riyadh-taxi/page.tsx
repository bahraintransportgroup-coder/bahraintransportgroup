import { GulfRoutePage } from '@/components/gulf-route-page';
import { gulfRouteMetadata } from '@/lib/gulf-routes';

export const metadata = gulfRouteMetadata('al-ain-to-riyadh-taxi', 'en');

export default function Page() {
  return <GulfRoutePage slug="al-ain-to-riyadh-taxi" locale="en" />;
}
