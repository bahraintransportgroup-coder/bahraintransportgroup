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
import { CheckCircle, Shield, Clock, DollarSign, Plane } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain to Hail Airport Taxi | Hail International (HAS) Transfer',
    description: 'Book a fixed-quote, long-distance taxi charter from Bahrain to Hail International Airport (HAS). Advance booking, professional chauffeurs, 24/7 dispatch.',
    keywords: 'bahrain to hail airport taxi, hail international airport transfer, has airport taxi from bahrain, bahrain to hail taxi price',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-hail-airport-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20taxi%20from%20Bahrain%20to%20Hail%20Airport%20(HAS).%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia airports', href: '/saudi-arabia-airports' }, { label: 'Bahrain to Hail Airport Taxi' }]} />
                <header className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Bahrain to <span className="text-gold">Hail Airport</span> Taxi
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        A fixed-quote, long-distance transfer to Hail International Airport (HAS), approximately 950km from Bahrain.
                    </p>
                </header>
                <PagePhoto path="bahrain-to-hail-airport-taxi" />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Plane className="w-6 h-6 text-gold-dark" />
                                The Hail Transfer Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Direct, No-Switch Transit</span>
                                        <span className="text-sm text-slate-600">Same vehicle from Bahrain across the causeway to the HAS terminal, roughly 10 hours of driving.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Advance Booking Required</span>
                                        <span className="text-sm text-slate-600">We ask for at least 24-48 hours' notice to schedule a driver for this distance.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Fixed Quote, No Surprises</span>
                                        <span className="text-sm text-slate-600">Tolls, fuel, and rest stops are all built into one agreed price before departure.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-600 italic">"For journeys of this length we recommend a pre-dawn departure so you arrive rested rather than racing the clock."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Quote Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Request Your Quote</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Message us your travel date and flight time, and we'll confirm a driver and a fixed price before you book.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Hail Airport Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl text-ink mb-6 font-display">How does the Bahrain to Hail Airport transfer work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        <strong>Hail International Airport (HAS)</strong> is roughly 950km from Manama. This is a genuine long-distance transfer, so we treat it as a scheduled charter: one dedicated vehicle and driver for the entire trip, with a fixed price agreed before you travel.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Our chauffeurs handle the King Fahad Causeway crossing and all Saudi highway tolls, and plan rest stops along the route so the drive is safe and comfortable.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">How long does the drive to Hail take?</h4>
                            <p className="text-sm text-slate-600">Expect roughly 10 hours of driving time, plus causeway and rest stops. We plan your pickup time backward from your flight to build in this buffer.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">How much notice do you need to book this route?</h4>
                            <p className="text-sm text-slate-600">We recommend at least 24-48 hours' notice so we can confirm a driver and vehicle for a trip of this length.</p>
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
                        Flying to a different Saudi city? See our full <Link href="/saudi-arabia-airports" className="text-gold-dark font-semibold hover:text-gold-dark">Saudi Arabia airport transfer</Link> directory.
                    </p>
                </div>

                <RelatedRoutes currentSlug="bahrain-to-hail-airport-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
