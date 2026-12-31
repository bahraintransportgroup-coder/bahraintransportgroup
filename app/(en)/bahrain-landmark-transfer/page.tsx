import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Landmark as LandmarkIcon, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { landmarks } from '@/lib/landmarks';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Landmark Taxi Transfers | Fixed-Rate, 24/7',
    description: 'Fixed-rate taxi transfers to and from Bahrain\'s major landmarks and venues, including Bahrain International Circuit, Al Fateh Grand Mosque, and BIEC.',
    keywords: 'bahrain landmark taxi, bahrain international circuit taxi, al fateh grand mosque taxi, biec taxi bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-landmark-transfer',
});

export default function LandmarkTransferHubPage() {
    return (
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain Landmark <span className="text-gold">Taxi Transfers</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate pickup and drop-off at Bahrain's major landmarks and event venues, with event-day availability.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="bahrain-landmark-transfer" />

                <div className="grid sm:grid-cols-2 gap-4">
                    {landmarks.map((landmark) => (
                        <Link
                            key={landmark.slug}
                            href={`/bahrain-landmark-transfer/${landmark.slug}`}
                            className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                        >
                            <div>
                                <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{landmark.name}</p>
                                <p className="text-xs text-slate-600 mt-1">{landmark.area}, Bahrain</p>
                            </div>
                            <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                        </Link>
                    ))}
                </div>
            </div>

            <CTASection />
        </div>
    );
}
