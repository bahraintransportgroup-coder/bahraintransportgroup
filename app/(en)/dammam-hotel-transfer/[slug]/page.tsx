import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getDammamHotelBySlug, getAllDammamHotelSlugs, dammamHotels } from '@/lib/hotels';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { CheckCircle, Shield, Clock, DollarSign, Hotel, Plane, Phone, MessageCircle } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllDammamHotelSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const hotel = getDammamHotelBySlug(params.slug);
    if (!hotel) return {};

    return generateSEO({
        title: `${hotel.name} to Bahrain Taxi | Fixed-Rate Transfer`,
        description: `Book a direct, fixed-rate taxi between ${hotel.name} in Dammam and Bahrain (city or airport). No car switch at the causeway, 24/7 dispatch, driver waits at the lobby.`,
        keywords: `${hotel.name.toLowerCase()} taxi to bahrain, ${hotel.name.toLowerCase()} bahrain transfer, dammam hotel taxi bahrain, ${hotel.name.toLowerCase()} to bahrain airport`,
        canonicalUrl: `https://bahraintransportgroup.com/dammam-hotel-transfer/${hotel.slug}`,
    });
}

export default async function DammamHotelTransferPage(props: Props) {
    const params = await props.params;
    const hotel = getDammamHotelBySlug(params.slug);
    if (!hotel) notFound();

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(`I want to book a taxi between ${hotel.name} (Dammam) and Bahrain. Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Dammam Hotels', href: '/dammam-hotel-transfer' }, { label: hotel.name }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Hotel className="w-8 h-8 text-amber-700" />
                    </div>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">{hotel.category} • Dammam</span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        {hotel.name} <span className="text-amber-600">↔ Bahrain</span> Taxi
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Fixed-rate, door-to-door transfer between {hotel.name} in Dammam and anywhere in Bahrain — including Bahrain International Airport (BAH) — with no car switch at the King Fahad Causeway.
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Hotel className="w-6 h-6 text-amber-600" />
                                The Hotel Pickup Protocol
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Lobby Pickup</span>
                                        <span className="text-sm text-slate-600">Your driver waits at the {hotel.name} lobby or main entrance at your confirmed time.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Same Car Across the Causeway</span>
                                        <span className="text-sm text-slate-600">Stay in the same vehicle across the King Fahad Causeway into Bahrain — no border car changes.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Bahrain Airport or City</span>
                                        <span className="text-sm text-slate-600">Drop-off at Bahrain International Airport (BAH), your Manama hotel, or any Bahrain address.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">All-Inclusive Fixed Fare</span>
                                        <span className="text-sm text-slate-600">Tolls, customs facilitation, and border insurance are already included.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl">
                            <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                Message us your travel date and time, pickup point ({hotel.name}), and destination in Bahrain for an instant fixed quote.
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

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">How does the {hotel.name} to Bahrain transfer work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Guests staying at <strong>{hotel.name}</strong> in Dammam can book a direct, pre-arranged taxi to Bahrain without needing to find transport at the border. Bahrain Transport Group sends a chauffeur to your hotel lobby at the agreed time, and the same vehicle carries you the entire way across the King Fahad Causeway — whether your destination is <strong>Bahrain International Airport</strong> for a flight, a business meeting in Manama, or a hotel on the Bahrain side.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-700">
                        This route also works in reverse: if you're arriving in Bahrain and need a transfer out to <strong>{hotel.name}</strong> in Dammam, the same fixed-rate, no-switch protocol applies — just tell our dispatch team the direction you're travelling.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can the driver pick me up directly from {hotel.name}?</h4>
                            <p className="text-sm text-slate-600">Yes, your chauffeur waits at the hotel lobby or main entrance at your confirmed pickup time, with luggage assistance included.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can I go straight to Bahrain International Airport?</h4>
                            <p className="text-sm text-slate-600">Yes, this route covers both a Bahrain city drop-off and a direct transfer to Bahrain International Airport (BAH), with your pickup timed to your flight.</p>
                        </div>
                    </FaqGrid>
                </section>

                <div className="text-center text-sm text-slate-400">
                    <div className="inline-flex items-center gap-2 uppercase tracking-widest font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                </div>

                <RelatedLinks
                    basePath="/dammam-hotel-transfer"
                    currentSlug={hotel.slug}
                    currentGroup={hotel.category}
                    items={dammamHotels.map((h) => ({ slug: h.slug, name: h.name, group: h.category }))}
                    title="Other Dammam Hotels"
                    hubHref="/dammam-hotel-transfer"
                    hubLabel="Dammam hotel transfers"
                    crossLinks={[
                        { href: '/bahrain-to-dammam-taxi', label: 'Bahrain to Dammam' },
                        { href: '/dammam-to-bahrain-taxi', label: 'Dammam to Bahrain' },
                        { href: '/khobar-hotel-transfer', label: 'Khobar Hotels' },
                        { href: '/dammam-train-station-to-bahrain-taxi', label: 'Dammam Train Station' },
                    ]}
                />

            </main>

            <CTASection />
        </div>
    );
}
