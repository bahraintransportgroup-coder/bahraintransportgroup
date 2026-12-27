import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getSchoolBySlug, getAllSchoolSlugs, bahrainSchools } from '@/lib/schools';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { Shield, Clock, DollarSign, MessageCircle, GraduationCap, Phone, MapPin } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllSchoolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const school = getSchoolBySlug(params.slug);
    if (!school) return {};

    const label = school.type === 'International School' ? 'School Taxi' : `${school.type} Taxi`;

    return generateSEO({
        title: `${school.name} Taxi Transfer | ${label} Bahrain`,
        description: `Fixed-rate, vetted-driver taxi transfers for ${school.name} in ${school.area}, Bahrain. Daily commute, fixed monthly rate, and real-time pickup updates.`,
        keywords: `${school.name.toLowerCase()} taxi, ${school.name.toLowerCase()} transport, taxi to ${school.name.toLowerCase()}, ${school.area.toLowerCase()} school taxi bahrain`,
        canonicalUrl: `https://bahraintransportgroup.com/school-transfer/${school.slug}`,
    });
}

export default async function SchoolTransferPage(props: Props) {
    const params = await props.params;
    const school = getSchoolBySlug(params.slug);
    if (!school) notFound();

    const isUni = school.type !== 'International School';

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(
        `Hello Bahrain Transport Group! I am interested in a taxi transfer for ${school.name} (${school.area}, Bahrain). Can I get a fixed quote?`
    )}`;

    const features = [
        {
            icon: Shield,
            title: 'Vetted School-Run Drivers',
            description: `Every chauffeur assigned to the ${school.name} route is background-checked and experienced with ${isUni ? 'student commutes' : 'daily school runs'} across Bahrain.`,
        },
        {
            icon: DollarSign,
            title: 'Fixed Monthly Rate Option',
            description: `Book a fixed daily, weekly, or monthly package for the ${school.name} run — no surge pricing, no per-trip guesswork.`,
        },
        {
            icon: Clock,
            title: 'Punctual Pickup & Drop-off',
            description: `Drivers arrive early and track ${school.area} traffic patterns to keep pickup times consistent, even during peak hours.`,
        },
        {
            icon: MessageCircle,
            title: isUni ? 'Real-Time Commute Updates' : 'Real-Time Parent Updates',
            description: isUni
                ? `Instant WhatsApp confirmation when the student is picked up and dropped off at ${school.name}.`
                : `Instant WhatsApp updates sent to parents on pickup and safe arrival at ${school.name} or home.`,
        },
    ];

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Schools & Universities', href: '/school-transfer' }, { label: school.name }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <GraduationCap className="w-8 h-8 text-amber-700" />
                    </div>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                        {school.type} • {school.area}, Bahrain
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        {school.name} <span className="text-amber-600">Taxi Transfer</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        {school.description}
                    </p>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div key={index} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <div className="w-12 h-12 rounded-xl bg-white border border-amber-100 flex items-center justify-center mb-4 shadow-sm">
                                    <Icon className="w-6 h-6 text-amber-600" />
                                </div>
                                <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
                                <p className="text-sm text-slate-600">{feature.description}</p>
                            </div>
                        );
                    })}
                </div>

                <div className="bg-slate-900 text-white p-8 md:p-10 rounded-3xl mb-12">
                    <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                        <MapPin className="w-4 h-4" /> {school.area}, Bahrain
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Book the {school.name} Run</h3>
                    <p className="text-slate-400 mb-8 text-sm leading-relaxed max-w-2xl">
                        Message us with your pickup point and preferred timing for a fixed quote — no obligation, no surge pricing.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <GradientButton href="tel:+97335319157" variant="primary" external>
                            <Phone className="w-5 h-5 mr-2" />
                            Call: +973 3531 9157
                        </GradientButton>
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            <MessageCircle className="w-5 h-5 mr-2" />
                            WhatsApp: +973 3531 9157
                        </GradientButton>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">
                        How does pickup from {school.name} work?
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        {school.pickupParagraph}
                    </p>
                </section>

                <TripInfo />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        {school.faqs.map((faq, index) => (
                            <div key={index} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-2">{faq.question}</h4>
                                <p className="text-sm text-slate-600">{faq.answer}</p>
                            </div>
                        ))}
                    </FaqGrid>
                </section>

                <div className="text-center text-sm text-slate-400">
                    <div className="inline-flex items-center gap-2 uppercase tracking-widest font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Vetted Drivers
                    </div>
                </div>

                <RelatedLinks
                    basePath="/school-transfer"
                    currentSlug={school.slug}
                    currentGroup={school.area}
                    items={bahrainSchools.map((s) => ({ slug: s.slug, name: s.name, group: s.area }))}
                    title={`Other Schools in ${school.area}`}
                    hubHref="/school-transfer"
                    hubLabel="Bahrain school & university transfers"
                    crossLinks={[{ href: '/student-transport', label: 'Student Transport' }]}
                />
            </main>

            <CTASection />
        </div>
    );
}
