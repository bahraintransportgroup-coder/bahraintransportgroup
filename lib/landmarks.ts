export interface Landmark {
    slug: string;
    name: string;
    area: string;
    description: string;
}

export const landmarks: Landmark[] = [
    {
        slug: 'bahrain-international-circuit',
        name: 'Bahrain International Circuit',
        area: 'Sakhir',
        description: 'Home of the Formula 1 Gulf Air Bahrain Grand Prix, and year-round motorsport and karting events.',
    },
    {
        slug: 'al-fateh-grand-mosque',
        name: 'Al Fateh Grand Mosque',
        area: 'Juffair',
        description: 'One of the largest mosques in the world and a major Manama landmark, welcoming visitors and worshippers daily.',
    },
    {
        slug: 'bahrain-international-exhibition-centre',
        name: 'Bahrain International Exhibition & Convention Centre',
        area: 'Manama',
        description: 'The Kingdom\'s principal venue for trade exhibitions, conferences, and large-scale corporate events.',
    },
];

export function getLandmarkBySlug(slug: string): Landmark | undefined {
    return landmarks.find((l) => l.slug === slug);
}

export function getAllLandmarkSlugs(): string[] {
    return landmarks.map((l) => l.slug);
}
