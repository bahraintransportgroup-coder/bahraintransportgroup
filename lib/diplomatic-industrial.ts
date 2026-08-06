export type DiplomaticIndustrialCategory = 'Embassy' | 'Free Zone / Industrial Area';

export interface LocationFAQ {
    question: string;
    answer: string;
}

export interface DiplomaticIndustrialLocation {
    slug: string;
    name: string;
    area: string;
    category: DiplomaticIndustrialCategory;
    description: string; // one real, specific sentence, not generic filler
    intro: string; // page-body intro paragraph, unique per location
    faqs: [LocationFAQ, LocationFAQ]; // two unique FAQ items per location
}

export const diplomaticIndustrialLocations: DiplomaticIndustrialLocation[] = [
    // ---------------------------------------------------------------------
    // Embassies
    // ---------------------------------------------------------------------
    {
        slug: 'saudi-arabia-embassy',
        name: 'Embassy of Saudi Arabia',
        area: 'Diplomatic Area, Manama',
        category: 'Embassy',
        description: "Located in Block 317 of Manama's Diplomatic Area, this is Bahrain's busiest visa post given the sheer volume of daily travel across the King Fahad Causeway between the two kingdoms.",
        intro: "The Embassy of Saudi Arabia in Manama's Diplomatic Area handles more day-to-day travel documentation than almost any other mission in Bahrain, simply because so many residents and business travelers move between the two countries by road. If you have a visa appointment, a work-permit stamp, or a document to submit before crossing the King Fahad Causeway, we schedule your pickup to land you outside the embassy gate a few minutes ahead of your slot, then hold the vehicle nearby so you're not left arranging a ride once your paperwork is done — useful if your next stop is the Causeway itself rather than home.",
        faqs: [
            {
                question: "Can the driver wait while I'm inside for my Saudi visa appointment?",
                answer: "Yes. Tell us roughly how long your appointment is expected to take and we'll hold the vehicle nearby rather than releasing it, so you're not stranded searching for a taxi outside the Diplomatic Area afterward.",
            },
            {
                question: "Can I go straight from the embassy to Saudi Arabia the same day?",
                answer: "Yes — this is one of our most common requests. Once your paperwork is done at the embassy, the same vehicle can continue directly across the King Fahad Causeway to Dammam, Khobar, or Riyadh.",
            },
        ],
    },
    {
        slug: 'us-embassy',
        name: 'US Embassy',
        area: 'Zinj, Manama',
        category: 'Embassy',
        description: 'Located in Zinj at Building 979, Road 3119, the US Embassy issues nonimmigrant and immigrant visas and requires applicants to arrive at a precisely scheduled interview slot.',
        intro: "US visa interviews run on a strict appointment clock, and arriving even a few minutes late at the Zinj compound can mean rebooking weeks out. We treat pickups for the US Embassy as time-critical: routes are planned against Manama traffic patterns so you're dropped at the security checkpoint with margin to spare, not rushing in at the last minute. Because interview and document-processing times vary widely, we also arrange return pickups once you're finished, rather than expecting you to find transport from a diplomatic compound with limited taxi presence at the curb.",
        faqs: [
            {
                question: 'How early should I book pickup for a US Embassy appointment?',
                answer: 'We recommend requesting pickup at least 30-40 minutes before your interview slot, since security screening at the Zinj compound can take longer than expected — message us your exact appointment time and we\'ll work backward from there.',
            },
            {
                question: 'Is there taxi availability right outside the US Embassy for the return trip?',
                answer: "Street-hail taxis are unreliable around the compound, which is why most clients pre-book a return pickup with us for a set time or ask us to hold the vehicle nearby until they're done.",
            },
        ],
    },
    {
        slug: 'uk-embassy',
        name: 'British Embassy',
        area: 'Diplomatic Area, Manama',
        category: 'Embassy',
        description: "Located on Government Avenue in Manama's Diplomatic Area, the British Embassy is the UK's only diplomatic post in Bahrain and handles passport, notarial, and visa-referral services.",
        intro: "As the only British diplomatic mission in the Kingdom, the embassy on Government Avenue draws applicants from across Bahrain for passport renewals, notarial appointments, and UK visa biometric referrals. We coordinate pickup times against your confirmed appointment slot rather than a general time window, and if your visit is part of a longer travel day — an onward flight from Bahrain International Airport, for instance — we can build both legs into a single fixed-rate booking so you're not re-negotiating a fare mid-trip.",
        faqs: [
            {
                question: 'Do you know exactly where the British Embassy entrance is?',
                answer: 'Yes, our drivers regularly drop off along Government Avenue and know where visitor entry differs from staff access, so you\'re not walking the block searching for the right gate.',
            },
            {
                question: 'Can you combine an embassy visit with an airport drop-off the same day?',
                answer: "Yes, tell us your appointment time and flight time and we'll build a single itinerary — embassy first, then straight to Bahrain International Airport — quoted as one fixed fare.",
            },
        ],
    },
    {
        slug: 'india-embassy',
        name: 'Embassy of India',
        area: 'Seef, Manama',
        category: 'Embassy',
        description: 'Located on Road 2819 in the Seef district, the Embassy of India serves one of the largest expatriate communities in Bahrain and processes a high daily volume of passport, OCI, and visa appointments.',
        intro: "With one of the largest Indian communities anywhere in the Gulf calling Bahrain home, the Seef-district chancery sees a steady flow of passport renewals, OCI card applications, and attestation visits every working day — and queues can build quickly if you arrive outside your slot. We schedule pickups to match your appointment window precisely, and because many applicants are submitting documents rather than simply dropping in, we're happy to wait or arrange a later return pickup once processing is complete.",
        faqs: [
            {
                question: 'Do you serve applicants going to the Embassy of India for OCI or passport renewal?',
                answer: "Yes, this is one of our most frequent embassy routes given the size of the Indian community in Bahrain — tell us your appointment time and we'll time the pickup accordingly.",
            },
            {
                question: 'What if my appointment takes longer than expected?',
                answer: "Message us once you're inside and we'll adjust the return pickup time — there's no penalty for a longer-than-planned visit, just an updated fixed quote if the wait changes significantly.",
            },
        ],
    },
    {
        slug: 'pakistan-embassy',
        name: 'Embassy of Pakistan',
        area: 'Diplomatic Area, Manama',
        category: 'Embassy',
        description: "Situated on Road 1901 in Manama's Diplomatic Area, the Embassy of Pakistan handles consular services for one of Bahrain's largest resident nationalities, including frequent passport renewal and attestation queues.",
        intro: "The Pakistani community is one of the largest expatriate groups in Bahrain, and the Diplomatic Area chancery handles a correspondingly heavy load of passport renewals, NICOP applications, and document attestation. Queues here can be unpredictable depending on the day and service counter, so rather than a fixed drop-off-and-leave arrangement, we typically agree a check-in time with the client and stay reachable for a return pickup whenever the paperwork is actually finished.",
        faqs: [
            {
                question: 'Is parking or waiting difficult near the Pakistan Embassy?',
                answer: "Space directly outside the Diplomatic Area compound is limited, so we usually circle back for a confirmed pickup time rather than parking and waiting curbside — just message us when you're close to done.",
            },
            {
                question: 'Can you take me from the embassy onward to Saudi Arabia the same day?',
                answer: 'Yes, once your embassy visit is finished the same vehicle can continue across the King Fahad Causeway if your travel plans require it — just flag this when booking so we quote the full route together.',
            },
        ],
    },
    {
        slug: 'kuwait-embassy',
        name: 'Embassy of Kuwait',
        area: 'Diplomatic Area, Manama',
        category: 'Embassy',
        description: 'Located on Road 1702 in the Diplomatic Area, the Embassy of Kuwait issues entry visas and consular documents for travelers and business visitors moving between the two GCC states.',
        intro: "Business travelers and residents applying for Kuwaiti entry visas typically need to arrive at the Diplomatic Area post with a full folder of supporting documents and at a specific appointment window. We plan the pickup so you arrive composed rather than rushed, and because Kuwait-bound travel from Bahrain often continues onward by air rather than road, we can also connect an embassy visit directly to a Bahrain International Airport drop-off in the same booking.",
        faqs: [
            {
                question: 'Can I book a single trip that covers the Kuwait Embassy visit and then the airport?',
                answer: 'Yes — many clients visiting the Kuwait Embassy are traveling onward by air rather than road, so we regularly combine an embassy stop with a same-day airport transfer as one fixed-rate journey.',
            },
            {
                question: 'Do you handle appointment-timed pickups for embassy visa visits generally?',
                answer: "Yes, appointment-timed pickup is standard for all our embassy transfers — tell us your confirmed slot and we'll work the route and traffic buffer backward from that time.",
            },
        ],
    },
    {
        slug: 'qatar-embassy',
        name: 'Embassy of the State of Qatar',
        area: 'Seef, Manama',
        category: 'Embassy',
        description: 'Based in the Seef district, the Embassy of the State of Qatar handles visa and consular matters for cross-GCC travelers, many of whom also use the King Fahad Causeway route through Saudi Arabia.',
        intro: "Bahrain and Qatar sit close together on the map but have no direct land border, so most travelers handling visa or consular business at the Seef-district embassy are either flying onward or combining the visit with other GCC travel plans, including trips across the King Fahad Causeway into Saudi Arabia. We schedule pickup around your appointment time and can chain the embassy stop to an airport transfer or a Causeway crossing in a single fixed-rate booking, so you're not arranging separate transport for each leg.",
        faqs: [
            {
                question: "Since there's no land crossing to Qatar, how do most clients travel after visiting the embassy?",
                answer: 'Most continue on to Bahrain International Airport for a flight, which we\'re happy to combine with your embassy pickup as one fixed-rate trip rather than two separate bookings.',
            },
            {
                question: 'Can you pick me up from the Qatar Embassy and take me to Saudi Arabia the same day?',
                answer: 'Yes, if your itinerary includes a Causeway crossing after your embassy appointment, the same vehicle can continue directly to Dammam, Khobar, or Riyadh.',
            },
        ],
    },
    {
        slug: 'uae-embassy',
        name: 'Embassy of the United Arab Emirates',
        area: 'Gudaibiya, Manama',
        category: 'Embassy',
        description: "Located in Manama's Gudaibiya area, the UAE Embassy processes visa and attestation services for business travelers and residents moving between Bahrain and the Emirates.",
        intro: "Business travel between Bahrain and the UAE is constant, and the Gudaibiya-area chancery processes a steady stream of visa applications, document attestations, and business-visa referrals for professionals shuttling between the two markets. We coordinate pickup to your confirmed appointment slot, and since UAE-bound trips from Bahrain are almost always by air, an embassy visit here pairs naturally with a same-day transfer to Bahrain International Airport.",
        faqs: [
            {
                question: 'Do you serve business travelers visiting the UAE Embassy for visa attestation?',
                answer: 'Yes, this is a common route for executives handling attestation or visa paperwork ahead of UAE business trips — we time pickup to your appointment and can continue on to the airport afterward.',
            },
            {
                question: 'Is Gudaibiya easy to reach quickly from Seef or Juffair hotels?',
                answer: "Yes, it's a short, well-connected drive from most Manama hotel districts — tell us your pickup point and appointment time and we'll build in a sensible traffic buffer.",
            },
        ],
    },
    {
        slug: 'philippines-embassy',
        name: 'Philippine Embassy',
        area: 'Adliya, Manama',
        category: 'Embassy',
        description: 'Located in Adliya, the Philippine Embassy serves one of the largest overseas Filipino worker communities in Bahrain, with high foot traffic for passport renewal, OWWA, and document authentication.',
        intro: "The Filipino community is one of the largest expatriate groups in Bahrain, and the Adliya chancery is correspondingly busy with passport renewals, OWWA processing, and document authentication throughout the week. Many visitors are workers with limited time away from their jobs, so punctual pickup — both arriving for your slot and getting collected again once you're done — matters more here than almost anywhere else on our embassy routes.",
        faqs: [
            {
                question: 'Can you arrange a quick pickup for a Philippine Embassy visit during a lunch break?',
                answer: "Yes, tell us your available window and we'll aim for prompt curbside pickup right outside the Adliya chancery so you can get back to work with minimal delay.",
            },
            {
                question: 'Do you offer any consideration for workers on a tight schedule?',
                answer: 'We prioritize punctuality on embassy routes generally, and for Adliya specifically we know the surrounding streets well enough to avoid unnecessary circling, which saves a few extra minutes each way.',
            },
        ],
    },
    {
        slug: 'bangladesh-embassy',
        name: 'Embassy of Bangladesh',
        area: 'Adliya, Manama',
        category: 'Embassy',
        description: 'Located at Villa 71, Qufool Avenue in Salhiya/Adliya, the Embassy of Bangladesh serves one of Bahrain\'s largest expatriate worker communities, with steady demand for passport renewal and labour-related consular services.',
        intro: "The Bangladeshi community is one of the largest expatriate groups in Bahrain, and the Adliya chancery handles a heavy daily load of passport renewals, No Visa Required (NVR) certificates, and labour-related consular paperwork. Many visitors are workers with a narrow window away from their job site, so we treat pickup and return timing as the priority — arriving for your slot on time, and being reachable for a prompt return once your paperwork is done rather than leaving you to find transport outside a busy villa-street chancery.",
        faqs: [
            {
                question: 'Can you do a quick pickup for a short embassy errand during a break from work?',
                answer: "Yes, tell us your available window and we'll aim for prompt curbside pickup right outside the Adliya address so you can get back to your job site with minimal delay.",
            },
            {
                question: 'Do you serve groups of workers travelling together for embassy paperwork?',
                answer: "Yes, message us the group size and we'll arrange a vehicle sized for the group, with one fixed fare covering everyone rather than separate bookings.",
            },
        ],
    },
    {
        slug: 'nepal-embassy',
        name: 'Embassy of Nepal',
        area: 'Juffair, Manama',
        category: 'Embassy',
        description: 'Located at Villa 2397, Road 2437 in Juffair, the Embassy of Nepal handles passport, visa, and labour-permit consular services for the Nepali community resident in Bahrain.',
        intro: "The Juffair chancery is a regular stop for Nepali residents renewing passports, processing labour permits, or handling other consular paperwork, and like most embassy visits here, actual processing time can run past the scheduled slot. We time the outbound pickup to your appointment and stay reachable for a return trip once you're finished, rather than a fixed drop-off-and-leave arrangement that leaves you searching for a ride on a residential Juffair street.",
        faqs: [
            {
                question: 'Is the Nepal Embassy easy to find on a residential Juffair street?',
                answer: 'Yes, our drivers know Villa 2397 on Road 2437 and will confirm the exact gate with you before arrival, so there\'s no confusion finding the right villa.',
            },
            {
                question: 'Can the driver wait or come back if my appointment runs long?',
                answer: "Yes, just message us once you're inside and we'll adjust the return pickup time to match, with an updated fixed quote only if the wait changes significantly.",
            },
        ],
    },
    {
        slug: 'egypt-embassy',
        name: 'Embassy of Egypt',
        area: 'Al Mahooz, Manama',
        category: 'Embassy',
        description: 'Located at Villa 18, Om Al Shooum Street in Al Mahooz, the Embassy of Egypt handles visa, passport, and consular services for Egyptian residents and visiting travelers.',
        intro: "The Al Mahooz chancery sits on a quiet villa street a short drive from central Manama, and most visits here are either passport renewals for resident Egyptians or visa processing for travelers. We time the pickup to your appointment slot and, since Al Mahooz addresses can be easy to overshoot on a first visit, our drivers confirm the exact villa before arrival rather than leaving you to search the street yourself.",
        faqs: [
            {
                question: 'Is the Egypt Embassy easy to find on Om Al Shooum Street?',
                answer: 'Yes, our drivers regularly work the Al Mahooz villa streets and will confirm Villa 18 with you before pickup, so there\'s no confusion finding the right gate.',
            },
            {
                question: 'Can you combine an Egypt Embassy visit with an airport drop-off?',
                answer: "Yes, tell us your appointment time and flight time and we'll build a single itinerary — embassy first, then straight to Bahrain International Airport — quoted as one fixed fare.",
            },
        ],
    },
    {
        slug: 'sri-lanka-embassy',
        name: 'Embassy of Sri Lanka',
        area: 'Al Mahooz, Manama',
        category: 'Embassy',
        description: 'Located at Villa 25, Um Shoom Avenue in Al Mahooz, the Embassy of Sri Lanka serves the Sri Lankan expatriate community with passport, visa, and labour-related consular services.',
        intro: "A short walk from the Egyptian chancery on the same Al Mahooz stretch, the Sri Lankan embassy handles a steady flow of passport renewals and labour-permit paperwork for Bahrain's Sri Lankan community. As with our other embassy routes, we treat the appointment time as the anchor for pickup, and stay reachable for a return trip once your paperwork is actually finished rather than a fixed drop-off window.",
        faqs: [
            {
                question: 'Do you serve workers travelling in a group for Sri Lanka Embassy appointments?',
                answer: "Yes, message us the group size and we'll arrange a vehicle sized for the group, with one fixed fare covering everyone rather than separate bookings.",
            },
            {
                question: 'Can the driver wait if the queue at the embassy is long?',
                answer: "Yes, book wait-and-return and your driver stays close by, or message us once you're free and we'll send a car back for you.",
            },
        ],
    },

    // ---------------------------------------------------------------------
    // Free Zones / Industrial Areas
    // ---------------------------------------------------------------------
    {
        slug: 'bahrain-international-investment-park',
        name: 'Bahrain International Investment Park (BIIP)',
        area: 'Hidd',
        category: 'Free Zone / Industrial Area',
        description: 'A 3-million-square-metre industrial and logistics park in Hidd, five minutes from Khalifa Bin Salman Port, home to manufacturing and light-industrial multinationals that regularly need staff and visitor transport.',
        intro: "Bahrain International Investment Park spans three million square metres of factory floors, warehouses, and office space just minutes from Khalifa Bin Salman Port, and its multinational tenants regularly need transport that a standard street taxi can't reliably provide — scheduled shift transfers, visiting-executive pickups from the airport, or a fixed-rate ride back into Manama at the end of a site visit. We work with HR and facilities teams to set up recurring pickup windows as well as one-off bookings for visitors flying in for a single meeting.",
        faqs: [
            {
                question: 'Can you arrange recurring shift transport for BIIP staff?',
                answer: "Yes, we set up scheduled recurring pickups for companies with regular shift changes — contact us with your shift pattern and headcount and we'll quote a standing arrangement.",
            },
            {
                question: 'Do you pick up visiting executives directly from the airport to BIIP?',
                answer: 'Yes, this is a common request — we track incoming flights and time the pickup so a visiting executive or auditor is met on arrival and driven straight to their meeting in the park.',
            },
        ],
    },
    {
        slug: 'bahrain-logistics-zone',
        name: 'Bahrain Logistics Zone (BLZ)',
        area: 'Hidd',
        category: 'Free Zone / Industrial Area',
        description: 'A dedicated 1-square-kilometre logistics and warehousing zone adjacent to Khalifa Bin Salman Port in Hidd, used by freight-forwarding and distribution companies whose staff commute in shifts.',
        intro: "The Bahrain Logistics Zone runs on shift patterns tied to port and cargo schedules rather than a standard nine-to-five, and warehouse and freight-forwarding staff often need a ride at odd hours when public transport options are thin. We run 24/7 dispatch specifically because zones like this one don't stop at sunset, and we work with logistics companies to set fixed rates for recurring staff routes between the zone and residential areas across Bahrain.",
        faqs: [
            {
                question: 'Do you cover night-shift pickups for staff at the Logistics Zone?',
                answer: 'Yes, our dispatch runs 24/7, which matters here specifically because port-linked shift patterns often start or end outside normal daytime hours.',
            },
            {
                question: 'Can a logistics company set up a standing account for staff transport?',
                answer: 'Yes, message us your typical headcount and shift schedule and we can quote a fixed recurring rate rather than booking each trip individually.',
            },
        ],
    },
    {
        slug: 'hidd-industrial-area',
        name: 'Hidd Industrial Area',
        area: 'Hidd, Muharraq',
        category: 'Free Zone / Industrial Area',
        description: 'The reclaimed-land industrial district in Muharraq surrounding Khalifa Bin Salman Port, encompassing manufacturing plants and port-support businesses with rotating shift workforces.',
        intro: "Hidd's industrial district grew up around Khalifa Bin Salman Port and now covers a wide stretch of manufacturing plants, port-support contractors, and processing facilities, many running rotating shifts that don't line up with normal commuting hours. Because the area is spread out and not always well served by casual taxi traffic, businesses here often prearrange transport for both routine staff shuttles and one-off visits from suppliers or inspectors.",
        faqs: [
            {
                question: 'Is the Hidd Industrial Area far from central Manama?',
                answer: "It's a manageable drive, roughly in the same range as other Muharraq destinations — tell us your specific plant or building and we'll quote a fixed fare based on the exact location.",
            },
            {
                question: 'Can you handle a one-off pickup for a supplier or inspector visiting a plant in Hidd?',
                answer: 'Yes, one-off business visitor transport is one of our most common requests for this area — we just need the building name or nearest landmark and your arrival time.',
            },
        ],
    },
    {
        slug: 'sitra-industrial-area',
        name: 'Sitra Industrial Area',
        area: 'Sitra',
        category: 'Free Zone / Industrial Area',
        description: 'An established manufacturing district in Sitra dating to 1976, home to firms including Gulf Petrochemical Industries Company (GPIC), with hundreds of registered companies needing daily staff transport.',
        intro: "Sitra's industrial zone has been running since the 1970s and today hosts several hundred registered manufacturing, engineering, and warehousing companies, including major names like Gulf Petrochemical Industries Company. With that many employers packed into one district, staff transport needs vary company to company — some run fixed shift patterns, others need occasional visitor pickups — and we quote both the same way: one fixed rate, agreed before the trip starts.",
        faqs: [
            {
                question: 'Do you serve individual factories within Sitra Industrial Area, or just the general district?',
                answer: "We pick up and drop off at specific buildings and plant gates, not just a general district point — give us the company name or plot number and we'll route directly there.",
            },
            {
                question: 'Can Sitra-based companies set up regular staff transport with you?',
                answer: 'Yes, several companies in the area use us for recurring staff transfers — reach out with your shift schedule and typical group size for a standing fixed-rate quote.',
            },
        ],
    },
    {
        slug: 'bahrain-investment-wharf',
        name: 'Bahrain Investment Wharf (BIW)',
        area: 'Hidd',
        category: 'Free Zone / Industrial Area',
        description: 'A mixed-use industrial, logistics, and business park in Hidd developed by Inovest, offering serviced plots to manufacturing and logistics tenants who regularly host visiting staff and executives.',
        intro: "Bahrain Investment Wharf mixes industrial plots with business-park offices in Hidd, which means the mix of trips we run here is broader than a pure factory district — shift staff heading to warehouse floors, executives arriving for meetings in the business park section, and the occasional airport transfer for a visiting partner. We keep pricing simple regardless of which part of the wharf you're headed to: one fixed rate agreed before pickup, whether it's a five-minute local hop or a trip back across Manama.",
        faqs: [
            {
                question: 'Does Bahrain Investment Wharf cover both industrial and office visits?',
                answer: 'Yes, BIW combines industrial plots with business-park offices, and we serve both — just tell us which section and building you need.',
            },
            {
                question: 'Can you pick up a visiting partner or client from the airport and bring them to BIW?',
                answer: 'Yes, we track flight arrivals and coordinate pickup timing so visiting executives are met on landing and driven straight to their meeting at the wharf.',
            },
        ],
    },
];

export function getDiplomaticIndustrialLocationBySlug(slug: string): DiplomaticIndustrialLocation | undefined {
    return diplomaticIndustrialLocations.find((l) => l.slug === slug);
}

export function getAllDiplomaticIndustrialLocationSlugs(): string[] {
    return diplomaticIndustrialLocations.map((l) => l.slug);
}
