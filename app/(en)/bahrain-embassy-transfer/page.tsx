import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Landmark, Factory, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { diplomaticIndustrialLocations } from '@/lib/diplomatic-industrial';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Embassy & Free Zone Taxi | Visa & Industrial Transfer Directory',
    description: 'Fixed-rate, appointment-timed taxi transfers to every major embassy in Manama and every free zone or industrial area in Bahrain, with connections to Bahrain International Airport and Saudi Arabia. 24/7 dispatch.',
    keywords: 'bahrain embassy taxi, manama embassy transfer, bahrain free zone taxi, bahrain industrial area taxi, visa appointment taxi bahrain, BIIP taxi, sitra industrial area taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-embassy-transfer',
});

export default function EmbassyIndustrialHubPage() {
    const embassies = diplomaticIndustrialLocations.filter((l) => l.category === 'Embassy');
    const freeZones = diplomaticIndustrialLocations.filter((l) => l.category === 'Free Zone / Industrial Area');

    return (
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain Embassy & <span className="text-gold">Free Zone Taxi</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate, appointment-timed pickup for every major embassy in Manama, and staff or business visitor transport for every free zone and industrial area in Bahrain — with connections to Bahrain International Airport and across the King Fahad Causeway to Saudi Arabia.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="bahrain-embassy-transfer" />

                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-6">
                        <Landmark className="w-6 h-6 text-gold-dark" />
                        <h2 className="text-2xl text-ink font-display">Embassies & Consulates</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {embassies.map((location) => (
                            <Link
                                key={location.slug}
                                href={`/bahrain-embassy-transfer/${location.slug}`}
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
                </section>

                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <Factory className="w-6 h-6 text-gold-dark" />
                        <h2 className="text-2xl text-ink font-display">Free Zones & Industrial Areas</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {freeZones.map((location) => (
                            <Link
                                key={location.slug}
                                href={`/bahrain-embassy-transfer/${location.slug}`}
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
                </section>

                <p className="text-center text-slate-600 text-sm mt-10">
                    Embassy or zone not listed? Message us on WhatsApp with the name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
