import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO, getSemanticEntityGraph } from '@/lib/seo';
import { UserCheck, Shield, Heart, Users, Car } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { AIHomeEntityOverview } from '@/components/ai-home-entity-overview';
import { ChauffeurClusterLinks } from '@/components/chauffeur-cluster-links';

export const metadata: Metadata = generateSEO({
    title: 'Private Driver in Bahrain | Your Own Dedicated Chauffeur',
    description: "What a private driver in Bahrain actually gets you versus a taxi or ride-hailing app, who typically hires one, and how to book — for a single day or on an ongoing basis.",
    keywords: 'private driver bahrain, personal driver bahrain, own driver bahrain, hire a private driver manama, dedicated driver bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/private-driver-bahrain',
});

const whoHiresOne = [
    { icon: Users, title: 'Families & Seniors', description: 'A trusted, familiar driver for school runs, elderly parents, or family members who prefer not to navigate ride-hailing apps.' },
    { icon: UserCheck, title: 'Executives & Frequent Travelers', description: 'Someone who values a consistent, discreet driver over waiting on whichever car an app assigns next.' },
    { icon: Heart, title: 'New Residents & Expats', description: "Newcomers to Bahrain who want a driver who already knows the roads, shortcuts, and local etiquette." },
];

export default function PrivateDriverPage() {
    const whatsappLink = `https://wa.me/97334427708?text=${encodeURIComponent('Hello Bahrain Transport Group! I am looking for a private driver in Bahrain. My needs are: ')}`;

    const faqs = [
        {
            question: 'What does "private driver" actually mean, versus a taxi?',
            answer: "A private driver is assigned exclusively to you — one chauffeur, one vehicle — for as long as you book them, rather than a single point-to-point trip with whichever driver a taxi or app assigns. They wait between stops and work to your schedule.",
        },
        {
            question: 'Can I hire a private driver for just one day, or does it have to be ongoing?',
            answer: 'Both are available. For a single day or a few hours, see our Hourly & Daily Chauffeur Hire. If you want the same driver on a recurring basis, our Weekly & Monthly Chauffeur Hire is the better fit and works out cheaper per day.',
        },
        {
            question: 'Is a private driver more expensive than a taxi?',
            answer: "Per trip, yes — you're paying for a dedicated driver and waiting time, not just a single ride. For anyone making multiple stops in a day or booking regularly, it often works out comparable or cheaper than repeated taxi or app fares plus their surge pricing.",
        },
        {
            question: 'Do private drivers here speak English?',
            answer: 'Yes, all our chauffeurs are English and Arabic-speaking, trained in professional etiquette for business, family, and diplomatic clients alike.',
        },
    ];

    return (
        <div className="bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(getSemanticEntityGraph('https://bahraintransportgroup.com/private-driver-bahrain', faqs)) }}
            />
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                            Private Driver
                        </span>
                        <br />
                        <span className="text-slate-900">in Bahrain</span>
                    </h1>
                    <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                        Your own dedicated driver and vehicle — not a rotating pool of app drivers. Available for a single day or on an ongoing basis.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            Ask About a Private Driver
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 mt-12 text-slate-700 leading-relaxed shadow-sm max-w-3xl mx-auto text-left">
                        <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <Car className="w-6 h-6 text-amber-600" />
                            How is a private driver different from a taxi or ride-hailing app?
                        </h2>
                        <p>
                            A taxi or app gives you whichever nearby driver is available for one trip. A private driver is assigned exclusively to you for your booking window, waits between stops, and gets to know your regular routes and preferences — whether you need them for a single afternoon or every working day.
                        </p>
                    </div>
                </div>
            </section>

            <AIHomeEntityOverview serviceName="Private Driver Service" city="Bahrain" />

            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                                Who Hires a Private Driver?
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {whoHiresOne.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <FloatingCard key={index} delay={index * 0.1}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4 shadow-lg shadow-amber-500/50">
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2 text-slate-900">{item.title}</h3>
                                        <p className="text-slate-600">{item.description}</p>
                                    </div>
                                </FloatingCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                                Find the Right Booking
                            </span>
                        </h2>
                        <p className="text-slate-600">Private driver needs vary — here's where to book depending on how often you need one.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Link href="/chauffeur-service" className="group p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-amber-50 hover:border-amber-200 transition-all">
                            <Shield className="w-6 h-6 text-amber-600 mb-3" />
                            <h3 className="font-bold text-slate-900 mb-1 group-hover:text-amber-700">Just for a day or two?</h3>
                            <p className="text-sm text-slate-600">Hourly & Daily Chauffeur Hire</p>
                        </Link>
                        <Link href="/weekly-monthly-chauffeur-hire" className="group p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-amber-50 hover:border-amber-200 transition-all">
                            <UserCheck className="w-6 h-6 text-amber-600 mb-3" />
                            <h3 className="font-bold text-slate-900 mb-1 group-hover:text-amber-700">Need one every day?</h3>
                            <p className="text-sm text-slate-600">Weekly & Monthly Chauffeur Hire</p>
                        </Link>
                        <Link href="/corporate-travel" className="group p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:bg-amber-50 hover:border-amber-200 transition-all">
                            <Users className="w-6 h-6 text-amber-600 mb-3" />
                            <h3 className="font-bold text-slate-900 mb-1 group-hover:text-amber-700">Booking for a company?</h3>
                            <p className="text-sm text-slate-600">Corporate & Executive Chauffeur</p>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                                Frequently Asked Questions
                            </span>
                        </h2>
                    </div>

                    <div className="space-y-6">
                        {faqs.map((faq, i) => (
                            <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{faq.question}</h3>
                                <p className="text-slate-700">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <ChauffeurClusterLinks currentHref="/private-driver-bahrain" />

            <CTASection />
        </div>
    );
}
