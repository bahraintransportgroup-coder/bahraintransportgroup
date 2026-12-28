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
    title: 'Bahrain to Jeddah Airport Taxi | King Abdulaziz International (JED) Charter',
    description: 'Long-distance private charter from Bahrain to King Abdulaziz International Airport (JED) in Jeddah, approximately 1,415km. Custom quote, advance booking, or ask about flight + local pickup.',
    keywords: 'bahrain to jeddah airport taxi, king abdulaziz international airport transfer, jed airport taxi from bahrain, bahrain to jeddah taxi price',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-jeddah-airport-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20a%20quote%20for%20a%20long-distance%20transfer%20from%20Bahrain%20to%20Jeddah%20Airport%20(JED).";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia airports', href: '/saudi-arabia-airports' }, { label: 'Bahrain to Jeddah Airport Charter' }]} />
                <header className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Bahrain to <span className="text-gold">Jeddah Airport</span> Charter
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        A long-distance private charter to King Abdulaziz International Airport (JED), approximately 1,415km from Bahrain across the Arabian Peninsula.
                    </p>
                </header>
                <PagePhoto path="bahrain-to-jeddah-airport-taxi" />

                <div className="bg-sand border border-gold/40 rounded-lg p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-gold-dark flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-ink">
                        <strong>Honest note:</strong> Jeddah is roughly a 13-14 hour drive from Bahrain. Most travelers find it faster and cheaper to fly, then have us handle their <strong>local pickup in Jeddah</strong>. We still offer the full road charter for those who specifically want it (relocations, cargo-with-passenger trips, group convoys).
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Plane className="w-6 h-6 text-gold-dark" />
                                The Jeddah Charter Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Dedicated Vehicle & Driver</span>
                                        <span className="text-sm text-slate-600">One vehicle for the entire multi-day route, with planned rest stops across the peninsula.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">48-72 Hours' Notice</span>
                                        <span className="text-sm text-slate-600">A trip this long needs advance scheduling to confirm the right driver and vehicle.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Custom Fixed Quote</span>
                                        <span className="text-sm text-slate-600">Priced individually based on vehicle class and whether an overnight stop is needed.</span>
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
                            <h3 className="text-3xl font-bold mb-4">Two Ways to Travel</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Tell us your dates: we'll quote the full road charter, or arrange a fixed-rate <strong>local pickup from JED</strong> if you're flying in instead.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Jeddah Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can I really drive from Bahrain to Jeddah?</h4>
                            <p className="text-sm text-slate-600">Yes, it's a serviceable ~1,415km road charter, typically arranged with an overnight rest stop. Most travelers prefer flying and using us only for the JED-side pickup instead.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Do you offer pickup if I fly into Jeddah?</h4>
                            <p className="text-sm text-slate-600">Yes, we can arrange a fixed-rate local chauffeur and vehicle waiting for you at JED, the same way we do for Bahrain International Airport.</p>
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
                        Travelling for Umrah? See our dedicated <Link href="/bahrain-to-makkah-umrah-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Makkah Umrah</Link> chauffeur page. Need the port instead? See our <Link href="/bahrain-to-jeddah-port-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Jeddah Islamic Port</Link> transfer, or view our full <Link href="/saudi-arabia-airports" className="text-gold-dark font-semibold hover:text-gold-dark">Saudi Arabia directory</Link>.
                    </p>
                </div>

                <RelatedRoutes currentSlug="bahrain-to-jeddah-airport-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
