export interface HeritageVenue {
    slug: string;
    name: string;
    area: string;
    category: 'Souq' | 'Museum & Heritage Site' | 'Marina' | 'Wedding Venue';
    description: string;
}

export const heritageVenues: HeritageVenue[] = [
    // Souqs / Traditional Markets
    {
        slug: 'manama-souq',
        name: 'Manama Souq (Bab Al Bahrain)',
        area: 'Manama',
        category: 'Souq',
        description:
            "Bahrain's oldest and largest traditional market, spread behind the twin-arched Bab Al Bahrain gateway since 1926, with narrow lanes of spice stalls, textiles, and souvenir shops.",
    },
    {
        slug: 'gold-souq-manama',
        name: 'Gold Souq, Manama',
        area: 'Manama',
        category: 'Souq',
        description:
            "A dedicated cluster of gold and jewellery shops inside Manama Souq, long regarded as the Gulf's traditional centre for handcrafted Bahraini gold design.",
    },
    {
        slug: 'souq-al-baraha',
        name: 'Souq Al Baraha',
        area: 'Manama',
        category: 'Souq',
        description:
            "A 13,000-square-metre covered market a short walk from Bab Al Bahrain, combining gold and sweets traders with Manama's fresh fruit, vegetable, meat, and fish stalls under one roof.",
    },
    {
        slug: 'souq-al-qaysariya',
        name: 'Souq Al Qaysariya',
        area: 'Muharraq',
        category: 'Souq',
        description:
            "The restored 19th-century heart of Muharraq's old pearl-trading market, now a pedestrianised UNESCO Pearling Path stop lined with spice, perfume, and sweet shops.",
    },

    // Museums & Heritage Sites
    {
        slug: 'bahrain-national-museum',
        name: 'Bahrain National Museum',
        area: 'Manama',
        category: 'Museum & Heritage Site',
        description:
            "The Kingdom's largest museum, built on the Manama Corniche in 1988, tracing 6,000 years of Bahraini history from the Dilmun civilisation through the pearling era.",
    },
    {
        slug: 'bahrain-fort-qalat-al-bahrain',
        name: "Qal'at al-Bahrain (Bahrain Fort)",
        area: 'Karbabad',
        category: 'Museum & Heritage Site',
        description:
            'A UNESCO World Heritage fort on a coastal mound occupied continuously since roughly 2300 BC, with an on-site museum documenting layers from the Dilmun, Kassite, and Islamic periods.',
    },
    {
        slug: 'beit-al-quran',
        name: 'Beit Al Quran',
        area: 'Hoora, Manama',
        category: 'Museum & Heritage Site',
        description:
            'A museum in Hoora dedicated entirely to the Quran, housing rare manuscripts dating back to the 7th century alongside Islamic calligraphy and manuscript art.',
    },
    {
        slug: 'bahrain-pearling-trail-muharraq',
        name: 'Bahrain Pearling Trail',
        area: 'Muharraq',
        category: 'Museum & Heritage Site',
        description:
            "A UNESCO-listed 3.5km trail through Muharraq linking 17 historic merchant houses, oyster beds, and Qal'at Bu Mahir fort, tracing the route pearling boats once followed out to sea.",
    },
    {
        slug: 'sheikh-isa-bin-ali-house',
        name: 'Sheikh Isa bin Ali House',
        area: 'Muharraq',
        category: 'Museum & Heritage Site',
        description:
            "Bahrain's oldest surviving grand residence, built around 1800 with four courtyards and wind towers, once the seat of government under Sheikh Isa bin Ali Al Khalifa.",
    },

    // Marinas
    {
        slug: 'bahrain-financial-harbour-marina',
        name: 'Bahrain Financial Harbour Marina',
        area: 'Manama',
        category: 'Marina',
        description:
            "A working marina set inside the Bahrain Financial Harbour development in central Manama, offering mooring for yachts and small craft steps from the district's office towers.",
    },
    {
        slug: 'bahrain-yacht-club-marina',
        name: 'Bahrain Yacht Club Marina',
        area: 'Sitra',
        category: 'Marina',
        description:
            "Bahrain's longest-established yacht club, based in Sitra since 1977 with over 130 wet berths for members and visiting boat owners.",
    },
    {
        slug: 'amwaj-marina',
        name: 'Amwaj Marina',
        area: 'Amwaj Islands',
        category: 'Marina',
        description:
            "A 145-berth deepwater marina on the man-made Amwaj Islands with a dedicated super-yacht dock, serving boat owners and charter operators in Muharraq's waterfront district.",
    },

    // Wedding / Banquet Venues (standalone, non-hotel)
    {
        slug: 'exhibition-world-bahrain-grand-hall',
        name: 'Exhibition World Bahrain (Grand Hall)',
        area: 'Sakhir',
        category: 'Wedding Venue',
        description:
            "A retractable-seating Grand Hall for up to 4,000 guests inside Exhibition World Bahrain, opened in 2022 next to the Bahrain International Circuit and named the Middle East's leading large-scale wedding venue in 2024.",
    },
    {
        slug: 'alnaseej-wedding-hall',
        name: 'Alnaseej Wedding Hall',
        area: 'Bani Jamra',
        category: 'Wedding Venue',
        description:
            'A standalone wedding and events hall in Bani Jamra combining contemporary architecture with traditional Bahraini design details.',
    },
    {
        slug: 'the-heaven-bahrain',
        name: 'The Heaven',
        area: 'Damistan',
        category: 'Wedding Venue',
        description:
            'A purpose-built banquet venue in Damistan styled with Ottoman and Turkish-Moroccan architecture, with a reception hall overlooking two pools and a landscaped garden.',
    },
];

export function getHeritageVenueBySlug(slug: string): HeritageVenue | undefined {
    return heritageVenues.find((v) => v.slug === slug);
}

export function getAllHeritageVenueSlugs(): string[] {
    return heritageVenues.map((v) => v.slug);
}
