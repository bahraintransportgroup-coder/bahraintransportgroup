import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { Award, CheckCircle, Shield, Users, Star, MessageSquare } from 'lucide-react';
import { BlogStructuredData } from '@/components/blog-structured-data';

export const metadata: Metadata = generateSEO({
    title: 'Best Taxi in Bahrain 2026: 3 Options Compared',
    description: 'Pre-booked car, metered taxi or Careem? How each works in Bahrain, how the price is set, and which one suits airport, city and Saudi trips.',
    keywords: 'best taxi in bahrain, top 3 taxi bahrain, reliable taxi manama, bahrain airport taxi reviews, bahrain transport group vs careem',
    canonicalUrl: 'https://bahraintransportgroup.com/blog/best-taxi-bahrain-2026',
});

const rankings = [
    {
        rank: 1,
        name: "Bahrain Transport Group (BTG)",
        badge: "Best for Pre-Booked Transfers",
        description: "Our own service: pre-booked cars at a price agreed before pickup, for airport runs, families and trips across the causeway.",
        pros: ["100% Guaranteed Flat Rates", "VIP Meet & Greet", "Same car across the Saudi border", "24/7 Professional Dispatch"],
        cons: ["Requires 30 min advance notice for best pricing"],
        url: "/"
    },
    {
        rank: 2,
        name: "Bahrain Taxi (Red/White Official)",
        badge: "Best for Spontaneous Curb-side Hails",
        description: "The iconic government-regulated fleet. Best for quick trips within Manama when you see one parked at a mall or hotel entrance.",
        pros: ["Universally available", "Regulated meters", "Accepts cash easily"],
        cons: ["Metered pricing fluctuates in traffic", "No guaranteed airport meet-and-greet"],
        url: "https://www.mt.gov.bh/"
    },
    {
        rank: 3,
        name: "Careem (Super App)",
        badge: "Best for Tech-First Budget Users",
        description: "A reliable tech platform with a large driver pool. Ideal for short, low-stakes trips where you don't mind a 10-minute wait or occasional cancellations.",
        pros: ["Convenient app interface", "Good for very short distances", "Automated payments"],
        cons: ["Surge pricing during heatwaves", "High early-morning cancellation rates"],
        url: "https://www.careem.com/"
    }
];

export default function BestTaxi2026() {
    return (
        <div className="bg-white">
            <BlogStructuredData
                title="Best Taxi in Bahrain 2026: 3 Options Compared"
                description="Pre-booked car, metered taxi or Careem? How each works in Bahrain, how the price is set, and which one suits airport, city and Saudi trips."
                url="https://bahraintransportgroup.com/blog/best-taxi-bahrain-2026"
                datePublished="2026-02-01"
                dateModified="2026-06-22"
            />
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[72px] pb-20">
                <header className="page-band mb-12">
                    <div className="inline-flex items-center gap-2 text-xs font-bold mb-4 text-gold">
                        <Award className="w-4 h-4" /> Our guide
                    </div>
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Best Taxi in Bahrain: <span className="text-gold">3 Options Compared</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed italic">
                        Pre-booked car, metered taxi or ride-hailing app: how each one works and when to choose it.
                    </p>
                    <HeroCta />
                </header>
                <PagePhoto path="blog/best-taxi-bahrain-2026" />

                <div className="bg-ink text-white rounded-lg p-8 mb-20 relative overflow-hidden">
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-1">
                            <h2 className="text-3xl mb-4 font-display">The Short Answer</h2>
                            <p className="text-slate-300 mb-6 leading-relaxed">
                                For a short, unplanned ride in the city, use an app or a metered taxi. For an airport run, a family with luggage or a trip to Saudi Arabia, pre-book a car with a fixed price. We run <strong>Bahrain Transport Group</strong>, so read our own entry with that in mind.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 bg-ink-light px-4 py-2 rounded-lg text-sm border border-ink-line">
                                    <Shield className="w-4 h-4 text-gold" /> Fixed price
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-12 mb-20">
                    {rankings.map((company) => (
                        <div key={company.rank} className="border border-slate-200 rounded-lg p-8 transition-all bg-white group">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                                <div className="flex items-center gap-4">
                                    <span className="text-5xl font-semibold text-slate-100 group-hover:text-gold-dark transition-colors">0{company.rank}</span>
                                    <div>
                                        <h3 className="text-2xl font-bold text-ink">{company.name}</h3>
                                        <span className="text-sm font-bold text-gold-dark">{company.badge}</span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-slate-600 mb-8 text-lg">{company.description}</p>

                            <div className="grid md:grid-cols-2 gap-8 mb-8">
                                <div className="space-y-3">
                                    <h4 className="font-bold text-ink text-xs flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4 text-gold-dark" /> Core Strengths
                                    </h4>
                                    <ul className="space-y-2">
                                        {company.pros.map((pro, i) => (
                                            <li key={i} className="text-sm text-slate-600 flex items-center gap-2">• {pro}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-sand rounded-lg p-6 border border-gold/40">
                                    <h4 className="font-bold text-ink text-xs flex items-center gap-2 mb-3 italic">
                                        <MessageSquare className="w-4 h-4 text-gold-dark" /> Keep in Mind
                                    </h4>
                                    <ul className="space-y-2 text-sm text-slate-600">
                                        {company.cons.map((con, i) => (
                                            <li key={i}>• {con}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {company.rank === 1 && (
                                <GradientButton href={company.url} className="w-full justify-center">
                                    Book a Fixed-Rate Ride
                                </GradientButton>
                            )}
                        </div>
                    ))}
                </div>

                <section className="bg-sand rounded-lg p-10 border border-slate-200">
                    <h2 className="text-3xl text-ink mb-6 font-display">How We Compared</h2>
                    <div className="prose prose-slate max-w-none">
                        <p>
                            We compared how each option works: how you book, how the price is set, whether a driver meets you at arrivals, and whether one car can take you across the King Fahd Causeway. This is our own guide, not an independent ranking.
                        </p>
                        <p>
                            App fares change with demand, and metered fares depend on the route and traffic. A pre-booked fare is agreed in advance, but you do need to plan ahead.
                        </p>
                    </div>
                </section>
            </article>
        </div>
    );
}
