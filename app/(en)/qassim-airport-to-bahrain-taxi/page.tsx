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
    title: 'Qassim Airport to Bahrain Taxi | Prince Nayef bin Abdulaziz (ELQ) Pickup',
    description: 'Book a fixed-quote, long-distance taxi from Prince Nayef bin Abdulaziz (Qassim) Airport to Bahrain. Flight tracking, advance booking, professional chauffeurs.',
    keywords: 'qassim airport to bahrain taxi, elq airport pickup bahrain, buraidah to bahrain taxi, prince nayef airport transfer to bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/qassim-airport-to-bahrain-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20taxi%20from%20Qassim%20Airport%20(ELQ)%20to%20Bahrain.%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia airports', href: '/saudi-arabia-airports' }, { label: 'Qassim Airport to Bahrain Taxi' }]} />
                <header className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Qassim Airport to <span className="text-gold">Bahrain</span> Taxi
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        A fixed-quote, long-distance pickup from Prince Nayef bin Abdulaziz Airport (ELQ) in Buraidah, approximately 800km to Bahrain.
                    </p>
                </header>
                <PagePhoto path="qassim-airport-to-bahrain-taxi" />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Plane className="w-6 h-6 text-gold-dark" />
                                The Arrival Pickup Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Flight Tracking</span>
                                        <span className="text-sm text-slate-600">We monitor your ELQ arrival time and adjust dispatch automatically for delays.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Direct, No-Switch Transit</span>
                                        <span className="text-sm text-slate-600">Same vehicle across the causeway into Bahrain, roughly 8-9 hours of driving.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Advance Booking Required</span>
                                        <span className="text-sm text-slate-600">We ask for at least 24 hours' notice to schedule a driver for this distance.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-600 italic">"We track your flight number so a delayed landing in Qassim never leaves you waiting at an empty curb."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Quote Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Request Your Quote</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Message us your flight details and we'll confirm a driver and a fixed price before you fly.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Qassim Pickup Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl text-ink mb-6 font-display">How does the Qassim Airport to Bahrain pickup work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Landing at <strong>Prince Nayef bin Abdulaziz Regional Airport (ELQ)</strong> without a pre-arranged ride can mean a long wait for transport licensed to cross into Bahrain. Our chauffeur meets your flight, tracks any delays, and drives the full ~800km route directly to your Bahrain destination in one dedicated vehicle.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">What happens if my flight into Qassim is delayed?</h4>
                            <p className="text-sm text-slate-600">We track your flight number and adjust the pickup time automatically at no extra cost.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Where does the driver meet me?</h4>
                            <p className="text-sm text-slate-600">Your chauffeur waits in the ELQ arrivals hall with a name board, ready to help with luggage.</p>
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
                        Flying out instead? See our <Link href="/bahrain-to-qassim-airport-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Qassim Airport taxi</Link> page.
                    </p>
                </div>

                <RelatedRoutes currentSlug="qassim-airport-to-bahrain-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
