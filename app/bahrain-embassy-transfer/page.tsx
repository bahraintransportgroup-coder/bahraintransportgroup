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
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Landmark className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain Embassy & <span className="text-amber-600">Free Zone Taxi</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate, appointment-timed pickup for every major embassy in Manama, and staff or business visitor transport for every free zone and industrial area in Bahrain — with connections to Bahrain International Airport and across the King Fahad Causeway to Saudi Arabia.
                    </p>
                </div>

                <section className="mb-16">
                    <div className="flex items-center gap-3 mb-6">
                        <Landmark className="w-6 h-6 text-amber-600" />
                        <h2 className="text-2xl font-bold text-slate-900">Embassies & Consulates</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {embassies.map((location) => (
                            <Link
                                key={location.slug}
                                href={`/bahrain-embassy-transfer/${location.slug}`}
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
                </section>

                <section>
                    <div className="flex items-center gap-3 mb-6">
                        <Factory className="w-6 h-6 text-amber-600" />
                        <h2 className="text-2xl font-bold text-slate-900">Free Zones & Industrial Areas</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {freeZones.map((location) => (
                            <Link
                                key={location.slug}
                                href={`/bahrain-embassy-transfer/${location.slug}`}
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
                </section>

                <p className="text-center text-slate-500 text-sm mt-10">
                    Embassy or zone not listed? Message us on WhatsApp with the name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
