import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { RelatedRoutes } from '@/components/related-routes';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { CheckCircle, Shield, Clock, DollarSign, Plane, Info, Users } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Makkah to Bahrain Taxi | Post-Umrah Return Chauffeur Service',
    description: 'Book a fixed-rate return chauffeur from Makkah to Bahrain after Umrah. We transfer you to Jeddah Airport for your flight home, with a Bahrain-side pickup waiting on arrival.',
    keywords: 'makkah to bahrain taxi, umrah return taxi, makkah to jeddah airport taxi, jeddah to bahrain taxi return',
    canonicalUrl: 'https://bahraintransportgroup.com/makkah-to-bahrain-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20return%20chauffeur%20service%20from%20Makkah%20to%20Bahrain.%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia', href: '/saudi-causeway' }, { label: 'Makkah to Bahrain Return Chauffeur' }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Plane className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        Makkah to <span className="text-amber-600">Bahrain</span> Return Chauffeur
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        A fixed-rate return service for pilgrims heading home after Umrah — hotel pickup in Makkah, transfer to Jeddah Airport, and a chauffeur waiting for you at Bahrain International Airport (BAH) on arrival.
                    </p>
                </header>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-900">
                        <strong>Honest note:</strong> Makkah has no commercial airport of its own, so your return journey starts with a short chauffeur transfer (about 90km) to Jeddah for your flight to Bahrain. Bahrain Transport Group is a licensed operator across the GCC, so our own fleet handles both ends — the Makkah-to-Jeddah leg and your Bahrain-side pickup on landing — not a local partner. A full road charter direct from Makkah to Bahrain is also available for groups who prefer to travel the whole way by road.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Users className="w-6 h-6 text-amber-600" />
                                A Smooth End to Your Umrah
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Hotel Pickup in Makkah</span>
                                        <span className="text-sm text-slate-600">Your chauffeur collects you and your luggage directly from your Makkah hotel lobby, timed to your flight.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Jeddah Airport Drop-Off</span>
                                        <span className="text-sm text-slate-600">A comfortable, air-conditioned transfer to Jeddah (JED) with buffer time built into your schedule.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Bahrain-Side Pickup Waiting</span>
                                        <span className="text-sm text-slate-600">We track your flight, so your Bahrain-side chauffeur is ready the moment you land at BAH.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Fixed Rate, No Surprises</span>
                                        <span className="text-sm text-slate-600">One agreed price for both legs, booked together in a single WhatsApp conversation.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-400 italic">"After Umrah, the last thing pilgrims want is to worry about transport logistics — we plan the whole return around your flight time."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl">
                            <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book Your Return</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                Send us your Makkah hotel and flight details — we'll quote the Jeddah transfer plus your Bahrain arrival pickup as one combined fare.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Return Chauffeur Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">How does the Makkah to Bahrain return work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Your chauffeur picks you up from your Makkah hotel and drives you to <strong>Jeddah (JED)</strong>, about 90km away, timed to arrive well ahead of your flight. On landing at <strong>Bahrain International Airport</strong>, a second Bahrain Transport Group chauffeur is already waiting to take you home or to your next destination. Because we hold a GCC-wide operating license, the same company coordinates both legs directly — no handoff to a third-party partner on either side. Groups who prefer not to fly can also book a <strong>full road charter</strong> straight from Makkah to Bahrain.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can you pick us up directly from our Makkah hotel?</h4>
                            <p className="text-sm text-slate-600">Yes, just share your hotel name and flight time — your chauffeur meets you in the lobby with time to spare for the drive to Jeddah.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Is this our own driver, or a local partner?</h4>
                            <p className="text-sm text-slate-600">Our own fleet. Bahrain Transport Group is licensed to operate across the GCC, so the same company handles the Makkah-to-Jeddah leg and your Bahrain arrival pickup.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">What if our flight is delayed?</h4>
                            <p className="text-sm text-slate-600">We track your flight number and adjust your Bahrain-side pickup time automatically, at no extra cost.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can large families or groups book together?</h4>
                            <p className="text-sm text-slate-600">Yes, we arrange 7-seater vans or multiple vehicles for larger Umrah groups travelling together.</p>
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
                        Travelling for Umrah? See our <Link href="/bahrain-to-makkah-umrah-taxi" className="text-amber-600 font-semibold hover:text-amber-700">Bahrain to Makkah</Link> page, or flying via <Link href="/jeddah-airport-to-bahrain-taxi" className="text-amber-600 font-semibold hover:text-amber-700">Jeddah Airport</Link>?
                    </p>
                </div>

                <RelatedRoutes currentSlug="makkah-to-bahrain-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
