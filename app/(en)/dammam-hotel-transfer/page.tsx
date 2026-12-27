import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Hotel, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { dammamHotels, HotelCategory } from '@/lib/hotels';

export const metadata: Metadata = generateSEO({
    title: 'Dammam Hotel to Bahrain Taxi | Every Hotel, Fixed-Rate Transfer',
    description: 'Fixed-rate taxi transfers between every major Dammam hotel and Bahrain (city or airport). No car switch at the causeway, 24/7 dispatch, lobby pickup.',
    keywords: 'dammam hotel taxi bahrain, dammam hotel to bahrain transfer, dammam hotel airport taxi bahrain, dammam hotels bahrain taxi service',
    canonicalUrl: 'https://bahraintransportgroup.com/dammam-hotel-transfer',
});

const categoryOrder: HotelCategory[] = ['5★ Luxury', '4★', '3★', 'Business Hotel', 'Resort', 'Hotel Apartments', 'Serviced Apartments', 'Budget Hotel'];

export default function DammamHotelTransferHubPage() {
    return (
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Hotel className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Dammam Hotels <span className="text-amber-600">to Bahrain</span> Taxi
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate, door-to-door transfers between every major Dammam hotel and Bahrain — city or Bahrain International Airport — with lobby pickup and no car switch at the King Fahad Causeway.
                    </p>
                </div>

                {categoryOrder.map((category) => {
                    const items = dammamHotels.filter((h) => h.category === category);
                    if (items.length === 0) return null;

                    return (
                        <div key={category} className="mb-14">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Hotel className="w-6 h-6 text-amber-600" /> {category}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((hotel) => (
                                    <Link
                                        key={hotel.slug}
                                        href={`/dammam-hotel-transfer/${hotel.slug}`}
                                        className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group"
                                    >
                                        <p className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{hotel.name}</p>
                                        <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-500 text-sm mt-8">
                    Don't see your hotel listed? Message us on WhatsApp with the hotel name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
