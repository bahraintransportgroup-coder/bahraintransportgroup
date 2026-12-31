import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { dammamAirportPath, dammamAirportTrips, tripTime, type DammamAirportTrip } from '@/lib/dammam-airport';
import { getFare } from '@/lib/fares';
import { DirectoryPage } from '@/components/directory-page';

export const metadata: Metadata = generateSEO({
  title: 'Dammam Airport Taxi (DMM) | To All Saudi Cities and Bahrain',
  description: 'Private taxi from Dammam Airport (DMM) to Khobar, Jubail, Al Ahsa, Riyadh, Bahrain and all Saudi cities. See prices in SAR, distance and driving time, then book on WhatsApp.',
  keywords: 'dammam airport taxi, dmm airport taxi, king fahd international airport taxi, dammam airport to khobar taxi, dammam airport to riyadh taxi',
  canonicalUrl: 'https://bahraintransportgroup.com/dammam-airport-taxi',
});

const toItems = (list: DammamAirportTrip[]) =>
  list.map((t) => ({ href: `/${dammamAirportPath}/${t.slug}`, name: `Dammam Airport to ${t.name.en}`, detail: `${t.sar ? `From ${t.sar.toLocaleString('en')} SAR, ` : ''}${t.sar ? 'about' : 'About'} ${t.km.toLocaleString('en')} km, ${tripTime(t.minutes, 'en')}` }));

export default function DammamAirportHubPage() {
  return (
    <DirectoryPage
      path={dammamAirportPath}
      title="Taxi from Dammam Airport to every major Saudi city"
      intro="Your driver meets you in arrivals at King Fahd International Airport (DMM) and takes you to your door. Prices are per car, one way. Choose a destination to see the route and the driving time."
      groups={[
        { heading: 'Eastern Province', items: toItems(dammamAirportTrips.filter((t) => t.region === 'Eastern Province')) },
        { heading: 'Bahrain', items: [
          { href: '/dammam-airport-to-bahrain-taxi', name: 'Dammam Airport to Bahrain', detail: `From ${getFare('dammam-airport')} BHD (${getFare('dammam-airport')! * 10} SAR) per car, over the King Fahd Causeway` },
          { href: '/bahrain-to-dammam-airport-taxi', name: 'Bahrain to Dammam Airport', detail: `From ${getFare('dammam-airport')} BHD (${getFare('dammam-airport')! * 10} SAR) per car` },
        ] },
        { heading: 'Riyadh and Al Qassim', items: toItems(dammamAirportTrips.filter((t) => /Riyadh|Qassim/.test(t.region))) },
        { heading: 'Long-distance trips', items: toItems(dammamAirportTrips.filter((t) => t.region !== 'Eastern Province' && !/Riyadh|Qassim/.test(t.region))) },
      ]}
      note="Prices are starting prices and depend on the car, passengers and public holidays. Distances are by road from the airport terminal and are approximate. Is your town not listed? Send us the name on WhatsApp for a price."
    />
  );
}
