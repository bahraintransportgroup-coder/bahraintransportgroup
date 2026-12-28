import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { routes } from '@/lib/routes-data';
import { saudiCities } from '@/lib/saudi-cities';
import { existingPagesToBahrain, saudiToBahrainPath } from '@/lib/saudi-to-bahrain';
import { DirectoryPage } from '@/components/directory-page';

export const metadata: Metadata = generateSEO({
  title: 'Saudi Arabia to Bahrain Taxi | Cities, Airports, Hotels',
  description: 'Private taxi from Saudi cities, airports and hotels to Bahrain Airport, Manama hotels and homes. One car across the King Fahd Causeway, toll included.',
  keywords: 'saudi arabia to bahrain taxi, saudi to bahrain airport taxi, dammam to bahrain taxi, jubail to bahrain taxi, riyadh airport to bahrain',
  canonicalUrl: 'https://bahraintransportgroup.com/saudi-to-bahrain-taxi',
});

const cities = [
  ...existingPagesToBahrain,
  ...saudiCities.map((c) => ({ name: c.name, region: c.region, km: c.km, href: saudiToBahrainPath(c.slug) })),
].sort((a, b) => a.km - b.km);

const toItems = (list: typeof cities) => list.map((c) => ({ href: c.href, name: `${c.name} to Bahrain`, detail: `${c.region}, about ${c.km.toLocaleString('en')} km` }));

const airports = routes
  .filter((r) => r.group === 'saudi-airport' && r.direction === 'inbound')
  .map((r) => ({ href: `/${r.slug}`, name: `${r.place} to Bahrain` }));

export default function SaudiToBahrainHubPage() {
  return (
    <DirectoryPage
      path="saudi-to-bahrain-taxi"
      title="Taxi from Saudi Arabia to Bahrain"
      intro="We collect from any city, airport or hotel in Saudi Arabia and drive you to Bahrain Airport, your hotel or your home in the same car."
      groups={[
        { heading: 'Cities up to 200 km from Bahrain', items: toItems(cities.filter((c) => c.km <= 200)) },
        { heading: 'Cities 200 to 900 km away', items: toItems(cities.filter((c) => c.km > 200 && c.km <= 900)) },
        { heading: 'Long-distance trips', items: toItems(cities.filter((c) => c.km > 900)) },
        { heading: 'Saudi airports and stations', items: [...airports, { href: '/dammam-train-station-to-bahrain-taxi', name: 'Dammam train station to Bahrain' }] },
        {
          heading: 'Hotels',
          items: [
            { href: '/khobar-hotel-transfer', name: 'Khobar hotels to Bahrain', detail: 'Pickup from your hotel lobby in Khobar' },
            { href: '/dammam-hotel-transfer', name: 'Dammam hotels to Bahrain', detail: 'Pickup from your hotel lobby in Dammam' },
            { href: '/bahrain-hotel-transfer', name: 'Hotels in Bahrain', detail: 'Where we can drop you off' },
          ],
        },
      ]}
      note="Distances are measured by road to central Manama. Starting somewhere that is not listed? Send us the town or hotel name on WhatsApp for a price."
    />
  );
}
