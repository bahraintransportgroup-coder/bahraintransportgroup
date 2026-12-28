import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { dammamHotels, getAllDammamHotelSlugs, getDammamHotelBySlug } from '@/lib/hotels';
import { TransferPage } from '@/components/transfer-page';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllDammamHotelSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hotel = getDammamHotelBySlug((await params).slug);
  if (!hotel) return {};
  const name = hotel.name.toLowerCase();
  return generateSEO({
    title: `${hotel.name} to Bahrain Taxi`,
    description: `Fixed-price taxi from ${hotel.name} in Dammam to Bahrain city or Bahrain International Airport. Lobby pickup and one car across the King Fahd Causeway.`,
    keywords: `${name} taxi to bahrain, ${name} to bahrain airport, dammam hotel to bahrain taxi`,
    canonicalUrl: `https://bahraintransportgroup.com/dammam-hotel-transfer/${hotel.slug}`,
  });
}

export default async function DammamHotelPage({ params }: Props) {
  const hotel = getDammamHotelBySlug((await params).slug);
  if (!hotel) notFound();

  const others = [
    ...dammamHotels.filter((h) => h.slug !== hotel.slug && h.category === hotel.category),
    ...dammamHotels.filter((h) => h.category !== hotel.category),
  ].slice(0, 4);

  return (
    <TransferPage
      path={`dammam-hotel-transfer/${(await params).slug}`}
      breadcrumbs={[{ label: 'Dammam Hotels', href: '/dammam-hotel-transfer' }, { label: hotel.name }]}
      title={`${hotel.name} to Bahrain by taxi`}
      intro={`A private car from the lobby of ${hotel.name} in Dammam to any address in Bahrain or to Bahrain International Airport, and back again when you need it.`}
      defaultPickup={`${hotel.name}, Dammam`}
      facts={[
        { label: 'Hotel type', value: hotel.category },
        { label: 'Dammam to Manama', value: 'About 70 km' },
        { label: 'Vehicle change at the border', value: 'None' },
        { label: 'Causeway toll', value: 'Included in the price' },
      ]}
      sections={[
        {
          heading: 'Pickup from the hotel',
          text: `Your driver waits at the lobby or main entrance of ${hotel.name} at the time you confirmed and helps with the luggage. The same car takes you through Khobar and across the Causeway.`,
        },
        {
          heading: 'Catching a flight from Bahrain',
          text: 'Send us your flight number with the booking. We work back from your departure time and allow for passport control and customs on the Causeway, which take longer at weekends and on public holidays.',
          link: { href: '/airport-transfer', label: 'Bahrain Airport transfers' },
        },
        {
          heading: `Travelling to ${hotel.name}`,
          text: 'The same service runs in the other direction. Your driver can meet you in arrivals at Bahrain Airport or collect you from a Bahrain hotel, then take you straight to the lobby in Dammam.',
          link: { href: '/bahrain-to-dammam-taxi', label: 'Bahrain to Dammam taxi' },
        },
      ]}
      faqs={[
        { question: `Can the driver pick me up directly from ${hotel.name}?`, answer: 'Yes. The driver waits at the lobby or main entrance at your confirmed time. You receive their contact details before pickup.' },
        { question: 'Can I go straight to Bahrain International Airport?', answer: 'Yes. We drop you at departures, or at any hotel, home or office in Bahrain, and time the pickup to your flight.' },
        { question: 'Do I need a visa?', answer: 'You need documents that let you leave Saudi Arabia and enter Bahrain. Rules depend on your nationality and residence, so check your visa status before you book.' },
      ]}
      related={{
        heading: 'Other Dammam hotels',
        links: [
          ...others.map((h) => ({ href: `/dammam-hotel-transfer/${h.slug}`, label: h.name })),
          { href: '/khobar-hotel-transfer', label: 'Khobar hotels' },
          { href: '/saudi-to-bahrain-taxi', label: 'All Saudi cities to Bahrain' },
        ],
      }}
    />
  );
}
