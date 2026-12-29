import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getDiplomaticIndustrialLocationBySlug, getAllDiplomaticIndustrialLocationSlugs, diplomaticIndustrialLocations } from '@/lib/diplomatic-industrial';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { CheckCircle, Shield, Clock, DollarSign, Landmark, Factory, Plane, Phone, MessageCircle, Map, Timer, Users } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllDiplomaticIndustrialLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const location = getDiplomaticIndustrialLocationBySlug(params.slug);
    if (!location) return {};

    const isEmbassy = location.category === 'Embassy';

    return generateSEO({
        title: isEmbassy
            ? `${location.name} Taxi | Appointment Pickup & Saudi Transfer`
            : `${location.name} Taxi | Staff & Business Visitor Transfer`,
        description: isEmbassy
            ? `Book a fixed-rate, appointment-timed taxi to or from the ${location.name} (${location.area}, Bahrain), with wait-and-return service and connections across the King Fahad Causeway to Saudi Arabia.`
            : `Book a fixed-rate taxi to or from ${location.name} (${location.area}, Bahrain) for staff shuttles, shift transport, or visiting business travelers. 24/7 dispatch.`,
        keywords: `${location.name.toLowerCase()} taxi, taxi to ${location.name.toLowerCase()}, ${location.name.toLowerCase()} transfer bahrain, taxi from ${location.name.toLowerCase()}`,
        canonicalUrl: `https://bahraintransportgroup.com/bahrain-embassy-transfer/${location.slug}`,
    });
}

export default async function DiplomaticIndustrialTransferPage(props: Props) {
    const params = await props.params;
    const location = getDiplomaticIndustrialLocationBySlug(params.slug);
    if (!location) notFound();

    const isEmbassy = location.category === 'Embassy';
    const Icon = isEmbassy ? Landmark : Factory;

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(
        isEmbassy
            ? `I need a taxi for an appointment at the ${location.name} (${location.area}, Bahrain). Please provide a fixed quote.`
            : `I need a taxi to/from ${location.name} (${location.area}, Bahrain). Please provide a fixed quote.`
    )}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Embassies & Free Zones', href: '/bahrain-embassy-transfer' }, { label: location.name }]} />
                <header className="page-band mb-12">
                    
                    <span className="inline-block text-xs font-bold mb-4 text-gold">
                        {location.category} • {location.area}, Bahrain
                    </span>
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        {location.name} <span className="text-gold">{isEmbassy ? 'Taxi Transfer' : 'Staff & Visitor Transfer'}</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        {isEmbassy
                            ? `Fixed-rate, appointment-timed taxi to and from the ${location.name} in ${location.area}, with wait-and-return service and a direct connection across the King Fahad Causeway to Saudi Arabia.`
                            : `Fixed-rate taxi for staff shuttles, shift transport, and visiting business travelers heading to or from ${location.name} in ${location.area}.`}
                    </p>
                </header>
                <PagePhoto path={`bahrain-embassy-transfer/${params.slug}`} />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Icon className="w-6 h-6 text-gold-dark" />
                                {isEmbassy ? 'Built for Visa & Consular Visits' : 'Built for Zone Operations'}
                            </h2>
                            <ul className="space-y-4">
                                {isEmbassy ? (
                                    <>
                                        <li className="flex items-start gap-3">
                                            <Timer className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                            <div>
                                                <span className="font-bold text-ink block">Appointment-Timed Pickup</span>
                                                <span className="text-sm text-slate-600">Routed against real Manama traffic so you arrive at the {location.name} with margin to spare, not rushing in late.</span>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                            <div>
                                                <span className="font-bold text-ink block">Wait-and-Return Service</span>
                                                <span className="text-sm text-slate-600">Tell us how long your appointment may take and we'll hold the vehicle nearby for the return trip.</span>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <Map className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                            <div>
                                                <span className="font-bold text-ink block">Onward to Saudi Arabia</span>
                                                <span className="text-sm text-slate-600">Continue straight across the King Fahad Causeway to Dammam, Khobar, or Riyadh in the same booking.</span>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <Plane className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                            <div>
                                                <span className="font-bold text-ink block">Airport Connections</span>
                                                <span className="text-sm text-slate-600">Combine your embassy visit with a Bahrain International Airport transfer as one fixed-rate trip.</span>
                                            </div>
                                        </li>
                                    </>
                                ) : (
                                    <>
                                        <li className="flex items-start gap-3">
                                            <Users className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                            <div>
                                                <span className="font-bold text-ink block">Staff & Shift Transport</span>
                                                <span className="text-sm text-slate-600">Recurring pickup windows for employees at {location.name}, including night and rotating shifts.</span>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                            <div>
                                                <span className="font-bold text-ink block">Business Visitor Pickup</span>
                                                <span className="text-sm text-slate-600">One-off transport for visiting executives, suppliers, or inspectors, timed to your meeting.</span>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <Plane className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                            <div>
                                                <span className="font-bold text-ink block">Airport-to-Zone Transfer</span>
                                                <span className="text-sm text-slate-600">Flight-tracked pickup for visiting partners, landing straight at Bahrain International Airport and driven direct to site.</span>
                                            </div>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <Clock className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                            <div>
                                                <span className="font-bold text-ink block">24/7 Dispatch</span>
                                                <span className="text-sm text-slate-600">Port and shift schedules don't stop at sunset, and neither do we.</span>
                                            </div>
                                        </li>
                                    </>
                                )}
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                {isEmbassy
                                    ? `Tell us your appointment time at the ${location.name} for an instant fixed quote, with a wait-and-return option built in.`
                                    : `Tell us your pickup point, shift time, or visitor schedule at ${location.name} for an instant fixed quote.`}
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
                    <h2 className="text-3xl text-ink mb-6 font-display">
                        {isEmbassy ? `Taxi pickup for the ${location.name}` : `Taxi service for ${location.name}`}
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-700">{location.intro}</p>
                </section>

                <TripInfo />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        {location.faqs.map((faq) => (
                            <div key={faq.question} className="bg-sand p-6 rounded-lg border border-slate-200">
                                <h4 className="font-bold text-ink mb-2">{faq.question}</h4>
                                <p className="text-sm text-slate-600">{faq.answer}</p>
                            </div>
                        ))}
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
                    basePath="/bahrain-embassy-transfer"
                    currentSlug={location.slug}
                    currentGroup={location.category}
                    items={diplomaticIndustrialLocations.map((l) => ({ slug: l.slug, name: l.name, group: l.category }))}
                    title={isEmbassy ? 'Other Embassies' : 'Other Free Zones & Industrial Areas'}
                    hubHref="/bahrain-embassy-transfer"
                    hubLabel="embassy & free zone transfers"
                    crossLinks={[
                        { href: '/saudi-causeway', label: 'Onward Travel Across the Causeway' },
                        { href: '/corporate-travel', label: 'Corporate Chauffeur Service' },
                    ]}
                />

            </main>

            <CTASection />
        </div>
    );
}
