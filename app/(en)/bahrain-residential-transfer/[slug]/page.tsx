import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import {
    getResidentialLeisureLocationBySlug,
    getAllResidentialLeisureLocationSlugs,
    residentialLeisureLocations,
    ResidentialLeisureCategory,
} from '@/lib/residential-leisure';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import {
    CheckCircle,
    Shield,
    Clock,
    DollarSign,
    Home,
    Flag,
    Waves,
    Plane,
    Phone,
    MessageCircle,
    GraduationCap,
    Briefcase,
    Users,
    LucideIcon,
} from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

interface FeatureItem {
    icon: LucideIcon;
    title: string;
    description: string;
}

interface CategoryContent {
    icon: LucideIcon;
    heroSuffix: string;
    featuresHeading: string;
    features: (name: string) => FeatureItem[];
    ctaCopy: (name: string) => string;
    proseIntro: (name: string, area: string) => string;
}

const categoryContent: Record<ResidentialLeisureCategory, CategoryContent> = {
    'Residential Compound': {
        icon: Home,
        heroSuffix: 'Taxi & Daily Transfer',
        featuresHeading: 'Built for Daily Life',
        features: (name) => [
            {
                icon: GraduationCap,
                title: 'School Runs',
                description: `Recurring morning and afternoon pickups for children living in ${name}, with the same driver assigned wherever possible.`,
            },
            {
                icon: Briefcase,
                title: 'Work Commute',
                description: `Daily or weekly transfers between ${name} and offices in Manama, Seef, or the Diplomatic Area.`,
            },
            {
                icon: Plane,
                title: 'Airport Trips',
                description: 'Fixed-rate transfers to Bahrain International Airport, timed to your flight.',
            },
            {
                icon: CheckCircle,
                title: 'Gate-Aware Drivers',
                description: `Drivers familiar with ${name}'s compound layout, gate procedures, and villa numbering.`,
            },
        ],
        ctaCopy: (name) => `Set up a one-off ride or a recurring commute from ${name} — school runs, office pickups, or airport transfers, all at a fixed rate.`,
        proseIntro: (name, area) => `How does taxi pickup from ${name} work?`,
    },
    'Golf Club': {
        icon: Flag,
        heroSuffix: 'Member & Guest Transfer',
        featuresHeading: 'Built for Golf Days',
        features: (name) => [
            {
                icon: Flag,
                title: 'Wait-and-Return',
                description: `Your driver drops you at the ${name} bag drop and either waits nearby or returns at an agreed time.`,
            },
            {
                icon: Plane,
                title: 'Airport Transfers',
                description: 'Fixed-rate pickup for visiting players arriving or departing from Bahrain International Airport.',
            },
            {
                icon: Users,
                title: 'Group & Tournament Transport',
                description: 'Multiple vehicles coordinated for corporate outings, society days, or tournament fields.',
            },
            {
                icon: CheckCircle,
                title: 'Clubs Handled with Care',
                description: 'Enough boot space for golf bags, loaded carefully by drivers used to club members and guests.',
            },
        ],
        ctaCopy: (name) => `Book a single drop-off or a wait-and-return service for your round at ${name}, timed to your tee time.`,
        proseIntro: (name, area) => `How does transport to and from ${name} work?`,
    },
    'Beach Club': {
        icon: Waves,
        heroSuffix: 'Day Pass & Event Transfer',
        featuresHeading: 'Built for Day Trips',
        features: (name) => [
            {
                icon: Waves,
                title: 'Drop-off & Wait-and-Return',
                description: `A straightforward drop at ${name}, or a driver on standby if you'd rather not book a separate ride home.`,
            },
            {
                icon: Clock,
                title: 'Timed Return Pickup',
                description: 'Scheduled evening or event pickups, coordinated around your planned finish time.',
            },
            {
                icon: Users,
                title: 'Family & Group Day Trips',
                description: 'Vehicles sized for families with beach gear, or groups heading out together.',
            },
            {
                icon: CheckCircle,
                title: 'Member & Guest Bookings',
                description: `Regular runs for members and their guests travelling to and from ${name}.`,
            },
        ],
        ctaCopy: (name) => `Book a drop-off, or a wait-and-return service, for your day at ${name} — with a fixed fare either way.`,
        proseIntro: (name, area) => `How does transport to and from ${name} work?`,
    },
};

export async function generateStaticParams() {
    return getAllResidentialLeisureLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const location = getResidentialLeisureLocationBySlug(params.slug);
    if (!location) return {};

    const isResidential = location.category === 'Residential Compound';

    return generateSEO({
        title: `${location.name} Taxi | ${isResidential ? 'Daily Transfer & Airport Service' : 'Member & Guest Transfer'}`,
        description: `Book a fixed-rate taxi from ${location.name} (${location.area}, Bahrain) to Bahrain International Airport or anywhere in the Kingdom. 24/7 dispatch, ${isResidential ? 'daily commute and school run bookings available' : 'wait-and-return service available'}.`,
        keywords: `${location.name.toLowerCase()} taxi, ${location.name.toLowerCase()} transfer, taxi from ${location.name.toLowerCase()}, ${location.name.toLowerCase()} airport transfer`,
        canonicalUrl: `https://bahraintransportgroup.com/bahrain-residential-transfer/${location.slug}`,
    });
}

export default async function ResidentialLeisureTransferPage(props: Props) {
    const params = await props.params;
    const location = getResidentialLeisureLocationBySlug(params.slug);
    if (!location) notFound();

    const content = categoryContent[location.category];
    const HeroIcon = content.icon;
    const isResidential = location.category === 'Residential Compound';

    const whatsappMessage = isResidential
        ? `I want to book a taxi from ${location.name} (${location.area}, Bahrain). Please provide a fixed quote.`
        : `I want to book transport to/from ${location.name} (${location.area}, Bahrain). Please provide a fixed quote.`;
    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(whatsappMessage)}`;

    const features = content.features(location.name);

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Residential & Leisure', href: '/bahrain-residential-transfer' }, { label: location.name }]} />
                <header className="page-band mb-12">
                    
                    <span className="inline-block text-xs font-bold mb-4 text-gold">
                        {location.category} • {location.area}, Bahrain
                    </span>
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        {location.name} <span className="text-gold">{content.heroSuffix}</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        {location.description}
                    </p>
                </header>
                <PagePhoto path={`bahrain-residential-transfer/${params.slug}`} />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <HeroIcon className="w-6 h-6 text-gold-dark" />
                                {content.featuresHeading}
                            </h2>
                            <ul className="space-y-4">
                                {features.map((feature) => (
                                    <li key={feature.title} className="flex items-start gap-3">
                                        <feature.icon className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                        <div>
                                            <span className="font-bold text-ink block">{feature.title}</span>
                                            <span className="text-sm text-slate-600">{feature.description}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                {content.ctaCopy(location.name)}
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
                    <h2 className="text-3xl text-ink mb-6 font-display">{content.proseIntro(location.name, location.area)}</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        {location.intro}
                    </p>
                </section>

                <TripInfo />

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        {location.faqs.map((faq) => (
                            <div key={faq.question} className="bg-sand p-6 rounded-lg border border-slate-200">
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
                    basePath="/bahrain-residential-transfer"
                    currentSlug={location.slug}
                    currentGroup={location.category}
                    items={residentialLeisureLocations.map((l) => ({ slug: l.slug, name: l.name, group: l.category }))}
                    title={`Other ${location.category}s`}
                    hubHref="/bahrain-residential-transfer"
                    hubLabel="Bahrain compound, golf & beach club transfers"
                    crossLinks={[
                        { href: '/airport-transfer', label: 'Airport Runs from Your Compound' },
                        { href: '/bahrain-hotel-transfer', label: 'Bahrain Hotel Transfers' },
                    ]}
                />

            </main>

            <CTASection />
        </div>
    );
}
