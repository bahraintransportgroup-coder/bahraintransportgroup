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
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <LandmarkIcon className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain Landmark <span className="text-amber-600">Taxi Transfers</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate pickup and drop-off at Bahrain's major landmarks and event venues, with event-day availability.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                    {landmarks.map((landmark) => (
                        <Link
                            key={landmark.slug}
                            href={`/bahrain-landmark-transfer/${landmark.slug}`}
                            className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group"
                        >
                            <div>
                                <p className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{landmark.name}</p>
                                <p className="text-xs text-slate-500 mt-1">{landmark.area}, Bahrain</p>
                            </div>
                            <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        </Link>
                    ))}
                </div>
            </div>

            <CTASection />
        </div>
    );
}
