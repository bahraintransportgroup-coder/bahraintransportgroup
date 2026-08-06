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
            </div>

            <CTASection />
        </div>
    );
}
