import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAirportBySlug, getAllAirportSlugs, airports } from '@/lib/airports';
import { CTASection } from '@/components/cta-section';
import { generateSEO } from '@/lib/seo';
import Link from 'next/link';
import { Plane, Shield, Navigation, MapPin, ArrowRight } from 'lucide-react';
import { GradientButton } from '@/components/gradient-button';
import { AIHomeEntityOverview } from '@/components/ai-home-entity-overview';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllAirportSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const airport = getAirportBySlug(params.slug);
    if (!airport) return {};

    return generateSEO({
        title: `${airport.name} Taxi`,
        description: `Book your premium taxi transfer to or from ${airport.name}. 24/7 service, fixed rates, and professional drivers.`,
        keywords: `taxi ${airport.name.toLowerCase()}, ${airport.name.toLowerCase()} transfer, bahrain airport taxi`,
        canonicalUrl: `https://bahraintransportgroup.com/airports/${airport.slug}`,
    });
}

export default async function AirportPage(props: Props) {
    const params = await props.params;
    const airport = getAirportBySlug(params.slug);
    if (!airport) notFound();

    return (
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <div className="pt-8">
                    <Breadcrumbs items={[{ label: 'Airports', href: '/airports' }, { label: airport.name }]} />
                </div>
                <div className="page-band mb-12">
                <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-4 text-white font-display">
                    Taxi Service: {airport.name}
                </h1>

                {airport.codes && (
                    <div className="inline-block font-bold mb-6 text-gold">
                        {airport.codes}
                    </div>
                )}

                <div className="flex items-center justify-start gap-2 text-slate-200 mb-8">
                    <MapPin className="w-5 h-5 text-gold" />
                    <span className="text-lg">{airport.location}</span>
                    <HeroCta />
                </div>
                <PagePhoto path={`airports/${params.slug}`} />

                <p className="max-w-2xl text-lg text-slate-200 mb-12 leading-relaxed">
                    {airport.description}
                </p>

                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-8 max-w-2xl mb-16 text-left">
                    <h2 className="text-2xl text-ink mb-4 border-b border-slate-200 pb-4 font-display">Transfer Information</h2>
                    <ul className="space-y-4 mb-8">
                        <li className="flex items-start gap-3 text-slate-600">
                            <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                            <span>Professional meet-and-greet service available for passenger arrivals.</span>
                        </li>
                        <li className="flex items-start gap-3 text-slate-600">
                            <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                            <span>24/7 transfer availability to any location in Bahrain.</span>
                        </li>
                        <li className="flex items-start gap-3 text-slate-600">
                            <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                            <span>Fixed-rate pricing with no hidden charges or surge fees.</span>
                        </li>
                        {airport.isPrimary && (
                            <li className="flex items-start gap-3 text-slate-600 font-medium">
                                <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                                <span>Includes real-time flight tracking mapped to your booking.</span>
                            </li>
                        )}
                    </ul>

                    <GradientButton href="/contact" variant="primary" className="w-full justify-center">
                        Book Your Ride Now
                    </GradientButton>
                </div>

                <div className="semantic-ai-answer bg-white border border-slate-200 rounded-lg p-6 mb-8 text-sm text-slate-700 leading-relaxed max-w-2xl text-left text-balance">
                    <strong className="text-ink block text-lg mb-2">How do I book a taxi to {airport.name}?</strong>
                    You can instantly book a premium taxi transfer to or from {airport.name} in Bahrain via WhatsApp or our online form. Simply provide your flight details (if applicable), and our 24/7 service will ensure a professional driver is ready for your pickup. Rates are 100% fixed with no surge pricing.
                </div>

                <AIHomeEntityOverview serviceName={`Taxi Service to ${airport.name}`} city={airport.location} />

                <div>
                    <RelatedLinks
                        basePath="/airports"
                        currentSlug={airport.slug}
                        currentGroup={airport.category}
                        items={airports.map((a) => ({ slug: a.slug, name: a.name, group: a.category }))}
                        title={`Other ${airport.category}`}
                        hubHref="/airports"
                        hubLabel="all airports & airfields"
                        crossLinks={[
                            { href: '/airport-transfer', label: 'Bahrain Airport Transfer Service' },
                            { href: '/saudi-causeway', label: 'King Fahd Causeway Taxi' },
                        ]}
                    />
                </div>
            </div>
            <CTASection />
        </div>
    );
}
