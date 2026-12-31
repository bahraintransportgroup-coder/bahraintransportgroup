import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getAllSaudiCitySlugs, saudiCities } from '@/lib/saudi-cities';
import { getSaudiToBahrainCity, saudiToBahrainPath } from '@/lib/saudi-to-bahrain';
import { getFare } from '@/lib/fares';
import { TransferPage } from '@/components/transfer-page';

interface Props {
  params: Promise<{ slug: string }>;
}

const LONG_DISTANCE_KM = 900;

export function generateStaticParams() {
  return getAllSaudiCitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getSaudiToBahrainCity((await params).slug);
  if (!city) return {};
  const fare = getFare(city.slug);
  const name = city.name.toLowerCase();
  return generateSEO({
    title: fare ? `${city.name} to Bahrain Taxi | From ${fare} BHD` : `${city.name} to Bahrain Taxi`,
    description: `Private taxi from ${city.name} to Bahrain Airport, Manama hotels or any address in Bahrain. About ${city.km.toLocaleString('en')} km in one car${fare ? ` from ${fare} BHD` : ''}, Causeway toll included.`,
    keywords: `${name} to bahrain taxi, ${name} to bahrain airport, ${name} to manama taxi`,
    canonicalUrl: `https://bahraintransportgroup.com${saudiToBahrainPath(city.slug)}`,
  });
}

export default async function CityToBahrainPage({ params }: Props) {
  const city = getSaudiToBahrainCity((await params).slug);
  if (!city) notFound();
  const fare = getFare(city.slug);

  const isLong = city.km > LONG_DISTANCE_KM;
  const distance = `About ${city.km.toLocaleString('en')} km`;
  const nearest = saudiCities
    .filter((c) => c.slug !== city.slug)
    .sort((a, b) => Number(b.region === city.region) - Number(a.region === city.region) || Math.abs(a.km - city.km) - Math.abs(b.km - city.km))
    .slice(0, 4);

  return (
    <TransferPage
      path={`saudi-to-bahrain-taxi/${(await params).slug}`}
      breadcrumbs={[{ label: 'Saudi Arabia to Bahrain', href: '/saudi-to-bahrain-taxi' }, { label: city.name }]}
      title={`${city.name} to Bahrain by taxi`}
      intro={`A private car from your door in ${city.name} to Bahrain International Airport, your hotel in Manama or any address in Bahrain. You keep the same car and driver at the border.`}
      defaultPickup={city.name}
      facts={[
        fare ? { label: 'Price, one way', value: `From ${fare} BHD per car` } : { label: 'Pickup region', value: city.region },
        { label: 'Distance to Manama', value: distance },
        { label: 'Driving time', value: `${city.driveTime[0].toUpperCase()}${city.driveTime.slice(1)}, plus the border` },
        { label: 'Notice needed', value: isLong ? '48 to 72 hours' : 'One day is best' },
      ]}
      sections={[
        {
          heading: `Pickup in ${city.name}`,
          text: city.pickup,
          ...(city.airportToBahrain && { link: city.airportToBahrain }),
        },
        isLong
          ? {
              heading: 'Is the road trip right for you?',
              text: `For one or two people, a flight from ${city.name} or the nearest airport to Bahrain or Dammam is usually quicker, and we can meet you there. Driving suits families, groups and anyone with a lot of luggage.`,
              link: { href: '/dammam-airport-to-bahrain-taxi', label: 'Land in Dammam and drive to Bahrain' },
            }
          : {
              heading: 'Catching a flight from Bahrain',
              text: 'Send your flight number with the booking. We work back from the departure time and allow for passport control and customs on the Causeway, which take longest on Thursday and Friday evenings.',
              link: { href: '/airport-transfer', label: 'Bahrain Airport transfers' },
            },
        {
          heading: 'Where we drop you in Bahrain',
          text: 'Bahrain Airport departures, any hotel in Manama, Juffair, Seef or Amwaj, or a home or office address. Going back later? Book the return at the same time and we give you one price for both trips.',
          link: { href: `/saudi-city-transfer/${city.slug}`, label: `Bahrain to ${city.name} taxi` },
        },
      ]}
      faqs={[
        { question: `How long does it take from ${city.name} to Bahrain?`, answer: `It is ${distance.toLowerCase()} by road to central Manama, which is ${city.driveTime} of driving. Border checks and rest stops are extra.` },
        { question: `How much is a taxi from ${city.name} to Bahrain?`, answer: `${fare ? `From ${fare} BHD one way for the whole car. ` : ''}It depends on the car, the number of passengers and whether you want a return. Send your details with the form and we reply with one fixed price that includes the Causeway toll.` },
        { question: 'What documents do I need to enter Bahrain?', answer: 'Your original passport or GCC ID, and a Bahrain visa if your nationality needs one. Many visitors can apply online for an eVisa. Residents of Saudi Arabia also need a valid exit and re-entry visa if they plan to come back.' },
      ]}
      related={{
        heading: 'Other Saudi cities to Bahrain',
        links: [
          ...nearest.map((c) => ({ href: saudiToBahrainPath(c.slug), label: `${c.name} to Bahrain` })),
          { href: '/bahrain-hotel-transfer', label: 'Hotels in Bahrain' },
          { href: '/saudi-to-bahrain-taxi', label: 'All cities to Bahrain' },
        ],
      }}
    />
  );
}
