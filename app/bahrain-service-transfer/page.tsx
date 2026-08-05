import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { HeartPulse, Landmark, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { bahrainServiceLocations, ServiceLocation } from '@/lib/services';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Hospital & Government Centre Taxi | Fixed-Rate Transfer Directory',
    description: 'Fixed-rate taxi transfers to every major Bahrain hospital and government service centre, with patient-friendly vehicles, appointment-timed pickup, and wait-and-return options. 24/7 dispatch.',
    keywords: 'bahrain hospital taxi, bahrain government centre taxi, salmaniya taxi, npra taxi, traffic directorate taxi, bahrain medical transfer',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-service-transfer',
});

const categories: ServiceLocation['category'][] = ['Hospital', 'Government Centre'];

export default function ServiceTransferHubPage() {
    return (
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain Hospital & <span className="text-amber-600">Government Centre Taxi</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate transfers to every major Bahrain hospital and government service centre — patient-friendly vehicles for medical visits, and appointment-timed pickup with wait-and-return for paperwork and errands.
                    </p>
                </div>

                {categories.map((category) => {
                    const items = bahrainServiceLocations.filter((s) => s.category === category);
                    if (items.length === 0) return null;
                    const Icon = category === 'Hospital' ? HeartPulse : Landmark;

                    return (
                        <div key={category} className="mb-16">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Icon className="w-6 h-6 text-amber-600" /> {category === 'Hospital' ? 'Hospitals & Medical Centres' : 'Government Service Centres'}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((location) => (
                                    <Link
                                        key={location.slug}
                                        href={`/bahrain-service-transfer/${location.slug}`}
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
                    Hospital or government office not listed? Message us on WhatsApp with the name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
