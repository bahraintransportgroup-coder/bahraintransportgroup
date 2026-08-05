export interface BusinessLocation {
    slug: string;
    name: string;
    area: string;
    description: string;
}

export const businessLocations: BusinessLocation[] = [
    {
        slug: 'bahrain-world-trade-center',
        name: 'Bahrain World Trade Center',
        area: 'Manama',
        description: 'Iconic twin sail-shaped office towers on King Faisal Highway, home to major multinational corporate tenants.',
    },
    {
        slug: 'bahrain-financial-harbour',
        name: 'Bahrain Financial Harbour',
        area: 'Manama',
        description: 'The Kingdom\'s premier financial and business district, home to banks, insurers, and the Financial Centre.',
    },
    {
        slug: 'almoayyed-tower',
        name: 'Almoayyed Tower',
        area: 'Seef',
        description: 'A 47-storey commercial tower in Seef, one of Bahrain\'s tallest and most established office addresses.',
    },
    {
        slug: 'united-tower',
        name: 'United Tower',
        area: 'Bahrain Bay',
        description: 'A landmark twisting tower on Bahrain Bay, housing corporate offices alongside hotel brands.',
    },
    {
        slug: 'al-zamil-tower',
        name: 'Al Zamil Tower',
        area: 'Manama',
        description: 'A well-known commercial office tower in central Manama.',
    },
    {
        slug: 'fakhro-tower',
        name: 'Fakhro Tower',
        area: 'Manama',
        description: 'A prominent Manama office tower housing regional corporate offices.',
    },
    {
        slug: 'national-bank-of-bahrain-building',
        name: 'National Bank of Bahrain Building',
        area: 'Manama',
        description: 'A 27-storey landmark office tower in the heart of Manama\'s banking district.',
    },
    {
        slug: 'diplomatic-area',
        name: 'Diplomatic Area',
        area: 'Manama',
        description: 'Manama\'s government, embassy, and corporate headquarters district.',
    },
    {
        slug: 'bahrain-bay',
        name: 'Bahrain Bay',
        area: 'Manama',
        description: 'A waterfront business and hospitality district home to major corporate offices and hotels.',
    },
    {
        slug: 'seef-business-district',
        name: 'Seef Business District',
        area: 'Seef',
        description: 'A fast-growing hub for local and multinational company offices, alongside Seef Mall and City Centre Bahrain.',
    },
];

export function getBusinessLocationBySlug(slug: string): BusinessLocation | undefined {
    return businessLocations.find((b) => b.slug === slug);
}

export function getAllBusinessLocationSlugs(): string[] {
    return businessLocations.map((b) => b.slug);
}
