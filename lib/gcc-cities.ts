export type GccCityCategory = 'Hotel' | 'Business District' | 'Shopping Mall';

export interface GccCityLocation {
    slug: string;
    name: string;
    city: 'Doha' | 'Dubai' | 'Abu Dhabi';
    country: 'Qatar' | 'UAE';
    category: GccCityCategory;
    description: string;
}

export const gccCityLocations: GccCityLocation[] = [
    { slug: 'four-seasons-hotel-doha', name: 'Four Seasons Hotel Doha', city: 'Doha', country: 'Qatar', category: 'Hotel', description: 'A luxury 5-star hotel in Doha, popular with business and leisure travelers alike.' },
    { slug: 'the-st-regis-doha', name: 'The St. Regis Doha', city: 'Doha', country: 'Qatar', category: 'Hotel', description: 'A 5-star hotel on West Bay offering 24-hour butler service and multiple destination restaurants.' },
    { slug: 'w-doha', name: 'W Doha', city: 'Doha', country: 'Qatar', category: 'Hotel', description: 'A distinctive lifestyle hotel in West Bay\'s diplomatic district, close to the Corniche and Katara.' },
    { slug: 'waldorf-astoria-doha-west-bay', name: 'Waldorf Astoria Doha West Bay', city: 'Doha', country: 'Qatar', category: 'Hotel', description: 'A 44-storey Art-Deco-inspired hotel in Doha\'s Diplomatic Area, near Doha Sands Beach and Katara Cultural Village.' },
    { slug: 'west-bay-business-district-doha', name: 'West Bay Business District', city: 'Doha', country: 'Qatar', category: 'Business District', description: 'Doha\'s main business and diplomatic district, home to most 5-star hotels and corporate towers.' },
    { slug: 'address-dubai-mall', name: 'Address Dubai Mall', city: 'Dubai', country: 'UAE', category: 'Hotel', description: 'A luxury hotel in Downtown Dubai with direct access to The Dubai Mall and views of Burj Khalifa.' },
    { slug: 'armani-hotel-dubai', name: 'Armani Hotel Dubai', city: 'Dubai', country: 'UAE', category: 'Hotel', description: 'A luxury hotel located within the Burj Khalifa, with exclusive access to The Dubai Mall.' },
    { slug: 'kempinski-the-boulevard-dubai', name: 'Kempinski The Boulevard Dubai', city: 'Dubai', country: 'UAE', category: 'Hotel', description: 'A 73-storey hotel with direct access to The Dubai Mall, Dubai Opera, and the Burj Khalifa/Dubai Mall Metro Station.' },
    { slug: 'difc-dubai', name: 'Dubai International Financial Centre (DIFC)', city: 'Dubai', country: 'UAE', category: 'Business District', description: 'A leading financial hub between Downtown Dubai and Business Bay, home to global banks, law firms, and corporations.' },
    { slug: 'business-bay-dubai', name: 'Business Bay', city: 'Dubai', country: 'UAE', category: 'Business District', description: 'A major Dubai business district close to Downtown Dubai, known for its skyline and corporate towers.' },
    { slug: 'the-dubai-mall', name: 'The Dubai Mall', city: 'Dubai', country: 'UAE', category: 'Shopping Mall', description: 'One of the world\'s largest shopping malls, located in Downtown Dubai next to Burj Khalifa.' },
    { slug: 'ramada-downtown-abu-dhabi', name: 'Ramada Downtown Abu Dhabi', city: 'Abu Dhabi', country: 'UAE', category: 'Hotel', description: 'A hotel a short walk from Abu Dhabi Mall and the city\'s downtown business district.' },
    { slug: 'abu-dhabi-mall', name: 'Abu Dhabi Mall', city: 'Abu Dhabi', country: 'UAE', category: 'Shopping Mall', description: 'A major shopping mall in downtown Abu Dhabi.' },
];

export function getGccCityLocationBySlug(slug: string): GccCityLocation | undefined {
    return gccCityLocations.find((l) => l.slug === slug);
}

export function getAllGccCityLocationSlugs(): string[] {
    return gccCityLocations.map((l) => l.slug);
}
