export interface ServiceLocation {
    slug: string;
    name: string;
    area: string;
    category: 'Hospital' | 'Government Centre';
    description: string;
}

export const bahrainServiceLocations: ServiceLocation[] = [
    // Hospitals & Medical Centres
    {
        slug: 'salmaniya-medical-complex',
        name: 'Salmaniya Medical Complex',
        area: 'Salmaniya, Manama',
        category: 'Hospital',
        description: "Bahrain's largest public hospital and main tertiary referral and trauma centre, a roughly 1,200-bed government facility on Salmaniya Avenue in central Manama.",
    },
    {
        slug: 'king-hamad-university-hospital',
        name: 'King Hamad University Hospital',
        area: 'Busaiteen',
        category: 'Hospital',
        description: 'A major government teaching hospital in Busaiteen, affiliated with the Royal College of Surgeons in Ireland – Bahrain, serving patients from across the Northern and Muharraq governorates.',
    },
    {
        slug: 'bahrain-specialist-hospital',
        name: 'Bahrain Specialist Hospital',
        area: 'Juffair',
        category: 'Hospital',
        description: 'A private multi-specialty hospital in Juffair with dedicated cardiac, orthopaedic, and 24-hour emergency departments, popular with the expatriate community nearby.',
    },
    {
        slug: 'american-mission-hospital',
        name: 'American Mission Hospital',
        area: 'Al Hoora, Manama',
        category: 'Hospital',
        description: "Bahrain's oldest continuously operating hospital, a private not-for-profit facility on Isa Al Kabeer Avenue near Bab Al Bahrain, in service since 1893.",
    },
    {
        slug: 'royal-bahrain-hospital',
        name: 'Royal Bahrain Hospital',
        area: 'Salmaniya, Manama',
        category: 'Hospital',
        description: 'A private multi-specialty hospital in Salmaniya offering inpatient, outpatient, and diagnostic services a short drive from the Salmaniya medical district.',
    },
    {
        slug: 'ibn-al-nafees-hospital',
        name: 'Ibn Al-Nafees Hospital',
        area: 'Al Mahooz, Manama',
        category: 'Hospital',
        description: 'A private multi-specialty hospital on Road 3302 in Al Mahooz, established in 2001 and known locally for its maternity and paediatric units.',
    },
    {
        slug: 'al-amal-hospital',
        name: 'Al Amal Hospital',
        area: 'Hamad Town',
        category: 'Hospital',
        description: "A private hospital next to Hamad Town's Central Market, serving as a key medical facility for residents across the Northern Governorate.",
    },

    // Government Service Centres
    {
        slug: 'general-directorate-of-traffic-isa-town',
        name: 'General Directorate of Traffic (Isa Town)',
        area: 'Isa Town',
        category: 'Government Centre',
        description: "The Ministry of Interior's central traffic directorate on Road 2205 in Isa Town, handling driving tests, licence renewals, and vehicle registration for the whole Kingdom.",
    },
    {
        slug: 'nationality-passports-residence-affairs',
        name: 'Nationality, Passports & Residence Affairs (NPRA)',
        area: 'Al Hoora, Manama',
        category: 'Government Centre',
        description: 'The main NPRA building on Road 1802 in Al Hoora, where residents and visitors process passports, visas, and residence permit applications.',
    },
    {
        slug: 'cpr-id-card-centre-isa-town',
        name: 'CPR ID Card Centre (iGA, Isa Town)',
        area: 'Isa Town',
        category: 'Government Centre',
        description: "The Information & eGovernment Authority's Central Population Register centre in Isa Town, where citizens and residents obtain and renew their Smart Card national ID.",
    },
    {
        slug: 'labour-market-regulatory-authority',
        name: 'Labour Market Regulatory Authority (LMRA)',
        area: 'Manama',
        category: 'Government Centre',
        description: 'The LMRA head office on Road 1011 in Manama, where employers and expatriate workers process work permits and self-sponsorship applications.',
    },
    {
        slug: 'ewa-customer-services-centre',
        name: 'EWA Customer Services Centre',
        area: 'Zayed Town',
        category: 'Government Centre',
        description: "The Electricity and Water Authority's main customer services centre in Zayed Town, where residents set up new accounts, transfer meters, and settle billing queries in person.",
    },
];

export function getServiceLocationBySlug(slug: string): ServiceLocation | undefined {
    return bahrainServiceLocations.find((s) => s.slug === slug);
}

export function getAllServiceLocationSlugs(): string[] {
    return bahrainServiceLocations.map((s) => s.slug);
}
