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
import { CheckCircle, Shield, Clock, DollarSign, Car } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain to Dammam Taxi Service | Fixed Rate No-Switch Transfer',
    description: 'Book a direct, fixed-rate taxi from Bahrain to Dammam. No car switch at the Saudi border. Professional chauffeurs, VIP fleet, 24/7 service. Book on WhatsApp.',
    keywords: 'taxi bahrain to dammam, bahrain to saudi taxi price, dammam airport transfer from bahrain, king fahad causeway taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-dammam-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20taxi%20from%20Bahrain%20to%20Dammam.%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia', href: '/saudi-causeway' }, { label: 'Bahrain to Dammam Taxi' }]} />
                <header className="page-band mb-12">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Bahrain to <span className="text-gold">Dammam</span> Taxi
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        The ultimate fixed-rate, door-to-door transfer between the Kingdom of Bahrain and Dammam/Khobar.
                    </p>
                </header>
                <PagePhoto path="bahrain-to-dammam-taxi" />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Car className="w-6 h-6 text-gold-dark" />
                                The Logistics Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Same Car All the Way</span>
                                        <span className="text-sm text-slate-600">Stay in the same vehicle from Bahrain to your Dammam doorstep. No border car changes.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">All-Inclusive Fixed Fare</span>
                                        <span className="text-sm text-slate-600">Tolls, <strong>customs facilitation</strong> fees, and border insurance are already included.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">MTT-Certified Reliability</span>
                                        <span className="text-sm text-slate-600"><strong>Professional chauffeurs</strong> who follow the 24/7 <strong>dispatch protocol</strong> for King Fahad Causeway.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Avoid the "meter anxiety" of traditional street cabs and the "surge trap" of aggregator apps. Secure your <strong>pre-arranged transit</strong> now.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Dammam Quote Now
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl text-ink mb-6 font-display">How does the Bahrain to Dammam taxi transit work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        The <strong>Bahrain to Dammam</strong> trip via road is more than just a drive; it's a cross-border logistics operation spanning the 25km King Fahad Causeway. While apps like Uber/Careem stop at the border or require a "no-man's land" car switch, Bahrain Transport Group provides a <strong>verified seamless transit</strong> that keeps you in the same vehicle from origin to destination.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-700 font-bold italic border-l-4 border-gold pl-4 my-8">
                        "For those traveling with a 1.2:1 luggage-to-passenger ratio, our family SUVs (Yukon XL) provide the only reliable way to move between Bahrain and the Eastern Province without the stress of baggage transfer at the border island."
                    </p>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Our <strong>vetted professional drivers</strong> manage all King Fahad Causeway tolls and car customs paperwork. For a trip that spans 90km of international highway, trust the operator that maintains 100% fulfillments and follows the rigorous <strong>MTT safety standards</strong>.
                    </p>
                </section>

                <TripInfo crossBorder />

                {/* FAQ Section for AI Search Snippets */}
                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can I book a taxi from Bahrain to Dammam Airport?</h4>
                            <p className="text-sm text-slate-600">Yes. We provide direct transfers to King Fahd International Airport (DMM). Our fixed-rate protocol ensures you arrive on time without hidden border fees.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Is the King Fahad Causeway toll included?</h4>
                            <p className="text-sm text-slate-600">Absolutely. Every BTG quote is all-inclusive, covering the causeway toll (SAR 35, about BHD 3.500, for a car) and vehicle insurance, so you don't need local currency at the gates.</p>
                        </div>
                    </FaqGrid>
                </section>

                {/* Author Bio for EEAT */}
                <section className="p-8 border-t border-b border-slate-200 mb-20 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="w-20 h-20 bg-sand rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-600">ZB</div>
                    <div>
                        <p className="text-xs font-bold text-gold-dark mb-1">Logistics Authority</p>
                        <h4 className="text-xl font-bold text-ink mb-2">Zahra Al-Bahraini</h4>
                        <p className="text-sm text-slate-600 max-w-lg">Senior Logistics Lead at BTG. With a decade of experience in cross-border transport, Zahra ensures every chauffeur follows the same-car rule.</p>
                    </div>
                </section>

                <div className="border-t border-slate-200 pt-12 text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                    <p className="mt-6">
                        Traveling the other way? See our <Link href="/dammam-to-bahrain-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Dammam to Bahrain taxi</Link> page, or book a direct <Link href="/bahrain-to-dammam-airport-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Dammam Airport (DMM) transfer</Link>. Staying at a specific hotel? See our <Link href="/dammam-hotel-transfer" className="text-gold-dark font-semibold hover:text-gold-dark">Dammam hotel transfer directory</Link>.
                    </p>
                </div>

                <RelatedRoutes currentSlug="bahrain-to-dammam-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
