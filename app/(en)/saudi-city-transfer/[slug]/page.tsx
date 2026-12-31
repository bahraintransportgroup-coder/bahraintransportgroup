import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getAllSaudiCitySlugs, getSaudiCityBySlug, saudiCities } from '@/lib/saudi-cities';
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
  const city = getSaudiCityBySlug((await params).slug);
  if (!city) return {};
  const fare = getFare(city.slug);
  return generateSEO({
    title: fare ? `Bahrain to ${city.name} Taxi | From ${fare} BHD` : `Bahrain to ${city.name} Taxi`,
    description: `Private taxi from Bahrain Airport, hotels and homes to ${city.name}, ${city.region}. About ${city.km.toLocaleString('en')} km by road in one car, ${fare ? `from ${fare} BHD per car, toll included` : 'at a price fixed before you travel'}.`,
    keywords: `bahrain to ${city.name.toLowerCase()} taxi, bahrain airport to ${city.name.toLowerCase()}, manama to ${city.name.toLowerCase()} taxi`,
    canonicalUrl: `https://bahraintransportgroup.com/saudi-city-transfer/${city.slug}`,
  });
}

export default async function SaudiCityPage({ params }: Props) {
  const city = getSaudiCityBySlug((await params).slug);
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
      path={`saudi-city-transfer/${(await params).slug}`}
      breadcrumbs={[{ label: 'Saudi Cities', href: '/saudi-city-transfer' }, { label: city.name }]}
      title={`Bahrain to ${city.name} by taxi`}
      intro={`A private car from Bahrain Airport, your hotel or your home to any address in ${city.name}. The same car and driver take you across the border.`}
      defaultDropoff={city.name}
      facts={[
        fare ? { label: 'Price, one way', value: `From ${fare} BHD per car` } : { label: 'Region', value: city.region },
        { label: 'Distance from Manama', value: distance },
        { label: 'Driving time', value: `${city.driveTime[0].toUpperCase()}${city.driveTime.slice(1)}, plus the border` },
        { label: 'Notice needed', value: isLong ? '48 to 72 hours' : 'A few hours is best' },
      ]}
      sections={[
        { heading: `About ${city.name}`, text: `${city.about} ${city.trip}` },
        {
          heading: 'Pickup from Bahrain Airport or your hotel',
          text: 'At the airport your driver waits in arrivals with a name board and follows your flight in case it is late. At a hotel the driver meets you at the lobby. Send the flight number or hotel name with your booking.',
          link: { href: '/bahrain-hotel-transfer', label: 'Bahrain hotels we collect from' },
        },
        isLong
          ? {
              heading: 'Drive or fly?',
              text: `For one or two people, flying to ${city.name} or the nearest airport is usually quicker. The road trip makes sense for families, groups with a lot of luggage, or journeys with several stops. We plan rest breaks and, where needed, an overnight stop.`,
              ...(city.airportHref && { link: { href: city.airportHref, label: 'Nearest airport option' } }),
            }
          : {
              heading: 'Going and coming back',
              text: 'If your visit is short, ask for a wait-and-return price. The same driver stays with you and brings you back across the Causeway.',
              link: { href: '/saudi-causeway', label: 'How the Causeway crossing works' },
            },
      ]}
      faqs={[
        { question: `How far is ${city.name} from Bahrain?`, answer: `${distance} by road from central Manama, which is ${city.driveTime} of driving. Border checks and rest stops are extra.` },
        { question: `How much is a taxi from Bahrain to ${city.name}?`, answer: `${fare ? `From ${fare} BHD one way for the whole car. ` : ''}It depends on the car, the number of passengers and whether you want a return. Send your details with the form and we reply with one fixed price that includes the Causeway toll.` },
        { question: 'Do I need a visa for Saudi Arabia?', answer: 'Most visitors do, unless they are GCC citizens. Arrange your visa before you travel, because it cannot be handled by the driver at the border.' },
      ]}
      related={{
        heading: 'Other Saudi cities',
        links: [{ href: `/saudi-to-bahrain-taxi/${city.slug}`, label: `${city.name} to Bahrain (return)` }, ...nearest.map((c) => ({ href: `/saudi-city-transfer/${c.slug}`, label: `Bahrain to ${c.name}` })), { href: '/saudi-city-transfer', label: 'All Saudi cities' }],
      }}
    />
  );
}
