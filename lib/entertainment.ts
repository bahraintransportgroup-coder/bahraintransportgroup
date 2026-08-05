export type EntertainmentCategory = 'Shopping Mall' | 'Cinema' | 'Amusement Park';

export interface EntertainmentVenue {
    slug: string;
    name: string;
    area: string;
    category: EntertainmentCategory;
    description: string;
}

export const entertainmentVenues: EntertainmentVenue[] = [
    // Shopping Malls
    {
        slug: 'city-centre-bahrain',
        name: 'City Centre Bahrain',
        area: 'Seef',
        category: 'Shopping Mall',
        description: 'The Kingdom\'s largest mall at roughly 158,000 sqm with 350+ stores, plus the rooftop Wahooo! Waterpark and Magic Planet family entertainment centre.',
    },
    {
        slug: 'seef-mall',
        name: 'Seef Mall',
        area: 'Seef',
        category: 'Shopping Mall',
        description: 'One of Bahrain\'s oldest and most established malls, with a 16-screen Cineco cineplex split across two complexes at either end of the building.',
    },
    {
        slug: 'the-avenues-bahrain',
        name: 'The Avenues Bahrain',
        area: 'Bahrain Bay',
        category: 'Shopping Mall',
        description: 'A waterfront shopping and leisure destination stretching 1.5km along the Bahrain Bay corniche, opened in 2017 with an open-air promenade and marina views.',
    },
    {
        slug: 'moda-mall',
        name: 'Moda Mall',
        area: 'Manama',
        category: 'Shopping Mall',
        description: 'A luxury retail floor inside the iconic twin-sail Bahrain World Trade Center, home to houses like Cartier, Louis Vuitton, and Gucci.',
    },
    {
        slug: 'marassi-galleria',
        name: 'Marassi Galleria',
        area: 'Diyar Al Muharraq',
        category: 'Shopping Mall',
        description: 'A beachfront mega-mall on the Marassi Al Bahrain waterfront that opened in February 2024, connected to the Address Beach Resort and Vida Beach Resort.',
    },
    {
        slug: 'dana-mall',
        name: 'Dana Mall',
        area: 'Sanabis',
        category: 'Shopping Mall',
        description: 'A 700,000 sq ft mall on Sheikh Khalifa Bin Salman Highway anchored by a Lulu Hypermarket, with the 10-screen EPIX Cinemas on site.',
    },
    {
        slug: 'al-aali-mall',
        name: 'Al Aali Mall',
        area: 'Seef',
        category: 'Shopping Mall',
        description: 'A 52,000 sqm three-level lifestyle mall in the heart of Seef, open since 1996 and home to over 150 stores.',
    },
    {
        slug: 'bahrain-mall',
        name: 'Bahrain Mall',
        area: 'Sanabis',
        category: 'Shopping Mall',
        description: 'A 70,000 sqm shopping centre in Sanabis with around 1,600 parking spaces, drawing an estimated 480,000 visitors a month.',
    },

    // Cinemas
    {
        slug: 'vox-cinemas-city-centre-bahrain',
        name: 'VOX Cinemas City Centre Bahrain',
        area: 'Seef',
        category: 'Cinema',
        description: 'VOX\'s flagship Bahrain location inside City Centre Bahrain, featuring an IMAX screen, 4DX motion seating, and luxury VIP recliners.',
    },
    {
        slug: 'vox-cinemas-the-avenues',
        name: 'VOX Cinemas The Avenues',
        area: 'Bahrain Bay',
        category: 'Cinema',
        description: 'A waterfront VOX location inside The Avenues offering the premium THEATRE concept and the mega-format MAX screen.',
    },
    {
        slug: 'cineco-seef',
        name: 'Cineco Seef',
        area: 'Seef',
        category: 'Cinema',
        description: 'Bahrain Cinema Company\'s longest-running multiplex, split into two separate cineplexes with 16 screens between them inside Seef Mall.',
    },
    {
        slug: 'epix-cinemas-dana-mall',
        name: 'EPIX Cinemas Dana Mall',
        area: 'Sanabis',
        category: 'Cinema',
        description: 'A 10-screen stadium-seating cinema with roughly 1,100 seats, positioned inside Dana Mall in Sanabis.',
    },

    // Amusement / Water Parks
    {
        slug: 'lost-paradise-of-dilmun',
        name: 'Lost Paradise of Dilmun Water Park',
        area: 'Zallaq',
        category: 'Amusement Park',
        description: 'Bahrain\'s largest waterpark at roughly 77,000 sqm, built around the country\'s pearl-diving history and located minutes from Bahrain International Circuit.',
    },
    {
        slug: 'wahooo-waterpark',
        name: 'Wahooo! Waterpark',
        area: 'Seef',
        category: 'Amusement Park',
        description: 'A 15,000 sqm waterpark built on the rooftop of City Centre Bahrain, with slides and a wave pool overlooking the Seef skyline.',
    },
    {
        slug: 'adventure-park-bahrain',
        name: 'Adventure Park Bahrain',
        area: 'Diyar Al Muharraq',
        category: 'Amusement Park',
        description: 'An Emaar Entertainment indoor playground on the 2nd floor of Marassi Galleria, with a trampoline arena, cyber walls, climbing walls, and a cave-maze obstacle course.',
    },
];

export function getEntertainmentVenueBySlug(slug: string): EntertainmentVenue | undefined {
    return entertainmentVenues.find((v) => v.slug === slug);
}

export function getAllEntertainmentVenueSlugs(): string[] {
    return entertainmentVenues.map((v) => v.slug);
}
