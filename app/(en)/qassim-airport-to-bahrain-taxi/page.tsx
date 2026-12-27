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
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia airports', href: '/saudi-arabia-airports' }, { label: 'Qassim Airport to Bahrain Taxi' }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Plane className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        Qassim Airport to <span className="text-amber-600">Bahrain</span> Taxi
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        A fixed-quote, long-distance pickup from Prince Nayef bin Abdulaziz Airport (ELQ) in Buraidah, approximately 800km to Bahrain.
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Plane className="w-6 h-6 text-amber-600" />
                                The Arrival Pickup Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Flight Tracking</span>
                                        <span className="text-sm text-slate-600">We monitor your ELQ arrival time and adjust dispatch automatically for delays.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Direct, No-Switch Transit</span>
                                        <span className="text-sm text-slate-600">Same vehicle across the causeway into Bahrain, roughly 8-9 hours of driving.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Advance Booking Required</span>
                                        <span className="text-sm text-slate-600">We ask for at least 24 hours' notice to schedule a driver for this distance.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-400 italic">"We track your flight number so a delayed landing in Qassim never leaves you waiting at an empty curb."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl">
                            <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Quote Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Request Your Quote</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                Message us your flight details and we'll confirm a driver and a fixed price before you fly.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Qassim Pickup Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">How does the Qassim Airport to Bahrain pickup work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Landing at <strong>Prince Nayef bin Abdulaziz Regional Airport (ELQ)</strong> without a pre-arranged ride can mean a long wait for transport licensed to cross into Bahrain. Our chauffeur meets your flight, tracks any delays, and drives the full ~800km route directly to your Bahrain destination in one dedicated vehicle.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">What happens if my flight into Qassim is delayed?</h4>
                            <p className="text-sm text-slate-600">We track your flight number and adjust the pickup time automatically at no extra cost.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Where does the driver meet me?</h4>
                            <p className="text-sm text-slate-600">Your chauffeur waits in the ELQ arrivals hall with a name board, ready to help with luggage.</p>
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
                        Flying out instead? See our <Link href="/bahrain-to-qassim-airport-taxi" className="text-amber-600 font-semibold hover:text-amber-700">Bahrain to Qassim Airport taxi</Link> page.
                    </p>
                </div>

                <RelatedRoutes currentSlug="qassim-airport-to-bahrain-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
