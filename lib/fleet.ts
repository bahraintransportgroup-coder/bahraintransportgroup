export interface FleetVehicleFAQ {
    question: string;
    answer: string;
}

export interface FleetVehicleEntry {
    slug: string;
    name: string;
    model: string;
    category: 'Standard' | 'Van' | 'Luxury';
    passengers: number;
    luggage: number;
    features: string[];
    tagline: string;
    intro: string;
    bestFor: string;
    faqs: FleetVehicleFAQ[];
}

export const fleetVehicles: FleetVehicleEntry[] = [
    {
        slug: 'toyota-camry',
        name: 'Toyota Camry',
        model: 'Toyota Camry (Latest Model)',
        category: 'Standard',
        passengers: 4,
        luggage: 3,
        features: ['Climate-Controlled Interior', 'GPS Navigation', 'Phone Charger', 'Free WiFi'],
        tagline: 'Our most-booked sedan for solo and business point-to-point transfers',
        intro: "The Toyota Camry is our standard economy sedan — reliable, climate-controlled, and the vehicle most solo travelers and business professionals book for a straightforward point-to-point transfer. It's the right choice when you don't need extra seats or luggage space, just a clean, air-conditioned car that avoids the intense Bahraini summer heat and gets you there on time.",
        bestFor: 'Solo travelers, business point-to-point transfers, airport pickups for 1-2 passengers with carry-on luggage.',
        faqs: [
            { question: 'Is the Camry suitable for an airport transfer with luggage?', answer: 'Yes, it comfortably fits 3 standard suitcases in the boot along with 4 passengers, making it ideal for a solo or two-person airport transfer.' },
            { question: 'Is this the cheapest vehicle option?', answer: 'Yes, the Camry is our standard economy sedan and typically the most cost-effective fixed-rate option for point-to-point trips.' },
        ],
    },
    {
        slug: 'hyundai-sonata',
        name: 'Hyundai Sonata',
        model: 'Hyundai Sonata (Latest Model)',
        category: 'Standard',
        passengers: 4,
        luggage: 3,
        features: ['Leather Seats', 'Climate-Controlled Interior', 'GPS Routing', 'Premium Sound'],
        tagline: 'A step up in comfort for longer city rides and airport transfers',
        intro: "The Hyundai Sonata sits just above the Camry in our fleet — leather seating, a premium sound system, and sun-shielded windows aimed at longer rides where a bit of extra comfort makes a real difference, such as an extended city tour or a relaxed airport transfer rather than a quick hop across town.",
        bestFor: 'Longer city rides, airport transfers where extra comfort matters, business travelers who want leather seating without booking a full luxury vehicle.',
        faqs: [
            { question: 'How is the Sonata different from the Camry?', answer: 'The Sonata adds leather seating and a premium sound system at a similar passenger and luggage capacity — a comfort upgrade for longer rides, at a modest rate increase over the Camry.' },
            { question: 'Can I request this specific model when I book?', answer: 'Yes, mention the Hyundai Sonata by name when booking via WhatsApp and we\'ll confirm availability for your date and time.' },
        ],
    },
    {
        slug: 'kia-carnival',
        name: 'Kia Carnival',
        model: 'Kia Carnival (7-Seater)',
        category: 'Van',
        passengers: 7,
        luggage: 5,
        features: ['Spacious Interior', 'Child Seats Available', 'Dual-Zone Climate Control', 'Entertainment System'],
        tagline: 'Seats 7 with room for luggage — no need to split into two cars',
        intro: "The Kia Carnival is our 7-seater family van, built for exactly the situation where a sedan falls short: a family of five or more arriving at the airport with a full set of luggage, or a group heading out together for the day. Dual-zone climate control and child seat availability make it the default choice for family bookings, and fitting everyone in one vehicle is usually cheaper than booking two sedans.",
        bestFor: 'Families of 5-7, group excursions, airport pickups with 4+ large suitcases that would not fit in a sedan boot.',
        faqs: [
            { question: 'Can the Carnival fit a family with a lot of airport luggage?', answer: 'Yes, it comfortably carries 7 passengers and up to 5 large suitcases — the standard recommendation for families landing with a full baggage allowance.' },
            { question: 'Are child seats available on request?', answer: 'Yes, let us know the number and age range of children when booking and we\'ll have appropriate child seats fitted in advance.' },
        ],
    },
    {
        slug: 'gmc-yukon',
        name: 'GMC Yukon',
        model: 'GMC Yukon V8',
        category: 'Luxury',
        passengers: 6,
        luggage: 6,
        features: ['Executive Leather', 'Premium Acoustics', 'Panoramic Roof', 'Advanced Safety'],
        tagline: 'High-clearance V8 SUV for corporate delegations and Causeway crossings',
        intro: "The GMC Yukon is our premium, high-clearance SUV — chosen for corporate delegations, VIP arrivals, and events where an imposing road presence matters, and also our top recommendation for King Fahad Causeway crossings, where its V8 stability and generous luggage space suit the longer cross-border drive to Dammam, Khobar, or Riyadh.",
        bestFor: 'Corporate delegations, VIP events, King Fahad Causeway crossings, groups needing both passenger and luggage capacity in one vehicle.',
        faqs: [
            { question: 'Is the Yukon a good choice for a Causeway crossing to Saudi Arabia?', answer: 'Yes, it\'s our most requested vehicle for Causeway routes — the V8 power and stability suit the longer drive, and there\'s ample room for luggage on a multi-day Saudi trip.' },
            { question: 'How many passengers and bags does it hold?', answer: 'The Yukon seats up to 6 passengers with room for 6 pieces of luggage, making it one of the most spacious vehicles in our fleet.' },
        ],
    },
    {
        slug: 'ford-expedition',
        name: 'Ford Expedition',
        model: 'Ford Expedition',
        category: 'Luxury',
        passengers: 7,
        luggage: 4,
        features: ['Three Rows of Seats', 'Climate Control', 'High Seating Position', 'Chauffeur Service'],
        tagline: 'Full-size SUV with three rows for families, teams and Saudi trips',
        intro: "The Ford Expedition is a full-size SUV with three rows of seats. It suits a family or a business team that wants to travel in one car, whether that is an airport pickup, a day of meetings in Manama or a drive across the King Fahd Causeway. With every seat in use there is less room for bags, so tell us your luggage count when you book.",
        bestFor: 'Groups of 5 to 7, business teams, airport pickups and trips to Khobar, Dammam or Riyadh.',
        faqs: [
            { question: 'How many people fit in the Ford Expedition?', answer: 'Up to 7 passengers with about 4 large bags. If your group has more luggage, tell us and we will suggest a second car or a different vehicle.' },
            { question: 'Can I book the Ford Expedition for a trip to Saudi Arabia?', answer: 'Yes. Ask for the Ford Expedition by name when you book and we will confirm it is free on your date, with one fixed price that includes the Causeway toll.' },
        ],
    },
    {
        slug: 'mercedes-e-class',
        name: 'Mercedes-Benz E-Class',
        model: 'Mercedes-Benz E-Class',
        category: 'Luxury',
        passengers: 4,
        luggage: 3,
        features: ['Premium Leather', 'Massage Seats', 'Ambient Lighting', 'Chauffeur Service'],
        tagline: 'A quiet, smooth cabin built for working or resting between meetings',
        intro: "The Mercedes-Benz E-Class is our benchmark VIP sedan — chosen for its exceptionally quiet cabin and smooth ride, which suit executives who want to take a call, review documents, or simply decompress between meetings rather than be aware of the drive at all. It's the vehicle most often requested for embassy visits, board meetings, and diplomatic transport where a composed, professional arrival matters.",
        bestFor: 'Executive transport, embassy and diplomatic visits, board meetings, and any trip where a calm, quiet cabin matters more than outright road presence.',
        faqs: [
            { question: 'Is the E-Class quiet enough to take a business call during the drive?', answer: 'Yes, it\'s specifically chosen for cabin quietness, and our chauffeurs are trained to drive smoothly and stay silent during client calls unless addressed.' },
            { question: 'Is this the right choice for an embassy or diplomatic visit?', answer: 'Yes, the E-Class is our most frequently requested vehicle for embassy and diplomatic transport thanks to its understated, professional presentation.' },
        ],
    },
    {
        slug: 'bmw-5-series',
        name: 'BMW 5 Series',
        model: 'BMW 5 Series',
        category: 'Luxury',
        passengers: 4,
        luggage: 3,
        features: ['Premium Leather', 'Sport-Tuned Handling', 'Ambient Lighting', 'Chauffeur Service'],
        tagline: 'The same VIP standard as the E-Class, with sharper driving dynamics',
        intro: "The BMW 5 Series sits alongside the Mercedes-Benz E-Class as our other VIP sedan option, matched on luggage and passenger capacity but with noticeably sportier handling — a preference for clients who want the same executive-grade leather cabin and chauffeur standard, just with a more engaging drive across Bahrain's coastal roads.",
        bestFor: 'Executives with a preference for BMW\'s driving character, corporate roadshows, and VIP transport where either premium sedan option is acceptable.',
        faqs: [
            { question: 'What is the difference between booking the BMW versus the Mercedes?', answer: 'Both offer the same VIP leather cabin, capacity, and chauffeur standard — the BMW simply has a sportier ride, so it comes down to personal preference between the two.' },
            { question: 'Can I request the BMW specifically instead of whichever VIP car is available?', answer: 'Yes, mention the BMW 5 Series by name when booking and we\'ll confirm availability for your date.' },
        ],
    },
];

export function getFleetVehicleBySlug(slug: string): FleetVehicleEntry | undefined {
    return fleetVehicles.find((v) => v.slug === slug);
}

export function getAllFleetVehicleSlugs(): string[] {
    return fleetVehicles.map((v) => v.slug);
}
