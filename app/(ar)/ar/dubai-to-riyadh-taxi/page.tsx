import { UaeRiyadhPage } from '@/components/uae-riyadh-page';
import { uaeRiyadhMetadata } from '@/lib/uae-riyadh';

export const metadata = uaeRiyadhMetadata('dubai', 'ar');

export default function Page() {
  return <UaeRiyadhPage city="dubai" locale="ar" />;
}
