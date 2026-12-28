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
    title: 'Bahrain to Kuwait Taxi | Airport Transfer + Kuwait Pickup',
    description: 'Book your fixed-rate transfer to Bahrain International Airport for your Kuwait flight, plus a confirmed local pickup on arrival in Kuwait. 24/7 dispatch on both ends.',
    keywords: 'bahrain to kuwait taxi, taxi bahrain kuwait, kuwait airport pickup, bahrain kuwait transfer service, kwi airport taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-kuwait-taxi',
});

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20Bahrain%20airport%20transfer%20and%20Kuwait%20pickup%20for%20my%20upcoming%20trip.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'GCC cities', href: '/gcc-city-transfer' }, { label: 'Bahrain to Kuwait Transfer' }]} />
                <header className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Bahrain to <span className="text-gold">Kuwait</span> Transfer
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        Bahrain and Kuwait don't share a land border, so this route runs on both ends of your flight: a fixed-rate transfer to Bahrain International Airport, and a confirmed local pickup waiting for you at Kuwait International Airport (KWI).
                    </p>
                </header>
                <PagePhoto path="bahrain-to-kuwait-taxi" />

                <div className="bg-sand border border-gold/40 rounded-lg p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-gold-dark flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-ink">
                        <strong>Honest note:</strong> Bahrain and Kuwait don't share a land border, so we don't offer a direct road charter between them. Bahrain Transport Group is a licensed operator across the GCC, so our own fleet handles both ends: your Bahrain-side airport transfer, and your Kuwait-side arrival pickup — you fly the middle segment.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Plane className="w-6 h-6 text-gold-dark" />
                                How the Bahrain-Kuwait Transfer Works
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Bahrain-Side Pickup</span>
                                        <span className="text-sm text-slate-600">Fixed-rate transfer from anywhere in Bahrain to Bahrain International Airport (BAH), timed to your flight.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Our Own Fleet at KWI</span>
                                        <span className="text-sm text-slate-600">A Bahrain Transport Group chauffeur meets you at Kuwait International Airport arrivals with a name board, tracking your flight for delays.</span>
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
                            <p className="text-xs text-slate-600 italic">"As a licensed GCC-wide operator, we manage the Kuwait-side pickup directly ourselves, so you're never the one chasing confirmations between two countries."</p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate, Both Legs
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Send us your flight details and we'll confirm your Bahrain departure transfer and Kuwait arrival pickup together.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Get Bahrain-Kuwait Quote
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can I book a road taxi straight from Bahrain to Kuwait?</h4>
                            <p className="text-sm text-slate-600">No — Bahrain and Kuwait don't share a border, so we don't offer a road charter for this route. We handle the Bahrain-side and Kuwait-side transfers around your flight instead.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Who picks me up at Kuwait International Airport?</h4>
                            <p className="text-sm text-slate-600">A Bahrain Transport Group chauffeur, as we're a licensed operator across the GCC, with your flight tracked for any delays ahead of your arrival.</p>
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
                        Traveling within Saudi Arabia instead? View our full <Link href="/saudi-arabia-airports" className="text-gold-dark font-semibold hover:text-gold-dark">Saudi Arabia airport directory</Link>.
                    </p>
                </div>

                <RelatedRoutes currentSlug="bahrain-to-kuwait-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
