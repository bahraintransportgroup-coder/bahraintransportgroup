import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Landmark, MapPin, ShoppingBag, Anchor, Heart, type LucideIcon } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { heritageVenues, type HeritageVenue } from '@/lib/heritage-venues';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Heritage & Landmark Taxi | Souqs, Museums, Marinas & Venues',
    description: 'Fixed-rate taxi transfers to Bahrain\'s traditional souqs, museums and heritage sites, marinas, and standalone wedding venues. 24/7 dispatch, wait-and-return options.',
    keywords: 'bahrain souq taxi, manama souq taxi, bahrain museum taxi, bahrain marina taxi, bahrain wedding hall taxi, bahrain heritage transfer',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-heritage-transfer',
});

const categoryOrder: HeritageVenue['category'][] = ['Souq', 'Museum & Heritage Site', 'Marina', 'Wedding Venue'];

const categoryIcon: Record<HeritageVenue['category'], LucideIcon> = {
    Souq: ShoppingBag,
    'Museum & Heritage Site': Landmark,
    Marina: Anchor,
    'Wedding Venue': Heart,
};

const categoryBlurb: Record<HeritageVenue['category'], string> = {
    Souq: 'Traditional markets across Manama and Muharraq, with wait-and-return service while you browse.',
    'Museum & Heritage Site': "Bahrain's museums, forts, and UNESCO heritage trails, planned around your visit.",
    Marina: "Fixed-rate transfers timed to your yacht or boat's departure and return.",
    'Wedding Venue': 'Standalone banquet and event halls, with guest shuttles and event-day convoys.',
};

export default function HeritageTransferHubPage() {
    const groups = categoryOrder
        .map((category) => ({
            category,
            venues: heritageVenues.filter((v) => v.category === category),
        }))
        .filter((group) => group.venues.length > 0);

    return (
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain Heritage & <span className="text-gold">Landmark Taxi</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate pickup and drop-off at Bahrain's souqs, museums and heritage sites, marinas, and standalone event venues — with wait-and-return, multi-stop, and convoy options.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="bahrain-heritage-transfer" />

                <div className="space-y-16">
                    {groups.map((group) => {
                        const GroupIcon = categoryIcon[group.category];
                        return (
                            <section key={group.category}>
                                <div className="flex items-center gap-3 mb-2">
                                    <GroupIcon className="w-6 h-6 text-gold-dark" />
                                    <h2 className="text-2xl text-ink font-display">{group.category}s</h2>
                                </div>
                                <p className="text-slate-600 text-sm mb-6">{categoryBlurb[group.category]}</p>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {group.venues.map((venue) => (
                                        <Link
                                            key={venue.slug}
                                            href={`/bahrain-heritage-transfer/${venue.slug}`}
                                            className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                                        >
                                            <div>
                                                <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{venue.name}</p>
                                                <p className="text-xs text-slate-600 mt-1">{venue.area}, Bahrain</p>
                                            </div>
                                            <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>

                <p className="text-center text-slate-600 text-sm mt-16">
                    Venue not listed? Message us on WhatsApp with the name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
