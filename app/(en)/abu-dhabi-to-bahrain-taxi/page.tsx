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
    title: 'Abu Dhabi to Bahrain Taxi | Zayed Airport Pickup + Bahrain Transfer',
    description: 'Book your fixed-rate pickup from Zayed International Airport (AUH) in Abu Dhabi, plus a confirmed transfer on arrival in Bahrain. 24/7 dispatch, our own fleet on both ends.',
    keywords: 'abu dhabi to bahrain taxi, zayed airport pickup bahrain, abu dhabi to bahrain transfer, uae to bahrain taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/abu-dhabi-to-bahrain-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20pickup%20from%20Abu%20Dhabi%20and%20a%20Bahrain%20transfer%20for%20my%20upcoming%20trip.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'GCC cities', href: '/gcc-city-transfer' }, { label: 'Abu Dhabi to Bahrain Transfer' }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Plane className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        Abu Dhabi to <span className="text-amber-600">Bahrain</span> Transfer
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        A pickup waiting for you at Zayed International Airport (AUH), plus a fixed-rate transfer on to your destination in Bahrain.
                    </p>
                </header>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-900">
                        <strong>Honest note:</strong> we don't offer a direct road charter between the UAE and Bahrain. Bahrain Transport Group is a licensed operator across the GCC, so our own fleet handles both ends: your Abu Dhabi-side pickup, and your Bahrain-side transfer — you fly the middle segment.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Plane className="w-6 h-6 text-amber-600" />
                                How the Abu Dhabi-Bahrain Transfer Works
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Our Own Fleet at Zayed Airport</span>
                                        <span className="text-sm text-slate-600">A Bahrain Transport Group chauffeur meets you at AUH arrivals with a name board, tracking your flight for delays.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Bahrain-Side Transfer</span>
                                        <span className="text-sm text-slate-600">Fixed-rate transfer from Bahrain International Airport (BAH) to any address in Bahrain.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">One Booking, Both Ends</span>
                                        <span className="text-sm text-slate-600">Arrange both legs in a single WhatsApp conversation with a combined fixed quote.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-400 italic">"As a licensed GCC-wide operator, we manage the Abu Dhabi-side pickup directly ourselves, so you're never chasing confirmations between two countries."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl">
                            <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate, Both Legs
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                Send us your flight details and we'll confirm your Abu Dhabi pickup and Bahrain arrival transfer together.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Abu Dhabi-Bahrain Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can I book a road taxi straight from Abu Dhabi to Bahrain?</h4>
                            <p className="text-sm text-slate-600">No — the UAE and Bahrain don't share a border, so we don't offer a road charter for this route. We handle the Abu Dhabi-side and Bahrain-side transfers around your flight instead.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Who picks me up at Bahrain International Airport?</h4>
                            <p className="text-sm text-slate-600">A Bahrain Transport Group chauffeur waits in the arrivals hall, tracking your flight for any delays and timed for a seamless handover.</p>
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
                        Flying out to Abu Dhabi instead? See our <Link href="/bahrain-to-abu-dhabi-taxi" className="text-amber-600 font-semibold hover:text-amber-700">Bahrain to Abu Dhabi</Link> page.
                    </p>
                </div>

                <RelatedRoutes currentSlug="abu-dhabi-to-bahrain-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
