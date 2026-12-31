import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { getFare } from '@/lib/fares';
import { TransferPage } from '@/components/transfer-page';

const fare = getFare('kuwait');

export const metadata: Metadata = generateSEO({
  title: `Kuwait to Bahrain Taxi by Road | From ${fare} BHD`,
  description: `Private taxi from Kuwait to Bahrain by road from ${fare} BHD per car, one way. About 480 km through Saudi Arabia, from your door to Manama or Bahrain Airport. Book on WhatsApp.`,
  keywords: 'kuwait to bahrain taxi, kuwait to bahrain by road, kuwait to manama taxi',
  canonicalUrl: 'https://bahraintransportgroup.com/kuwait-to-bahrain-taxi',
});

export default function KuwaitToBahrainPage() {
  return (
    <TransferPage
      path="kuwait-to-bahrain-taxi"
      breadcrumbs={[{ label: 'Gulf cities', href: '/gcc-city-transfer' }, { label: 'Kuwait to Bahrain' }]}
      title="Kuwait to Bahrain taxi by road"
      intro={`A private car from your address in Kuwait to Manama, any hotel in Bahrain or Bahrain Airport. Prices start from ${fare} BHD one way, for the whole car.`}
      defaultPickup="Kuwait City"
      facts={[
        { label: 'Price, one way', value: `From ${fare} BHD per car` },
        { label: 'Distance', value: 'About 480 km' },
        { label: 'Driving time', value: 'About 5 to 5.5 hours, plus the borders' },
        { label: 'Notice needed', value: '24 to 48 hours' },
      ]}
      sections={[
        {
          heading: 'The route',
          text: "The road from Kuwait to Bahrain goes through Saudi Arabia. The car leaves Kuwait through Nuwaiseeb, follows the Gulf coast south past Jubail and Dammam, and enters Bahrain over the King Fahd Causeway. We stop for fuel, food or prayer when you ask.",
          link: { href: '/saudi-causeway', label: 'How the Causeway crossing works' },
        },
        {
          heading: 'Visas and documents',
          text: "You pass through Saudi Arabia, so you need to be allowed to enter both Saudi Arabia and Bahrain. GCC citizens can usually travel with their national ID. Other travelers normally need a Saudi visa that covers travel by road, plus a visa or residence permit for Bahrain. Check the rules for your nationality before you book, because the driver cannot arrange a visa at the border.",
        },
        {
          heading: 'Where we collect you',
          text: "We collect from Kuwait City, Salmiya, Hawally, Farwaniya, Fahaheel or any other address in Kuwait. Send the address, the number of passengers and your bags so we can plan the car.",
        },
        {
          heading: 'Drive or fly?',
          text: "Flying is quicker for one or two people with light bags. The car suits families, groups and travelers with a lot of luggage. If you prefer to fly, we can arrange a car to Kuwait International Airport (KWI) and meet you at Bahrain Airport.",
          link: { href: '/airport-transfer', label: 'Bahrain Airport transfers' },
        },
      ]}
      faqs={[
        { question: 'How much is a taxi from Kuwait to Bahrain?', answer: `From ${fare} BHD one way for the whole car. The price depends on the car, the number of passengers and public holidays. We confirm it on WhatsApp before you travel.` },
        { question: 'Can I go from Kuwait to Bahrain by road?', answer: 'Yes. The road goes through Saudi Arabia and is about 480 km. You cross the King Fahd Causeway and the Khafji and Nuwaiseeb border.' },
        { question: 'How long does the drive take?', answer: 'About 5 to 5.5 hours of driving. Passport control and customs at the two crossings add to that, and queues are longer at weekends and on holidays.' },
        { question: 'Do I need a Saudi visa?', answer: 'Most travelers who are not GCC citizens do, even when they only pass through. Check the rules for your nationality on the official Saudi visa website before you book.' },
      ]}
      related={{
        heading: 'Related trips',
        links: [
          { href: '/bahrain-to-kuwait-taxi', label: 'Bahrain to Kuwait' },
          { href: '/doha-to-bahrain-taxi', label: 'Doha to Bahrain' },
          { href: '/saudi-city-transfer/khafji', label: 'Bahrain to Khafji' },
          { href: '/fare-calculator', label: 'All prices from Bahrain' },
        ],
      }}
    />
  );
}
