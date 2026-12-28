import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { TransferPage } from '@/components/transfer-page';

export const metadata: Metadata = generateSEO({
  title: 'Jeddah Islamic Port to Bahrain Taxi',
  description: 'Private long-distance car from Jeddah Islamic Port to Bahrain for groups and ship passengers. About 1,415 km, with an overnight stop planned for you.',
  keywords: 'jeddah port to bahrain taxi, jeddah islamic port to bahrain, jeddah to bahrain private car',
  canonicalUrl: 'https://bahraintransportgroup.com/jeddah-port-to-bahrain-taxi',
});

export default function JeddahPortToBahrainPage() {
  return (
    <TransferPage
      path="jeddah-port-to-bahrain-taxi"
      breadcrumbs={[{ label: 'Saudi Arabia to Bahrain', href: '/saudi-to-bahrain-taxi' }, { label: 'Jeddah Islamic Port' }]}
      title="Jeddah Islamic Port to Bahrain by taxi"
      intro="A private car for ship passengers and crew who need to travel from Jeddah to Bahrain with all their luggage and without changing vehicles."
      defaultPickup="Jeddah Islamic Port"
      facts={[
        { label: 'Distance to Manama', value: 'About 1,415 km' },
        { label: 'Driving time', value: 'About 14 to 15 hours, plus the border' },
        { label: 'Usual plan', value: 'Two days, one night in Riyadh' },
        { label: 'Notice needed', value: '48 to 72 hours' },
      ]}
      sections={[
        {
          heading: 'Meeting you at the port',
          text: 'The port is access-controlled, so the driver waits at the passenger exit or gate you give us. Send the ship name, arrival time and number of bags. Leave time for immigration and customs before the pickup.',
        },
        {
          heading: 'Drive or fly?',
          text: 'A flight from Jeddah to Bahrain is quicker for most people. The car makes sense for families, for heavy luggage, or if you want to stop in Makkah, Taif or Riyadh on the way.',
          link: { href: '/jeddah-airport-to-bahrain-taxi', label: 'Jeddah Airport to Bahrain' },
        },
        {
          heading: 'Going the other way',
          text: 'We also drive from Bahrain to the port in time for your boarding, with the overnight stop planned around the sailing.',
          link: { href: '/bahrain-to-jeddah-port-taxi', label: 'Bahrain to Jeddah Islamic Port' },
        },
      ]}
      faqs={[
        { question: 'Can we stop in Makkah on the way?', answer: 'Muslim passengers can, if their visa allows it. Tell us when you book so that the time and hotel are included in the plan and the price.' },
        { question: 'Is the hotel stop included?', answer: 'We plan the stop with you. Your own hotel room is not part of the car price unless we confirm that in writing.' },
        { question: 'What if the ship is late?', answer: 'Message us as soon as you know the new time and we move the pickup. We will tell you before the trip if a long delay changes the price.' },
      ]}
      related={{
        heading: 'More trips to Bahrain',
        links: [
          { href: '/saudi-to-bahrain-taxi/jeddah', label: 'Jeddah to Bahrain' },
          { href: '/makkah-to-bahrain-taxi', label: 'Makkah to Bahrain' },
          { href: '/saudi-to-bahrain-taxi/taif', label: 'Taif to Bahrain' },
          { href: '/saudi-to-bahrain-taxi/madinah', label: 'Madinah to Bahrain' },
          { href: '/saudi-to-bahrain-taxi/yanbu', label: 'Yanbu to Bahrain' },
          { href: '/saudi-to-bahrain-taxi', label: 'All Saudi cities and airports' },
        ],
      }}
    />
  );
}
