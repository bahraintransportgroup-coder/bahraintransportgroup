import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Hotel, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { bahrainHotels, HotelCategory } from '@/lib/hotels';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Hotel Taxi Transfer | Every Hotel, Airport & Saudi Arabia',
    description: 'Fixed-rate taxi transfers from every major Bahrain hotel to Bahrain International Airport or across the King Fahad Causeway to Saudi Arabia. 24/7 dispatch, lobby pickup.',
    keywords: 'bahrain hotel taxi, bahrain hotel airport transfer, bahrain hotel to saudi arabia taxi, manama hotel taxi service',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-hotel-transfer',
});

const categoryOrder: HotelCategory[] = ['5★ Luxury', '4★', '3★', 'Business Hotel', 'Resort', 'Hotel Apartments', 'Serviced Apartments', 'Budget Hotel'];

export default function BahrainHotelTransferHubPage() {
    return (
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Hotel className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain Hotel <span className="text-amber-600">Taxi Transfers</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate, lobby pickup from every major Bahrain hotel to Bahrain International Airport or across the King Fahad Causeway to Saudi Arabia — built for corporate travelers moving between the two Kingdoms.
                    </p>
                </div>

                {categoryOrder.map((category) => {
                    const items = bahrainHotels.filter((h) => h.category === category);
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
                                        href={`/bahrain-hotel-transfer/${hotel.slug}`}
                                        className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{hotel.name}</p>
                                            <p className="text-xs text-slate-500 mt-1">{hotel.area}, Bahrain</p>
                                        </div>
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
