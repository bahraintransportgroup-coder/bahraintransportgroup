import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getBusinessLocationBySlug, getAllBusinessLocationSlugs, businessLocations } from '@/lib/business-locations';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { CheckCircle, Shield, Clock, DollarSign, Briefcase, Plane, Phone, MessageCircle, Map } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllBusinessLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const location = getBusinessLocationBySlug(params.slug);
    if (!location) return {};

    return generateSEO({
        title: `${location.name} Taxi | Corporate Transfer & Airport Service`,
        description: `Book a fixed-rate corporate taxi from ${location.name} (${location.area}, Bahrain) to Bahrain International Airport, or across the King Fahad Causeway to Saudi Arabia. 24/7 dispatch.`,
        keywords: `${location.name.toLowerCase()} taxi, ${location.name.toLowerCase()} airport transfer, taxi from ${location.name.toLowerCase()}, ${location.name.toLowerCase()} to dammam taxi`,
        canonicalUrl: `https://bahraintransportgroup.com/bahrain-business-transfer/${location.slug}`,
    });
}

export default async function BusinessLocationTransferPage(props: Props) {
    const params = await props.params;
    const location = getBusinessLocationBySlug(params.slug);
    if (!location) notFound();

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(`I want to book a corporate taxi from ${location.name} (${location.area}, Bahrain). Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Business Districts', href: '/bahrain-business-transfer' }, { label: location.name }]} />
                <header className="page-band mb-12">
                    
                    <span className="inline-block text-xs font-bold mb-4 text-gold">{location.area}, Bahrain</span>
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        {location.name} <span className="text-gold">Corporate Taxi</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        {location.description} Fixed-rate pickup for meetings, Bahrain International Airport transfers, or cross-border trips to Saudi Arabia.
                    </p>
                </header>
                <PagePhoto path={`bahrain-business-transfer/${params.slug}`} />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Briefcase className="w-6 h-6 text-gold-dark" />
                                Built for Business Travel
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <Plane className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Bahrain International Airport</span>
                                        <span className="text-sm text-slate-600">Fixed-rate transfer timed to your flight, straight from {location.name}.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Map className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Saudi Arabia (via King Fahad Causeway)</span>
                                        <span className="text-sm text-slate-600">Direct, no-switch transfer to Dammam, Khobar, or Riyadh for cross-border business meetings.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Discreet, On-Time Pickup</span>
                                        <span className="text-sm text-slate-600">Professional chauffeurs who understand corporate schedules and confidentiality.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">Fixed Corporate Rate</span>
                                        <span className="text-sm text-slate-600">One agreed price for the trip — no surge pricing between back-to-back meetings.</span>
                                    </div>
                                </li>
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
                                Tell us your destination — the airport, Saudi Arabia, or another Bahrain address — for an instant fixed quote from {location.name}.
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
                    <h2 className="text-3xl text-ink mb-6 font-display">How does taxi pickup from {location.name} work?</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        <strong>{location.name}</strong> in {location.area} is one of Bahrain's key corporate addresses, and Bahrain Transport Group regularly picks up executives and visiting business travelers there. Message us your pickup time and destination — whether that's a flight out of Bahrain International Airport, a same-day meeting across the King Fahad Causeway in Dammam or Khobar, or another business address in Bahrain — and a chauffeur will be waiting at the building entrance at your confirmed time.
                    </p>
                </section>

                <TripInfo />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Can I book a same-day round trip to Saudi Arabia?</h4>
                            <p className="text-sm text-slate-600">Yes, for nearby routes like Dammam and Khobar we can arrange a same-day return trip with your vehicle on standby — message us your schedule for a fixed quote.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">Do you handle group transport for corporate teams?</h4>
                            <p className="text-sm text-slate-600">Yes, message us with your team size and schedule and we'll arrange a multi-vehicle logistics plan with a bulk fixed rate.</p>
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
                    basePath="/bahrain-business-transfer"
                    currentSlug={location.slug}
                    currentGroup={location.area}
                    items={businessLocations.map((b) => ({ slug: b.slug, name: b.name, group: b.area }))}
                    title="Other Business Districts"
                    hubHref="/bahrain-business-transfer"
                    hubLabel="Bahrain business district transfers"
                    crossLinks={[
                        { href: '/corporate-travel', label: 'VIP Corporate Transit' },
                        { href: '/saudi-causeway', label: 'Cross-Border Trips via the Causeway' },
                    ]}
                />

            </main>

            <CTASection />
        </div>
    );
}
