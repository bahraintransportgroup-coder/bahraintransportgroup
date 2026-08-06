export type GoldenTriangleCategory = 'Hospital' | 'Shopping Mall' | 'Business District' | 'University' | 'Residential Compound';

export interface GoldenTriangleLocation {
    slug: string;
    name: string;
    city: 'Dammam' | 'Khobar' | 'Dhahran';
    category: GoldenTriangleCategory;
    description: string;
}

export const goldenTriangleLocations: GoldenTriangleLocation[] = [
    { slug: 'king-fahad-specialist-hospital-dammam', name: 'King Fahad Specialist Hospital', city: 'Dammam', category: 'Hospital', description: 'A tertiary referral hospital under the Eastern Health Cluster, specializing in oncology, organ transplant, neurosciences, and cardiac services.' },
    { slug: 'mouwasat-hospital-dammam', name: 'Mouwasat Hospital Dammam', city: 'Dammam', category: 'Hospital', description: 'A leading private hospital near King Fahd International Airport Road, part of the Mouwasat group with over 50 years in the Eastern Province.' },
    { slug: 'marina-mall-dammam', name: 'Marina Mall', city: 'Dammam', category: 'Shopping Mall', description: 'A shopping mall on Khaleej Road in Al Aziziyah, Dammam.' },
    { slug: 'al-shatea-mall-dammam', name: 'Al Shatea Mall', city: 'Dammam', category: 'Shopping Mall', description: 'A beachfront mall on Prince Mohammad bin Fahd Street along the Gulf Road, overlooking the Dammam Corniche.' },
    { slug: 'al-rashid-mall-khobar', name: 'Al Rashid Mall', city: 'Khobar', category: 'Shopping Mall', description: 'The largest shopping and entertainment center in the Eastern Province, with over 350 stores and a cinema, covering roughly 150,000 square meters.' },
    { slug: 'saad-specialist-hospital-khobar', name: 'Saad Specialist Hospital', city: 'Khobar', category: 'Hospital', description: 'A 750-bed JCI-accredited teaching specialist hospital on Prince Faisal Bin Fahad Road in Al-Aqrabiyya, Khobar.' },
    { slug: 'mouwasat-hospital-khobar', name: 'Mouwasat Hospital Khobar', city: 'Khobar', category: 'Hospital', description: 'A major private hospital in Khobar, part of the Mouwasat group serving the Eastern Province.' },
    { slug: 'khobar-corniche-business-district', name: 'Khobar Corniche', city: 'Khobar', category: 'Business District', description: 'Khobar\'s waterfront business and dining district along the Arabian Gulf, popular with corporate visitors and residents.' },
    { slug: 'saudi-aramco-headquarters-dhahran', name: 'Saudi Aramco Headquarters Area', city: 'Dhahran', category: 'Business District', description: 'Dhahran is the worldwide administrative headquarters of Saudi Aramco, the world\'s largest energy company.' },
    { slug: 'kfupm-dhahran', name: 'King Fahd University of Petroleum & Minerals (KFUPM)', city: 'Dhahran', category: 'University', description: 'Established in 1963, KFUPM is one of the leading science and engineering universities in the Gulf region.' },
    { slug: 'saudi-aramco-residential-camp-dhahran', name: 'Saudi Aramco Residential Camp (Dhahran Camp)', city: 'Dhahran', category: 'Residential Compound', description: 'A gated Saudi Aramco employee residential compound in Dhahran, home to over 11,000 residents including many expat families.' },
];

export function getGoldenTriangleLocationBySlug(slug: string): GoldenTriangleLocation | undefined {
    return goldenTriangleLocations.find((l) => l.slug === slug);
}

export function getAllGoldenTriangleLocationSlugs(): string[] {
    return goldenTriangleLocations.map((l) => l.slug);
}
