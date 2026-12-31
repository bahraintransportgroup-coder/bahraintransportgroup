import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { dammamAirportPath, dammamAirportTrips, getDammamAirportTrip, nearbyTrips, tripTime } from '@/lib/dammam-airport';
import { TransferPage } from '@/components/transfer-page';

interface Props {
  params: Promise<{ slug: string }>;
}

const LONG_DISTANCE_KM = 900;

export const dynamicParams = false;

export function generateStaticParams() {
  return dammamAirportTrips.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trip = getDammamAirportTrip((await params).slug);
  if (!trip) return {};
  const name = trip.name.en;
  const lower = name.toLowerCase();
  const price = trip.sar && `${trip.sar.toLocaleString('en')} SAR`;
  return generateSEO({
    title: price ? `Dammam Airport to ${name} Taxi | From ${price}` : `Dammam Airport to ${name} Taxi (DMM)`,
    description: `Private taxi from Dammam Airport (DMM) to ${name}${price ? ` from ${price} per car` : ''}. About ${trip.km.toLocaleString('en')} km, ${tripTime(trip.minutes, 'en')}. Meet your driver in arrivals${price ? '. Book on WhatsApp' : ' and get one fixed price on WhatsApp'}.`,
    keywords: `dammam airport to ${lower} taxi, dmm to ${lower}, king fahd airport to ${lower}, dammam airport to ${lower} distance`,
    canonicalUrl: `https://bahraintransportgroup.com/${dammamAirportPath}/${trip.slug}`,
  });
}

export default async function DammamAirportTripPage({ params }: Props) {
  const trip = getDammamAirportTrip((await params).slug);
  if (!trip) notFound();

  const name = trip.name.en;
  const price = trip.sar && `${trip.sar.toLocaleString('en')} SAR`;
  const isLong = trip.km > LONG_DISTANCE_KM;
  const distance = `About ${trip.km.toLocaleString('en')} km`;
  const time = tripTime(trip.minutes, 'en');

  return (
    <TransferPage
      path={`${dammamAirportPath}/${trip.slug}`}
      breadcrumbs={[{ label: 'Dammam Airport taxi', href: `/${dammamAirportPath}` }, { label: name }]}
      title={`Dammam Airport to ${name} by taxi`}
      intro={`A private car from King Fahd International Airport (DMM) to any address in ${name}${price ? `, from ${price} one way for the whole car` : ''}. Your driver meets you in arrivals and follows your flight in case it is late.`}
      defaultPickup="Dammam Airport (DMM)"
      defaultDropoff={name}
      crossBorder={false}
      facts={[
        ...(price ? [{ label: 'Price, one way', value: `From ${price} per car` }] : []),
        { label: 'Distance from DMM', value: distance },
        { label: 'Driving time', value: `${time[0].toUpperCase()}${time.slice(1)}` },
        ...(trip.airport ? [{ label: 'Airport there', value: trip.airport.code }] : [{ label: 'Region', value: trip.region }]),
        { label: 'Notice needed', value: isLong ? '48 to 72 hours' : 'One day is best' },
      ]}
      sections={[
        { heading: `The road to ${name}`, text: trip.road.en },
        { heading: `About ${name}`, text: trip.about.en },
        ...(trip.airport
          ? [{ heading: `Dammam Airport to ${trip.airport.code}`, text: `We also drive to ${trip.airport.name.en} (${trip.airport.code}), about ${trip.airport.km.toLocaleString('en')} km from DMM by road. For a connecting flight, send both flight numbers so we can check that the timing is safe.` }]
          : []),
        isLong
          ? { heading: 'Drive or fly?', text: `For one or two people, a domestic flight from Dammam is usually quicker. The car suits families, groups, and travelers with a lot of luggage or several stops. We agree rest breaks and any hotel stop with you before you book.` }
          : { heading: 'Going back to the airport', text: `We also collect you in ${name} for your flight home. Send the flight number and we suggest a pickup time that leaves room for traffic and check-in.` },
      ]}
      faqs={[
        { question: `How far is ${name} from Dammam Airport?`, answer: `${distance} by road from the DMM terminal, which is ${time} of driving${isLong ? ' without rest stops' : ' in normal traffic'}.` },
        { question: `How much is a taxi from Dammam Airport to ${name}?`, answer: `${price ? `From ${price} one way for the whole car. ` : ''}The price depends on the car, the number of passengers and your address. Send your trip on WhatsApp and we reply with one fixed price${price ? '' : ' for the whole car'}.` },
        { question: 'Where do I meet the driver?', answer: 'In the arrivals hall at King Fahd International Airport, with a name board. Waiting is free for 45 minutes after your flight lands.' },
      ]}
      related={{
        heading: 'More trips from Dammam Airport',
        links: [
          ...nearbyTrips(trip).map((t) => ({ href: `/${dammamAirportPath}/${t.slug}`, label: `Dammam Airport to ${t.name.en}` })),
          { href: '/dammam-airport-to-bahrain-taxi', label: 'Dammam Airport to Bahrain' },
          { href: `/${dammamAirportPath}`, label: 'All cities from Dammam Airport' },
        ],
      }}
    />
  );
}
