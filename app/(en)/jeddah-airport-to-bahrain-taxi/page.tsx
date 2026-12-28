import { PagePhoto } from '@/components/photo';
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
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia airports', href: '/saudi-arabia-airports' }, { label: 'Jeddah Airport to Bahrain Charter' }]} />
                <header className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Jeddah Airport to <span className="text-gold">Bahrain</span> Charter
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        A long-distance private charter from King Abdulaziz International Airport (JED), approximately 1,415km to Bahrain.
                    </p>
                </header>
                <PagePhoto path="jeddah-airport-to-bahrain-taxi" />

                <div className="bg-sand border border-gold/40 rounded-lg p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-gold-dark flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-ink">
                        <strong>Honest note:</strong> this is roughly a 13-14 hour drive. Most travelers arriving from Jeddah find it faster to fly the remaining leg into Bahrain and let us handle the <strong>local pickup at Bahrain International Airport</strong> instead. We still offer the full road charter for groups and specific requests.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200">
                        <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                            <Plane className="w-6 h-6 text-gold-dark" />
                            The Jeddah Return Charter
                        </h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Dedicated Vehicle & Driver</span>
                                    <span className="text-sm text-slate-600">One vehicle for the entire route, with planned rest stops.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">48-72 Hours' Notice</span>
                                    <span className="text-sm text-slate-600">Advance scheduling needed to confirm a driver for this distance.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Custom Fixed Quote</span>
                                    <span className="text-sm text-slate-600">Priced individually based on vehicle class and group size.</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Custom Charter Quote
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Two Ways to Travel</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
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
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can I really be driven from Jeddah back to Bahrain?</h4>
                            <p className="text-sm text-slate-600">Yes, it's a serviceable ~1,415km road charter, typically with an overnight rest stop. Most travelers prefer flying and using us for the Bahrain-side pickup instead.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can you pick me up at Bahrain Airport if I fly from Jeddah?</h4>
                            <p className="text-sm text-slate-600">Yes, we can arrange a fixed-rate local chauffeur waiting for you at Bahrain International Airport, tracking your flight for any delays.</p>
                        </div>
                    </FaqGrid>
                </section>

                <div className="border-t border-slate-200 pt-12 text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                    <p className="mt-6">
                        Flying out to Jeddah instead? See our <Link href="/bahrain-to-jeddah-airport-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Jeddah Airport</Link> page. Returning from Umrah? See our <Link href="/makkah-to-bahrain-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Makkah to Bahrain</Link> return chauffeur.
                    </p>
                </div>

                <RelatedRoutes currentSlug="jeddah-airport-to-bahrain-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
