import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { ShoppingBag, Film, Waves, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { entertainmentVenues, EntertainmentCategory } from '@/lib/entertainment';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Mall, Cinema & Waterpark Taxi | Fixed-Rate Transfer Directory',
    description: 'Fixed-rate taxi transfers to every major Bahrain shopping mall, cinema, and amusement or water park — doorstep pickup, 24/7 dispatch, onward transfers to the airport or Saudi Arabia.',
    keywords: 'bahrain mall taxi, bahrain cinema taxi, bahrain waterpark taxi, city centre bahrain taxi, seef mall taxi, the avenues bahrain taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-venue-transfer',
});

const categoryOrder: { category: EntertainmentCategory; icon: typeof ShoppingBag; label: string }[] = [
    { category: 'Shopping Mall', icon: ShoppingBag, label: 'Shopping Malls' },
    { category: 'Cinema', icon: Film, label: 'Cinemas' },
    { category: 'Amusement Park', icon: Waves, label: 'Amusement & Water Parks' },
];

export default function BahrainVenueTransferHubPage() {
    return (
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <ShoppingBag className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain Mall & <span className="text-amber-600">Entertainment Taxi</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate, doorstep pickup at every major Bahrain shopping mall, cinema, and amusement or water park — with onward transfers to your hotel, Bahrain International Airport, or across the King Fahad Causeway to Saudi Arabia.
                    </p>
                </div>

                {categoryOrder.map(({ category, icon: Icon, label }) => {
                    const items = entertainmentVenues.filter((v) => v.category === category);
                    if (items.length === 0) return null;

                    return (
                        <div key={category} className="mb-14">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Icon className="w-6 h-6 text-amber-600" /> {label}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((venue) => (
                                    <Link
                                        key={venue.slug}
                                        href={`/bahrain-venue-transfer/${venue.slug}`}
                                        className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{venue.name}</p>
                                            <p className="text-xs text-slate-500 mt-1">{venue.area}, Bahrain</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-500 text-sm mt-8">
                    Venue not listed? Message us on WhatsApp with the name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
