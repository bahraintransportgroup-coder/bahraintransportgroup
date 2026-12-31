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
import { CheckCircle, Shield, Clock, DollarSign, Car } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Dammam to Bahrain Taxi | From 35 BHD, Toll Included',
    description: 'Private taxi from Dammam to Bahrain from 35 BHD per car, causeway toll included. Same car to Manama, your hotel or Bahrain Airport, 24/7. Book on WhatsApp.',
    keywords: 'taxi dammam to bahrain, dammam to bahrain taxi price, khobar to bahrain taxi, king fahad causeway taxi return',
    canonicalUrl: 'https://bahraintransportgroup.com/dammam-to-bahrain-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20taxi%20from%20Dammam%20to%20Bahrain.%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia', href: '/saudi-causeway' }, { label: 'Dammam to Bahrain Taxi' }]} />
                <header className="page-band mb-12">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Dammam to <span className="text-gold">Bahrain</span> Taxi
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        The ultimate fixed-rate, door-to-door transfer from Dammam/Khobar back into the Kingdom of Bahrain.
                    </p>
                </header>
                <PagePhoto path="dammam-to-bahrain-taxi" />
                <FareTable toBahrain current="dammam" />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Car className="w-6 h-6 text-gold-dark" />
                                The Return Logistics Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Same Car All the Way</span>
                                        <span className="text-sm text-slate-600">Stay in the same vehicle from your Dammam pickup point to your Bahrain doorstep. No border car changes.</span>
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
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-600 italic">"The preferred choice for Saudi-based professionals and families returning to Bahrain for the weekend."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Avoid the "meter anxiety" of traditional street cabs and the "surge trap" of aggregator apps. Secure your <strong>pre-arranged return transit</strong> now.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Return Quote Now
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl text-ink mb-6 font-display">How does the Dammam to Bahrain taxi transit work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        The <strong>Dammam to Bahrain</strong> return trip is often the harder leg to arrange, since most standard Saudi taxis will not cross the 25km King Fahad Causeway. Bahrain Transport Group pre-arranges the pickup from your Dammam or Khobar location and keeps you in the <strong>same verified vehicle</strong> all the way to your Bahrain destination, with no car switch at the border island.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-700 font-bold italic border-l-4 border-gold pl-4 my-8">
                        "Weekend travelers heading back to Bahrain from the Eastern Province often underestimate Sunday-evening causeway traffic. We recommend booking your return pickup at least 24 hours in advance so a chauffeur is already positioned in Dammam."
                    </p>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Our <strong>vetted professional drivers</strong> manage all King Fahad Causeway tolls and re-entry paperwork on the Bahrain side. Whether you're returning from a business trip in Khobar or a family visit to Dammam, trust the operator with 100% fulfillment on this corridor.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can I book a pickup from anywhere in Dammam or Khobar?</h4>
                            <p className="text-sm text-slate-600">Yes. We arrange pickups from any hotel, residence, or business address in Dammam or Al Khobar for the return journey to Bahrain.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Is the King Fahad Causeway toll included on the return leg?</h4>
                            <p className="text-sm text-slate-600">Absolutely. Every BTG quote is all-inclusive, covering the causeway toll and vehicle insurance in both directions.</p>
                        </div>
                    </FaqGrid>
                </section>

                <section className="p-8 border-t border-b border-slate-200 mb-20 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="w-20 h-20 bg-sand rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-600">ZB</div>
                    <div>
                        <p className="text-xs font-bold text-gold-dark mb-1">Logistics Authority</p>
                        <h4 className="text-xl font-bold text-ink mb-2">Zahra Al-Bahraini</h4>
                        <p className="text-sm text-slate-600 max-w-lg">Senior Logistics Lead at BTG. With a decade of experience in cross-border transport, Zahra ensures every chauffeur follows the same-car rule in both directions.</p>
                    </div>
                </section>

                <div className="border-t border-slate-200 pt-12 text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                    <p className="mt-6">
                        Traveling the other way? See our <Link href="/bahrain-to-dammam-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Dammam taxi</Link> page, or book a direct <Link href="/dammam-airport-to-bahrain-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Dammam Airport (DMM) to Bahrain transfer</Link>. Staying at a specific hotel? See our <Link href="/dammam-hotel-transfer" className="text-gold-dark font-semibold hover:text-gold-dark">Dammam hotel transfer directory</Link>.
                    </p>
                </div>

                <RelatedRoutes currentSlug="dammam-to-bahrain-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
