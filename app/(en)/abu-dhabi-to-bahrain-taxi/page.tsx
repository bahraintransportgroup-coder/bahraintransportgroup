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
    title: 'Abu Dhabi to Bahrain Taxi | Zayed Airport Pickup + Bahrain Transfer',
    description: 'Book your fixed-rate pickup from Zayed International Airport (AUH) in Abu Dhabi, plus a confirmed transfer on arrival in Bahrain. 24/7 dispatch, our own fleet on both ends.',
    keywords: 'abu dhabi to bahrain taxi, zayed airport pickup bahrain, abu dhabi to bahrain transfer, uae to bahrain taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/abu-dhabi-to-bahrain-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20pickup%20from%20Abu%20Dhabi%20and%20a%20Bahrain%20transfer%20for%20my%20upcoming%20trip.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'GCC cities', href: '/gcc-city-transfer' }, { label: 'Abu Dhabi to Bahrain Transfer' }]} />
                <header className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Abu Dhabi to <span className="text-gold">Bahrain</span> Transfer
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        A pickup waiting for you at Zayed International Airport (AUH), plus a fixed-rate transfer on to your destination in Bahrain.
                    </p>
                </header>
                <PagePhoto path="abu-dhabi-to-bahrain-taxi" />

                <div className="bg-sand border border-gold/40 rounded-lg p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-gold-dark flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-ink">
                        <strong>Honest note:</strong> we don't offer a direct road charter between the UAE and Bahrain. Bahrain Transport Group is a licensed operator across the GCC, so our own fleet handles both ends: your Abu Dhabi-side pickup, and your Bahrain-side transfer — you fly the middle segment.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Plane className="w-6 h-6 text-gold-dark" />
                                How the Abu Dhabi-Bahrain Transfer Works
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Our Own Fleet at Zayed Airport</span>
                                        <span className="text-sm text-slate-600">A Bahrain Transport Group chauffeur meets you at AUH arrivals with a name board, tracking your flight for delays.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Bahrain-Side Transfer</span>
                                        <span className="text-sm text-slate-600">Fixed-rate transfer from Bahrain International Airport (BAH) to any address in Bahrain.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">One Booking, Both Ends</span>
                                        <span className="text-sm text-slate-600">Arrange both legs in a single WhatsApp conversation with a combined fixed quote.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-600 italic">"As a licensed GCC-wide operator, we manage the Abu Dhabi-side pickup directly ourselves, so you're never chasing confirmations between two countries."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate, Both Legs
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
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
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can I book a road taxi straight from Abu Dhabi to Bahrain?</h4>
                            <p className="text-sm text-slate-600">No — the UAE and Bahrain don't share a border, so we don't offer a road charter for this route. We handle the Abu Dhabi-side and Bahrain-side transfers around your flight instead.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Who picks me up at Bahrain International Airport?</h4>
                            <p className="text-sm text-slate-600">A Bahrain Transport Group chauffeur waits in the arrivals hall, tracking your flight for any delays and timed for a seamless handover.</p>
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
                        Flying out to Abu Dhabi instead? See our <Link href="/bahrain-to-abu-dhabi-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Abu Dhabi</Link> page.
                    </p>
                </div>

                <RelatedRoutes currentSlug="abu-dhabi-to-bahrain-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
