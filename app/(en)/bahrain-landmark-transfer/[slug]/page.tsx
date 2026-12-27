import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getLandmarkBySlug, getAllLandmarkSlugs, landmarks } from '@/lib/landmarks';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { CheckCircle, Shield, Clock, DollarSign, Landmark as LandmarkIcon, Phone, MessageCircle } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllLandmarkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const landmark = getLandmarkBySlug(params.slug);
    if (!landmark) return {};

    return generateSEO({
        title: `${landmark.name} Taxi | Fixed-Rate Transfer Bahrain`,
        description: `Book a fixed-rate taxi to or from ${landmark.name} (${landmark.area}, Bahrain). 24/7 dispatch, event-day availability, driver waits at the entrance.`,
        keywords: `${landmark.name.toLowerCase()} taxi, taxi to ${landmark.name.toLowerCase()}, ${landmark.name.toLowerCase()} transfer bahrain`,
        canonicalUrl: `https://bahraintransportgroup.com/bahrain-landmark-transfer/${landmark.slug}`,
    });
}

const specificContent: Record<string, { intro: string; faqs: { q: string; a: string }[] }> = {
    'bahrain-international-circuit': {
        intro: 'Race weekends bring heavy traffic and parking restrictions around Sakhir. We pre-position drivers ahead of qualifying and race sessions so you avoid the post-event exit crush, whether you\'re headed back to a Manama hotel or catching a same-night flight.',
        faqs: [
            { q: 'Can you handle F1 race-day pickup and drop-off?', a: 'Yes, this is one of our busiest weekends every year. Book in advance and we\'ll confirm a fixed rate that covers both the arrival drop-off and the post-race pickup, accounting for circuit traffic.' },
            { q: 'Do you offer group transport for race weekend visitors?', a: 'Yes, message us your group size and hotel for a multi-vehicle quote, ideal for groups flying in specifically for the Grand Prix.' },
        ],
    },
    'al-fateh-grand-mosque': {
        intro: 'A popular stop for visitors touring Manama, and a place of worship for the local community. We offer fixed-rate drop-off and pickup, with waiting time available if you\'d like the driver to hold for a return trip.',
        faqs: [
            { q: 'Can the driver wait while I visit the mosque?', a: 'Yes, you can request a wait-and-return service — just mention this when booking so we quote a fixed price including the wait.' },
            { q: 'Can I combine this with other Manama sightseeing stops?', a: 'Yes, we can arrange a half-day Hire-by-Hour itinerary covering the Grand Mosque alongside other Manama landmarks.' },
        ],
    },
    'bahrain-international-exhibition-centre': {
        intro: 'Conference and exhibition attendees rely on us for punctual transfers between hotels, the airport, and BIEC during trade show season, when local taxi availability is often stretched thin.',
        faqs: [
            { q: 'Can you arrange transport for our entire conference delegation?', a: 'Yes, message us your delegate count and schedule and we\'ll set up a multi-vehicle shuttle plan with a fixed group rate.' },
            { q: 'Is airport pickup available timed to exhibition opening hours?', a: 'Yes, we track your flight and time the pickup so you arrive at BIEC exactly when you need to, without an unnecessary wait.' },
        ],
    },
};

export default async function LandmarkTransferPage(props: Props) {
    const params = await props.params;
    const landmark = getLandmarkBySlug(params.slug);
    if (!landmark) notFound();
    const content = specificContent[landmark.slug];

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(`I want to book a taxi to/from ${landmark.name}. Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Landmarks', href: '/bahrain-landmark-transfer' }, { label: landmark.name }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <LandmarkIcon className="w-8 h-8 text-amber-700" />
                    </div>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">{landmark.area}, Bahrain</span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        {landmark.name} <span className="text-amber-600">Taxi</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        {landmark.description} Fixed-rate pickup and drop-off, 24/7.
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <LandmarkIcon className="w-6 h-6 text-amber-600" />
                            Getting There
                        </h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-slate-900 block">Fixed Fare, No Surprises</span>
                                    <span className="text-sm text-slate-600">Agreed price before you travel, regardless of traffic or event-day congestion.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-slate-900 block">From Anywhere in Bahrain</span>
                                    <span className="text-sm text-slate-600">Pickup from your hotel, home, or Bahrain International Airport.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-slate-900 block">24/7 Dispatch</span>
                                    <span className="text-sm text-slate-600">Available for early starts, late finishes, or event-day scheduling.</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl">
                            <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                Message us your pickup point and time for an instant fixed quote to {landmark.name}.
                            </p>
                            <div className="flex flex-col gap-3">
                                <GradientButton href="tel:+97335319157" variant="primary" className="w-full justify-center" external>
                                    <Phone className="w-5 h-5 mr-2" />
                                    Call: +973 3531 9157
                                </GradientButton>
                                <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                    <MessageCircle className="w-5 h-5 mr-2" />
                                    WhatsApp: +973 3531 9157
                                </GradientButton>
                            </div>
                        </div>
                    </div>
                </div>

                {content && (
                    <>
                        <section className="prose prose-slate max-w-none mb-12">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">Getting to {landmark.name}</h2>
                            <p className="text-lg leading-relaxed text-slate-700">{content.intro}</p>
                        </section>

                        <TripInfo />

                        <section className="mb-20">
                            <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                            <FaqGrid>
                                {content.faqs.map((faq, i) => (
                                    <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                        <h4 className="font-bold text-slate-900 mb-2">{faq.q}</h4>
                                        <p className="text-sm text-slate-600">{faq.a}</p>
                                    </div>
                                ))}
                            </FaqGrid>
                        </section>
                    </>
                )}

                <div className="text-center text-sm text-slate-400">
                    <div className="inline-flex items-center gap-2 uppercase tracking-widest font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                </div>

                <RelatedLinks
                    basePath="/bahrain-landmark-transfer"
                    currentSlug={landmark.slug}
                    currentGroup={landmark.area}
                    items={landmarks.map((l) => ({ slug: l.slug, name: l.name, group: l.area }))}
                    title="Other Landmarks in Bahrain"
                    hubHref="/bahrain-landmark-transfer"
                    hubLabel="Bahrain landmark transfers"
                    crossLinks={[
                        { href: '/airport-transfer', label: 'Bahrain Airport Pickup' },
                        { href: '/hotel-pickup', label: 'Hotel Lobby Pickup Service' },
                    ]}
                />

            </main>

            <CTASection />
        </div>
    );
}
