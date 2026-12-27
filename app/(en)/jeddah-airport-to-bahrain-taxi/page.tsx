import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { RelatedRoutes } from '@/components/related-routes';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { CheckCircle, Shield, Clock, DollarSign, Plane, Info } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Jeddah Airport to Bahrain Taxi | King Abdulaziz International (JED) Pickup',
    description: 'Long-distance private charter from King Abdulaziz International Airport (JED) in Jeddah to Bahrain, approximately 1,415km. Custom quote, or fly + local Bahrain pickup.',
    keywords: 'jeddah airport to bahrain taxi, jed airport pickup bahrain, jeddah to bahrain taxi price, king abdulaziz airport transfer to bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/jeddah-airport-to-bahrain-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20a%20quote%20for%20a%20long-distance%20transfer%20from%20Jeddah%20Airport%20(JED)%20to%20Bahrain.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia airports', href: '/saudi-arabia-airports' }, { label: 'Jeddah Airport to Bahrain Charter' }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Plane className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        Jeddah Airport to <span className="text-amber-600">Bahrain</span> Charter
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        A long-distance private charter from King Abdulaziz International Airport (JED), approximately 1,415km to Bahrain.
                    </p>
                </header>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-900">
                        <strong>Honest note:</strong> this is roughly a 13-14 hour drive. Most travelers arriving from Jeddah find it faster to fly the remaining leg into Bahrain and let us handle the <strong>local pickup at Bahrain International Airport</strong> instead. We still offer the full road charter for groups and specific requests.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Plane className="w-6 h-6 text-amber-600" />
                            The Jeddah Return Charter
                        </h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-slate-900 block">Dedicated Vehicle & Driver</span>
                                    <span className="text-sm text-slate-600">One vehicle for the entire route, with planned rest stops.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-slate-900 block">48-72 Hours' Notice</span>
                                    <span className="text-sm text-slate-600">Advance scheduling needed to confirm a driver for this distance.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-slate-900 block">Custom Fixed Quote</span>
                                    <span className="text-sm text-slate-600">Priced individually based on vehicle class and group size.</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl">
                            <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                                <DollarSign className="w-4 h-4" /> Custom Charter Quote
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Two Ways to Travel</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                Tell us your dates: we'll quote the full road charter, or arrange a fixed-rate <strong>Bahrain-side pickup</strong> if you're flying the final leg in.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Return Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can I really be driven from Jeddah back to Bahrain?</h4>
                            <p className="text-sm text-slate-600">Yes, it's a serviceable ~1,415km road charter, typically with an overnight rest stop. Most travelers prefer flying and using us for the Bahrain-side pickup instead.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can you pick me up at Bahrain Airport if I fly from Jeddah?</h4>
                            <p className="text-sm text-slate-600">Yes, we can arrange a fixed-rate local chauffeur waiting for you at Bahrain International Airport, tracking your flight for any delays.</p>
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
                        Flying out to Jeddah instead? See our <Link href="/bahrain-to-jeddah-airport-taxi" className="text-amber-600 font-semibold hover:text-amber-700">Bahrain to Jeddah Airport</Link> page. Returning from Umrah? See our <Link href="/makkah-to-bahrain-taxi" className="text-amber-600 font-semibold hover:text-amber-700">Makkah to Bahrain</Link> return chauffeur.
                    </p>
                </div>

                <RelatedRoutes currentSlug="jeddah-airport-to-bahrain-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
