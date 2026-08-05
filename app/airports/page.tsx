import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Plane, Shield, Navigation, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { airports, AirportCategory } from '@/lib/airports';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Airports & Air Bases | Taxi Transfer Directory',
    description: 'Every airport, air base, and heliport in the Kingdom of Bahrain, with fixed-rate taxi transfer options for each.',
    keywords: 'bahrain airports, bahrain international airport taxi, bahrain air bases, bahrain heliports taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/airports',
});

const categories: AirportCategory[] = ['International Airports', 'Military Air Bases', 'Helipads & Airfields'];

export default function AirportsIndexPage() {
    return (
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain <span className="text-amber-600">Airports & Air Bases</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Every airport, air base, and heliport across the Kingdom, with fixed-rate taxi transfers to and from each.
                    </p>
                </div>

                {categories.map((category) => {
                    const items = airports.filter((a) => a.category === category);
                    if (items.length === 0) return null;
                    const Icon = category === 'International Airports' ? Plane : category === 'Military Air Bases' ? Shield : Navigation;

                    return (
                        <div key={category} className="mb-16">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Icon className="w-6 h-6 text-amber-600" /> {category}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((airport) => (
                                    <Link
                                        key={airport.slug}
                                        href={`/airports/${airport.slug}`}
                                        className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{airport.name}</p>
                                            <p className="text-xs text-slate-500 mt-1">{airport.codes && `${airport.codes} • `}{airport.location}</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            <CTASection />
        </div>
    );
}
