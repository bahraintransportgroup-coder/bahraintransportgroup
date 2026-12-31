import { HeroCta } from '@/components/hero-cta';
import { HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Briefcase, Heart, Clock, ArrowRight, Car } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { chauffeurClusters, categoryLabels, ChauffeurCategory } from '@/lib/chauffeur-clusters';

export const metadata: Metadata = generateSEO({
    title: 'Chauffeur Services in Bahrain | Corporate, Personal & Hourly Hire',
    description: 'Every way to hire a dedicated chauffeur in Bahrain — corporate and executive accounts, private and wedding drivers, and hourly, daily, weekly, or monthly hire.',
    keywords: 'chauffeur services bahrain, hire a chauffeur bahrain, corporate chauffeur, private driver bahrain, luxury chauffeur bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/chauffeur-services',
});

const categoryIcons: Record<ChauffeurCategory, typeof Briefcase> = {
    business: Briefcase,
    personal: Heart,
    duration: Clock,
};

const categoryOrder: ChauffeurCategory[] = ['business', 'personal', 'duration'];

export default function ChauffeurServicesPillarPage() {
    return (
        <div className="bg-white">
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="chauffeur-services" />
                
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-20">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-gold">
                            Chauffeur Services
                        </span>
                        <br />
                        <span className="text-white">in Bahrain</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Every way to hire a dedicated chauffeur — for a company, a family, a wedding, or just a few hours in the city. Travelling alone for business? Start with an{' '}
                        <Link href="/chauffeur-services/executive-chauffeur" className="font-semibold text-gold underline underline-offset-4">executive car with driver</Link>.
                    </p>
                    <HeroCta />
                </div>
            </section>

            {categoryOrder.map((category) => {
                const Icon = categoryIcons[category];
                const entries = chauffeurClusters.filter((c) => c.category === category);
                return (
                    <section key={category} className="py-16 border-t border-slate-200">
                        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex items-center gap-3 mb-10">
                                <div className="w-12 h-12 rounded-lg bg-gold flex items-center justify-center">
                                    <Icon className="w-6 h-6 text-ink" />
                                </div>
                                <h2 className="text-3xl text-ink font-display">{categoryLabels[category]}</h2>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                {entries.map((entry) => (
                                    <Link
                                        key={entry.slug}
                                        href={`/chauffeur-services/${entry.slug}`}
                                        className="group bg-sand hover:bg-sand border border-slate-200 hover:border-gold/40 rounded-lg p-5 transition-colors flex flex-col justify-between"
                                    >
                                        <div>
                                            <h3 className="font-bold text-ink group-hover:text-gold-dark mb-2">{entry.name}</h3>
                                            <p className="text-xs text-slate-600 leading-relaxed">{entry.tagline}</p>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-gold-dark mt-4" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                );
            })}

            <section className="py-12 bg-sand border-t border-slate-200">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Car className="w-8 h-8 text-gold-dark mx-auto mb-4" />
                    <p className="text-slate-600">
                        Not sure which one fits? Message us your need and we'll point you to the right service — or start with our{' '}
                        <Link href="/chauffeur-service" className="text-gold-dark font-semibold hover:text-gold-dark">general Chauffeur Service page</Link>.
                    </p>
                </div>
            </section>

            <CTASection />
        </div>
    );
}
