import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { getFare } from '@/lib/fares';
import { TransferPage } from '@/components/transfer-page';

const fare = getFare('qatar');

export const metadata: Metadata = generateSEO({
  title: `Doha to Bahrain Taxi by Road | From ${fare} BHD`,
  description: `Private taxi from Doha (Qatar) to Bahrain by road from ${fare} BHD per car, one way. About 370 km through Saudi Arabia, from your door to Manama or Bahrain Airport. Book on WhatsApp.`,
  keywords: 'doha to bahrain taxi, doha to bahrain by road, doha to manama taxi, qatar to bahrain taxi',
  canonicalUrl: 'https://bahraintransportgroup.com/doha-to-bahrain-taxi',
});

export default function DohaToBahrainPage() {
  return (
    <TransferPage
      path="doha-to-bahrain-taxi"
      breadcrumbs={[{ label: 'Gulf cities', href: '/gcc-city-transfer' }, { label: 'Doha to Bahrain' }]}
      title="Doha to Bahrain taxi by road"
      intro={`A private car from your address in Qatar to Manama, any hotel in Bahrain or Bahrain Airport. Prices start from ${fare} BHD one way, for the whole car.`}
      defaultPickup="Doha"
      facts={[
        { label: 'Price, one way', value: `From ${fare} BHD per car` },
        { label: 'Distance', value: 'About 370 km' },
        { label: 'Driving time', value: 'About 4 to 4.5 hours, plus the borders' },
        { label: 'Notice needed', value: '24 to 48 hours' },
      ]}
      sections={[
        {
          heading: 'The route',
          text: "The road from Qatar to Bahrain goes through Saudi Arabia. The car leaves Qatar through Abu Samra, crosses eastern Saudi Arabia past Al Ahsa, and enters Bahrain over the King Fahd Causeway. We stop for fuel, food or prayer when you ask.",
          link: { href: '/saudi-causeway', label: 'How the Causeway crossing works' },
        },
        {
          heading: 'Visas and documents',
          text: "You pass through Saudi Arabia, so you need to be allowed to enter both Saudi Arabia and Bahrain. GCC citizens can usually travel with their national ID. Other travelers normally need a Saudi visa that covers travel by road, plus a visa or residence permit for Bahrain. Check the rules for your nationality before you book, because the driver cannot arrange a visa at the border.",
        },
        {
          heading: 'Where we collect you',
          text: "We collect from West Bay, The Pearl, Lusail, Al Sadd or any other address in Qatar. Send the address, the number of passengers and your bags so we can plan the car.",
        },
        {
          heading: 'Drive or fly?',
          text: "Flying is quicker for one or two people with light bags. The car suits families, groups and travelers with a lot of luggage. If you prefer to fly, we can arrange a car to Hamad International Airport (DOH) and meet you at Bahrain Airport.",
          link: { href: '/airport-transfer', label: 'Bahrain Airport transfers' },
        },
      ]}
      faqs={[
        { question: 'How much is a taxi from Doha to Bahrain?', answer: `From ${fare} BHD one way for the whole car. The price depends on the car, the number of passengers and public holidays. We confirm it on WhatsApp before you travel.` },
        { question: 'Can I go from Doha to Bahrain by road?', answer: 'Yes. The road goes through Saudi Arabia and is about 370 km. You cross the King Fahd Causeway and the Salwa and Abu Samra border.' },
        { question: 'How long does the drive take?', answer: 'About 4 to 4.5 hours of driving. Passport control and customs at the two crossings add to that, and queues are longer at weekends and on holidays.' },
        { question: 'Do I need a Saudi visa?', answer: 'Most travelers who are not GCC citizens do, even when they only pass through. Check the rules for your nationality on the official Saudi visa website before you book.' },
      ]}
      related={{
        heading: 'Related trips',
        links: [
          { href: '/bahrain-to-doha-taxi', label: 'Bahrain to Doha' },
          { href: '/kuwait-to-bahrain-taxi', label: 'Kuwait to Bahrain' },
          { href: '/saudi-city-transfer/al-ahsa', label: 'Bahrain to Al Ahsa' },
          { href: '/fare-calculator', label: 'All prices from Bahrain' },
          { href: '/gcc-city-transfer', label: 'Hotels and areas in Doha' },
        ],
      }}
    />
  );
}
