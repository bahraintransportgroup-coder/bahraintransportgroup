import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { MapPin, Building2 } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { gccCityLocations } from '@/lib/gcc-cities';

export const metadata: Metadata = generateSEO({
    title: 'Doha, Dubai & Abu Dhabi to Bahrain Taxi | GCC City Directory',
    description: 'Fixed-rate taxi transfers between Bahrain and major hotels, business districts, and malls in Doha (Qatar), Dubai, and Abu Dhabi (UAE). Our own licensed fleet on every leg.',
    keywords: 'doha to bahrain taxi, dubai to bahrain taxi, abu dhabi to bahrain taxi, gcc taxi service bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/gcc-city-transfer',
});

const cities: Array<'Doha' | 'Dubai' | 'Abu Dhabi'> = ['Doha', 'Dubai', 'Abu Dhabi'];

export default function GccCityTransferHubPage() {
    return (
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Building2 className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Doha, Dubai & Abu Dhabi <span className="text-amber-600">to Bahrain</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate transfers between Bahrain and major hotels, business districts, and malls across Qatar and the UAE. As a licensed GCC-wide operator, our own fleet handles both ends of every trip.
                    </p>
                </div>

                {cities.map((city) => {
                    const items = gccCityLocations.filter((l) => l.city === city);
                    if (items.length === 0) return null;
                    const country = items[0].country;

                    return (
                        <div key={city} className="mb-14">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">{city} <span className="text-slate-400 text-base font-normal">({country})</span></h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((location) => (
                                    <Link
                                        key={location.slug}
                                        href={`/gcc-city-transfer/${location.slug}`}
                                        className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{location.name}</p>
                                            <p className="text-xs text-slate-500 mt-1">{location.category}</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-500 text-sm mt-8">
                    Also see our full <Link href="/bahrain-to-kuwait-taxi" className="text-amber-600 font-semibold hover:text-amber-700">Bahrain to Kuwait</Link> transfer.
                </p>
                <section className="mt-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">Is it better to drive or fly?</h2>
                    <p className="mb-4 text-lg leading-relaxed text-slate-700">There is no direct road from Bahrain to Qatar or the UAE. Every trip crosses the King Fahd Causeway and then drives through Saudi Arabia, so you pass more than one border.</p><p className="mb-4 text-lg leading-relaxed text-slate-700">For one or two people with light bags, a flight is usually faster. A private car suits families, groups with a lot of luggage, travelers who prefer not to fly, and trips with stops in Saudi Arabia.</p>
                </section>
                <div className="mt-16"><TripInfo crossBorder /></div>
                <section className="mb-4">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-2">Do I need visas for every country on the way?</h3>
                            <p className="text-slate-600">You need the right visa or residence permit for each country you enter, including Saudi Arabia. Rules depend on your nationality, so check before you book.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-2">How early should I book?</h3>
                            <p className="text-slate-600">Give us at least 24 to 48 hours so we can confirm the car, the driver and the paperwork.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-2">Is the price per person?</h3>
                            <p className="text-slate-600">No. It is one fixed price per car, agreed before the trip.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-2">Can we stop on the way?</h3>
                            <p className="text-slate-600">Yes. Tell us about meals, prayer or rest stops when you book.</p>
                        </div>
                    </FaqGrid>
                </section>
            </div>

            <CTASection />
        </div>
    );
}
