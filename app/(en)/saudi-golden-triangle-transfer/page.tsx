import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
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
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Dammam, Khobar & Dhahran <span className="text-gold">to Bahrain</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate, cross-border taxi transfers between Bahrain and every major hospital, mall, business district, university, and residential compound across Saudi Arabia's Golden Triangle.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="saudi-golden-triangle-transfer" />

                {cities.map((city) => {
                    const items = goldenTriangleLocations.filter((l) => l.city === city);
                    if (items.length === 0) return null;

                    return (
                        <div key={city} className="mb-14">
                            <h2 className="text-2xl text-ink mb-6 font-display">{city}</h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((location) => (
                                    <Link
                                        key={location.slug}
                                        href={`/saudi-golden-triangle-transfer/${location.slug}`}
                                        className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{location.name}</p>
                                            <p className="text-xs text-slate-600 mt-1">{location.category}</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-600 text-sm mt-8">
                    Also see our <Link href="/dammam-hotel-transfer" className="text-gold-dark font-semibold hover:text-gold-dark">Dammam hotel directory</Link> for accommodation transfers.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
