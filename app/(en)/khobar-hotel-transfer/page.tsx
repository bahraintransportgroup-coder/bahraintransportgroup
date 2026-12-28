import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { khobarHotels, HotelCategory } from '@/lib/hotels';
import { DirectoryPage } from '@/components/directory-page';

export const metadata: Metadata = generateSEO({
  title: 'Khobar Hotel to Bahrain Taxi | Fixed-Rate Transfers',
  description: 'Private taxi between Al Khobar hotels and Bahrain city or Bahrain International Airport. One car across the King Fahd Causeway, fixed price, 24 hours a day.',
  keywords: 'khobar hotel taxi bahrain, al khobar hotel to bahrain airport, khobar to bahrain hotel transfer',
  canonicalUrl: 'https://bahraintransportgroup.com/khobar-hotel-transfer',
});

const categoryOrder: HotelCategory[] = ['5★ Luxury', 'Business Hotel', '4★', '3★', 'Resort', 'Serviced Apartments'];

export default function KhobarHotelHubPage() {
  return (
    <DirectoryPage
      path="khobar-hotel-transfer"
      title="Taxi between Khobar hotels and Bahrain"
      intro="Pickup at your hotel entrance in Al Khobar and one car all the way to Bahrain city or Bahrain International Airport, at a fixed price."
      groups={categoryOrder.map((category) => ({
        heading: category,
        items: khobarHotels.filter((h) => h.category === category).map((h) => ({ href: `/khobar-hotel-transfer/${h.slug}`, name: h.name })),
      }))}
      note="Staying somewhere else in Khobar? Send us the hotel name on WhatsApp and we will price it the same way."
    />
  );
}
