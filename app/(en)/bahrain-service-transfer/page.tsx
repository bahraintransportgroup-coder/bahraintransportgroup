import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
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
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain Hospital & <span className="text-gold">Government Centre Taxi</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate transfers to every major Bahrain hospital and government service centre — patient-friendly vehicles for medical visits, and appointment-timed pickup with wait-and-return for paperwork and errands.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="bahrain-service-transfer" />

                {categories.map((category) => {
                    const items = bahrainServiceLocations.filter((s) => s.category === category);
                    if (items.length === 0) return null;
                    const Icon = category === 'Hospital' ? HeartPulse : Landmark;

                    return (
                        <div key={category} className="mb-16">
                            <h2 className="text-2xl text-ink mb-6 flex items-center gap-2 font-display">
                                <Icon className="w-6 h-6 text-gold-dark" /> {category === 'Hospital' ? 'Hospitals & Medical Centres' : 'Government Service Centres'}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((location) => (
                                    <Link
                                        key={location.slug}
                                        href={`/bahrain-service-transfer/${location.slug}`}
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
                    Hospital or government office not listed? Message us on WhatsApp with the name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
