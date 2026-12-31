import { PagePhoto } from '@/components/photo';
import { FareTable } from '@/components/fare-table';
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
    title: 'Bahrain to Dammam Airport Taxi (DMM) | From 45 BHD',
    description: 'Private taxi from Bahrain to King Fahd International Airport (DMM) from 45 BHD per car, causeway toll included. No car change at the border, 24/7. Book on WhatsApp.',
    keywords: 'bahrain to dammam airport taxi, king fahd international airport transfer, dmm airport taxi from bahrain, bahrain to dmm taxi price',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-dammam-airport-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20taxi%20from%20Bahrain%20to%20Dammam%20Airport%20(DMM).%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia airports', href: '/saudi-arabia-airports' }, { label: 'Bahrain to Dammam Airport Taxi' }]} />
                <header className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Bahrain to <span className="text-gold">Dammam Airport</span> Taxi
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        Fixed-rate, door-to-airport transfer straight to King Fahd International Airport (DMM), with flight-time tracking so you never miss a departure.
                    </p>
                </header>
                <PagePhoto path="bahrain-to-dammam-airport-taxi" />
                <FareTable current="dammam-airport" />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Plane className="w-6 h-6 text-gold-dark" />
                                The Airport Transfer Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Direct to Terminal</span>
                                        <span className="text-sm text-slate-600">No car switch at the causeway. Same vehicle from your Bahrain door to the DMM terminal curb.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Flight-Time Buffer</span>
                                        <span className="text-sm text-slate-600">Departure times are planned with a built-in border delay buffer so you never risk missing a flight.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">All-Inclusive Fixed Fare</span>
                                        <span className="text-sm text-slate-600">Tolls, <strong>customs facilitation</strong> fees, and border insurance are already included.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-600 italic">"The reliable option for travelers flying out of DMM instead of Bahrain International Airport for pricing or route reasons."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Avoid the risk of arriving late for an international flight. Secure your <strong>pre-arranged airport transit</strong> now.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get DMM Airport Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl text-ink mb-6 font-display">How does the Bahrain to Dammam Airport transfer work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        <strong>King Fahd International Airport (DMM)</strong> sits well outside Dammam city center, making a direct, pre-timed transfer essential for anyone catching a flight. Bahrain Transport Group treats this as a dedicated airport-drop protocol rather than a standard city-to-city trip: pickup times are calculated backward from your flight departure, including the King Fahad Causeway crossing and typical border processing time.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-700 font-bold italic border-l-4 border-gold pl-4 my-8">
                        "For a 6 AM flight out of DMM, we schedule pickup from Bahrain around 2:30 AM. This builds in a comfortable margin for border traffic, so you're checking in with time to spare, not sprinting to the gate."
                    </p>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Our <strong>vetted professional drivers</strong> handle all causeway tolls and customs paperwork, and monitor your flight status where provided, adjusting the pickup window automatically if your schedule changes.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">How early should I leave Bahrain for a DMM flight?</h4>
                            <p className="text-sm text-slate-600">We recommend departing Bahrain at least 3.5 to 4 hours before your scheduled departure time, to account for the causeway crossing, border processing, and airport check-in.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Is the causeway toll included in the airport transfer price?</h4>
                            <p className="text-sm text-slate-600">Yes. Every BTG quote to DMM Airport is all-inclusive, covering the causeway toll and vehicle insurance, with no hidden fees added at the border.</p>
                        </div>
                    </FaqGrid>
                </section>

                <section className="p-8 border-t border-b border-slate-200 mb-20 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="w-20 h-20 bg-sand rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-600">ZB</div>
                    <div>
                        <p className="text-xs font-bold text-gold-dark mb-1">Logistics Authority</p>
                        <h4 className="text-xl font-bold text-ink mb-2">Zahra Al-Bahraini</h4>
                        <p className="text-sm text-slate-600 max-w-lg">Senior Logistics Lead at BTG. With a decade of experience in cross-border transport, Zahra builds every DMM airport pickup time around flight departure, not the other way around.</p>
                    </div>
                </section>

                <div className="border-t border-slate-200 pt-12 text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                    <p className="mt-6">
                        Landing in Dammam instead? See our <Link href="/dammam-airport-to-bahrain-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Dammam Airport to Bahrain taxi</Link> page, or a <Link href="/bahrain-to-dammam-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Dammam city</Link> transfer.
                    </p>
                </div>

                <RelatedRoutes currentSlug="bahrain-to-dammam-airport-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
