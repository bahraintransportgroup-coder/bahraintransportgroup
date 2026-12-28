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
import { CheckCircle, Shield, Clock, DollarSign, Ship, Info } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain to Jeddah Islamic Port Taxi | Long-Distance Charter',
    description: 'Long-distance private charter from Bahrain to Jeddah Islamic Port, approximately 1,415km. Custom quote and advance booking for Hajj/Umrah logistics and port pickups.',
    keywords: 'bahrain to jeddah islamic port taxi, jeddah port transfer, bahrain to jeddah port taxi price, hajj umrah transport bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-jeddah-port-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20a%20quote%20for%20a%20long-distance%20transfer%20from%20Bahrain%20to%20Jeddah%20Islamic%20Port.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia airports', href: '/saudi-arabia-airports' }, { label: 'Bahrain to Jeddah Islamic Port Charter' }]} />
                <header className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Bahrain to <span className="text-gold">Jeddah Islamic Port</span> Charter
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        A long-distance private charter to Jeddah Islamic Port, approximately 1,415km from Bahrain, often used for Hajj/Umrah logistics and cargo-with-passenger trips.
                    </p>
                </header>
                <PagePhoto path="bahrain-to-jeddah-port-taxi" />

                <div className="bg-sand border border-gold/40 rounded-lg p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-gold-dark flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-ink">
                        <strong>Honest note:</strong> this is roughly a 13-14 hour drive from Bahrain. For most passenger travel we recommend flying into Jeddah and using our <Link href="/bahrain-to-jeddah-airport-taxi" className="underline font-semibold">airport pickup service</Link> instead. The road charter is best suited to group transport, port-side logistics, or travelers who specifically need road transit.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Ship className="w-6 h-6 text-gold-dark" />
                                The Port Charter Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Dedicated Vehicle & Driver</span>
                                        <span className="text-sm text-slate-600">One vehicle for the full route, with planned rest stops across the peninsula.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">48-72 Hours' Notice</span>
                                        <span className="text-sm text-slate-600">Advance scheduling needed to confirm driver and vehicle for a trip of this length.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Custom Fixed Quote</span>
                                        <span className="text-sm text-slate-600">Priced individually based on vehicle class and passenger/group size.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Custom Charter Quote
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Request a Quote</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Tell us your travel dates and group size for a fixed, all-inclusive charter price.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Port Charter Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Do you handle group transport for Hajj/Umrah season?</h4>
                            <p className="text-sm text-slate-600">Yes, message us with group size and dates and we'll arrange a multi-vehicle logistics plan with a bulk fixed rate.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Is flying and using local pickup faster?</h4>
                            <p className="text-sm text-slate-600">In almost all cases, yes. We recommend it for time-sensitive passenger travel and reserve the road charter for cargo, groups, or specific road-trip requests.</p>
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
                        Flying instead? See our <Link href="/bahrain-to-jeddah-airport-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Jeddah Airport transfer</Link>, or view our full <Link href="/saudi-arabia-airports" className="text-gold-dark font-semibold hover:text-gold-dark">Saudi Arabia directory</Link>.
                    </p>
                </div>

                <RelatedRoutes currentSlug="bahrain-to-jeddah-port-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
