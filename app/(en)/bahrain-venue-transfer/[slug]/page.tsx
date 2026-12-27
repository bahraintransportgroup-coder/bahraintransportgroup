import { Metadata } from 'next';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { getEntertainmentVenueBySlug, getAllEntertainmentVenueSlugs, entertainmentVenues, EntertainmentCategory } from '@/lib/entertainment';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { RelatedLinks } from '@/components/related-links';
import { CheckCircle, Shield, Clock, DollarSign, ShoppingBag, Film, Waves, Phone, MessageCircle, MapPin, Users } from 'lucide-react';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllEntertainmentVenueSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const venue = getEntertainmentVenueBySlug(params.slug);
    if (!venue) return {};

    return generateSEO({
        title: `${venue.name} Taxi | Fixed-Rate Transfer`,
        description: `Book a fixed-rate taxi to or from ${venue.name} (${venue.area}, Bahrain). 24/7 dispatch, doorstep pickup, and onward transfers to the airport, hotels, or Saudi Arabia.`,
        keywords: `${venue.name.toLowerCase()} taxi, taxi to ${venue.name.toLowerCase()}, ${venue.name.toLowerCase()} transfer bahrain`,
        canonicalUrl: `https://bahraintransportgroup.com/bahrain-venue-transfer/${venue.slug}`,
    });
}

const categoryMeta: Record<EntertainmentCategory, { icon: typeof ShoppingBag; badge: string }> = {
    'Shopping Mall': { icon: ShoppingBag, badge: 'bg-amber-100 text-amber-700' },
    'Cinema': { icon: Film, badge: 'bg-purple-100 text-purple-700' },
    'Amusement Park': { icon: Waves, badge: 'bg-cyan-100 text-cyan-700' },
};

function getFeatures(category: EntertainmentCategory, name: string) {
    if (category === 'Shopping Mall') {
        return [
            { icon: MapPin, title: 'Main Entrance Pickup', body: `Your driver waits right at the ${name} main entrance — no dragging shopping bags to a car park.` },
            { icon: Clock, title: 'Return Pickup When You\'re Done', body: `Book a same-day return once you've finished shopping, so a taxi isn't sitting idle in the queue outside.` },
            { icon: CheckCircle, title: 'Onward to Hotel or Airport', body: `Continue straight from ${name} to your hotel, Bahrain International Airport, or another mall.` },
            { icon: DollarSign, title: 'Fixed Fare, No Surge', body: `One confirmed price for your ${name} run, even during weekend peak footfall.` },
        ];
    }
    if (category === 'Cinema') {
        return [
            { icon: MapPin, title: 'Pickup at the Cinema Entrance', body: `Your driver waits right outside ${name} — tell us the entrance if the mall has more than one.` },
            { icon: Clock, title: 'Return Timed to Your Showtime', body: `Give us the film's end time and we'll be outside when the credits roll, even if the screening runs long.` },
            { icon: CheckCircle, title: 'Late-Night Availability', body: `24/7 dispatch for post-movie pickups, whatever time your show lets out.` },
            { icon: DollarSign, title: 'Fixed Fare, No Surge', body: `One predictable price for a night out at ${name} — no evening or weekend premium.` },
        ];
    }
    return [
        { icon: MapPin, title: 'Doorstep Drop-off', body: `Your driver drops you right at the ${name} entrance — no long walk with kids, pushchairs, or wet swim gear.` },
        { icon: Users, title: 'Wait-and-Return or Scheduled Pickup', body: `Ask a driver to wait through your visit, or simply book a return pickup for later in the day.` },
        { icon: CheckCircle, title: 'Family-Sized Vehicles', body: `Extra room for kids, bags, and gear on a full day out at ${name}.` },
        { icon: DollarSign, title: 'Fixed Fare, No Surge', body: `One confirmed price for the whole day trip to ${name}, agreed before you set off.` },
    ];
}

interface VenueContent {
    intro: string;
    faqs: { q: string; a: string }[];
}

const venueContent: Record<string, VenueContent> = {
    'city-centre-bahrain': {
        intro: 'City Centre Bahrain is the Kingdom\'s largest mall, with more than 350 stores plus Wahooo! Waterpark and Magic Planet on site, so most visits stretch well beyond a quick shopping trip. Rather than hunting for a cab in the multi-storey car park after a full day out, book a driver to meet you at the main entrance and take you straight home, to another mall, or on to the airport.',
        faqs: [
            { q: 'Can you pick me up right at the City Centre Bahrain entrance?', a: 'Yes, your driver waits at the main entrance nearest your car park level or drop-off zone — just share which side of the mall you\'re exiting from.' },
            { q: 'Can I book a return trip after a day at Wahooo! Waterpark or Magic Planet?', a: 'Yes, tell us roughly when you\'ll be done and we\'ll schedule a driver to be waiting, so a long day doesn\'t end with a wait for a cab.' },
        ],
    },
    'seef-mall': {
        intro: 'Seef Mall is one of Bahrain\'s oldest and most established shopping centres, built with two separate Cineco cineplexes anchoring either end of the building — which means the entrance you need for pickup depends on which end you shopped or watched a film at. Confirm your side when you book and a driver will be waiting there rather than at the opposite end of a very long mall.',
        faqs: [
            { q: 'Seef Mall has entrances at both ends near the two Cineco cinemas — how do you handle pickup?', a: 'Just tell us which entrance or car park you\'re near when you book, and your driver will wait at that specific end rather than the opposite side of the mall.' },
            { q: 'Can I book a same-day return after shopping or a movie?', a: 'Yes, give us an approximate finish time and we\'ll have a car ready, whether that\'s straight after checkout or once a film lets out.' },
        ],
    },
    'the-avenues-bahrain': {
        intro: 'The Avenues Bahrain runs along a 1.5km stretch of the Bahrain Bay waterfront, and its open-air promenade, restaurants, and VOX cinema make it a popular evening destination — which also means parking near the corniche gets tight after sunset. A pre-booked driver drops you at the entrance and comes straight back when you\'re ready, so a night out doesn\'t end with a search for a parking spot.',
        faqs: [
            { q: 'Is parking difficult at The Avenues in the evening?', a: 'It can fill up quickly on weekend evenings, which is exactly why guests book a taxi to be dropped at the entrance rather than circling the waterfront for a space.' },
            { q: 'Can I get an onward transfer to my hotel or the airport after dinner here?', a: 'Yes, we regularly run guests from The Avenues to hotels in Seef, Manama, and Bahrain Bay, or straight to Bahrain International Airport.' },
        ],
    },
    'moda-mall': {
        intro: 'Moda Mall occupies the retail floor of the Bahrain World Trade Center, and its roster of houses like Cartier, Louis Vuitton, and Gucci draws a clientele that\'s often heading straight into a business meeting or a five-star hotel afterward rather than home. A discreet, fixed-rate transfer from the towers suits that itinerary better than flagging a taxi on King Faisal Highway.',
        faqs: [
            { q: 'Is there room for shopping bags from a Moda Mall visit?', a: 'Yes, our vehicles have full boot space for shopping bags and luggage, with no extra charge for bringing them along.' },
            { q: 'Can you take me from Moda Mall to a nearby business hotel or meeting?', a: 'Yes, hotels and offices around the Bahrain World Trade Center and central Manama are a short, fixed-rate ride away.' },
        ],
    },
    'marassi-galleria': {
        intro: 'Marassi Galleria opened on the Diyar Al Muharraq waterfront in February 2024 and sits a fair distance from central Manama, so unlike the older Seef-area malls, most visitors plan the drive rather than dropping in casually. A fixed-rate taxi from your hotel avoids the uncertainty of estimating a metered fare out to the islands, and a return can be booked for whenever you\'re ready to head back.',
        faqs: [
            { q: 'How far is Marassi Galleria from central Manama?', a: 'It\'s roughly 25-35 minutes depending on traffic and your starting point, since the mall sits out on the Diyar Al Muharraq islands rather than in central Manama.' },
            { q: 'Can I combine a trip here with Adventure Park Bahrain, which is in the same mall?', a: 'Yes, Adventure Park Bahrain sits on the 2nd floor of Marassi Galleria, so one taxi booking covers both the mall visit and the indoor play park.' },
        ],
    },
    'dana-mall': {
        intro: 'Dana Mall is built around a Lulu Hypermarket, so a lot of visits combine a full grocery run with a film at the on-site EPIX Cinemas — which usually means more bags than a typical mall trip. A driver who knows to expect trolleys of shopping, rather than just a couple of bags, makes the pickup faster and avoids the awkward wait at the taxi rank with a full cart.',
        faqs: [
            { q: 'Is there space for a big grocery shop from the Lulu Hypermarket?', a: 'Yes, just mention you\'ve got a full trolley when you book and we\'ll send a vehicle with enough boot space for it.' },
            { q: 'Can you pick me up after a late showing at EPIX Cinemas?', a: 'Yes, we run 24/7, so a late-night pickup after a film at Dana Mall is no different from any other booking.' },
        ],
    },
    'al-aali-mall': {
        intro: 'Al Aali Mall has anchored the Seef district as a lifestyle destination since 1996, and its position in the middle of Bahrain\'s hotel and business belt means most visitors are combining a shopping stop with a trip to or from a hotel rather than going home directly. Booking a driver in advance keeps that connection simple, with one fixed fare covering the whole leg.',
        faqs: [
            { q: 'Can you drop me at Al Aali Mall from my hotel in Seef or Juffair?', a: 'Yes, most Seef and Juffair hotels are a short, fixed-rate ride away, and the driver waits right at the mall entrance on Road 2819.' },
            { q: 'Can I get a taxi from Al Aali Mall straight to Bahrain International Airport?', a: 'Yes, it\'s roughly a 20-minute drive to the airport, and we\'ll time the pickup to your flight so you\'re not rushing.' },
        ],
    },
    'bahrain-mall': {
        intro: 'Bahrain Mall in Sanabis draws close to half a million visitors a month, and that kind of footfall means the car park fills up fast on weekends, even with around 1,600 spaces on site. Rather than circling for a spot before or after a shopping trip, a pre-booked taxi drops you at the entrance and returns exactly when you need it.',
        faqs: [
            { q: 'Is the car park usually full at Bahrain Mall?', a: 'It can be, especially on weekend afternoons given the mall\'s heavy footfall — which is why a lot of shoppers just get dropped at the door instead.' },
            { q: 'How long will a driver wait if I only need a quick errand?', a: 'Short waits for a quick errand are fine — just let the driver know when you book, or arrange a return pickup for a set time instead.' },
        ],
    },
    'vox-cinemas-city-centre-bahrain': {
        intro: 'VOX Cinemas at City Centre Bahrain is the brand\'s flagship in the Kingdom, with an IMAX screen, 4DX motion seating, and VIP recliners drawing evening and weekend crowds for the bigger releases. Runtimes on IMAX and 4DX screenings can vary, so rather than guessing when to call a cab, tell us your movie\'s scheduled end time and a driver will be outside when you walk out.',
        faqs: [
            { q: 'What if the film runs longer than the listed showtime?', a: 'That\'s common with trailers and post-credit scenes, so we build in a buffer around your stated end time — just message us if you\'re running noticeably later.' },
            { q: 'Can I book a pickup for a late IMAX or 4DX screening?', a: 'Yes, we operate 24/7, so a late-night pickup from City Centre Bahrain after an IMAX or 4DX showing is a standard booking for us.' },
        ],
    },
    'vox-cinemas-the-avenues': {
        intro: 'VOX Cinemas at The Avenues sits inside a waterfront mall built for an evening out, offering the premium THEATRE concept and the MAX mega-screen alongside a strip of corniche-facing restaurants. A film here is usually paired with dinner along the promenade, so a fixed-rate return trip that accounts for both makes more sense than booking two separate rides.',
        faqs: [
            { q: 'Can I arrange one pickup that covers both dinner and a film at The Avenues?', a: 'Yes, just tell us your expected finish time for the evening and we\'ll schedule a single return trip rather than two separate bookings.' },
            { q: 'Is parking near the VOX entrance at The Avenues difficult in the evening?', a: 'It often is on weekend nights, since the waterfront draws large crowds — a taxi drop-off at the entrance avoids that altogether.' },
        ],
    },
    'cineco-seef': {
        intro: 'Cineco Seef is Bahrain\'s longest-running multiplex operator, and its 16 screens are split across two separate cineplex buildings at opposite ends of Seef Mall rather than one combined venue. Because of that layout, we always confirm which of the two entrances you\'re at before dispatching a driver, so you\'re not left waiting outside the wrong building.',
        faqs: [
            { q: 'Which Cineco entrance will my driver use — there are two at Seef Mall?', a: 'Whichever one you\'re actually standing at — just confirm the entrance or the nearest shop when you book and the driver goes there directly.' },
            { q: 'Can I book a return pickup after a late show at Cineco Seef?', a: 'Yes, late-evening pickups after a film are one of our most common bookings from Seef Mall, seven days a week.' },
        ],
    },
    'epix-cinemas-dana-mall': {
        intro: 'EPIX Cinemas inside Dana Mall runs 10 screens with stadium seating for around 1,100 people, and because it shares the building with a Lulu Hypermarket, a lot of visits combine a film with a grocery stop either side of it. Let us know if you\'re carrying shopping as well as coming from the cinema, and the driver will bring a vehicle with enough space for both.',
        faqs: [
            { q: 'Can I combine a pickup after a film with a stop for groceries at the Lulu inside Dana Mall?', a: 'Yes, just mention both when you book and we\'ll allow a little extra time and boot space rather than sending a car sized for one quick stop.' },
            { q: 'Is a late-night pickup from EPIX Cinemas safe and available?', a: 'Yes, we run 24/7 with verified drivers, so a late showing at EPIX Cinemas is no different from any other time of day for booking.' },
        ],
    },
    'lost-paradise-of-dilmun': {
        intro: 'The Lost Paradise of Dilmun is Bahrain\'s largest waterpark at roughly 77,000 sqm, built around the country\'s pearl-diving heritage and sitting out in Zallaq near the Bahrain International Circuit — a genuine day-trip rather than a quick stop. Given the distance from Manama and Seef hotels, most visitors either book a driver to wait through the day or arrange a return pickup for late afternoon rather than trying to flag a cab from a fairly remote location.',
        faqs: [
            { q: 'Can a driver wait while my family spends the day at the waterpark?', a: 'Yes, you can book a wait-and-return service, or if you\'d rather not pay for waiting time, just schedule a separate return pickup for later in the day.' },
            { q: 'How far is Lost Paradise of Dilmun from Manama or Seef hotels?', a: 'It\'s around 20-30 minutes depending on traffic and your starting point, since the park is out in Zallaq near the Bahrain International Circuit.' },
        ],
    },
    'wahooo-waterpark': {
        intro: 'Wahooo! Waterpark sits on the rooftop of City Centre Bahrain, so most families pair a day of slides and the wave pool with shopping or a stop at Magic Planet in the mall below. Because the waterpark entrance is a level up from the main mall doors, tell your driver whether you\'re starting from the mall or heading straight up to the pool deck so pickup and drop-off go to the right spot.',
        faqs: [
            { q: 'Do you drop off at the mall entrance or the rooftop waterpark entrance?', a: 'Either — just tell us when you book, since Wahooo! sits on the roof of City Centre Bahrain and the access point differs from the main mall doors.' },
            { q: 'Can I book one trip that covers Wahooo! and shopping at City Centre Bahrain?', a: 'Yes, tell us your expected finish time for the whole visit and we\'ll schedule a single return pickup rather than two separate rides.' },
        ],
    },
    'adventure-park-bahrain': {
        intro: 'Adventure Park Bahrain is an Emaar Entertainment indoor playground on the 2nd floor of Marassi Galleria, with a trampoline arena, cyber walls, climbing walls, and a cave-maze course built for a half-day visit or longer. Since Diyar Al Muharraq sits well outside central Manama, most families book a driver to wait or arrange a set return time rather than relying on finding a cab out on the islands afterward.',
        faqs: [
            { q: 'How long should I book a driver to wait for a visit to Adventure Park Bahrain?', a: 'Most families spend at least half a day there, so we usually recommend a scheduled return pickup rather than paying for several hours of waiting time — just tell us your expected finish time.' },
            { q: 'Adventure Park is on the 2nd floor of Marassi Galleria — where does pickup happen?', a: 'Your driver will meet you at the main Marassi Galleria entrance closest to the Adventure Park escalators, which we confirm with you before arrival.' },
        ],
    },
};

export default async function BahrainVenueTransferPage(props: Props) {
    const params = await props.params;
    const venue = getEntertainmentVenueBySlug(params.slug);
    if (!venue) notFound();

    const content = venueContent[venue.slug];
    const { icon: CategoryIcon, badge } = categoryMeta[venue.category];
    const features = getFeatures(venue.category, venue.name);

    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(`I want to book a taxi to/from ${venue.name} (${venue.area}, Bahrain). Please provide a fixed quote.`)}`;

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <Breadcrumbs items={[{ label: 'Malls & Entertainment', href: '/bahrain-venue-transfer' }, { label: venue.name }]} />
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <CategoryIcon className="w-8 h-8 text-amber-700" />
                    </div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 ${badge}`}>{venue.category} • {venue.area}, Bahrain</span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        {venue.name} <span className="text-amber-600">Taxi Transfer</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Fixed-rate, doorstep pickup at {venue.name} in {venue.area}, with onward transfers anywhere in Bahrain, to Bahrain International Airport, or across the King Fahad Causeway to Saudi Arabia.
                    </p>
                </header>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <CategoryIcon className="w-6 h-6 text-amber-600" />
                                What's Included
                            </h2>
                            <ul className="space-y-4">
                                {features.map((f) => (
                                    <li key={f.title} className="flex items-start gap-3">
                                        <f.icon className="w-5 h-5 text-amber-600 mt-1 flex-shrink-0" />
                                        <div>
                                            <span className="font-bold text-slate-900 block">{f.title}</span>
                                            <span className="text-sm text-slate-600">{f.body}</span>
                                        </div>
                                    </li>
                                ))}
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
                                Tell us your pickup time at {venue.name} for an instant fixed quote — to your hotel, the airport, or anywhere else in the Kingdom.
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
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">Taxi to {venue.name}</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        {content.intro}
                    </p>
                </section>

                <TripInfo />

                <section className="mb-20">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        {content.faqs.map((faq) => (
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
                    basePath="/bahrain-venue-transfer"
                    currentSlug={venue.slug}
                    currentGroup={venue.category}
                    items={entertainmentVenues.map((v) => ({ slug: v.slug, name: v.name, group: v.category }))}
                    title={`Other ${venue.category}s`}
                    hubHref="/bahrain-venue-transfer"
                    hubLabel="Bahrain mall, cinema & waterpark transfers"
                    crossLinks={[
                        { href: '/airport-transfer', label: 'Airport Drop-off After Your Visit' },
                        { href: '/bahrain-hotel-transfer', label: 'Hotel Pickup & Drop-off' },
                    ]}
                />

            </main>

            <CTASection />
        </div>
    );
}
