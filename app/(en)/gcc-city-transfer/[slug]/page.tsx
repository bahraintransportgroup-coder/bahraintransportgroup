import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getGccCityLocationBySlug, getAllGccCityLocationSlugs, gccCityLocations } from '@/lib/gcc-cities';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { CheckCircle, Shield, Clock, DollarSign, Phone, MessageCircle, Building2, ShoppingBag, Hotel, Info } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllGccCityLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const location = getGccCityLocationBySlug(params.slug);
    if (!location) return {};

    return generateSEO({
        title: `${location.name} to Bahrain Taxi | Airport Transfer + Pickup`,
        description: `Book a fixed-rate transfer between ${location.name} in ${location.city} and Bahrain. Our own licensed fleet handles both ends — no partner handoffs.`,
        keywords: `${location.name.toLowerCase()} to bahrain taxi, ${location.city.toLowerCase()} to bahrain taxi, ${location.name.toLowerCase()} bahrain transfer`,
        canonicalUrl: `https://bahraintransportgroup.com/gcc-city-transfer/${location.slug}`,
    });
}

const categoryIcon: Record<string, typeof Building2> = {
    'Hotel': Hotel,
    'Business District': Building2,
    'Shopping Mall': ShoppingBag,
};

const cityRouteLink: Record<string, { href: string; label: string }> = {
    'Doha': { href: '/bahrain-to-doha-taxi', label: 'Bahrain to Doha' },
    'Dubai': { href: '/bahrain-to-dubai-taxi', label: 'Bahrain to Dubai' },
    'Abu Dhabi': { href: '/bahrain-to-abu-dhabi-taxi', label: 'Bahrain to Abu Dhabi' },
};

export default async function GccCityTransferPage(props: Props) {
    const params = await props.params;
    const location = getGccCityLocationBySlug(params.slug);
    if (!location) notFound();
    const Icon = categoryIcon[location.category] || Building2;
    const routeLink = cityRouteLink[location.city];

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(`I want to book a taxi between ${location.name} (${location.city}) and Bahrain. Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'GCC Cities', href: '/gcc-city-transfer' }, { label: location.name }]} />
                <header className="page-band mb-12">
                    
                    <span className="inline-block text-xs font-bold mb-4 text-gold">{location.category} • {location.city}, {location.country}</span>
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        {location.name} <span className="text-gold">↔ Bahrain</span> Taxi
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        Fixed-rate transfers between {location.name} and Bahrain, timed around your flight since {location.city} and Bahrain don't share a land border.
                    </p>
                </header>
                <PagePhoto path={`gcc-city-transfer/${params.slug}`} />

                <div className="bg-sand border border-gold/40 rounded-lg p-6 mb-12 flex gap-4 items-start max-w-2xl mx-auto">
                    <Info className="w-6 h-6 text-gold-dark flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-ink">
                        <strong>Honest note:</strong> this route runs on both ends of your flight — a fixed-rate Bahrain-side transfer, and a pickup at {location.name} in {location.city}. Bahrain Transport Group is a licensed operator across the GCC, so our own fleet handles both legs, not a third-party partner.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200">
                        <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                            <Icon className="w-6 h-6 text-gold-dark" />
                            How It Works
                        </h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Entrance Pickup</span>
                                    <span className="text-sm text-slate-600">Our chauffeur waits at {location.name} at your confirmed time.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Bahrain-Side Transfer</span>
                                    <span className="text-sm text-slate-600">Fixed-rate transfer to or from Bahrain International Airport (BAH) and any Bahrain address.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">One Booking, Both Ends</span>
                                    <span className="text-sm text-slate-600">Both legs coordinated in a single WhatsApp conversation, with a combined fixed quote.</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate, Both Legs
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Send us your flight details and pickup point ({location.name}) for a combined fixed quote.
                            </p>
                            <div className="flex flex-col gap-3">
                                <GradientButton href="tel:+97335319157" variant="primary" className="max-lg:hidden w-full justify-center" external>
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
                    <h2 className="text-3xl text-ink mb-6 font-display">About {location.name}</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        {location.description} Bahrain Transport Group handles transfers to and from {location.name} using our own licensed fleet, coordinating the {location.city}-side pickup and the Bahrain-side transfer as one booking.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Is this our own driver, or a local partner?</h4>
                            <p className="text-sm text-slate-600">Our own fleet. Bahrain Transport Group is licensed to operate across the GCC, so the same company handles both the {location.city} pickup and the Bahrain transfer.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can you track my flight for delays?</h4>
                            <p className="text-sm text-slate-600">Yes, we track your flight number on both legs and adjust pickup times automatically at no extra cost.</p>
                        </div>
                    </FaqGrid>
                </section>

                <div className="text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                </div>

                <RelatedLinks
                    basePath="/gcc-city-transfer"
                    currentSlug={location.slug}
                    currentGroup={location.city}
                    items={gccCityLocations.map((l) => ({ slug: l.slug, name: l.name, group: l.city }))}
                    title={`Other Stops in ${location.city}`}
                    hubHref="/gcc-city-transfer"
                    hubLabel="Doha, Dubai & Abu Dhabi transfers"
                    crossLinks={routeLink ? [routeLink] : []}
                />

            </main>

            <CTASection />
        </div>
    );
}
