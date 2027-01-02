import { GulfRoadTrips, gulfRoadTripsMetadata } from '@/components/gulf-road-trips';

export const metadata = gulfRoadTripsMetadata('en');

export default function Page() {
  return <GulfRoadTrips locale="en" />;
}
