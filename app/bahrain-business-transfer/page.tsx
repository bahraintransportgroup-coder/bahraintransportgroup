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
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Briefcase className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain Business <span className="text-amber-600">District Taxi</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate corporate pickup from every major Bahrain business district and office tower to Bahrain International Airport or across the King Fahad Causeway to Saudi Arabia.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                    {businessLocations.map((location) => (
                        <Link
                            key={location.slug}
                            href={`/bahrain-business-transfer/${location.slug}`}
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

                <p className="text-center text-slate-500 text-sm mt-10">
                    Office not listed? Message us on WhatsApp with the building name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
