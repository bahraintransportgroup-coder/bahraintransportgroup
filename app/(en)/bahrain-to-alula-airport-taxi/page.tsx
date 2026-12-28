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
    title: 'Bahrain to Al Ula Airport Taxi | Long-Distance Charter',
    description: 'Long-distance private charter from Bahrain to Al Ula International Airport (ULH), approximately 1,600km. Custom quote, advance booking, or flight + local pickup.',
    keywords: 'bahrain to al ula airport taxi, al ula international airport transfer, ulh airport taxi from bahrain, bahrain to alula taxi price',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-alula-airport-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20a%20quote%20for%20a%20long-distance%20transfer%20from%20Bahrain%20to%20Al%20Ula%20Airport%20(ULH).";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia airports', href: '/saudi-arabia-airports' }, { label: 'Bahrain to Al Ula Airport Charter' }]} />
                <header className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Bahrain to <span className="text-gold">Al Ula Airport</span> Charter
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        A long-distance private charter to Al Ula International Airport (ULH), approximately 1,600km from Bahrain, gateway to the Al Ula heritage sites.
                    </p>
                </header>
                <PagePhoto path="bahrain-to-alula-airport-taxi" />

                <div className="bg-sand border border-gold/40 rounded-lg p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-gold-dark flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-ink">
                        <strong>Honest note:</strong> Al Ula is roughly a 16-17 hour drive from Bahrain. We strongly recommend flying and letting us handle the <strong>local pickup at ULH</strong>, especially for tourism trips to the heritage sites. The road charter is reserved for groups or specific overland requests.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200">
                        <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                            <Plane className="w-6 h-6 text-gold-dark" />
                            The Al Ula Charter Protocol
                        </h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Multi-Day Dedicated Charter</span>
                                    <span className="text-sm text-slate-600">One vehicle and driver, with an overnight stop planned into the route.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">72 Hours' Notice</span>
                                    <span className="text-sm text-slate-600">Advance scheduling is required for this distance.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Custom Fixed Quote</span>
                                    <span className="text-sm text-slate-600">Priced individually, including any overnight accommodation for the driver.</span>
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
                                Tell us your dates: we'll quote the full road charter, or arrange a fixed-rate <strong>local pickup from ULH</strong> if you're flying in — the recommended option for this distance.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Al Ula Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Is driving to Al Ula actually recommended?</h4>
                            <p className="text-sm text-slate-600">For most travelers, no — at ~1,600km, flying is far more practical. We offer the road option mainly for groups or specific overland needs.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Do you offer pickup if I fly into Al Ula?</h4>
                            <p className="text-sm text-slate-600">Yes, we can arrange a fixed-rate local chauffeur waiting for you at ULH, including transfers on to the heritage site area.</p>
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
                        View our full <Link href="/saudi-arabia-airports" className="text-gold-dark font-semibold hover:text-gold-dark">Saudi Arabia airport transfer directory</Link>.
                    </p>
                </div>

                <RelatedRoutes currentSlug="bahrain-to-alula-airport-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
