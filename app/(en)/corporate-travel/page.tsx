import { HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import Link from 'next/link';
import { Building2, Briefcase, UserCheck, Shield, Clock, MessageCircle, Star } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { AIHomeEntityOverview } from '@/components/ai-home-entity-overview';
import { RelatedGuides } from '@/components/related-guides';
import { ChauffeurClusterLinks } from '@/components/chauffeur-cluster-links';

export const metadata: Metadata = generateSEO({
    title: 'Corporate & VIP Chauffeur Bahrain | Executive Business Travel',
    description: 'Premium corporate transportation and VIP chauffeur services in Bahrain. Professional drivers, luxury fleet, and dedicated account management for businesses and diplomatic missions.',
    keywords: 'corporate taxi bahrain, executive chauffeur manama, vip transport bahrain, business travel bahrain, diplomatic transport',
    canonicalUrl: 'https://bahraintransportgroup.com/corporate-travel',
});

const features = [
    {
        icon: Briefcase,
        title: 'Business-Class Cabin',
        description: 'Impeccably maintained luxury sedans and SUVs including Mercedes-Benz and BMW, providing a quiet environment for work or relaxation.',
    },
    {
        icon: UserCheck,
        title: 'Professional Chauffeurs',
        description: 'English and Arabic-speaking chauffeurs, professionally dressed and trained in executive etiquette and discretion.',
    },
    {
        icon: Clock,
        title: 'Reliable Punctuality',
        description: 'On-time arrival guaranteed for board meetings, airport arrivals, and corporate roadshows across the Kingdom.',
    },
    {
        icon: Shield,
        title: 'VIP Security',
        description: 'Priority handling and specialized logistical support for diplomatic missions and high-profile executives.',
    },
];

export default function CorporateTravelPage() {
    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent('Hello Bahrain Transport Group! I would like to discuss corporate transportation services for my company.')}`;

    return (
        <div className="bg-white">
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="corporate-travel" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-white">
                            Corporate & VIP
                        </span>
                        <br />
                        <span className="text-gold">Travel Solutions</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        Bahrain Transport Group is the preferred logistical partner for corporate executives, diplomatic missions, and luxury travelers in Bahrain. We offer bespoke chauffeur-driven solutions that reflect your organization's professional standards.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="primary" external>
                            Open Corporate Account
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-ink-light border border-ink-line rounded-lg p-6 mt-12 text-slate-300 leading-relaxed max-w-3xl text-left">
                        <h2 className="text-xl text-white mb-3 flex items-center gap-2 font-display">
                            <Building2 className="w-6 h-6 text-gold" />
                            Why choose us for corporate transport?
                        </h2>
                        <p>
                            We provide <strong>dedicated account managers</strong>, consolidated invoicing, and a 24/7 priority dispatch line for our corporate partners. Our fleet consists strictly of <strong>late-model executive vehicles</strong>, ensuring your clients and executives travel in absolute comfort. We cover all major business hubs including the <strong>Bahrain Financial Harbour</strong>, <strong>Seef District</strong>, and <strong>Bahrain International Investment Park (BIIP)</strong>.
                        </p>
                    </div>
                </div>
            </section>

            <AIHomeEntityOverview serviceName="Corporate Chauffeur Service" city="Manama & Seef" />

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-ink">
                                Executive Mobility Standards
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <FloatingCard key={index} delay={index * 0.1}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-full bg-sand flex items-center justify-center mb-4 border border-slate-200 group-hover:bg-ink-light transition-all duration-300">
                                            <Icon className="w-8 h-8 text-ink group-hover:text-gold-dark" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2 text-ink">{feature.title}</h3>
                                        <p className="text-slate-600 text-sm">{feature.description}</p>
                                    </div>
                                </FloatingCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-sand">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl mb-6 font-display">Our Fleet for Business</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto mb-10">
                            Select from our premium vehicle categories tailored for business requirements.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {['VIP Black Car', 'Business SUV', 'Luxury Van'].map((v, i) => (
                            <div key={i} className="bg-white p-6 rounded-lg border border-slate-200 text-center">
                                <h3 className="font-bold text-ink mb-2">{v}</h3>
                                <p className="text-sm text-slate-600 mb-4">Mercedes/BMW equivalent</p>
                                <Link href="/fleet" className="text-gold-dark text-sm font-semibold hover:underline">View Details</Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pb-20 bg-sand">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-slate-600">
                        Picking up from a specific office? See fixed-rate transfers for
                        {' '}<Link href="/bahrain-business-transfer" className="text-gold-dark font-semibold hover:text-gold-dark">every major Bahrain business district</Link>.
                    </p>
                </div>
            </section>

            <ChauffeurClusterLinks currentHref="/corporate-travel" />

            <RelatedGuides
                title="Business Travel Guides"
                guides={[
                    { href: '/blog/top-5-best-taxi-companies-bahrain', label: 'Best Taxi Companies 2026' },
                    { href: '/blog/uber-vs-careem-vs-btg-bahrain', label: 'Uber vs Careem vs BTG' },
                    { href: '/blog/bahrain-to-riyadh-flight-vs-taxi', label: 'Flight vs Taxi to Riyadh' },
                ]}
            />

            <CTASection />
        </div>
    );
}
