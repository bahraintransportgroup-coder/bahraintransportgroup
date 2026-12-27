import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { RelatedRoutes } from '@/components/related-routes';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { CheckCircle, Shield, Clock, DollarSign, Plane, Info, Users } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain to Makkah Umrah Taxi | Chauffeur Service for Pilgrims',
    description: 'Book a fixed-rate Umrah chauffeur service from Bahrain to Makkah. Fly to Jeddah and let us handle your Miqat stop and onward transfer, or book a full road charter for groups. 24/7 dispatch.',
    keywords: 'bahrain to makkah taxi, umrah taxi bahrain, bahrain to makkah umrah chauffeur, jeddah to makkah taxi, umrah transport bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-makkah-umrah-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20an%20Umrah%20chauffeur%20service%20from%20Bahrain%20to%20Makkah.%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia', href: '/saudi-causeway' }, { label: 'Bahrain to Makkah Umrah Chauffeur' }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Plane className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        Bahrain to <span className="text-amber-600">Makkah</span> Umrah Chauffeur
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        A fixed-rate chauffeur service for pilgrims travelling from Bahrain to Makkah for Umrah, approximately 1,400km by road, with a Miqat stop and comfortable, family-friendly vehicles.
                    </p>
                </header>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-900">
                        <strong>Honest note:</strong> Makkah has no commercial airport of its own — Jeddah (King Abdulaziz International Airport) is the usual gateway, about 90km away. Most pilgrims find it faster and more comfortable to fly Bahrain-Jeddah and let us handle the onward chauffeur transfer to Makkah, including your Miqat stop. We also offer a full road charter direct from Bahrain for families and groups who prefer to drive the whole way, or for those bringing extra luggage and Umrah supplies.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Users className="w-6 h-6 text-amber-600" />
                                Built for Umrah Pilgrims
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Miqat Stop Included</span>
                                        <span className="text-sm text-slate-600">Your driver plans a stop at the appropriate Miqat point so you can enter Ihram before continuing to Makkah.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Family & Group Vehicles</span>
                                        <span className="text-sm text-slate-600">7-seater vans and larger group logistics for families travelling together for Umrah.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Fixed Rate, No Surprises</span>
                                        <span className="text-sm text-slate-600">One agreed price whether you choose the flight + Jeddah transfer or the full road charter.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Return Trip Arranged Together</span>
                                        <span className="text-sm text-slate-600">Book your Makkah-to-Bahrain return in the same conversation for a combined quote.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-400 italic">"Umrah season gets busy — we recommend booking your chauffeur at least a few days ahead to guarantee vehicle availability."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl">
                            <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Two Ways to Travel</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                Tell us your group size and travel dates: we'll quote the flight + Jeddah-to-Makkah transfer (recommended), or the full road charter direct from Bahrain.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Umrah Chauffeur Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">How does Umrah chauffeur service from Bahrain work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Most pilgrims travelling from Bahrain fly to <strong>Jeddah (JED)</strong>, since Makkah itself has no commercial airport. Our chauffeur meets you at Jeddah arrivals, and drives you directly to Makkah — around 90km — with a stop at the appropriate <strong>Miqat</strong> boundary so you can enter Ihram before continuing your journey. For families and groups who prefer not to fly, or who are bringing significant luggage for an extended stay, we also offer a <strong>full road charter</strong> the entire way from Bahrain, roughly 1,400km, arranged as a multi-day trip with planned rest stops.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Do I need an Umrah visa before booking transport?</h4>
                            <p className="text-sm text-slate-600">Yes, entry to Makkah for Umrah requires a valid Umrah visa or permit arranged through official channels before travel — this is the traveler's responsibility, separate from our transport booking.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can you stop at the Miqat for Ihram?</h4>
                            <p className="text-sm text-slate-600">Yes, our drivers are familiar with the Miqat stops along the Jeddah-Makkah and Bahrain-Makkah routes and plan the journey around this stop.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Which option is better — flying to Jeddah or the full road charter?</h4>
                            <p className="text-sm text-slate-600">For most pilgrims, flying to Jeddah and taking our short chauffeur transfer to Makkah is faster and more comfortable. The road charter suits groups who prefer to travel together the whole way or need extra luggage capacity.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can you arrange our return journey after Umrah?</h4>
                            <p className="text-sm text-slate-600">Yes, message us your return date and we'll arrange your Makkah-to-Bahrain transfer as part of the same booking.</p>
                        </div>
                    </FaqGrid>
                </section>

                <div className="border-t border-slate-100 pt-12 text-center text-sm text-slate-400">
                    <div className="inline-flex items-center gap-2 uppercase tracking-widest font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                    <p className="mt-6">
                        Returning after Umrah? See our <Link href="/makkah-to-bahrain-taxi" className="text-amber-600 font-semibold hover:text-amber-700">Makkah to Bahrain</Link> page, or flying via <Link href="/bahrain-to-jeddah-airport-taxi" className="text-amber-600 font-semibold hover:text-amber-700">Jeddah Airport</Link>?
                    </p>
                </div>

                <RelatedRoutes currentSlug="bahrain-to-makkah-umrah-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
