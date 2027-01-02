import { UaeRiyadhPage } from '@/components/uae-riyadh-page';
import { uaeRiyadhMetadata } from '@/lib/uae-riyadh';

export const metadata = uaeRiyadhMetadata('dubai', 'en');

export default function Page() {
  return <UaeRiyadhPage city="dubai" locale="en" />;
}
