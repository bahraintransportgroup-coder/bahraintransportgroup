import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateSEO, getSemanticEntityGraph } from '@/lib/seo';
import { getFleetVehicleBySlug, getAllFleetVehicleSlugs, fleetVehicles } from '@/lib/fleet';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { Users, Briefcase, CheckCircle, Clock, Shield, DollarSign, Phone, MessageCircle, Car } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllFleetVehicleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const vehicle = getFleetVehicleBySlug(params.slug);
    if (!vehicle) return {};

    return generateSEO({
        title: `${vehicle.name} Taxi Bahrain | ${vehicle.category} ${vehicle.passengers}-Seater Hire`,
        description: `Book a ${vehicle.model} in Bahrain. ${vehicle.tagline}. Fixed-rate, 24/7 dispatch, professional drivers.`,
        keywords: `${vehicle.name.toLowerCase()} bahrain, ${vehicle.name.toLowerCase()} taxi, hire ${vehicle.name.toLowerCase()} bahrain, ${vehicle.category.toLowerCase()} car bahrain`,
        canonicalUrl: `https://bahraintransportgroup.com/fleet/${vehicle.slug}`,
    });
}

export default async function FleetVehiclePage(props: Props) {
    const params = await props.params;
    const vehicle = getFleetVehicleBySlug(params.slug);
    if (!vehicle) notFound();

    const siblingItems = fleetVehicles.map((v) => ({ slug: v.slug, name: v.name, group: v.category }));

    const whatsappLink = `https://wa.me/97334427708?text=${encodeURIComponent(`I want to book the ${vehicle.name} (${vehicle.model}). Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(getSemanticEntityGraph(`https://bahraintransportgroup.com/fleet/${vehicle.slug}`, vehicle.faqs)) }}
            />
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Fleet', href: '/fleet' }, { label: vehicle.name }]} />

                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Car className="w-8 h-8 text-amber-700" />
                    </div>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                        {vehicle.category} • {vehicle.passengers} Passengers
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        {vehicle.name} <span className="text-amber-600">Taxi Bahrain</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        {vehicle.tagline}
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                        <h2 className="text-2xl font-bold mb-6">Vehicle Details</h2>
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="flex items-center gap-2">
                                <Users className="w-5 h-5 text-amber-600" />
                                <div>
                                    <p className="text-xs text-slate-500">Passengers</p>
                                    <p className="text-slate-900 font-semibold">{vehicle.passengers}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Briefcase className="w-5 h-5 text-amber-600" />
                                <div>
                                    <p className="text-xs text-slate-500">Luggage</p>
                                    <p className="text-slate-900 font-semibold">{vehicle.luggage}</p>
                                </div>
                            </div>
                        </div>
                        <ul className="space-y-3">
                            {vehicle.features.map((f, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                                    <span className="text-sm text-slate-600">{f}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl">
                            <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                Message us your pickup point and time for an instant fixed quote in the {vehicle.name}.
                            </p>
                            <div className="flex flex-col gap-3">
                                <GradientButton href="tel:+97334427708" variant="primary" className="w-full justify-center" external>
                                    <Phone className="w-5 h-5 mr-2" />
                                    Call: +973 3442 7708
                                </GradientButton>
                                <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                    <MessageCircle className="w-5 h-5 mr-2" />
                                    WhatsApp: +973 3442 7708
                                </GradientButton>
                            </div>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-8">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">About the {vehicle.name}</h2>
                    <p className="text-lg leading-relaxed text-slate-700">{vehicle.intro}</p>
                </section>

                <section className="mb-12">
                    <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
                        <h3 className="font-bold text-slate-900 mb-2">Best For</h3>
                        <p className="text-sm text-slate-700">{vehicle.bestFor}</p>
                    </div>
                </section>

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {vehicle.faqs.map((faq, i) => (
                            <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-2">{faq.question}</h4>
                                <p className="text-sm text-slate-600">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="text-center text-sm text-slate-400">
                    <div className="inline-flex items-center gap-2 uppercase tracking-widest font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                </div>

                <RelatedLinks
                    basePath="/fleet"
                    currentSlug={vehicle.slug}
                    currentGroup={vehicle.category}
                    items={siblingItems}
                    title={`Other ${vehicle.category} Vehicles`}
                    hubHref="/fleet"
                    hubLabel="our full fleet"
                    crossLinks={[
                        { href: '/chauffeur-service', label: 'Chauffeur Service' },
                        { href: '/airport-transfer', label: 'Airport Transfer' },
                    ]}
                />
            </main>

            <CTASection />
        </div>
    );
}
