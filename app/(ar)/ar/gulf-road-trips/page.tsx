import { GulfRoadTrips, gulfRoadTripsMetadata } from '@/components/gulf-road-trips';

export const metadata = gulfRoadTripsMetadata('ar');

export default function Page() {
  return <GulfRoadTrips locale="ar" />;
}
