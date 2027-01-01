import { TourIndex, tourIndexMetadata } from '@/components/tools/tour-pages';

export const metadata = tourIndexMetadata('ar');

export default function Page() {
  return <TourIndex locale="ar" />;
}
