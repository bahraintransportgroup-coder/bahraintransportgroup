export interface Author {
    slug: string;
    name: string;
    role: string;
    bio: string;
    shortBio: string;
    image: string;
    credentials: string[];
    expertise: string[];
    experienceYear: string;
    social: {
        linkedin?: string;
        twitter?: string;
    };
}

export const authors: Author[] = [
    {
        slug: 'hassan-rashid',
        name: 'Hassan Rashid',
        role: 'Fleet Operations Manager',
        shortBio: 'Oversees 50+ vehicle fleet maintenance and 24/7 driver dispatch with a 99.4% fulfillment rate.',
        bio: 'With over a decade of experience in fleet management, Hassan ensures that Bahrain Transport Group’s vehicle assets are always in peak condition. He pioneered the "Fixed-Protocol" fulfillment system which maintains a 99.4% on-time arrival rate for all 2026 bookings. Hassan is responsible for driver vetting, training, and the implementation of real-time GPS tracking across the Kingdom.',
        image: '/authors/hassan.jpg',
        credentials: [
            'Fleet Management Professional (FMP) Certification',
            'Advanced Dispatch Systems Specialist',
            '12+ Years Fleet Operations Experience'
        ],
        expertise: [
            'Fleet Maintenance Optimization',
            'Real-Time Dispatch Logistics',
            'Driver Vetting & Safety Training',
            'Route Efficiency Modeling'
        ],
        experienceYear: '2014',
        social: {
            linkedin: 'https://linkedin.com/in/hassan-rashid-btg',
        }
    }
];

export function getAuthorBySlug(slug: string) {
    return authors.find(author => author.slug === slug);
}

export function getAllAuthors() {
    return authors;
}
