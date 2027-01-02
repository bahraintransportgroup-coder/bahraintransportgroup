import { PagePhoto } from '@/components/photo';
import { FareTable } from '@/components/fare-table';
import { Metadata } from 'next';
import Link from 'next/link';
import { TravelStatus } from '@/components/travel-status';
import { RelatedRoutes } from '@/components/related-routes';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { CheckCircle, Shield, Clock, DollarSign, Car } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Riyadh to Bahrain Taxi | From 120 BHD, Toll Included',
    description: 'Private taxi from Riyadh to Bahrain from 120 BHD per car, causeway toll included. Same car and driver to Manama or Bahrain Airport, 24/7. Book on WhatsApp.',
    keywords: 'taxi riyadh to bahrain, riyadh to bahrain taxi cost, private car riyadh to manama, long distance taxi saudi arabia return',
    canonicalUrl: 'https://bahraintransportgroup.com/riyadh-to-bahrain-taxi',
});

export default function RiyadhReturnRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20taxi%20from%20Riyadh%20to%20Bahrain.%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[72px] pb-20">
                <div className="page-band mb-12 sm:px-6 lg:px-8">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-gold">
                            Riyadh to Bahrain
                        </span>
                        <br />
                        <span className="text-white">Luxury Taxi Transfer</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        Bahrain Transport Group provides a specialized, cross-border chauffeur service connecting Riyadh back to Manama. This uninterrupted same-car service takes corporate and VIP travelers to Bahrain without a change of vehicle.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            Book Return Run via WhatsApp
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-white backdrop-blur-sm border border-slate-200 rounded-lg p-6 mt-12 text-slate-700 leading-relaxed max-w-3xl text-left relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-3 opacity-10">
                            <Shield className="w-16 h-16" />
                        </div>
                        <h2 className="text-xl text-ink mb-3 flex items-center gap-2 font-display">
                            <Car className="w-6 h-6 text-gold-dark" />
                            How do I get a taxi from Riyadh to Bahrain?
                        </h2>
                        <p className="text-base">
                            Bahrain Transport Group offers a dedicated 24/7 cross-border taxi service from Riyadh to Bahrain. The company quotes one fixed price that includes all Saudi insurance and causeway tolls. For travelers seeking a reliable alternative to flights, BTG provides direct hotel-to-hotel transits in luxury SUVs with professional, border-vetted chauffeurs.
                        </p>
                    </div>
                </div>
                <PagePhoto path="riyadh-to-bahrain-taxi" />
                <TravelStatus route="bahrain" />
                <FareTable toBahrain current="riyadh" />
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Shield className="w-6 h-6 text-gold-dark" />
                                The Return Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Direct Transit (No-Switch)</span>
                                        <span className="text-sm text-slate-600">Stay in the same vehicle for the entire 5.5-hour journey back to Bahrain. No border transfers or bag swapping.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Fixed-Rate Protocol</span>
                                        <span className="text-sm text-slate-600">Fuel, tolls, and <strong>international insurance</strong> are included. No "meter anxiety" on long-haul trips.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">VIP Long-Range Fleet</span>
                                        <span className="text-sm text-slate-600">Luxury SUVs with advanced climate control for extended <strong>international highway</strong> travel.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-600 italic">"The trusted choice for executives flying into Riyadh who need a reliable ride back to Manama."</p>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <div className="bg-ink text-white p-8 rounded-lg h-full flex flex-col justify-center">
                            <div className="flex items-center gap-2 text-gold mb-4 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed rate guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-6 leading-tight">Book Your Executive Return</h3>
                            <p className="text-slate-300 mb-10 text-base leading-relaxed">
                                Avoid the stress of airports and flight delays. Our <strong>professional chauffeurs</strong> provide a seamless door-to-door experience that allows you to work or rest.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center h-16 text-lg" external>
                                Get Return Fixed Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl text-ink mb-6 font-display">How does the Riyadh-Manama return corridor work in 2027?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        The journey from <strong>Riyadh to Bahrain</strong> spans approximately 480 kilometers across the Arabian Peninsula. This return leg is often harder to arrange on short notice than the outbound trip, since most Riyadh-based taxis are not licensed for cross-border transit. Bahrain Transport Group fills this gap with <strong>vetted professional drivers</strong> who manage both <strong>customs facilitation</strong> and <strong>King Fahad Causeway transit</strong> as a single, unified protocol.
                    </p>

                    <div className="bg-sand border-l-4 border-gold p-8 my-10 rounded-r-lg">
                        <h3 className="text-xl font-bold text-ink mb-4 flex items-center gap-2">
                            <Car className="w-5 h-5" /> Chauffeur Insight: Optimal Timing
                        </h3>
                        <p className="text-ink italic">
                            "For the Riyadh-to-Bahrain return, we recommend departing Riyadh before 5:00 AM. This avoids the heavy truck congestion at the Saudi border gates and gets you home before the Bahrain evening rush, saving total transit time by up to 90 minutes."
                        </p>
                    </div>

                    <h2 className="mt-12 text-3xl text-ink mb-6 font-display">Leaving Riyadh by road when flights are limited</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Riyadh Airport has had fewer flights since October 2026, so some travelers drive to Bahrain and fly from there. We can drop you at Bahrain Airport (BAH) instead of a hotel. Confirm your flight before you leave Riyadh, and plan to arrive well before check-in, because the Causeway alone can take from 30 minutes to 4 hours. If you are landing in Riyadh, see <Link href="/riyadh-airport-to-bahrain-taxi" className="font-semibold text-gold-dark underline underline-offset-4">our Riyadh Airport to Bahrain taxi</Link>.
                    </p>
                    <h2 className="mt-12 text-3xl text-ink mb-6 font-display">Documents for the Causeway</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Bring your original passport, or your national ID if you are a GCC citizen. Saudi residents normally need a valid exit and re-entry visa to leave and come back. Most other nationalities need a visa or residence permit for Bahrain, so check the rules for your passport before you book. If you plan to return to Saudi Arabia, check that your Saudi visa has an entry left and allows entry by land.
                    </p>

                    <p className="text-lg leading-relaxed text-slate-700">
                        Our <strong>fixed-fee protocol</strong> ensures your <strong>VIP private transit</strong> is never interrupted by surcharges or hidden fuel costs. We maintain constant communication with our 24/7 dispatch center to monitor border wait times in real-time, in both directions.
                    </p>
                </section>

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Riyadh Return Transit: Your Questions Answered</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">What is the taxi fare from Riyadh to Bahrain?</h4>
                            <p className="text-sm text-slate-600">From 120 BHD one way for the whole car, with the Causeway toll and Saudi insurance included. Larger and luxury cars cost more. We confirm your price on WhatsApp before you travel.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can I book a same-day return from Riyadh?</h4>
                            <p className="text-sm text-slate-600">Yes, subject to vehicle availability. We recommend contacting 24/7 dispatch via WhatsApp as early as possible to guarantee a pre-positioned chauffeur in Riyadh for your departure time.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">How long does it take from Riyadh to Bahrain?</h4>
                            <p className="text-sm text-slate-600">About 5 hours of driving for 480 km, plus the Causeway. The crossing usually takes 30 minutes or more, and up to 4 hours at weekend and holiday peaks.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Is the King Fahd Causeway open now?</h4>
                            <p className="text-sm text-slate-600">It can close at short notice because of the conflict in the region. Check with the King Fahd Causeway Authority on the day, and message us before you leave so we can agree what to do if it closes.</p>
                        </div>
                    </div>
                </section>

                <div className="border-t border-slate-200 pt-12 text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                    </div>
                    <p className="mt-6">
                        Heading to Riyadh instead? See our <Link href="/manama-to-riyadh-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Riyadh taxi</Link> page for the outbound leg.
                    </p>
                </div>

                <RelatedRoutes currentSlug="riyadh-to-bahrain-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
