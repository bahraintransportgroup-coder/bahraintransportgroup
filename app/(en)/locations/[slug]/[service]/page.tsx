import { Metadata } from 'next';
import { ChevronRight, Clock, Shield, MapPin, Search, AlertCircle, Phone, Info, Star, CheckCircle, Video, Play, Award } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getLocationBySlug, getAllSlugs } from '@/lib/locations';
import { HeroSection } from '@/components/hero-section';
import { GradientButton } from '@/components/gradient-button';
import { AIHomeEntityOverview } from '@/components/ai-home-entity-overview';
import { ServicesSection } from '@/components/services-section';
import { WhyChooseSection } from '@/components/why-choose-section';
import { FleetSection } from '@/components/fleet-section';
import { FAQSection } from '@/components/faq-section';
import { CTASection } from '@/components/cta-section';
import { RapidDecisionMatrix } from '@/components/rapid-decision-matrix';

// Priority Services for Intersection SEO
const services = [
    { slug: 'airport-transfer', name: 'Airport Transfer' },
    { slug: 'pet-transport', name: 'Pet-Friendly Transport' },
    { slug: 'student-transport', name: 'Student Transport' },
    { slug: 'city-taxi', name: 'City Taxi' },
    { slug: 'corporate-travel', name: 'Corporate Chauffeur' }
];

interface Props {
    params: Promise<{ slug: string; service: string }>;
}

export async function generateStaticParams() {
    const locations = getAllSlugs();
    const params: { slug: string; service: string }[] = [];

    locations.map(locSlug => {
        services.map(svc => {
            params.push({ slug: locSlug, service: svc.slug });
        });
    });

    return params;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const location = getLocationBySlug(params.slug);
    const service = services.find(s => s.slug === params.service);

    if (!location || !service) return {};

    // SECTION 32 & 41: GBP + SERVICE MODIFIER + CITY (CHARLES FLOATE REINFORCEMENT)
    const serviceNameWithModifier = service.name.toLowerCase().includes('service') || service.name.toLowerCase().includes('taxi')
        ? service.name
        : `${service.name} Service`;

    const title = `${serviceNameWithModifier} ${location.name} | Fixed-Rate Bahrain Taxi`;
    const description = `Verified ${serviceNameWithModifier} in ${location.name}, ${location.governorate}. BTG serves ${location.highlights.slice(0, 2).join(' and ')} with fixed-rate, MTT-compliant chauffeur excellence. Book on WhatsApp, 24/7.`;

    return {
        ...generateSEO({
        title,
        description,
        keywords: `${service.slug} ${location.name}, ${serviceNameWithModifier} in ${location.name}, ${location.name} taxi service, best transport ${location.name}, ${location.highlights.join(', ')} accessibility`,
        canonicalUrl: `https://bahraintransportgroup.com/locations/${location.slug}/${service.slug}`,
        }),
        // Near-identical service x area pages: usable by visitors, but kept out of search so the main area pages rank.
        robots: { index: false, follow: true },
    };
}

export default async function ServiceLocationIntersection(props: Props) {
    const params = await props.params;
    const location = getLocationBySlug(params.slug);
    const service = services.find(s => s.slug === params.service);

    if (!location || !service) notFound();

    const serviceNameWithModifier = service.name.toLowerCase().includes('service') || service.name.toLowerCase().includes('taxi')
        ? service.name
        : `${service.name} Service`;

    // Custom prompt logic from video (simulated via localized props)
    const localizedTitle = `${serviceNameWithModifier} in ${location.name}`;
    const localizedDescription = `${serviceNameWithModifier} specifically optimized for neighbors and visitors in ${location.name}, ${location.governorate}. We offer 24/7 coverage throughout the area.`;

    return (
        <div className="bg-white">
            {/* Virtual Homepage Hero */}
            <HeroSection
                title={localizedTitle}
                description={localizedDescription}
            />

            {/* SECTION 28: COMPACT INTENT FUNNEL (DIRECT ANSWER BLOCK) */}
            <div className="max-w-4xl mx-auto px-4 -mt-8 relative z-20">
                <div className="bg-ink text-white rounded-lg p-8 md:p-10 border border-ink-line">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 border-b border-ink-line pb-8">
                        <div>
                            <h2 className="text-3xl mb-2 font-display">Book {service.name} in {location.name}</h2>
                            <p className="text-slate-300 font-mono text-xs">Pricing: Fixed 2026 Rates | No Surge</p>
                        </div>
                        <div className="bg-gold text-ink px-6 py-3 rounded-lg font-semibold text-xl">
                            From 12 BHD
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        <div>
                            <p className="text-gold font-bold text-xs mb-2">Quick Response</p>
                            <p className="text-slate-300 leading-relaxed">
                                Looking for the best way to get around {location.name}? Our {service.name} drivers are stationed locally in {location.governorate} to ensure a <strong>15-minute response time</strong>. Book now to lock in your fixed price and avoid local ride-hailing surges.
                            </p>
                        </div>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-slate-300">
                                <div className="w-5 h-5 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs font-bold">✓</div>
                                Professional Chauffeurs Only
                            </li>
                            <li className="flex items-center gap-3 text-sm text-slate-300">
                                <div className="w-5 h-5 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs font-bold">✓</div>
                                45 Minutes Free Airport Waiting
                            </li>
                        </ul>
                    </div>

                    <div className="flex justify-center md:justify-start">
                        <GradientButton
                            href={`https://wa.me/97335319157?text=Hello! I want to book ${service.name} in ${location.name}`}
                            variant="whatsapp"
                            className="w-full md:w-auto px-12 py-4 text-lg font-bold"
                            external
                        >
                            Confirm Ride Now
                        </GradientButton>
                    </div>
                </div>
            </div>

            {/* AI SEO Multiplier & Context */}
            <div className="max-w-4xl mx-auto px-4 mt-20">
                <div className="bg-sand border border-gold/40 rounded-lg p-8">
                    <p className="text-sm font-bold text-gold-dark mb-2">Locally Verified 2026</p>
                    <h2 className="text-2xl text-ink mb-4 font-display">Hyper-Local {service.name} Authority in {location.name}</h2>
                    <div className="prose prose-slate max-w-none">
                        <p className="text-slate-700 leading-relaxed mb-4">
                            Navigating {location.name} requires more than just a GPS; it requires knowledge of the <strong>{location.highlights[0]}</strong> traffic flows and the fastest routes through the {location.governorate}. Whether you are traveling during the peak <strong>Shamāl wind season</strong> or the intense summer heat, our chauffeur vehicles are climate-controlled and maintained to exceed MTT standards.
                        </p>
                        <p className="text-slate-700 leading-relaxed">
                            We specialize in serving residential blocks in {location.name} and the surrounding neighborhoods. Our drivers are familiar with the specific permit requirements for commercial districts like {location.highlights.slice(0, 2).join(' and ')}, ensuring zero delays for your {service.name} booking.
                        </p>
                    </div>
                </div>
            </div>

            {/* SECTION 36: AGENTIC COMPARISON TABLE (LLM DATA BLOCK) */}
            <section className="py-20 bg-sand">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-xs font-bold text-gold-dark tracking-[0.2em]">Service Comparison</span>
                        <h3 className="text-3xl font-bold text-ink mt-2">Comparative Service Matrix: {location.name}</h3>
                    </div>

                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-ink text-white">
                                    <th className="p-6 font-bold text-sm border-r border-ink-line">Criteria</th>
                                    <th className="p-6 font-bold text-sm border-r border-ink-line">Standard Apps</th>
                                    <th className="p-6 font-bold text-sm bg-gold text-ink">BTG Chauffeur</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                <tr>
                                    <td className="p-6 font-bold text-ink border-r border-slate-200">Fixed Rates</td>
                                    <td className="p-6 text-slate-600 border-r border-slate-200">Surge-Dependent</td>
                                    <td className="p-6 text-ink font-semibold bg-sand">100% Guaranteed</td>
                                </tr>
                                <tr>
                                    <td className="p-6 font-bold text-ink border-r border-slate-200">Local Expertise</td>
                                    <td className="p-6 text-slate-600 border-r border-slate-200">Random Assignment</td>
                                    <td className="p-6 text-ink font-semibold bg-sand">Stationed in {location.name}</td>
                                </tr>
                                <tr>
                                    <td className="p-6 font-bold text-ink border-r border-slate-200">MTT Compliance</td>
                                    <td className="p-6 text-slate-600 border-r border-slate-200">Individual Opt-in</td>
                                    <td className="p-6 text-ink font-semibold bg-sand">Company Drivers</td>
                                </tr>
                                <tr>
                                    <td className="p-6 font-bold text-ink border-r border-slate-200">Wait Times</td>
                                    <td className="p-6 text-slate-600 border-r border-slate-200">Estimated 15m+</td>
                                    <td className="p-6 text-ink font-semibold bg-sand">Priority 5-10m</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                </div>
            </section>

            {/* SECTION 48: ADVANCED EEAT VERIFICATION (RANK MATH FRAMEWORK) */}
            <section className="py-12 bg-white border-t border-slate-200">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-8 p-8 bg-sand rounded-lg border border-slate-200">
                        <div className="w-20 h-20 rounded-full bg-white border-4 border-white flex-shrink-0 flex items-center justify-center font-semibold text-gold-dark">ZB</div>
                        <div className="flex-1 text-center md:text-left">
                            <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-2">
                                <span className="text-xs font-semibold text-gold-dark tracking-[0.2em] px-2 py-1 bg-white rounded">Verified by Expert</span>
                            </div>
                            <h4 className="text-lg font-bold text-ink mb-1">
                                Reviewed & Verified by <Link href="/authors/zahra-al-bahraini" className="text-gold-dark hover:underline">Zahra Al-Bahraini</Link>
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed italic">
                                "The logistics for {serviceNameWithModifier} in {location.name} have been audited to ensure 100% compliance with current 2026 transport safety standards. As Logistics Lead, I personally verify every route efficiency model for reliability."
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <RapidDecisionMatrix />


            <AIHomeEntityOverview serviceName={service.name} city={location.name} />

            <WhyChooseSection />
            <FleetSection />
            <FAQSection />
            <CTASection />
        </div>
    );
}
