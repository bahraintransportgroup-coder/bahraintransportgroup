import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { getFare } from '@/lib/fares';
import { TransferPage } from '@/components/transfer-page';

const fare = getFare('kuwait');

export const metadata: Metadata = generateSEO({
  title: `Bahrain to Kuwait Taxi by Road | From ${fare} BHD`,
  description: `Private taxi from Bahrain to Kuwait by road from ${fare} BHD per car, one way. About 480 km through Saudi Arabia, door to door, 24/7. Book on WhatsApp.`,
  keywords: 'bahrain to kuwait taxi, bahrain to kuwait by road, taxi bahrain to kuwait price, manama to kuwait taxi',
  canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-kuwait-taxi',
});

export default function BahrainToKuwaitPage() {
  return (
    <TransferPage
      path="bahrain-to-kuwait-taxi"
      breadcrumbs={[{ label: 'Gulf cities', href: '/gcc-city-transfer' }, { label: 'Bahrain to Kuwait' }]}
      title="Bahrain to Kuwait taxi by road"
      intro={`A private car from Bahrain to Kuwait starts from ${fare} BHD one way, for the whole car. It collects you at your hotel, home or Bahrain Airport and drives to your address in Kuwait.`}
      defaultDropoff="Kuwait City"
      facts={[
        { label: 'Price, one way', value: `From ${fare} BHD per car` },
        { label: 'Distance', value: 'About 480 km' },
        { label: 'Driving time', value: 'About 5 to 5.5 hours, plus the borders' },
        { label: 'Notice needed', value: '24 to 48 hours' },
      ]}
      sections={[
        {
          heading: 'The route',
          text: "Bahrain and Kuwait do not share a border, so the road goes through Saudi Arabia. The car crosses the King Fahd Causeway, passes Dammam and Jubail, and follows the Gulf coast north to the Khafji border. From there it is a little over an hour to Kuwait City. We stop for fuel, food or prayer when you ask.",
          link: { href: '/saudi-causeway', label: 'How the Causeway crossing works' },
        },
        {
          heading: 'Visas and documents',
          text: "You pass through Saudi Arabia, so you need to be allowed to enter both Saudi Arabia and Kuwait. GCC citizens can usually travel with their national ID. Other travelers normally need a Saudi visa that covers travel by road, plus a visa or residence permit for Kuwait. Check the rules for your nationality before you book, because the driver cannot arrange a visa at the border.",
        },
        {
          heading: 'Where we drop you off',
          text: "We drive to Kuwait City, Salmiya, Hawally, Farwaniya, Fahaheel or any other address in Kuwait. Send the address with your booking so the driver can plan the route.",
        },
        {
          heading: 'Drive or fly?',
          text: "Flying is quicker for one or two people with light bags. The car suits families, groups and travelers with a lot of luggage. If you prefer to fly, we can take you to Bahrain Airport and arrange a car to meet you at Kuwait International Airport (KWI).",
          link: { href: '/airport-transfer', label: 'Bahrain Airport transfers' },
        },
      ]}
      faqs={[
        { question: 'How much is a taxi from Bahrain to Kuwait?', answer: `From ${fare} BHD one way for the whole car. The price depends on the car, the number of passengers and public holidays. We confirm it on WhatsApp before you travel.` },
        { question: 'Can I go from Bahrain to Kuwait by road?', answer: 'Yes. The road goes through Saudi Arabia and is about 480 km. You cross the King Fahd Causeway and the Khafji and Nuwaiseeb border.' },
        { question: 'How long does the drive take?', answer: 'About 5 to 5.5 hours of driving. Passport control and customs at the two crossings add to that, and queues are longer at weekends and on holidays.' },
        { question: 'Do I need a Saudi visa?', answer: 'Most travelers who are not GCC citizens do, even when they only pass through. Check the rules for your nationality on the official Saudi visa website before you book.' },
      ]}
      related={{
        heading: 'Related trips',
        links: [
          { href: '/kuwait-to-bahrain-taxi', label: 'Kuwait to Bahrain (return)' },
          { href: '/bahrain-to-doha-taxi', label: 'Bahrain to Doha' },
          { href: '/saudi-city-transfer/khafji', label: 'Bahrain to Khafji' },
          { href: '/fare-calculator', label: 'All prices from Bahrain' },
        ],
      }}
    />
  );
}
