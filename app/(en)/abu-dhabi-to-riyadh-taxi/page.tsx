import { UaeRiyadhPage } from '@/components/uae-riyadh-page';
import { uaeRiyadhMetadata } from '@/lib/uae-riyadh';

export const metadata = uaeRiyadhMetadata('abu-dhabi', 'en');

export default function Page() {
  return <UaeRiyadhPage city="abu-dhabi" locale="en" />;
}
