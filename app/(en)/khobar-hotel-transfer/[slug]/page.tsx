import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getAllKhobarHotelSlugs, getKhobarHotelBySlug, khobarHotels, KhobarZone } from '@/lib/hotels';
import { TransferPage } from '@/components/transfer-page';

interface Props {
  params: Promise<{ slug: string }>;
}

const zones: Record<KhobarZone, { place: string; heading: string; text: string }> = {
  city: {
    place: 'Al Khobar',
    heading: 'Leaving from the city',
    text: 'City traffic in Khobar is heaviest in the late afternoon and evening. For a flight from Bahrain, we suggest a pickup time that leaves room for both the city and the border.',
  },
  corniche: {
    place: 'Al Khobar Corniche',
    heading: 'Leaving from the Corniche',
    text: 'The Corniche is busy on Thursday and Friday evenings. Your driver agrees the exact entrance with you beforehand, so you are not looking for the car along the waterfront.',
  },
  causeway: {
    place: 'King Fahd Road, Al Khobar',
    heading: 'Close to the Causeway',
    text: 'This part of Khobar is near the start of the King Fahd Causeway, so most of the journey time depends on the border queue rather than on city traffic.',
  },
  'half-moon': {
    place: 'Half Moon Bay',
    heading: 'Leaving from Half Moon Bay',
    text: 'Half Moon Bay is south of the city, so allow more time than from central Khobar, especially at weekends when the beach road is busy.',
  },
};

export function generateStaticParams() {
  return getAllKhobarHotelSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hotel = getKhobarHotelBySlug((await params).slug);
  if (!hotel) return {};
  return generateSEO({
    title: `${hotel.name} to Bahrain Taxi`,
    description: `Fixed-price taxi between ${hotel.name} and Bahrain city or Bahrain International Airport. One car across the King Fahd Causeway, 24 hours a day.`,
    keywords: `${hotel.name.toLowerCase()} taxi, ${hotel.name.toLowerCase()} to bahrain, ${hotel.name.toLowerCase()} to bahrain airport`,
    canonicalUrl: `https://bahraintransportgroup.com/khobar-hotel-transfer/${hotel.slug}`,
  });
}

export default async function KhobarHotelPage({ params }: Props) {
  const hotel = getKhobarHotelBySlug((await params).slug);
  if (!hotel) notFound();
  const zone = zones[hotel.zone];
  const others = [
    ...khobarHotels.filter((h) => h.slug !== hotel.slug && h.zone === hotel.zone),
    ...khobarHotels.filter((h) => h.zone !== hotel.zone),
  ].slice(0, 6);

  return (
    <TransferPage
      path={`khobar-hotel-transfer/${(await params).slug}`}
      breadcrumbs={[{ label: 'Khobar Hotels', href: '/khobar-hotel-transfer' }, { label: hotel.name }]}
      title={`${hotel.name} to Bahrain by taxi`}
      intro={`A private car from ${hotel.name} to any address in Bahrain or to Bahrain International Airport, and back again when you need it.`}
      defaultPickup={hotel.name}
      facts={[
        { label: 'Area', value: zone.place },
        { label: 'Khobar to Manama', value: 'About 50 km' },
        { label: 'Vehicle change at the border', value: 'None' },
        { label: 'Causeway toll', value: 'Included in the price' },
      ]}
      sections={[
        { heading: zone.heading, text: zone.text },
        {
          heading: 'Catching a flight from Bahrain',
          text: 'Send us your flight number with the booking. We work back from your departure time and allow for passport control and customs on the Causeway, which take longer at weekends and on public holidays.',
          link: { href: '/airport-transfer', label: 'Bahrain Airport transfers' },
        },
        {
          heading: `Travelling to ${hotel.name}`,
          text: 'The same service runs in the other direction. Your driver can meet you in arrivals at Bahrain Airport or collect you from a Bahrain hotel, then take you straight to the lobby in Khobar.',
          link: { href: '/bahrain-to-khobar-taxi', label: 'Bahrain to Khobar taxi' },
        },
      ]}
      faqs={[
        { question: `Where does the driver meet me at ${hotel.name}?`, answer: 'At the main entrance or lobby, at the time you confirmed. You receive the driver’s contact details before pickup.' },
        { question: 'Do I need a visa?', answer: 'You need documents that let you leave Saudi Arabia and enter Bahrain. Rules depend on your nationality and residence, so check your visa status before you book.' },
        { question: 'How long does the trip take?', answer: 'The drive from Khobar to Manama is under an hour in light traffic. The border can add anything from a few minutes to more than an hour, mostly at weekends and holidays.' },
      ]}
      related={{ heading: 'Other Khobar hotels', links: others.map((h) => ({ href: `/khobar-hotel-transfer/${h.slug}`, label: h.name })) }}
    />
  );
}
