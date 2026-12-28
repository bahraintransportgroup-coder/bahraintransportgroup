import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { existingCityPages, saudiCities } from '@/lib/saudi-cities';
import { DirectoryPage } from '@/components/directory-page';

export const metadata: Metadata = generateSEO({
  title: 'Bahrain to Saudi Arabia Taxi | All Cities',
  description: 'Private taxi from Bahrain Airport, hotels and homes to cities across Saudi Arabia: Khobar, Dammam, Jubail, Al Ahsa, Riyadh, Jeddah, Madinah, Makkah and more.',
  keywords: 'bahrain to saudi arabia taxi, bahrain airport to saudi arabia taxi, bahrain to jubail taxi, bahrain to hofuf taxi',
  canonicalUrl: 'https://bahraintransportgroup.com/saudi-city-transfer',
});

const all = [
  ...existingCityPages,
  ...saudiCities.map((c) => ({ name: c.name, region: c.region, km: c.km, href: `/saudi-city-transfer/${c.slug}` })),
].sort((a, b) => a.km - b.km);

const toItems = (list: typeof all) => list.map((c) => ({ href: c.href, name: `Bahrain to ${c.name}`, detail: `${c.region}, about ${c.km.toLocaleString('en')} km` }));

export default function SaudiCityHubPage() {
  return (
    <DirectoryPage
      path="saudi-city-transfer"
      title="Taxi from Bahrain to every major Saudi city"
      intro="We collect from Bahrain International Airport, any hotel or any address in Bahrain, and drive you to the door in Saudi Arabia in the same car."
      groups={[
        { heading: 'Up to 200 km', items: toItems(all.filter((c) => c.km <= 200)) },
        { heading: '200 to 900 km', items: toItems(all.filter((c) => c.km > 200 && c.km <= 900)) },
        { heading: 'Long-distance charters', items: toItems(all.filter((c) => c.km > 900)) },
      ]}
      note="Distances are measured by road from central Manama. Going somewhere that is not listed? Send us the town name on WhatsApp for a price."
    />
  );
}
