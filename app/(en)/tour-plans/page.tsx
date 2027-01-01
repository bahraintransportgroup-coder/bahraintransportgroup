import { TourIndex, tourIndexMetadata } from '@/components/tools/tour-pages';

export const metadata = tourIndexMetadata('en');

export default function Page() {
  return <TourIndex locale="en" />;
}
