import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { TransferPage } from '@/components/transfer-page';

export const metadata: Metadata = generateSEO({
  title: 'Dammam Train Station to Bahrain Taxi | Both Directions',
  description: 'Private taxi between Dammam railway station and Bahrain city or Bahrain International Airport. We meet the Riyadh and Hofuf trains. Fixed price, one car.',
  keywords: 'dammam train station to bahrain taxi, bahrain to dammam train station, dammam railway station taxi, bahrain to riyadh train',
  canonicalUrl: 'https://bahraintransportgroup.com/dammam-train-station-to-bahrain-taxi',
});

export default function DammamTrainStationPage() {
  return (
    <TransferPage
      path="dammam-train-station-to-bahrain-taxi"
      breadcrumbs={[{ label: 'Saudi Cities', href: '/saudi-city-transfer' }, { label: 'Dammam Train Station' }]}
      title="Dammam train station to Bahrain by taxi"
      intro="Step off the train from Riyadh, Hofuf or Abqaiq and into a private car to Bahrain. We also drive from Bahrain to the station in time for your departure."
      defaultPickup="Dammam Train Station"
      facts={[
        { label: 'Station area', value: 'Abdullah Fouad District, Dammam' },
        { label: 'Distance to Manama', value: 'About 70 km' },
        { label: 'Driving time', value: 'About 1 hour, plus the border' },
        { label: 'Train line', value: 'Dammam, Abqaiq, Hofuf, Riyadh' },
      ]}
      sections={[
        {
          heading: 'Arriving by train',
          text: 'Send us your train time and your name as it should appear on the board. The driver waits at the station exit and helps with luggage. If the train is late, message us and we adjust.',
        },
        {
          heading: 'Bahrain to the station',
          text: 'We collect from Bahrain Airport, any hotel or any home in Bahrain. Allow at least three hours between pickup and your train on a normal day, and more at weekends or on holidays, because the Causeway queue is hard to predict.',
          link: { href: '/bahrain-to-dammam-taxi', label: 'Bahrain to Dammam taxi' },
        },
        {
          heading: 'Bahrain to Riyadh by car and train',
          text: 'The train between Dammam and Riyadh takes a little over four hours. Taking a taxi to Dammam and then the train is a good option if you do not want the full road trip. Book the ticket with Saudi Arabia Railways first, then send us the time.',
          link: { href: '/manama-to-riyadh-taxi', label: 'Prefer to drive all the way to Riyadh?' },
        },
      ]}
      faqs={[
        { question: 'Is there a train from Bahrain to Saudi Arabia?', answer: 'No. The nearest passenger station is Dammam, about 70 km from Manama by road across the King Fahd Causeway.' },
        { question: 'Can you take me from the station straight to Bahrain Airport?', answer: 'Yes. Send your train time and your flight number together, and we will tell you if the connection is realistic before you book.' },
        { question: 'Do you sell train tickets?', answer: 'No. Tickets are sold by Saudi Arabia Railways (SAR). We provide the car at either end.' },
      ]}
      related={{
        heading: 'Nearby',
        links: [
          { href: '/dammam-hotel-transfer', label: 'Dammam hotels' },
          { href: '/khobar-hotel-transfer', label: 'Khobar hotels' },
          { href: '/dammam-airport-to-bahrain-taxi', label: 'Dammam Airport to Bahrain' },
          { href: '/dammam-to-bahrain-taxi', label: 'Dammam to Bahrain' },
          { href: '/saudi-city-transfer/al-ahsa', label: 'Bahrain to Al Ahsa (Hofuf)' },
          { href: '/saudi-city-transfer', label: 'All Saudi cities' },
        ],
      }}
    />
  );
}
