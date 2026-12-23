import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO, getSemanticEntityGraph } from '@/lib/seo';
import { getClusterBySlug, getAllClusterSlugs, getClustersByCategory, categoryLabels } from '@/lib/chauffeur-clusters';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { CheckCircle, Clock, Shield, DollarSign, Phone, MessageCircle } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllClusterSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const entry = getClusterBySlug(params.slug);
    if (!entry) return {};

    return generateSEO({
        title: `${entry.name} in Bahrain | ${entry.tagline}`,
        description: entry.intro.slice(0, 155),
        keywords: `${entry.name.toLowerCase()} bahrain, ${entry.name.toLowerCase()} manama, hire ${entry.name.toLowerCase()}`,
        canonicalUrl: `https://bahraintransportgroup.com/chauffeur-services/${entry.slug}`,
    });
}

export default async function ChauffeurClusterPage(props: Props) {
    const params = await props.params;
    const entry = getClusterBySlug(params.slug);
    if (!entry) notFound();

    const siblingItems = getClustersByCategory(entry.category).map((c) => ({ slug: c.slug, name: c.name, group: entry.category }));

    const whatsappLink = `https://wa.me/97334427708?text=${encodeURIComponent(`I want to book a ${entry.name.toLowerCase()} in Bahrain. Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(getSemanticEntityGraph(`https://bahraintransportgroup.com/chauffeur-services/${entry.slug}`, entry.faqs.map((f) => ({ question: f.question, answer: f.answer })))) }}
            />
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Chauffeur Services', href: '/chauffeur-services' }, { label: categoryLabels[entry.category], href: '/chauffeur-services' }, { label: entry.name }]} />

                <header className="mb-12 text-center">
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                        {categoryLabels[entry.category]}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        {entry.name} <span className="text-amber-600">Bahrain</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        {entry.tagline}
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                        <h2 className="text-2xl font-bold mb-6">What's Included</h2>
                        <ul className="space-y-4">
                            {entry.features.map((f, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">{f.title}</span>
                                        <span className="text-sm text-slate-600">{f.description}</span>
                                    </div>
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
                                Message us your requirements for an instant fixed quote on {entry.name.toLowerCase()} service.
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

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">About Our {entry.name} Service</h2>
                    <p className="text-lg leading-relaxed text-slate-700">{entry.intro}</p>
                </section>

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {entry.faqs.map((faq, i) => (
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
                    basePath="/chauffeur-services"
                    currentSlug={entry.slug}
                    items={siblingItems}
                    title={`Other ${categoryLabels[entry.category]}`}
                    hubHref="/chauffeur-services"
                    hubLabel="all chauffeur services"
                    crossLinks={entry.relatedServiceHref ? [{ href: entry.relatedServiceHref, label: entry.relatedServiceLabel || 'Related Service' }] : []}
                />
            </main>

            <CTASection />
        </div>
    );
}
