import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getGoldenTriangleLocationBySlug, getAllGoldenTriangleLocationSlugs, goldenTriangleLocations } from '@/lib/saudi-golden-triangle';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { CheckCircle, Shield, Clock, DollarSign, MapPin, Phone, MessageCircle, Building2, ShoppingBag, Stethoscope, GraduationCap, Home } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllGoldenTriangleLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const location = getGoldenTriangleLocationBySlug(params.slug);
    if (!location) return {};

    return generateSEO({
        title: `${location.name} to Bahrain Taxi | Fixed-Rate Cross-Border Transfer`,
        description: `Book a fixed-rate taxi between ${location.name} in ${location.city} and Bahrain (city or airport). No car switch at the causeway, 24/7 dispatch.`,
        keywords: `${location.name.toLowerCase()} to bahrain taxi, ${location.city.toLowerCase()} to bahrain taxi, ${location.name.toLowerCase()} bahrain transfer`,
        canonicalUrl: `https://bahraintransportgroup.com/saudi-golden-triangle-transfer/${location.slug}`,
    });
}

const categoryIcon: Record<string, typeof Building2> = {
    'Hospital': Stethoscope,
    'Shopping Mall': ShoppingBag,
    'Business District': Building2,
    'University': GraduationCap,
    'Residential Compound': Home,
};

const categoryFraming: Record<string, { feature: string; faq1: string; faq1a: string }> = {
    'Hospital': {
        feature: 'No-surge pricing for medical appointments, with wait-and-return service and patient-friendly vehicles.',
        faq1: 'Can you help patients crossing the causeway for a specific appointment time?',
        faq1a: 'Yes, tell us your appointment time and we schedule the pickup with a border-crossing buffer, so you\'re never late for a specialist visit.',
    },
    'Shopping Mall': {
        feature: 'Round-trip shopping transfers with a wait-and-return option, ideal for a day trip across the causeway.',
        faq1: 'Can the driver wait while we shop?',
        faq1a: 'Yes, request a wait-and-return service when booking and we\'ll quote a fixed price that includes the wait.',
    },
    'Business District': {
        feature: 'Discreet, punctual pickup for corporate travelers and business meetings, with a fixed corporate rate.',
        faq1: 'Can you arrange a same-day round trip for a business meeting?',
        faq1a: 'Yes, message us your schedule and we can keep the vehicle on standby for a same-day return to Bahrain.',
    },
    'University': {
        feature: 'Punctual, safety-vetted transfers for students and visiting faculty crossing the causeway.',
        faq1: 'Do you handle transfers for visiting students or faculty?',
        faq1a: 'Yes, we regularly arrange one-off and recurring transfers for students and faculty travelling between Bahrain and the university.',
    },
    'Residential Compound': {
        feature: 'Recurring commute support for expat families — school runs, work commutes, and Bahrain weekend trips.',
        faq1: 'Can you arrange a recurring weekly pickup for our family?',
        faq1a: 'Yes, message us your regular schedule and we can arrange a standing fixed-rate booking for repeat trips to Bahrain.',
    },
};

const cityRouteLink: Record<string, { href: string; label: string }> = {
    'Dammam': { href: '/bahrain-to-dammam-taxi', label: 'Bahrain to Dammam' },
    'Khobar': { href: '/bahrain-to-khobar-taxi', label: 'Bahrain to Khobar' },
};

export default async function GoldenTriangleTransferPage(props: Props) {
    const params = await props.params;
    const location = getGoldenTriangleLocationBySlug(params.slug);
    if (!location) notFound();
    const Icon = categoryIcon[location.category] || MapPin;
    const framing = categoryFraming[location.category];
    const routeLink = cityRouteLink[location.city];

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(`I want to book a taxi between ${location.name} (${location.city}) and Bahrain. Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Dammam, Khobar & Dhahran', href: '/saudi-golden-triangle-transfer' }, { label: location.name }]} />
                <header className="page-band mb-12">
                    
                    <span className="inline-block text-xs font-bold mb-4 text-gold">{location.category} • {location.city}, Saudi Arabia</span>
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        {location.name} <span className="text-gold">↔ Bahrain</span> Taxi
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        Fixed-rate, door-to-door transfer between {location.name} in {location.city} and anywhere in Bahrain — including Bahrain International Airport — with no car switch at the King Fahad Causeway.
                    </p>
                </header>
                <PagePhoto path={`saudi-golden-triangle-transfer/${params.slug}`} />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200">
                        <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                            <Icon className="w-6 h-6 text-gold-dark" />
                            The Cross-Border Protocol
                        </h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Entrance Pickup</span>
                                    <span className="text-sm text-slate-600">Your driver waits at {location.name} at your confirmed time.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Same Car Across the Causeway</span>
                                    <span className="text-sm text-slate-600">Stay in the same vehicle across the King Fahad Causeway into Bahrain.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">{location.category} Focused</span>
                                    <span className="text-sm text-slate-600">{framing?.feature}</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">All-Inclusive Fixed Fare</span>
                                    <span className="text-sm text-slate-600">Tolls, customs facilitation, and border insurance are already included.</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Message us your travel date, pickup point ({location.name}), and destination in Bahrain for an instant fixed quote.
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
                    <h2 className="text-3xl text-ink mb-6 font-display">How does the {location.name} to Bahrain transfer work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        {location.description} Bahrain Transport Group sends a chauffeur to {location.name} at your confirmed time, and the same vehicle carries you the entire way across the King Fahad Causeway — whether your destination is Bahrain International Airport, a business meeting in Manama, or a hotel on the Bahrain side. This route also works in reverse: travelers coming from Bahrain to {location.name} get the same fixed-rate, no-switch service.
                    </p>
                </section>

                <TripInfo crossBorder />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">{framing?.faq1}</h4>
                            <p className="text-sm text-slate-600">{framing?.faq1a}</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Is the King Fahad Causeway toll included?</h4>
                            <p className="text-sm text-slate-600">Yes, every quote is all-inclusive, covering the causeway toll and vehicle insurance in both directions.</p>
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
                    basePath="/saudi-golden-triangle-transfer"
                    currentSlug={location.slug}
                    currentGroup={location.city}
                    items={goldenTriangleLocations.map((l) => ({ slug: l.slug, name: l.name, group: l.city }))}
                    title={`Other Stops in ${location.city}`}
                    hubHref="/saudi-golden-triangle-transfer"
                    hubLabel="Dammam, Khobar & Dhahran transfers"
                    crossLinks={routeLink ? [routeLink] : []}
                />

            </main>

            <CTASection />
        </div>
    );
}
