import { Metadata } from 'next';
import { generateSEO, getSemanticEntityGraph } from '@/lib/seo';
import { Calendar, Repeat, UserCheck, ShieldCheck, Car } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { AIHomeEntityOverview } from '@/components/ai-home-entity-overview';
import { ChauffeurClusterLinks } from '@/components/chauffeur-cluster-links';

export const metadata: Metadata = generateSEO({
    title: 'Weekly & Monthly Chauffeur Hire in Bahrain | Driver on Retainer',
    description: 'Book a dedicated chauffeur on a weekly or monthly retainer in Bahrain. The same driver every day for your commute, school runs, and errands, at a fixed recurring rate.',
    keywords: 'weekly chauffeur bahrain, monthly chauffeur bahrain, dedicated driver bahrain, chauffeur retainer bahrain, long term driver hire bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/weekly-monthly-chauffeur-hire',
});

const plans = [
    {
        icon: Calendar,
        title: 'Weekly Retainer',
        description: 'A dedicated chauffeur for a fixed number of hours across 5-7 days, billed as one weekly rate. Popular for short-term visits, project assignments, and trial periods before committing monthly.',
    },
    {
        icon: Repeat,
        title: 'Monthly Retainer',
        description: 'The same driver, every working day, for a full calendar month at a fixed rate — typically 20-30% cheaper per day than booking daily hire separately.',
    },
];

const features = [
    { icon: UserCheck, title: 'One Consistent Driver', description: 'The same chauffeur learns your routes, preferences, and schedule, rather than a different driver each day.' },
    { icon: ShieldCheck, title: 'Backup Driver Guarantee', description: "If your regular chauffeur is sick or on leave, we send a vetted replacement so your schedule is never disrupted." },
    { icon: Car, title: 'Consistent Vehicle', description: 'Wherever possible, the same vehicle is assigned for the full retainer period, so your commute and comfort stay predictable.' },
];

export default function WeeklyMonthlyChauffeurPage() {
    const whatsappLink = `https://wa.me/97334427708?text=${encodeURIComponent('Hello Bahrain Transport Group! I am interested in a weekly or monthly chauffeur retainer. My schedule is: ')}`;

    const faqs = [
        {
            question: 'How is a monthly chauffeur retainer priced?',
            answer: 'We quote a fixed monthly rate based on your daily hours and expected mileage, agreed before the month starts — there is no per-trip billing or surprise charges once the retainer is confirmed.',
        },
        {
            question: 'Do I get the same driver every day?',
            answer: 'Yes, a dedicated chauffeur is assigned to your retainer for consistency. If they are unavailable for a day, we send a vetted backup driver so your schedule is not disrupted.',
        },
        {
            question: 'Can I switch from weekly to monthly later?',
            answer: 'Yes, many clients start on a weekly retainer to trial the service, then move to a monthly plan once they are confident in the schedule and driver fit — we simply requote the fixed monthly rate.',
        },
        {
            question: 'What is the difference between this and daily chauffeur hire?',
            answer: 'Daily or hourly hire on our Chauffeur Service page suits one-off days. A weekly or monthly retainer is for recurring use — a daily commute, school runs, or a standing business schedule — at a lower effective daily rate.',
        },
    ];

    return (
        <div className="bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(getSemanticEntityGraph('https://bahraintransportgroup.com/weekly-monthly-chauffeur-hire', faqs)) }}
            />
            <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                            Weekly & Monthly
                        </span>
                        <br />
                        <span className="text-slate-900">Chauffeur Hire</span>
                    </h1>
                    <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                        A dedicated driver on retainer for your daily commute, school runs, or standing business schedule — one consistent chauffeur, one fixed recurring rate.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            Ask About a Retainer on WhatsApp
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 mt-12 text-slate-700 leading-relaxed shadow-sm max-w-3xl mx-auto text-left">
                        <h2 className="text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                            <Car className="w-6 h-6 text-amber-600" />
                            How does a chauffeur retainer work in Bahrain?
                        </h2>
                        <p>
                            Instead of booking a new ride each day, you agree a fixed daily hour window (e.g. 8am-5pm) for a week or a full month. Bahrain Transport Group assigns one dedicated chauffeur — with a vetted backup on standby — for the entire period at one fixed rate, which typically works out cheaper per day than repeated daily hire.
                        </p>
                    </div>
                </div>
            </section>

            <AIHomeEntityOverview serviceName="Weekly & Monthly Chauffeur Hire" city="Bahrain" />

            <section className="py-20 bg-slate-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                                Choose Your Retainer
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {plans.map((plan, index) => {
                            const Icon = plan.icon;
                            return (
                                <FloatingCard key={index} delay={index * 0.1}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4 shadow-lg shadow-amber-500/50">
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2 text-slate-900">{plan.title}</h3>
                                        <p className="text-slate-600">{plan.description}</p>
                                    </div>
                                </FloatingCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                                What's Included
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <FloatingCard key={index} delay={index * 0.1}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4 shadow-lg shadow-amber-500/50">
                                            <Icon className="w-8 h-8 text-white" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2 text-slate-900">{feature.title}</h3>
                                        <p className="text-slate-600">{feature.description}</p>
                                    </div>
                                </FloatingCard>
                            );
                        })}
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

            <ChauffeurClusterLinks currentHref="/weekly-monthly-chauffeur-hire" />

            <CTASection />
        </div>
    );
}
