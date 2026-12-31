import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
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
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain Residential, Golf & <span className="text-gold">Beach Club Taxi</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate pickup for expat residential compounds, golf clubs, and beach clubs across Bahrain — from the daily school run to a wait-and-return round of golf.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="bahrain-residential-transfer" />

                {categoryOrder.map((category) => {
                    const locations = residentialLeisureLocations.filter((l) => l.category === category);
                    if (locations.length === 0) return null;
                    const meta = categoryMeta[category];
                    const CategoryIcon = meta.icon;

                    return (
                        <div key={category} className="mb-14">
                            <div className="flex items-start gap-3 mb-2">
                                <CategoryIcon className="w-6 h-6 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <h2 className="text-2xl text-ink font-display">{category}s</h2>
                                    <p className="text-sm text-slate-600 mt-1 max-w-2xl">{meta.blurb}</p>
                                </div>
                            </div>

                            <div className="grid sm:grid-cols-2 gap-4 mt-6">
                                {locations.map((location) => (
                                    <Link
                                        key={location.slug}
                                        href={`/bahrain-residential-transfer/${location.slug}`}
                                        className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{location.name}</p>
                                            <p className="text-xs text-slate-600 mt-1">{location.area}, Bahrain</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-600 text-sm mt-10">
                    Compound or club not listed? Message us on WhatsApp with the name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
