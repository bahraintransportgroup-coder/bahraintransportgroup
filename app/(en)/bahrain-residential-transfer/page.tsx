import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Home, Flag, Waves, MapPin, LucideIcon } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { residentialLeisureLocations, ResidentialLeisureCategory } from '@/lib/residential-leisure';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Residential Compound, Golf & Beach Club Taxi Directory',
    description: 'Fixed-rate taxi transfers for Bahrain\'s expat residential compounds, golf clubs, and beach clubs — daily school runs, work commutes, airport trips, and member day-trip transport. 24/7 dispatch.',
    keywords: 'bahrain residential compound taxi, bahrain golf club taxi, bahrain beach club taxi, riffa views taxi, saar taxi, amwaj islands taxi, royal golf club taxi, dilmun club taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-residential-transfer',
});

const categoryMeta: Record<ResidentialLeisureCategory, { icon: LucideIcon; blurb: string }> = {
    'Residential Compound': {
        icon: Home,
        blurb: 'Daily school runs, work commutes, and airport trips for expat families living in Bahrain\'s gated communities and villa compounds.',
    },
    'Golf Club': {
        icon: Flag,
        blurb: 'Member and guest transfers for a round of golf, with wait-and-return service for tournaments, corporate days, and club events.',
    },
    'Beach Club': {
        icon: Waves,
        blurb: 'Day-trip and evening transport for beach clubs and social clubs, with drop-off or wait-and-return options for the whole day out.',
    },
};

const categoryOrder: ResidentialLeisureCategory[] = ['Residential Compound', 'Golf Club', 'Beach Club'];

export default function ResidentialLeisureHubPage() {
    return (
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Home className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain Residential, Golf & <span className="text-amber-600">Beach Club Taxi</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate pickup for expat residential compounds, golf clubs, and beach clubs across Bahrain — from the daily school run to a wait-and-return round of golf.
                    </p>
                </div>

                {categoryOrder.map((category) => {
                    const locations = residentialLeisureLocations.filter((l) => l.category === category);
                    if (locations.length === 0) return null;
                    const meta = categoryMeta[category];
                    const CategoryIcon = meta.icon;

                    return (
                        <div key={category} className="mb-14">
                            <div className="flex items-start gap-3 mb-2">
                                <CategoryIcon className="w-6 h-6 text-amber-600 mt-1 flex-shrink-0" />
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">{category}s</h2>
                                    <p className="text-sm text-slate-500 mt-1 max-w-2xl">{meta.blurb}</p>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4 mt-6">
                                {locations.map((location) => (
                                    <Link
                                        key={location.slug}
                                        href={`/bahrain-residential-transfer/${location.slug}`}
                                        className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{location.name}</p>
                                            <p className="text-xs text-slate-500 mt-1">{location.area}, Bahrain</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-500 text-sm mt-10">
                    Compound or club not listed? Message us on WhatsApp with the name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
