import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { TransferPage } from '@/components/transfer-page';

export const metadata: Metadata = generateSEO({
  title: 'Riyadh Airport (RUH) to Bahrain Taxi',
  description: 'Private taxi from King Khalid International Airport in Riyadh to Bahrain. Name-board pickup, flight tracking and one car for about 480 km, toll included.',
  keywords: 'riyadh airport to bahrain taxi, ruh to bahrain taxi, king khalid airport to bahrain, riyadh airport to manama',
  canonicalUrl: 'https://bahraintransportgroup.com/riyadh-airport-to-bahrain-taxi',
});

export default function RiyadhAirportToBahrainPage() {
  return (
    <TransferPage
      path="riyadh-airport-to-bahrain-taxi"
      breadcrumbs={[{ label: 'Saudi Arabia to Bahrain', href: '/saudi-to-bahrain-taxi' }, { label: 'Riyadh Airport' }]}
      title="Riyadh Airport to Bahrain by taxi"
      intro="Land at King Khalid International Airport and go straight to Bahrain. Your driver meets you in arrivals and takes you to your hotel, home or Bahrain Airport in the same car."
      defaultPickup="Riyadh Airport (RUH)"
      facts={[
        { label: 'Airport', value: 'King Khalid International (RUH)' },
        { label: 'Distance to Manama', value: 'About 480 km' },
        { label: 'Driving time', value: 'About 5 to 5.5 hours, plus the border' },
        { label: 'Free waiting', value: '45 minutes after landing' },
      ]}
      sections={[
        {
          heading: 'Meeting your driver at RUH',
          text: 'Send your flight number and terminal. The driver follows the flight, waits in arrivals with a name board and helps with your bags. If you land late, the pickup moves with you.',
        },
        {
          heading: 'The road to Bahrain',
          text: 'The motorway runs from Riyadh to the Eastern Province, then across the King Fahd Causeway. We stop for fuel, food or prayer whenever you ask. If you land late at night, you can rest in Riyadh and leave in the morning.',
          link: { href: '/riyadh-to-bahrain-taxi', label: 'Starting from Riyadh city instead?' },
        },
        {
          heading: 'Drive, or fly on to Bahrain?',
          text: 'A connecting flight is quicker for one person with a short layover. The car is easier for families and groups, for arrivals with no connection that day, and when you carry a lot of luggage.',
          link: { href: '/bahrain-to-riyadh-airport-taxi', label: 'Bahrain to Riyadh Airport' },
        },
      ]}
      faqs={[
        { question: 'How long does it take from Riyadh Airport to Bahrain?', answer: 'It is about 480 km, or 5 to 5.5 hours of driving. Passport control and customs on the Causeway usually add 30 minutes or more, and longer at weekends.' },
        { question: 'How much is a taxi from Riyadh Airport to Bahrain?', answer: 'The price depends on the car and the number of passengers. Send your flight details with the form and we reply with one fixed price that includes the Causeway toll.' },
        { question: 'Which documents do I need?', answer: 'You enter Saudi Arabia first and then Bahrain, so you need to meet the entry rules of both countries. Check both visas for your nationality before you book.' },
      ]}
      related={{
        heading: 'More trips to Bahrain',
        links: [
          { href: '/riyadh-to-bahrain-taxi', label: 'Riyadh to Bahrain' },
          { href: '/dammam-airport-to-bahrain-taxi', label: 'Dammam Airport to Bahrain' },
          { href: '/qassim-airport-to-bahrain-taxi', label: 'Qassim Airport to Bahrain' },
          { href: '/saudi-to-bahrain-taxi/al-kharj', label: 'Al Kharj to Bahrain' },
          { href: '/bahrain-hotel-transfer', label: 'Hotels in Bahrain' },
          { href: '/saudi-to-bahrain-taxi', label: 'All Saudi cities and airports' },
        ],
      }}
    />
  );
}
