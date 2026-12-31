import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Briefcase, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { businessLocations } from '@/lib/business-locations';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Business District Taxi | Corporate Transfer Directory',
    description: 'Fixed-rate corporate taxi transfers from every major Bahrain business district and office tower to Bahrain International Airport or Saudi Arabia. 24/7 dispatch.',
    keywords: 'bahrain business district taxi, bahrain office tower taxi, bahrain corporate taxi service, bahrain financial harbour taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-business-transfer',
});

export default function BusinessTransferHubPage() {
    return (
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain Business <span className="text-gold">District Taxi</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate corporate pickup from every major Bahrain business district and office tower to Bahrain International Airport or across the King Fahad Causeway to Saudi Arabia.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="bahrain-business-transfer" />

                <div className="grid sm:grid-cols-2 gap-4">
                    {businessLocations.map((location) => (
                        <Link
                            key={location.slug}
                            href={`/bahrain-business-transfer/${location.slug}`}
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

                <p className="text-center text-slate-600 text-sm mt-10">
                    Office not listed? Message us on WhatsApp with the building name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
