export type ResidentialLeisureCategory = 'Residential Compound' | 'Golf Club' | 'Beach Club';

export interface ResidentialLeisureFAQ {
    question: string;
    answer: string;
}

export interface ResidentialLeisureLocation {
    slug: string;
    name: string;
    area: string;
    category: ResidentialLeisureCategory;
    description: string; // one real, specific sentence
    intro: string; // location-specific intro paragraph
    faqs: [ResidentialLeisureFAQ, ResidentialLeisureFAQ];
}

export const residentialLeisureLocations: ResidentialLeisureLocation[] = [
    // ---------- Residential Compounds ----------
    {
        slug: 'riffa-views',
        name: 'Riffa Views',
        area: 'Riffa',
        category: 'Residential Compound',
        description: "Bahrain's first purpose-built gated golf community, laid out around the Royal Golf Club with three distinct residential estates — The Lagoons, The Oasis, and The Park.",
        intro: "Riffa Views is Bahrain's original gated golf community, built around the Colin Montgomerie-designed Royal Golf Club and split into three residential estates — The Lagoons, The Oasis, and The Park. Families here tend to run a tight daily loop: school drop-off at Riffa Views International School, a commute north to Seef or the Diplomatic Area, and regular runs out to Bahrain International Airport for business trips or visiting relatives. Because the estate sits well south of central Manama, residents often prefer a pre-booked driver who already knows the gate codes and estate roads rather than waiting on a street-hail.",
        faqs: [
            { question: 'Can you do the school run from Riffa Views every morning?', answer: 'Yes, we set up recurring bookings for Riffa Views International School and other Riffa-area schools, with the same driver assigned wherever possible so gate security and pickup routines stay consistent.' },
            { question: 'Do your drivers know the Riffa Views estate layout?', answer: 'Our drivers regularly work The Lagoons, The Oasis, and The Park estates and are familiar with the gatehouse procedures, so pickup is quick even on a first booking.' },
        ],
    },
    {
        slug: 'saar',
        name: 'Saar',
        area: 'Saar',
        category: 'Residential Compound',
        description: 'A well-established expat suburb in northern Bahrain known for gated villa compounds with private pools, popular with families seeking a quieter, low-density setting.',
        intro: "Saar has been one of Bahrain's most popular expat villa suburbs for decades, with dozens of small gated compounds tucked behind its main roads, each with its own pool, gym, or garden. Life here revolves around a fairly fixed pattern — dropping kids at nearby schools, commuting into Manama or Seef for work, and heading to the airport for regular travel — so many residents prefer to lock in a driver they can call by name rather than re-explain their compound entrance every time. We know the smaller lanes and villa numbering around Saar that don't always show up cleanly on GPS.",
        faqs: [
            { question: "My compound in Saar doesn't have a clear street address — can your driver still find it?", answer: "Yes, tell us the compound name or a nearby landmark when you book and we'll confirm the exact gate with you beforehand; our drivers cover Saar regularly and know most compounds by name." },
            { question: 'Can I set up a regular weekly booking from Saar?', answer: "Yes, many Saar residents book us for a recurring weekly or daily slot — school runs, office commutes, or a standing airport drop — and we'll hold the same time and, where possible, the same driver." },
        ],
    },
    {
        slug: 'janabiya',
        name: 'Janabiya',
        area: 'Janabiya',
        category: 'Residential Compound',
        description: 'A secluded, low-rise district neighbouring Saar favoured by expatriate families for large gated villa compounds with private gardens.',
        intro: "Janabiya sits just north of Saar and offers a more secluded, low-rise alternative for expat families who want larger gated compounds with private gardens rather than shared communal facilities. Because the area is a little further from the main Budaiya Highway junctions, residents often value a driver who already knows the compound access roads for the daily school and work commute, rather than losing time to a wrong turn. We handle Janabiya pickups for everything from the school run to weekend trips into Manama or the airport.",
        faqs: [
            { question: 'Do you cover the smaller gated compounds in Janabiya, not just the main road?', answer: "Yes, our drivers regularly work inside Janabiya's gated compounds — just share the compound name and villa number when you book and we'll confirm the gate." },
            { question: 'Can I book a fixed monthly rate for daily school transport from Janabiya?', answer: 'Yes, we can arrange a fixed daily or monthly rate for recurring school runs from Janabiya — contact us on WhatsApp with the school name and timing to get a quote.' },
        ],
    },
    {
        slug: 'amwaj-islands',
        name: 'Amwaj Islands',
        area: 'Muharraq',
        category: 'Residential Compound',
        description: "Bahrain's first freehold residential development, spread across six reclaimed islands with beachfront towers, villa clusters, and private marinas.",
        intro: "Amwaj Islands was Bahrain's first freehold development and remains one of the most popular addresses for expat families, spread across six connected islands — Tala, Najmah, Asdaf, Murjan, Jood, and Lulu — with a mix of beachfront towers and villa clusters. Its position off the north-east coast near Muharraq means residents are close to Bahrain International Airport but a longer drive from Seef or central Manama offices, so the daily commute and weekend airport runs are the two trips we're booked for most often. Traffic on the causeway bridges connecting Amwaj to the mainland can back up at peak times, which our drivers plan around when timing a pickup.",
        faqs: [
            { question: 'How far is Amwaj Islands from the airport?', answer: "Amwaj is one of the closest residential areas to Bahrain International Airport, typically a short, direct run — useful for early flights or last-minute pickups." },
            { question: 'Can you pick up from a specific island within Amwaj, like Tala or Marina Islands?', answer: "Yes, just tell us which of the six islands and the tower or villa name, and your driver will come directly to your building's entrance." },
        ],
    },
    {
        slug: 'durrat-al-bahrain',
        name: 'Durrat Al Bahrain',
        area: 'Southern Governorate',
        category: 'Residential Compound',
        description: 'An artificial archipelago of pearl- and crescent-shaped islands in southern Bahrain, connected by 12 bridges and built around its own golf course and marina.',
        intro: "Durrat Al Bahrain is a private archipelago on the southern tip of the island, made up of atoll and crescent-shaped islands linked by a chain of bridges, with its own golf course, marina, and beachfront villas. Its distance from Manama — around 45 minutes depending on traffic — means residents rarely rely on a passing taxi and instead pre-book transport for work commutes, school runs into town, or the trip out to the airport. Because the access road in is a single route through the southern highway, our drivers time pickups to avoid the same bottlenecks residents deal with daily.",
        faqs: [
            { question: 'Is Durrat Al Bahrain too far south for a same-day airport pickup?', answer: 'No, we run this route regularly — it takes roughly 40-50 minutes depending on traffic, and we build that into your fixed quote and pickup time.' },
            { question: 'Do you offer regular commuter bookings for residents working in Manama or Seef?', answer: 'Yes, several Durrat Al Bahrain residents book us for a standing daily or weekly commute; contact us with your schedule for a fixed recurring rate.' },
        ],
    },
    {
        slug: 'dilmunia',
        name: 'Dilmunia',
        area: 'Muharraq',
        category: 'Residential Compound',
        description: 'A waterfront island community next to Amwaj Islands, developed around health-and-wellness-focused villas, apartments, and a canal-side promenade.',
        intro: "Dilmunia is a smaller waterfront island development next to Amwaj, built around a health-and-wellness theme with canal-side apartments and villas. It shares Amwaj's access roads onto the mainland, so residents heading to work in Manama or Seef, or out to Bahrain International Airport, face the same bridge traffic — something our drivers already build into pickup timing rather than leaving it to chance. We also handle regular runs for families with school-age children commuting off the island each morning.",
        faqs: [
            { question: 'Is Dilmunia harder to reach than the rest of Amwaj?', answer: 'Not for our drivers — Dilmunia sits right alongside Amwaj Islands and we cover both regularly, so pickup times are the same as the wider Amwaj area.' },
            { question: 'Can you arrange a fixed-price airport run booked in advance from Dilmunia?', answer: "Yes, share your flight time and we'll confirm a fixed fare and pickup time, with the driver waiting at your building entrance." },
        ],
    },
    {
        slug: 'diyar-al-muharraq',
        name: 'Diyar Al Muharraq',
        area: 'Muharraq',
        category: 'Residential Compound',
        description: 'A large-scale master-planned city on reclaimed islands north of Muharraq, anchored by the Al Naseem villa community, a corniche, and a 100-berth marina.',
        intro: "Diyar Al Muharraq is one of Bahrain's newest large-scale developments, a cluster of reclaimed islands north of Muharraq built around communities like Al Naseem, Al Noor, and Al Bareh, with a corniche and marina taking shape alongside the villas. As a newer address, some streets and building numbers still aren't reliably mapped, so residents moving in tend to prefer a driver who confirms the exact villa or plot with them directly rather than trusting an app pin. We're regularly booked here for commutes into Muharraq and Manama and for airport transfers, given the development's proximity to Bahrain International Airport.",
        faqs: [
            { question: "Diyar Al Muharraq is quite new — will your driver actually find my villa?", answer: "We'll confirm your plot number, community (such as Al Naseem or Al Bareh), and nearest landmark by phone or WhatsApp before the pickup so there's no confusion on newer streets." },
            { question: 'How close is Diyar Al Muharraq to the airport?', answer: "It's one of the shorter airport runs on the island given its position near Muharraq — we'll give you an accurate fixed quote and timing when you book." },
        ],
    },

    // ---------- Golf Clubs ----------
    {
        slug: 'royal-golf-club',
        name: 'Royal Golf Club',
        area: 'Riffa',
        category: 'Golf Club',
        description: 'An 18-hole championship course designed by Colin Montgomerie that anchors the Riffa Views community, alongside the par-3 Wee Monty course.',
        intro: "The Royal Golf Club is Bahrain's premier golf venue, an 18-hole, par-72 championship course designed by Colin Montgomerie at the heart of Riffa Views, plus the shorter Wee Monty par-3 layout for beginners and juniors. Members and visiting guests typically need transport either for a single round with clubs in tow, or as a wait-and-return booking for a tournament day, corporate outing, or dinner at the clubhouse restaurant. We handle both — a driver who drops you at the bag drop and either waits through your round or returns at an agreed time, with clubs handled carefully in a dedicated boot.",
        faqs: [
            { question: 'Can your driver wait through a full round at the Royal Golf Club?', answer: "Yes, we offer a wait-and-return service — the driver stays on site or nearby and is ready when you finish, so you're not arranging a separate pickup afterwards." },
            { question: 'Do you transport golf clubs and bags?', answer: 'Yes, our vehicles have enough boot space for golf bags, and drivers are used to loading clubs carefully for Royal Golf Club members and guests.' },
        ],
    },
    {
        slug: 'awali-golf-club',
        name: 'Awali Golf Club',
        area: 'Awali',
        category: 'Golf Club',
        description: "The oldest sand golf course in the Middle East, established in 1937 in the town of Awali, where fairways, 'browns', and bunkers are all natural sand.",
        intro: "Awali Golf Club, established in 1937, is the oldest sand course in the Middle East and home to the Bahrain Open — an 18-hole layout where the fairways and even the greens, known locally as 'browns', are sand rather than grass. Awali itself is a quiet former oil-company town some distance from Manama, so members and visiting players usually arrange transport in advance rather than expect to flag a taxi nearby. We run both single drop-offs for a round and wait-and-return bookings for tournament days or club events, timed around your tee time.",
        faqs: [
            { question: 'Is it hard to get a taxi to Awali Golf Club without booking ahead?', answer: "Awali is fairly isolated from central Manama, so we recommend booking in advance — we'll confirm a fixed fare and pickup time either from home, a hotel, or the airport." },
            { question: 'Can you arrange transport for a group playing in the Bahrain Open or a club tournament?', answer: 'Yes, we can coordinate multiple vehicles for group bookings around tournament days at Awali — get in touch with your group size and schedule for a group quote.' },
        ],
    },

    // ---------- Beach Clubs ----------
    {
        slug: 'al-jazayer-beach',
        name: 'Al Jazayer Beach',
        area: 'Zallaq',
        category: 'Beach Club',
        description: "Bahrain's largest public beach, a long stretch of coastline near the Bahrain International Circuit that draws weekend crowds for its huts and shallow waters.",
        intro: "Bilaj Al Jazayer, commonly known as Al Jazayer Beach, is Bahrain's largest public beach, a wide stretch of coastline near the Bahrain International Circuit that gets busy with families and groups on Thursday and Friday afternoons. Because it sits well south of Manama and parking fills up fast on weekends, many visitors prefer to be dropped right at the entrance and picked up again later rather than deal with the drive and parking themselves. We offer both a straightforward drop-off and a wait-and-return option if you'd rather not coordinate a second booking for the way home.",
        faqs: [
            { question: 'Can you drop us at Al Jazayer Beach and pick us up again later the same day?', answer: "Yes, tell us your planned return time when booking and we'll either have the driver wait nearby or send a fresh pickup at your confirmed time." },
            { question: 'How far is Al Jazayer Beach from Manama?', answer: "It's in the south-west of the island near Zallaq, roughly a 25-30 minute drive from central Manama depending on traffic — we'll give you an accurate fixed fare when you book." },
        ],
    },
    {
        slug: 'al-dar-islands',
        name: 'Al Dar Islands',
        area: 'Sitra',
        category: 'Beach Club',
        description: 'A private island day-trip destination reached by an eight-minute boat ride from Sitra Fisherman\'s Port, with rented huts, chalets, and water sports.',
        intro: "Al Dar Islands is a small island getaway reached by boat rather than road — visitors drive to Sitra Fisherman's Port and take an eight-minute crossing to the island for the day, where huts, chalets, snorkelling, and water sports are on offer. Because the trip starts and ends at the ferry point rather than the island itself, the taxi leg is really about getting to Sitra on time for a boat, and getting home again after a day in the sun with kids, coolers, and beach gear in tow. We time pickups around the boat schedule and handle the return leg too, so you're not hunting for a cab at the port at the end of the day.",
        faqs: [
            { question: 'Do you drop off directly at the boat or just near Sitra?', answer: "We take you right to Sitra Fisherman's Port where the Al Dar Islands boats depart, timed so you're not rushing or waiting around for the crossing." },
            { question: "Can you pick us up from Sitra Fisherman's Port in the evening after the boat back?", answer: "Yes, just give us your expected return crossing time and we'll have a driver waiting at the port when your boat comes in." },
        ],
    },
    {
        slug: 'rugby-club',
        name: 'Bahrain Rugby Club',
        area: 'Saar',
        category: 'Beach Club',
        description: 'One of Bahrain\'s largest social and sports clubs, with more than 6,000 members and grounds in Saar offering pools, sports fields, and beach day-pass access.',
        intro: "Bahrain Rugby Club is one of the island's largest social and sports clubs, with grounds in Saar used for rugby, cricket, netball, football, and badminton alongside its pool and clubhouse, and membership that runs into the thousands. Members and their guests come and go for training sessions, weekend fixtures, and social events, often needing a pickup at odd hours that don't suit a casual taxi hail — a Saturday morning match, an evening social, or a late clubhouse dinner. We handle single drop-offs as well as wait-and-return bookings for match days when you'd rather not drive yourself.",
        faqs: [
            { question: 'Can you pick us up from the Rugby Club after an evening social event?', answer: "Yes, just give us your expected finish time when you book, or call us on the night, and we'll have a driver at the club within minutes." },
            { question: 'Do you offer group transport for a rugby or netball team travelling to the club?', answer: 'Yes, we can arrange multiple vehicles for team transport to and from Bahrain Rugby Club — contact us with your squad size and fixture time for a group quote.' },
        ],
    },
    {
        slug: 'dilmun-club',
        name: 'Dilmun Club',
        area: 'Saar',
        category: 'Beach Club',
        description: 'A family-oriented social club founded in 1974 in Saar, with swimming pools, sports facilities, and restaurants open to members and their guests.',
        intro: "Founded in 1974, Dilmun Club is a long-standing family and social club in Saar, offering swimming pools, sports facilities, and restaurants to its members — one of several expat clubs, alongside the Rugby Club and British Club, that share reciprocal beach access arrangements. Families tend to use the club for a full day out — morning swim, lunch, afternoon by the pool — which means the return trip home is often loaded down with kids, bags, and pool gear rather than something you want to arrange on the spot. We offer scheduled pickups timed to when your day at the club wraps up, as well as a wait-and-return option for shorter visits.",
        faqs: [
            { question: 'Can you schedule a pickup from Dilmun Club for a specific time in the evening?', answer: "Yes, tell us your planned finish time when you book and we'll have a driver at the club entrance, ready when you are." },
            { question: 'Do you serve members travelling between Dilmun Club and other Saar-area clubs, like the Rugby Club?', answer: 'Yes, we regularly move members and guests between Dilmun Club, the Rugby Club, and nearby Saar addresses — just let us know both stops when booking.' },
        ],
    },
];

export function getResidentialLeisureLocationBySlug(slug: string): ResidentialLeisureLocation | undefined {
    return residentialLeisureLocations.find((l) => l.slug === slug);
}

export function getAllResidentialLeisureLocationSlugs(): string[] {
    return residentialLeisureLocations.map((l) => l.slug);
}
