import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getServiceLocationBySlug, getAllServiceLocationSlugs, bahrainServiceLocations } from '@/lib/services';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import {
    CheckCircle,
    Shield,
    Clock,
    DollarSign,
    Plane,
    Phone,
    MessageCircle,
    HeartPulse,
    Landmark,
    Users,
    FileText,
} from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

interface FAQItem {
    q: string;
    a: string;
}

interface LocationContent {
    intro: string;
    faqs: [FAQItem, FAQItem];
}

const content: Record<string, LocationContent> = {
    'salmaniya-medical-complex': {
        intro:
            "Salmaniya Medical Complex is Bahrain's largest hospital and the government's main referral and emergency centre, which means it draws patients and visiting family from every governorate at every hour of the day. Bahrain Transport Group runs both scheduled and urgent transfers to Salmaniya's gates on Salmaniya Avenue, with a fixed fare confirmed before you travel — including late-night emergency runs where a metered taxi might otherwise apply surge pricing.",
        faqs: [
            {
                q: 'Can you pick up from a specific Salmaniya Medical Complex gate?',
                a: "Yes — tell us whether you're using the main entrance or a side gate like Gate 7 on Road 2904, and your driver will meet you there.",
            },
            {
                q: 'Do you take emergency runs to Salmaniya?',
                a: "Yes, we run urgent transfers to Salmaniya's emergency department around the clock, with a fixed fare quoted before you travel so there's no surge pricing during a crisis.",
            },
        ],
    },
    'king-hamad-university-hospital': {
        intro:
            'King Hamad University Hospital in Busaiteen is a teaching hospital affiliated with the Royal College of Surgeons in Ireland – Bahrain, and it pulls in specialist referrals from across the Northern and Muharraq governorates. Because many patients are travelling in for a single consultation or test rather than living nearby, we offer a wait-and-return option so your driver stays on site through the appointment instead of you arranging a second taxi home.',
        faqs: [
            {
                q: "I'm coming from Muharraq or the Northern Governorate — how long is the transfer?",
                a: 'Busaiteen sits close to the Muharraq Causeway, so most northern and Muharraq pickups reach King Hamad University Hospital in well under 20 minutes.',
            },
            {
                q: 'Can the driver wait during a specialist consultation?',
                a: 'Yes, book a wait-and-return slot and your driver stays parked nearby until your consultation or test finishes, then takes you straight home.',
            },
        ],
    },
    'bahrain-specialist-hospital': {
        intro:
            "Bahrain Specialist Hospital in Juffair is one of Bahrain's better-known private facilities for cardiac and orthopaedic care, and its Juffair address makes it a frequent stop for business travellers and residents staying nearby. We offer fixed-rate transfers from BSH to Bahrain International Airport, Juffair and Manama hotels, or home, with drivers who know to wait at the Road 2442 entrance rather than circling for a pickup spot.",
        faqs: [
            {
                q: 'Do you serve international or business travellers visiting BSH?',
                a: 'Yes, many guests combine a cardiac or orthopaedic consultation at Bahrain Specialist Hospital with a business trip — we can connect your hospital visit directly to the airport or a Juffair hotel.',
            },
            {
                q: 'Is there a dedicated pickup point at the hospital?',
                a: 'Your driver waits at the main entrance on Road 2442 in Juffair with your name ready, so there is no confusion finding your car.',
            },
        ],
    },
    'american-mission-hospital': {
        intro:
            "American Mission Hospital has operated in central Manama since 1893, making it Bahrain's oldest continuously running hospital, and its location just off Isa Al Kabeer Avenue near Bab Al Bahrain puts it within a few minutes of most Manama hotels and the old souq. Whether you're a resident heading in for a routine appointment or a visitor who needs same-day care, we quote a fixed fare and can hold a driver on standby for your return trip.",
        faqs: [
            {
                q: 'Is American Mission Hospital easy to reach from Bab Al Bahrain?',
                a: 'Yes, the hospital sits just off Isa Al Kabeer Avenue near Bab Al Bahrain, so pickups from central Manama hotels or the souq typically take only a few minutes.',
            },
            {
                q: 'Can I book a return trip after a same-day procedure?',
                a: "Yes, tell us your expected discharge time and we'll have a driver waiting so you're not left arranging transport while still recovering.",
            },
        ],
    },
    'royal-bahrain-hospital': {
        intro:
            'Royal Bahrain Hospital sits in the Salmaniya medical district and offers private multi-specialty care as an alternative to the larger public complex nearby. Families bringing in an elderly relative for a follow-up appointment often prefer a pre-booked car over hailing one roadside, so we confirm your pickup time in advance and keep the fare fixed regardless of how the visit runs.',
        faqs: [
            {
                q: 'Do you handle transfers for elderly or less-mobile patients?',
                a: 'Yes, our drivers assist with car doors and short distances to the entrance, and we can request a roomier vehicle for wheelchairs or walkers in advance.',
            },
            {
                q: 'Can you collect a family member after their appointment at Royal Bahrain Hospital?',
                a: "Yes, share the appointment time and we'll time the pickup so the car is waiting when they're discharged.",
            },
        ],
    },
    'ibn-al-nafees-hospital': {
        intro:
            'Ibn Al-Nafees Hospital has operated from its Al Mahooz address since 2001 and is known locally for its maternity and paediatric departments, which means a meaningful share of our bookings here are new parents leaving with a newborn. We ask in advance if a baby seat or a slower, careful drive is needed, and we always confirm a fixed fare rather than leave you negotiating outside the hospital doors with a car seat in hand.',
        faqs: [
            {
                q: 'Can you bring a newborn and mother home safely after delivery?',
                a: 'Yes, tell us in advance and we will send a driver comfortable with a slower, careful pace for a new mother and baby leaving Ibn Al-Nafees Hospital.',
            },
            {
                q: "Is Ibn Al-Nafees Hospital far from Manama's hotels?",
                a: 'No, Al Mahooz sits centrally, so most Manama hotel pickups to Ibn Al-Nafees Hospital take well under 15 minutes.',
            },
        ],
    },
    'al-amal-hospital': {
        intro:
            "Al Amal Hospital sits beside Hamad Town's Central Market and is one of the main private hospitals serving the Northern Governorate, an area where roadside taxis are noticeably harder to flag down than in central Manama. Booking ahead means your driver is waiting at the hospital entrance at the time you choose, whether you're heading home to Hamad Town, on to Isa Town, or back toward the capital.",
        faqs: [
            {
                q: 'Is taxi availability limited around Hamad Town?',
                a: 'It can be outside peak hours, which is why we recommend booking your Al Amal Hospital pickup in advance rather than trying to hail a cab roadside near the Central Market.',
            },
            {
                q: 'Can you take me from Al Amal Hospital onward to Isa Town or Riffa?',
                a: 'Yes, one fixed fare covers the whole trip, whether you are continuing on to another Northern Governorate town or heading back toward Manama.',
            },
        ],
    },
    'general-directorate-of-traffic-isa-town': {
        intro:
            'The General Directorate of Traffic on Road 2205 in Isa Town is where residents book driving tests, renew licences, and register vehicles, and appointment slots booked through Skiplino or eKey rarely line up neatly with public transport. We time your pickup to your booked slot and can hold the car for a wait-and-return if you are renewing a licence or handling paperwork that takes longer than expected.',
        faqs: [
            {
                q: 'I have a driving test booked — can you time the pickup exactly?',
                a: 'Yes, give us your Skiplino or eKey appointment slot and the driver arrives with enough buffer to check in at Road 2205 without rushing.',
            },
            {
                q: 'Can the driver wait while I register a vehicle?',
                a: "Yes, vehicle registration and licence renewals at the General Directorate of Traffic can take a while — book wait-and-return and we'll have the car ready when you're done.",
            },
        ],
    },
    'nationality-passports-residence-affairs': {
        intro:
            'Nationality, Passports & Residence Affairs handles passport issuance, visas, and residence permit applications from its Road 1802 building in Al Hoora, and queues here can run past your scheduled time. Rather than a fixed drop-off, we offer wait-and-return so your driver stays close while you are inside, and you message us the moment you are free to head to your next stop.',
        faqs: [
            {
                q: 'How long should I allow for a passport or residence permit visit?',
                a: 'NPRA visits in Al Hoora can run past your booked slot, so we build in a wait-and-return option rather than a fixed drop-off, so you are not stranded if it takes longer than expected.',
            },
            {
                q: 'Can you collect me right after I submit my documents?',
                a: "Yes, message us once you're called in and we'll have the driver positioned outside the Road 1802 building for a quick pickup.",
            },
        ],
    },
    'cpr-id-card-centre-isa-town': {
        intro:
            "The iGA's Central Population Register centre in Isa Town issues and renews the Smart Card national ID that every citizen and resident in Bahrain carries, and it's a common first stop for newly arrived residents completing their paperwork. We confirm the exact building — separate from the nearby traffic directorate — and can arrange a return pickup once your token number is called.",
        faqs: [
            {
                q: 'Is this the same building as the traffic directorate in Isa Town?',
                a: 'No, the CPR ID Card Centre and the General Directorate of Traffic are separate Isa Town buildings — tell us which one you need and we will confirm the exact drop-off point.',
            },
            {
                q: "I'm a new resident getting my first CPR card — can you help with the trip both ways?",
                a: 'Yes, many first-time residents book us for the outbound trip and message us again once their token is called for the return leg.',
            },
        ],
    },
    'labour-market-regulatory-authority': {
        intro:
            "The Labour Market Regulatory Authority processes work permits and self-sponsorship applications from its Manama office on Road 1011, and it's frequently visited by HR staff handling paperwork for several employees in one trip. We quote one fixed fare that covers the LMRA stop and an onward destination, whether that's back to the office or another government building on the same day.",
        faqs: [
            {
                q: 'Do you handle work-permit related trips for company staff?',
                a: 'Yes, HR teams and self-sponsored workers regularly book us for LMRA visits in Manama, including wait-and-return when a permit needs same-day processing.',
            },
            {
                q: 'Can you take me from the LMRA office to a company office afterward?',
                a: 'Yes, one fixed fare covers the LMRA stop and your onward destination, whether that is back to work or to another government building.',
            },
        ],
    },
    'ewa-customer-services-centre': {
        intro:
            "The Electricity and Water Authority's Zayed Town customer services centre is where new tenants set up an account, transfer a meter into their name, or resolve a billing dispute in person, and it's usually one stop among several when moving into a new home. We take you there with a fixed fare and can wait through the counter process so the same driver brings you home afterward.",
        faqs: [
            {
                q: 'I just moved into a new flat — can you take me to set up my electricity and water account?',
                a: 'Yes, new tenants commonly book us for a first visit to the EWA Customer Services Centre in Zayed Town to open or transfer an account.',
            },
            {
                q: 'Can the driver wait if the queue is long?',
                a: 'Yes, book wait-and-return and your driver stays close by, so you are not trying to arrange a taxi home after a long counter wait.',
            },
        ],
    },
};

export async function generateStaticParams() {
    return getAllServiceLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const location = getServiceLocationBySlug(params.slug);
    if (!location) return {};

    const isHospital = location.category === 'Hospital';

    return generateSEO({
        title: `${location.name} Taxi | Fixed-Rate Transfer`,
        description: isHospital
            ? `Book a fixed-rate taxi to or from ${location.name} (${location.area}, Bahrain) with patient-friendly vehicles, wait-and-return for appointments, and no surge pricing during emergencies. 24/7 dispatch.`
            : `Book a fixed-rate taxi to or from ${location.name} (${location.area}, Bahrain) with appointment-timed pickup and wait-and-return for paperwork visits. 24/7 dispatch.`,
        keywords: `${location.name.toLowerCase()} taxi, ${location.name.toLowerCase()} transfer, taxi to ${location.name.toLowerCase()}, taxi near ${location.name.toLowerCase()}`,
        canonicalUrl: `https://bahraintransportgroup.com/bahrain-service-transfer/${location.slug}`,
    });
}

export default async function BahrainServiceTransferPage(props: Props) {
    const params = await props.params;
    const location = getServiceLocationBySlug(params.slug);
    if (!location) notFound();

    const isHospital = location.category === 'Hospital';
    const HeaderIcon = isHospital ? HeartPulse : Landmark;

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(
        `I need a taxi to/from ${location.name} (${location.area}, Bahrain). Please provide a fixed quote.`
    )}`;

    const body = content[location.slug];

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Hospitals & Govt Centres', href: '/bahrain-service-transfer' }, { label: location.name }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <HeaderIcon className="w-8 h-8 text-amber-700" />
                    </div>
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                        {location.category} • {location.area}, Bahrain
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        {location.name} <span className="text-amber-600">Taxi Transfer</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        {isHospital
                            ? `Fixed-rate, patient-friendly pickup from ${location.name} to the airport, home, or anywhere in Bahrain — with wait-and-return for appointments and no surge pricing during emergencies.`
                            : `Fixed-rate pickup timed to your appointment at ${location.name}, with wait-and-return while you handle your paperwork or errand.`}
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <HeaderIcon className="w-6 h-6 text-amber-600" />
                                Where We Take You
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <Plane className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">Bahrain International Airport</span>
                                        <span className="text-sm text-slate-600">
                                            {isHospital
                                                ? 'Fixed-rate transfer for international patients, medical travel, or family flying in urgently.'
                                                : `Connect straight to your flight after finishing business at ${location.name}.`}
                                        </span>
                                    </div>
                                </li>
                                {isHospital ? (
                                    <li className="flex items-start gap-3">
                                        <Clock className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                                        <div>
                                            <span className="font-bold text-slate-900 block">No Surge Pricing During Emergencies</span>
                                            <span className="text-sm text-slate-600">Whether it's 3am or a public holiday, your fare is fixed before you travel — no surge multipliers when it matters most.</span>
                                        </div>
                                    </li>
                                ) : (
                                    <li className="flex items-start gap-3">
                                        <Clock className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                                        <div>
                                            <span className="font-bold text-slate-900 block">Appointment-Timed Pickup</span>
                                            <span className="text-sm text-slate-600">Tell us your booked appointment time and your driver arrives exactly when you need to leave — no early wait, no late arrival.</span>
                                        </div>
                                    </li>
                                )}
                                {isHospital ? (
                                    <li className="flex items-start gap-3">
                                        <Users className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                                        <div>
                                            <span className="font-bold text-slate-900 block">Patient & Elderly-Friendly Vehicles</span>
                                            <span className="text-sm text-slate-600">Spacious, clean vehicles suited to patients, wheelchairs, and elderly passengers, with drivers ready to assist at the entrance.</span>
                                        </div>
                                    </li>
                                ) : (
                                    <li className="flex items-start gap-3">
                                        <FileText className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                                        <div>
                                            <span className="font-bold text-slate-900 block">Wait-and-Return for Paperwork</span>
                                            <span className="text-sm text-slate-600">Queues and processing can run long — your driver waits nearby and takes you on once you're done.</span>
                                        </div>
                                    </li>
                                )}
                                <li className="flex items-start gap-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-slate-900 block">
                                            {isHospital ? 'Wait-and-Return for Appointments' : 'Anywhere in Bahrain'}
                                        </span>
                                        <span className="text-sm text-slate-600">
                                            {isHospital
                                                ? 'Book your driver to wait through a consultation, scan, or treatment session and bring you straight home.'
                                                : `On to your office, home, or a connecting government building — one fixed fare covers the whole errand.`}
                                        </span>
                                    </div>
                                </li>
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
                                {isHospital
                                    ? `Tell us your appointment or emergency destination for an instant fixed quote to or from ${location.name}.`
                                    : `Tell us your appointment time at ${location.name} for an instant fixed quote, with wait-and-return available.`}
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

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">
                        How does the {location.name} taxi service work?
                    </h2>
                    <p className="text-lg leading-relaxed text-slate-700">{body.intro}</p>
                </section>

                <TripInfo />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        {body.faqs.map((faq) => (
                            <div key={faq.q} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-2">{faq.q}</h4>
                                <p className="text-sm text-slate-600">{faq.a}</p>
                            </div>
                        ))}
                    </FaqGrid>
                </section>

                <div className="text-center text-sm text-slate-400">
                    <div className="inline-flex items-center gap-2 uppercase tracking-widest font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                </div>

                <RelatedLinks
                    basePath="/bahrain-service-transfer"
                    currentSlug={location.slug}
                    currentGroup={location.category}
                    items={bahrainServiceLocations.map((l) => ({ slug: l.slug, name: l.name, group: l.category }))}
                    title={isHospital ? 'Other Hospitals' : 'Other Government Centres'}
                    hubHref="/bahrain-service-transfer"
                    hubLabel="Bahrain hospital & government transfers"
                    crossLinks={[
                        { href: '/airport-transfer', label: 'Airport Transfers for Patients & Visitors' },
                        { href: '/saudi-causeway', label: 'Cross-Border Causeway Trips' },
                    ]}
                />
            </main>

            <CTASection />
        </div>
    );
}
