import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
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
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain Hotel <span className="text-gold">Taxi Transfers</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate, lobby pickup from every major Bahrain hotel to Bahrain International Airport or across the King Fahad Causeway to Saudi Arabia — built for corporate travelers moving between the two Kingdoms.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="bahrain-hotel-transfer" />

                {categoryOrder.map((category) => {
                    const items = bahrainHotels.filter((h) => h.category === category);
                    if (items.length === 0) return null;

                    return (
                        <div key={category} className="mb-14">
                            <h2 className="text-2xl text-ink mb-6 flex items-center gap-2 font-display">
                                <Hotel className="w-6 h-6 text-gold-dark" /> {category}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((hotel) => (
                                    <Link
                                        key={hotel.slug}
                                        href={`/bahrain-hotel-transfer/${hotel.slug}`}
                                        className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{hotel.name}</p>
                                            <p className="text-xs text-slate-600 mt-1">{hotel.area}, Bahrain</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-600 text-sm mt-8">
                    Don't see your hotel listed? Message us on WhatsApp with the hotel name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
