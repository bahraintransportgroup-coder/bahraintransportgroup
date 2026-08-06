import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { MapPin, Building2 } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { goldenTriangleLocations } from '@/lib/saudi-golden-triangle';

export const metadata: Metadata = generateSEO({
    title: 'Dammam, Khobar & Dhahran to Bahrain Taxi | Golden Triangle Directory',
    description: 'Fixed-rate taxi transfers between Bahrain and every major hospital, mall, business district, and university in Dammam, Khobar, and Dhahran (Saudi Arabia\'s Golden Triangle).',
    keywords: 'dammam khobar dhahran to bahrain taxi, golden triangle bahrain taxi, saudi eastern province bahrain transfer',
    canonicalUrl: 'https://bahraintransportgroup.com/saudi-golden-triangle-transfer',
});

const cities: Array<'Dammam' | 'Khobar' | 'Dhahran'> = ['Dammam', 'Khobar', 'Dhahran'];

export default function GoldenTriangleHubPage() {
    return (
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Building2 className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Dammam, Khobar & Dhahran <span className="text-amber-600">to Bahrain</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate, cross-border taxi transfers between Bahrain and every major hospital, mall, business district, university, and residential compound across Saudi Arabia's Golden Triangle.
                    </p>
                </div>

                {cities.map((city) => {
                    const items = goldenTriangleLocations.filter((l) => l.city === city);
                    if (items.length === 0) return null;

                    return (
                        <div key={city} className="mb-14">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6">{city}</h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((location) => (
                                    <Link
                                        key={location.slug}
                                        href={`/saudi-golden-triangle-transfer/${location.slug}`}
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
                    Also see our <Link href="/dammam-hotel-transfer" className="text-amber-600 font-semibold hover:text-amber-700">Dammam hotel directory</Link> for accommodation transfers.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
