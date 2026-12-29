import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getClusterBySlug, getAllClusterSlugs, getClustersByCategory, categoryLabels } from '@/lib/chauffeur-clusters';
import { GradientButton } from '@/components/gradient-button';
import { ChauffeurGuide } from '@/components/chauffeur-guide';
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
        title: entry.search?.title ?? `${entry.name} in Bahrain | ${entry.tagline}`,
        description: entry.search?.description ?? entry.intro,
        keywords: `${entry.name.toLowerCase()} bahrain, ${entry.name.toLowerCase()} manama, hire ${entry.name.toLowerCase()}`,
        canonicalUrl: `https://bahraintransportgroup.com/chauffeur-services/${entry.slug}`,
    });
}

export default async function ChauffeurClusterPage(props: Props) {
    const params = await props.params;
    const entry = getClusterBySlug(params.slug);
    if (!entry) notFound();

    const siblingItems = getClustersByCategory(entry.category).map((c) => ({ slug: c.slug, name: c.name, group: entry.category }));

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(entry.search?.whatsapp ?? `I want to book a ${entry.name.toLowerCase()} in Bahrain. Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Chauffeur Services', href: '/chauffeur-services' }, { label: categoryLabels[entry.category], href: '/chauffeur-services' }, { label: entry.name }]} />

                <header className="page-band mb-12">
                    <span className="inline-block text-xs font-bold mb-4 text-gold">
                        {categoryLabels[entry.category]}
                    </span>
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        {entry.search?.heading[0] ?? entry.name} <span className="text-gold">{entry.search?.heading[1] ?? 'Bahrain'}</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        {entry.tagline}
                    </p>
                </header>
                <PagePhoto path={`chauffeur-services/${params.slug}`} />

                {entry.guide && (
                    <section className="semantic-ai-answer mb-12">
                        <h2 className="mb-4 font-display text-3xl text-ink">{entry.guide.answer.heading}</h2>
                        <p className="text-lg leading-relaxed text-slate-700">{entry.guide.answer.text}</p>
                    </section>
                )}

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200">
                        <h2 className="text-2xl mb-6 font-display">What's Included</h2>
                        <ul className="space-y-4">
                            {entry.features.map((f, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">{f.title}</span>
                                        <span className="text-sm text-slate-600">{f.description}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Message us your requirements for an instant fixed quote on {entry.name.toLowerCase()} service.
                            </p>
                            <div className="flex flex-col gap-3">
                                <GradientButton href="tel:+97335319157" variant="primary" className="max-lg:hidden w-full justify-center" external>
                                    <Phone className="w-5 h-5 mr-2" />
                                    Call: +973 3531 9157
                                </GradientButton>
                                <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                    <MessageCircle className="w-5 h-5 mr-2" />
                                    WhatsApp: +973 3531 9157
                                </GradientButton>
                            </div>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl text-ink mb-6 font-display">About Our {entry.name} Service</h2>
                    <p className="text-lg leading-relaxed text-slate-700">{entry.intro}</p>
                    {(entry.slug === 'corporate-chauffeur' || entry.slug === 'luxury-chauffeur') && (
                        <p className="mt-4 text-lg leading-relaxed text-slate-700">
                            Booking for one person? See our{' '}
                            <Link href="/chauffeur-services/executive-chauffeur" className="font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">executive car with driver in Bahrain</Link>.
                        </p>
                    )}
                </section>

                {entry.guide && <ChauffeurGuide guide={entry.guide} />}

                <TripInfo />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        {entry.faqs.map((faq, i) => (
                            <div key={i} className="bg-sand p-6 rounded-lg border border-slate-200">
                                <h4 className="font-bold text-ink mb-2">{faq.question}</h4>
                                <p className="text-sm text-slate-600">{faq.answer}</p>
                            </div>
                        ))}
                    </FaqGrid>
                </section>

                <div className="text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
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
