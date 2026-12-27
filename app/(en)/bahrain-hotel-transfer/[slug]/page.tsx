import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getBahrainHotelBySlug, getAllBahrainHotelSlugs, bahrainHotels } from '@/lib/hotels';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { CheckCircle, Shield, Clock, DollarSign, Hotel, Plane, Phone, MessageCircle, Map } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllBahrainHotelSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const hotel = getBahrainHotelBySlug(params.slug);
    if (!hotel) return {};

    return generateSEO({
        title: `${hotel.name} Taxi | Airport & Saudi Arabia Transfer`,
        description: `Book a fixed-rate taxi from ${hotel.name} (${hotel.area}, Bahrain) to Bahrain International Airport, or across the King Fahad Causeway to Saudi Arabia. 24/7 dispatch, lobby pickup.`,
        keywords: `${hotel.name.toLowerCase()} taxi, ${hotel.name.toLowerCase()} airport transfer, ${hotel.name.toLowerCase()} to dammam taxi, taxi from ${hotel.name.toLowerCase()}`,
        canonicalUrl: `https://bahraintransportgroup.com/bahrain-hotel-transfer/${hotel.slug}`,
    });
}

export default async function BahrainHotelTransferPage(props: Props) {
    const params = await props.params;
    const hotel = getBahrainHotelBySlug(params.slug);
    if (!hotel) notFound();

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(`I want to book a taxi from ${hotel.name} (${hotel.area}, Bahrain). Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Bahrain Hotels', href: '/bahrain-hotel-transfer' }, { label: hotel.name }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Hotel className="w-8 h-8 text-amber-700" />
                    </div>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">{hotel.category} • {hotel.area}, Bahrain</span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        {hotel.name} <span className="text-amber-600">Taxi Transfer</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Fixed-rate, lobby pickup from {hotel.name} to Bahrain International Airport, anywhere in the Kingdom, or across the King Fahad Causeway to Saudi Arabia.
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Hotel className="w-6 h-6 text-amber-600" />
                                Where We Take You
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <Plane className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Bahrain International Airport</span>
                                        <span className="text-sm text-slate-600">Fixed-rate transfer timed to your flight, with meet-and-greet on arrival.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Map className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Saudi Arabia (via King Fahad Causeway)</span>
                                        <span className="text-sm text-slate-600">Direct, no-switch transfer to Dammam, Khobar, or Riyadh for business travel.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Anywhere in Bahrain</span>
                                        <span className="text-sm text-slate-600">Meetings, other hotels, or city destinations across Manama and beyond.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Lobby Pickup, Fixed Fare</span>
                                        <span className="text-sm text-slate-600">Driver waits at the {hotel.name} entrance — no surge pricing, ever.</span>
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
                                Tell us your destination — the airport, Saudi Arabia, or a city address — for an instant fixed quote from {hotel.name}.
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
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">How does the {hotel.name} taxi service work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Guests at <strong>{hotel.name}</strong> in {hotel.area} can book a chauffeur to meet them at the hotel lobby for any onward journey — whether that's a flight out of Bahrain International Airport, a business meeting across the King Fahad Causeway in Dammam or Khobar, or a same-day trip elsewhere in Bahrain. Bahrain Transport Group is frequently used by corporate travelers moving between Saudi Arabia and Bahrain who need a reliable, pre-arranged pickup at their hotel rather than hailing a cab on arrival.
                    </p>
                </section>

                <TripInfo />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Can I book a taxi from {hotel.name} to Saudi Arabia?</h4>
                            <p className="text-sm text-slate-600">Yes, we provide a direct, no-switch transfer from {hotel.name} across the King Fahad Causeway to Dammam, Khobar, or Riyadh, with all tolls included in a fixed quote.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h4 className="font-bold text-slate-900 mb-2">Will the driver wait at the hotel lobby?</h4>
                            <p className="text-sm text-slate-600">Yes, your chauffeur waits at the {hotel.name} entrance at your confirmed pickup time, with luggage assistance included.</p>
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
                    basePath="/bahrain-hotel-transfer"
                    currentSlug={hotel.slug}
                    currentGroup={hotel.area}
                    items={bahrainHotels.map((h) => ({ slug: h.slug, name: h.name, group: h.area }))}
                    title="Other Bahrain Hotels"
                    hubHref="/bahrain-hotel-transfer"
                    hubLabel="Bahrain hotel transfers"
                    crossLinks={[
                        { href: '/airport-transfer', label: 'Fixed-Rate Airport Transfers' },
                        { href: '/saudi-causeway', label: 'Cross-Border Causeway Transfers' },
                        { href: '/saudi-city-transfer', label: 'All Saudi Cities' },
                    ]}
                />

            </main>

            <CTASection />
        </div>
    );
}
