import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getHeritageVenueBySlug, getAllHeritageVenueSlugs, heritageVenues, type HeritageVenue } from '@/lib/heritage-venues';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import {
    CheckCircle,
    Shield,
    Clock,
    DollarSign,
    Phone,
    MessageCircle,
    Plane,
    ShoppingBag,
    Landmark as LandmarkIcon,
    Anchor,
    Heart,
    Users,
    type LucideIcon,
} from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllHeritageVenueSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const venue = getHeritageVenueBySlug(params.slug);
    if (!venue) return {};

    return generateSEO({
        title: `${venue.name} Taxi | Fixed-Rate Transfer Bahrain`,
        description: `Book a fixed-rate taxi to or from ${venue.name} (${venue.area}, Bahrain). 24/7 dispatch, wait-and-return options, driver waits at the entrance.`,
        keywords: `${venue.name.toLowerCase()} taxi, taxi to ${venue.name.toLowerCase()}, ${venue.name.toLowerCase()} transfer bahrain, ${venue.area.toLowerCase()} taxi`,
        canonicalUrl: `https://bahraintransportgroup.com/bahrain-heritage-transfer/${venue.slug}`,
    });
}

type FramingGroup = 'sightseeing' | 'marina' | 'wedding';

const framingByCategory: Record<HeritageVenue['category'], FramingGroup> = {
    Souq: 'sightseeing',
    'Museum & Heritage Site': 'sightseeing',
    Marina: 'marina',
    'Wedding Venue': 'wedding',
};

const categoryIcon: Record<HeritageVenue['category'], LucideIcon> = {
    Souq: ShoppingBag,
    'Museum & Heritage Site': LandmarkIcon,
    Marina: Anchor,
    'Wedding Venue': Heart,
};

const titleSuffix: Record<FramingGroup, string> = {
    sightseeing: 'Taxi & Sightseeing Transfer',
    marina: 'Taxi & Marina Transfer',
    wedding: 'Wedding Guest Transport',
};

const heroSubtitle: Record<FramingGroup, (name: string) => string> = {
    sightseeing: (name) =>
        `Fixed-rate taxi to ${name}, with a wait-and-return option while you visit and the ability to combine it with other Bahrain heritage stops in one hire.`,
    marina: (name) =>
        `Fixed-rate taxi to ${name}, timed to your boat's departure or return so you're never waiting on the dock.`,
    wedding: (name) =>
        `Fixed-rate guest transport and event-day convoy service for ${name}, coordinated around your ceremony and reception schedule.`,
};

const featuresByGroup: Record<FramingGroup, { icon: LucideIcon; title: string; description: string }[]> = {
    sightseeing: [
        {
            icon: LandmarkIcon,
            title: 'Multi-Stop Heritage Itineraries',
            description: 'Combine this stop with other Bahrain souqs, museums, and heritage sites in one fixed-rate half-day hire.',
        },
        {
            icon: Clock,
            title: 'Wait-and-Return Option',
            description: 'Driver holds nearby while you browse or tour, then takes you straight on to your next stop or back to your hotel.',
        },
        {
            icon: Plane,
            title: 'Airport & Hotel Pickup',
            description: 'Start or end your sightseeing day at Bahrain International Airport or any hotel lobby in the Kingdom.',
        },
        {
            icon: CheckCircle,
            title: 'Fixed Fare, No Surprises',
            description: 'One agreed price before you travel, regardless of how long you spend at each stop.',
        },
    ],
    marina: [
        {
            icon: Anchor,
            title: 'Timed to Your Boarding',
            description: "Tell us your departure time and we'll work backwards from Bahrain traffic to have you at the marina gate with time to spare.",
        },
        {
            icon: Clock,
            title: 'Flexible Return Pickup',
            description: "If your day on the water runs long, message us an updated time and we'll adjust the return pickup.",
        },
        {
            icon: CheckCircle,
            title: 'Luggage & Gear Space',
            description: 'Vehicles sized for charter luggage, dive gear, or equipment, at no extra charge.',
        },
        {
            icon: Plane,
            title: 'From Anywhere in Bahrain',
            description: "Pickup from your hotel, home, or the airport, timed to your boat's schedule.",
        },
    ],
    wedding: [
        {
            icon: Users,
            title: 'Coordinated Guest Shuttles',
            description: 'Scheduled pickups from multiple hotels, timed to arrive together for the ceremony or reception.',
        },
        {
            icon: Heart,
            title: 'Lead Car for the Couple',
            description: 'A dedicated VIP vehicle for the couple, separate from the guest shuttle fleet, arranged alongside your convoy.',
        },
        {
            icon: Clock,
            title: 'Event-Day Timing',
            description: 'Pickup and return times planned around your exact ceremony and reception schedule, including late finishes.',
        },
        {
            icon: CheckCircle,
            title: 'Fixed Group Rate',
            description: 'One agreed price for the full convoy, confirmed before the event day.',
        },
    ],
};

const featuresHeading: Record<FramingGroup, string> = {
    sightseeing: 'Sightseeing & Wait-and-Return',
    marina: "Timed to Your Departure",
    wedding: 'Guest Transport & Event-Day Convoy',
};

const ctaBoxText: Record<FramingGroup, (name: string) => string> = {
    sightseeing: (name) =>
        `Message us your pickup point and time for an instant fixed quote to ${name}, with wait-and-return or multi-stop options available.`,
    marina: (name) =>
        `Tell us your boarding or return time for an instant fixed quote to ${name} — we'll time the pickup to your schedule.`,
    wedding: (name) =>
        `Message us your event date, venue, and guest hotels for a fixed quote covering ${name}.`,
};

const footerLinkByGroup: Record<FramingGroup, { href: string; label: string }> = {
    sightseeing: { href: '/things-to-do', label: 'Things to Do in Bahrain' },
    marina: { href: '/airport-transfer', label: 'Bahrain Airport Transfer' },
    wedding: { href: '/wedding-transport', label: 'Wedding & Event Transport' },
};

const specificContent: Record<string, { intro: string; faqs: { q: string; a: string }[] }> = {
    'manama-souq': {
        intro: "Manama Souq's lanes are pedestrian and largely closed to private cars, so most visitors get dropped at Bab Al Bahrain and explore on foot from there. We can hold on a fixed wait-and-return slot while you browse the spice stalls and tailoring shops, or pick you up later at an agreed time and corner once you're done.",
        faqs: [
            { q: 'Can the driver wait while I browse the souq?', a: "Yes, tell us roughly how long you need and we'll quote a fixed wait-and-return fare, or arrange a later pickup time at Bab Al Bahrain instead." },
            { q: 'Can I combine Manama Souq with other heritage stops in one trip?', a: "Yes, many guests pair Manama Souq with the National Museum or Bahrain Fort in a single half-day hire — message us the stops and we'll quote one fixed price for the whole route." },
        ],
    },
    'gold-souq-manama': {
        intro: "The Gold Souq sits inside Manama Souq's covered lanes, a few minutes' walk from Bab Al Bahrain, and is busiest in the evening once the day's heat has passed. We drop you as close to the gold quarter's entrance as vehicle access allows, and can time a return pickup once you've finished comparing jewellers.",
        faqs: [
            { q: 'Is there vehicle access right up to the Gold Souq?', a: 'The gold quarter itself is pedestrian, so we drop and collect you at the nearest accessible point inside Manama Souq, normally a short walk from the stalls.' },
            { q: 'Do you offer evening pickups from the Gold Souq?', a: "Yes, the souq is busiest after sunset and our dispatch runs 24/7, so evening and late pickups are no different from any other time of day." },
        ],
    },
    'souq-al-baraha': {
        intro: 'Souq Al Baraha is one large covered market rather than a scattered old town, so a driver can usually wait or return to a single, fixed drop-off point at the main entrance. It suits shoppers heading in for fresh produce or spices as much as sightseers, and we quote the same fixed fare either way.',
        faqs: [
            { q: 'Can you wait while I do a full grocery shop at Souq Al Baraha?', a: "Yes, tell us your expected time inside and we'll agree a fixed wait-and-return fare, useful if you're carrying produce or gold purchases back to the car." },
            { q: 'Is Souq Al Baraha the same place as Manama Souq?', a: 'No, it’s a separate covered market a short drive from Bab Al Bahrain — we can also combine both stops in one booking if you want to see each.' },
        ],
    },
    'souq-al-qaysariya': {
        intro: "Souq Al Qaysariya sits inside Muharraq's Pearling Path, so most visitors treat it as one stop on a longer heritage route rather than a destination on its own. We can plan a single fixed-rate hire that covers Qaysariya's restored lanes alongside the Sheikh Isa bin Ali House and other Muharraq pearling sites, with the driver holding at each stop.",
        faqs: [
            { q: 'Can you combine Souq Al Qaysariya with other Muharraq heritage sites?', a: "Yes, this is one of our most requested Muharraq routes — we quote one fixed fare for a half-day loop covering Qaysariya, the Pearling Path houses, and Sheikh Isa bin Ali House." },
            { q: 'Is Souq Al Qaysariya easy to reach from Manama hotels?', a: "Yes, it's a short crossing over to Muharraq — journey time is usually under 20 minutes depending on your starting point, and we quote a fixed fare in advance." },
        ],
    },
    'bahrain-national-museum': {
        intro: 'The National Museum sits on the Manama Corniche, next to the National Theatre, and is large enough that most visitors spend two to three hours moving through its galleries. We can drop you at the entrance and either hold on a wait-and-return fare or come back at an agreed time, and the museum works well as the first stop on a longer heritage itinerary.',
        faqs: [
            { q: 'How long should I budget for a visit, and can the driver wait?', a: "Most visitors need two to three hours for the main galleries; tell us your plan and we'll quote a fixed wait-and-return fare, or set a fixed pickup time instead." },
            { q: 'Can you combine the museum with Bahrain Fort in one trip?', a: "Yes, both sit within a few minutes of each other — we regularly quote a single fixed-rate hire covering the National Museum, Bahrain Fort, and a return to your hotel." },
        ],
    },
    'bahrain-fort-qalat-al-bahrain': {
        intro: "Qal'at al-Bahrain sits on its own coastal mound outside central Manama, with limited shade and no taxi rank at the gate, so a pre-booked driver matters more here than at most attractions — especially for sunset visits when the site is at its best. We hold on a fixed wait-and-return fare or return at a time you set.",
        faqs: [
            { q: 'Is it hard to find a taxi back from Bahrain Fort?', a: "Yes, there's little passing traffic once you're outside the fort, which is why we recommend booking the return leg in advance rather than trying to hail a cab on-site." },
            { q: 'Can we visit for sunset and get a drop-off timed accordingly?', a: "Yes, sunset is a popular time to visit — tell us your preferred arrival window and we'll time the pickup to match." },
        ],
    },
    'beit-al-quran': {
        intro: 'Beit Al Quran in Hoora is a compact museum, so most visitors are in and out within 45 minutes to an hour, making it an easy stop to slot into a wider Manama itinerary rather than a half-day trip on its own. We can hold outside on a short fixed wait or continue you on to another heritage stop straight after.',
        faqs: [
            { q: 'Is Beit Al Quran a quick visit or do I need half a day?', a: "Most guests need well under an hour, so a short fixed wait-and-return is usually enough — we can also carry straight on to your next stop." },
            { q: 'Can you route Beit Al Quran into a Manama sightseeing day?', a: "Yes, it pairs well with the National Museum and Bahrain Fort — message us the stops you'd like and we'll quote one fixed fare for the whole day." },
        ],
    },
    'bahrain-pearling-trail-muharraq': {
        intro: "The Pearling Path is a walking trail through Muharraq linking 17 sites across roughly 3.5 kilometres, from merchant houses to Qal'at Bu Mahir on the old seashore, which makes a single drop-off point less useful than a driver who can reposition between stops as you go. We plan the route with you in advance and quote one fixed fare covering the whole itinerary and waiting time.",
        faqs: [
            { q: 'Do you drop us at one point or move between Pearling Path stops?', a: "We plan a route in advance and reposition the vehicle between the buildings you want to see, so you're not walking the full 3.5km trail end to end unless you choose to." },
            { q: 'Can this be combined with Souq Al Qaysariya and Sheikh Isa bin Ali House?', a: 'Yes, these sites sit close together in Muharraq and are commonly booked as one half-day heritage hire with a single fixed fare.' },
        ],
    },
    'sheikh-isa-bin-ali-house': {
        intro: "Sheikh Isa bin Ali House is tucked into Muharraq's older residential streets, a few minutes from the main Pearling Path buildings, and its four courtyards are worth an unhurried look rather than a rushed stop. We hold nearby on a fixed wait-and-return basis, or continue on to Souq Al Qaysariya and the rest of the Pearling Path afterward.",
        faqs: [
            { q: 'Is the house easy to find by taxi, given the narrow streets?', a: 'Yes, our drivers know Muharraq’s older lanes well and will drop you directly at the entrance rather than leaving you to navigate on foot.' },
            { q: 'Can I see this house and the Pearling Path buildings in one trip?', a: 'Yes, we regularly route Sheikh Isa bin Ali House together with Qaysariya Souq and other Pearling Path stops on a single fixed-rate half-day hire.' },
        ],
    },
    'bahrain-financial-harbour-marina': {
        intro: "Bahrain Financial Harbour Marina sits inside Manama's financial district, so most pickups here are timed around a charter or private boat's departure rather than a fixed opening time. Tell us your boarding time and we'll have the driver waiting at the marina gate with enough buffer for parking and luggage.",
        faqs: [
            { q: "Can you time pickup to match our boat's departure?", a: "Yes, give us your boarding time and we'll work backwards from Manama traffic to have you at the marina gate with time to spare." },
            { q: 'Do you wait if our trip runs later than planned?', a: "Yes, message us an updated time and we'll adjust the pickup — the marina's central Manama location means we can usually reposition a driver quickly." },
        ],
    },
    'bahrain-yacht-club-marina': {
        intro: "Bahrain Yacht Club is across the Sitra Causeway from Manama, which adds real drive time if you're arriving from a hotel or the airport, so we plan the pickup around your actual crossing time rather than a generic estimate. It's a regular pickup point for members and charter guests heading out for a day on the water.",
        faqs: [
            { q: 'How long does the drive from Manama hotels to the Yacht Club take?', a: 'Typically 20 to 30 minutes depending on Sitra Causeway traffic — we build that into your quoted pickup time so you’re not rushing your boarding.' },
            { q: 'Can you collect a group returning from a day sailing?', a: "Yes, message us your group size and approximate return time and we'll have vehicles ready at the club, adjusting if your day on the water runs long." },
        ],
    },
    'amwaj-marina': {
        intro: "Amwaj Marina is on the man-made Amwaj Islands in Muharraq, with its own super-yacht dock, so pickups here often involve luggage or gear for a multi-day charter rather than a quick transfer. We coordinate the pickup time with your captain or charter operator and quote one fixed fare from anywhere in Bahrain.",
        faqs: [
            { q: 'Can you handle extra luggage or dive gear for a charter departure?', a: "Yes, let us know what you're bringing and we'll send a vehicle with enough boot space, at no extra charge beyond the agreed fixed fare." },
            { q: 'Do you coordinate directly with charter operators on timing?', a: "Yes, we're happy to confirm pickup windows directly with your captain or charter company so the vehicle arrives exactly when you need it." },
        ],
    },
    'exhibition-world-bahrain-grand-hall': {
        intro: "Exhibition World Bahrain's Grand Hall can seat up to 4,000 guests, so wedding transport here is usually a logistics exercise as much as a single booking — staggered hotel pickups, a convoy for the couple and immediate family, and a coordinated guest return at the end of the night. We plan the vehicle schedule around your event timeline in Sakhir.",
        faqs: [
            { q: 'Can you run a guest shuttle from Manama hotels to EWB?', a: 'Yes, we regularly schedule multi-vehicle shuttles between Manama hotels and EWB in Sakhir, timed to your ceremony and reception schedule.' },
            { q: 'Do you provide a lead car for the couple separate from guest transport?', a: 'Yes, we can arrange a dedicated VIP vehicle for the couple alongside a separate guest shuttle fleet, all coordinated for the same event.' },
        ],
    },
    'alnaseej-wedding-hall': {
        intro: 'Alnaseej Wedding Hall in Bani Jamra is a standalone venue rather than part of a hotel, so guests often need a direct booking rather than relying on hotel-arranged transport. We coordinate pickups from wherever your guests are staying and a return convoy once the event wraps up.',
        faqs: [
            { q: 'Can you arrange transport for guests staying at different hotels?', a: "Yes, message us the guest list and hotel locations and we'll build a pickup schedule covering multiple addresses, all timed to arrive together." },
            { q: 'Is late-night pickup available after the event ends?', a: 'Yes, our dispatch runs 24/7, so a late finish at Alnaseej Wedding Hall is no problem for scheduling the return trip.' },
        ],
    },
    'the-heaven-bahrain': {
        intro: "The Heaven in Damistan is a private venue set back from the main road, styled around two pools and a landscaped garden, so first-time guests often prefer a direct drop-off over navigating there themselves. We plan pickups from Manama or Muharraq hotels timed to your event's start, plus a return convoy at the end of the night.",
        faqs: [
            { q: 'Is The Heaven difficult to find for guests unfamiliar with Damistan?', a: 'It can be for first-time visitors, which is why most guests book a direct pickup rather than self-driving — our drivers know the route and confirm the exact drop-off point in advance.' },
            { q: 'Can you arrange a return convoy at the end of the night?', a: "Yes, tell us your expected finish time and we'll have vehicles staged to take guests back to their hotels or homes without a long wait." },
        ],
    },
};

export default async function HeritageTransferPage(props: Props) {
    const params = await props.params;
    const venue = getHeritageVenueBySlug(params.slug);
    if (!venue) notFound();

    const group = framingByCategory[venue.category];
    const Icon = categoryIcon[venue.category];
    const features = featuresByGroup[group];
    const content = specificContent[venue.slug];
    const footerLink = footerLinkByGroup[group];

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(`I want to book a taxi to/from ${venue.name} (${venue.area}, Bahrain). Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Heritage & Venues', href: '/bahrain-heritage-transfer' }, { label: venue.name }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <Icon className="w-8 h-8 text-amber-700" />
                    </div>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">{venue.category} • {venue.area}, Bahrain</span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        {venue.name} <span className="text-amber-600">{titleSuffix[group]}</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        {heroSubtitle[group](venue.name)}
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <Icon className="w-6 h-6 text-amber-600" />
                                {featuresHeading[group]}
                            </h2>
                            <ul className="space-y-4">
                                {features.map((feature, i) => {
                                    const FeatureIcon = feature.icon;
                                    return (
                                        <li key={i} className="flex items-start gap-3">
                                            <FeatureIcon className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                                            <div>
                                                <span className="font-bold text-slate-900 block">{feature.title}</span>
                                                <span className="text-sm text-slate-600">{feature.description}</span>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-slate-900 text-white p-8 rounded-3xl">
                            <div className="flex items-center gap-2 text-amber-500 mb-2 font-bold uppercase tracking-widest text-xs">
                                <DollarSign className="w-4 h-4" /> Fixed Rate Guarantee
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Book in 60 Seconds</h3>
                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                {ctaBoxText[group](venue.name)}
                            </p>
                            <div className="flex flex-col gap-3">
                                <GradientButton href="tel:+97335319157" variant="primary" className="w-full justify-center" external>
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

                {content && (
                    <>
                        <section className="prose prose-slate max-w-none mb-12">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">Getting to {venue.name}</h2>
                            <p className="text-lg leading-relaxed text-slate-700">{content.intro}</p>
                        </section>

                        <TripInfo />

                        <section className="mb-20">
                            <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                            <FaqGrid>
                                {content.faqs.map((faq, i) => (
                                    <div key={i} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                        <h4 className="font-bold text-slate-900 mb-2">{faq.q}</h4>
                                        <p className="text-sm text-slate-600">{faq.a}</p>
                                    </div>
                                ))}
                            </FaqGrid>
                        </section>
                    </>
                )}

                <div className="text-center text-sm text-slate-400">
                    <div className="inline-flex items-center gap-2 uppercase tracking-widest font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                </div>

                <RelatedLinks
                    basePath="/bahrain-heritage-transfer"
                    currentSlug={venue.slug}
                    currentGroup={venue.category}
                    items={heritageVenues.map((v) => ({ slug: v.slug, name: v.name, group: v.category }))}
                    title={`Other ${venue.category}s`}
                    hubHref="/bahrain-heritage-transfer"
                    hubLabel="Bahrain heritage transfers"
                    crossLinks={[{ href: footerLink.href, label: footerLink.label }]}
                />

            </main>

            <CTASection />
        </div>
    );
}
