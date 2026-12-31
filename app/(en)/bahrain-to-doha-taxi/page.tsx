import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { getFare } from '@/lib/fares';
import { TransferPage } from '@/components/transfer-page';

const fare = getFare('qatar');

export const metadata: Metadata = generateSEO({
  title: `Bahrain to Doha Taxi by Road | From ${fare} BHD`,
  description: `Private taxi from Bahrain to Doha (Qatar) by road from ${fare} BHD per car, one way. About 370 km through Saudi Arabia, door to door, 24/7. Book on WhatsApp.`,
  keywords: 'bahrain to doha taxi, bahrain to doha by road, taxi bahrain to doha price, manama to doha taxi, bahrain to qatar taxi',
  canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-doha-taxi',
});

export default function BahrainToDohaPage() {
  return (
    <TransferPage
      path="bahrain-to-doha-taxi"
      breadcrumbs={[{ label: 'Gulf cities', href: '/gcc-city-transfer' }, { label: 'Bahrain to Doha' }]}
      title="Bahrain to Doha taxi by road"
      intro={`A private car from Bahrain to Doha starts from ${fare} BHD one way, for the whole car. It collects you at your hotel, home or Bahrain Airport and drives to your address in Qatar.`}
      defaultDropoff="Doha"
      facts={[
        { label: 'Price, one way', value: `From ${fare} BHD per car` },
        { label: 'Distance', value: 'About 370 km' },
        { label: 'Driving time', value: 'About 4 to 4.5 hours, plus the borders' },
        { label: 'Notice needed', value: '24 to 48 hours' },
      ]}
      sections={[
        {
          heading: 'The route',
          text: "Bahrain and Qatar do not share a border, so the road goes through Saudi Arabia. The car crosses the King Fahd Causeway, passes Al Ahsa, and continues to the Salwa border. From Abu Samra on the Qatari side it is about an hour to Doha. We stop for fuel, food or prayer when you ask.",
          link: { href: '/saudi-causeway', label: 'How the Causeway crossing works' },
        },
        {
          heading: 'Visas and documents',
          text: "You pass through Saudi Arabia, so you need to be allowed to enter both Saudi Arabia and Qatar. GCC citizens can usually travel with their national ID. Other travelers normally need a Saudi visa that covers travel by road, plus a visa or residence permit for Qatar. Check the rules for your nationality before you book, because the driver cannot arrange a visa at the border.",
        },
        {
          heading: 'Where we drop you off',
          text: "We drive to West Bay, The Pearl, Lusail, Al Sadd or any other address in Qatar. Send the address with your booking so the driver can plan the route.",
        },
        {
          heading: 'Drive or fly?',
          text: "Flying is quicker for one or two people with light bags. The car suits families, groups and travelers with a lot of luggage. If you prefer to fly, we can take you to Bahrain Airport and arrange a car to meet you at Hamad International Airport (DOH).",
          link: { href: '/airport-transfer', label: 'Bahrain Airport transfers' },
        },
      ]}
      faqs={[
        { question: 'How much is a taxi from Bahrain to Doha?', answer: `From ${fare} BHD one way for the whole car. The price depends on the car, the number of passengers and public holidays. We confirm it on WhatsApp before you travel.` },
        { question: 'Can I go from Bahrain to Doha by road?', answer: 'Yes. The road goes through Saudi Arabia and is about 370 km. You cross the King Fahd Causeway and the Salwa and Abu Samra border.' },
        { question: 'How long does the drive take?', answer: 'About 4 to 4.5 hours of driving. Passport control and customs at the two crossings add to that, and queues are longer at weekends and on holidays.' },
        { question: 'Do I need a Saudi visa?', answer: 'Most travelers who are not GCC citizens do, even when they only pass through. Check the rules for your nationality on the official Saudi visa website before you book.' },
      ]}
      related={{
        heading: 'Related trips',
        links: [
          { href: '/doha-to-bahrain-taxi', label: 'Doha to Bahrain (return)' },
          { href: '/bahrain-to-kuwait-taxi', label: 'Bahrain to Kuwait' },
          { href: '/saudi-city-transfer/al-ahsa', label: 'Bahrain to Al Ahsa' },
          { href: '/fare-calculator', label: 'All prices from Bahrain' },
          { href: '/gcc-city-transfer', label: 'Hotels and areas in Doha' },
        ],
      }}
    />
  );
}
