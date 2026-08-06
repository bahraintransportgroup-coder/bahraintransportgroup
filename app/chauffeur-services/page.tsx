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
            <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-20">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                            Chauffeur Services
                        </span>
                        <br />
                        <span className="text-slate-900">in Bahrain</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                        Every way to hire a dedicated chauffeur — for a company, a family, a wedding, or just a few hours in the city. Find the right one below.
                    </p>
                </div>
            </section>

            {categoryOrder.map((category) => {
                const Icon = categoryIcons[category];
                const entries = chauffeurClusters.filter((c) => c.category === category);
                return (
                    <section key={category} className="py-16 border-t border-slate-100">
                        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="flex items-center gap-3 mb-10">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h2 className="text-3xl font-bold text-slate-900">{categoryLabels[category]}</h2>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                {entries.map((entry) => (
                                    <Link
                                        key={entry.slug}
                                        href={`/chauffeur-services/${entry.slug}`}
                                        className="group bg-slate-50 hover:bg-amber-50 border border-slate-100 hover:border-amber-200 rounded-2xl p-5 transition-colors flex flex-col justify-between"
                                    >
                                        <div>
                                            <h3 className="font-bold text-slate-900 group-hover:text-amber-700 mb-2">{entry.name}</h3>
                                            <p className="text-xs text-slate-500 leading-relaxed">{entry.tagline}</p>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-amber-500 mt-4" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                );
            })}

            <section className="py-12 bg-slate-50 border-t border-slate-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Car className="w-8 h-8 text-amber-600 mx-auto mb-4" />
                    <p className="text-slate-600">
                        Not sure which one fits? Message us your need and we'll point you to the right service — or start with our{' '}
                        <Link href="/chauffeur-service" className="text-amber-600 font-semibold hover:text-amber-700">general Chauffeur Service page</Link>.
                    </p>
                </div>
            </section>

            <CTASection />
        </div>
    );
}
