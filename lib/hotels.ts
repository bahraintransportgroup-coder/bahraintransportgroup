export type HotelCategory =
    | '5★ Luxury'
    | '4★'
    | '3★'
    | 'Business Hotel'
    | 'Resort'
    | 'Serviced Apartments'
    | 'Hotel Apartments'
    | 'Budget Hotel';

export interface Hotel {
    slug: string;
    name: string;
    category: HotelCategory;
    city: 'Dammam';
}

export interface BahrainHotel {
    slug: string;
    name: string;
    category: HotelCategory;
    area: string;
}

export const dammamHotels: Hotel[] = [
    { slug: 'rotana-corniche', name: 'Rotana Corniche', category: '5★ Luxury', city: 'Dammam' },
    { slug: 'sheraton-dammam-hotel-convention-centre', name: 'Sheraton Dammam Hotel & Convention Centre', category: '5★ Luxury', city: 'Dammam' },
    { slug: 'residence-inn-by-marriott-dammam', name: 'Residence Inn by Marriott Dammam', category: '4★', city: 'Dammam' },
    { slug: 'braira-al-dammam-hotel', name: 'Braira Al Dammam Hotel', category: '4★', city: 'Dammam' },
    { slug: 'novotel-dammam-business-park', name: 'Novotel Dammam Business Park', category: '4★', city: 'Dammam' },
    { slug: 'wyndham-garden-dammam', name: 'Wyndham Garden Dammam', category: '4★', city: 'Dammam' },
    { slug: 'park-inn-by-radisson-dammam', name: 'Park Inn by Radisson Dammam', category: '4★', city: 'Dammam' },
    { slug: 'radisson-hotel-apartments-dammam-industrial-city', name: 'Radisson Hotel & Apartments Dammam Industrial City', category: '4★', city: 'Dammam' },
    { slug: 'dammam-palace-hotel', name: 'Dammam Palace Hotel', category: '4★', city: 'Dammam' },
    { slug: 'golden-tulip-corniche-dammam', name: 'Golden Tulip Corniche Dammam', category: '4★', city: 'Dammam' },
    { slug: 'naviti-warwick-dammam', name: 'Naviti Warwick Dammam', category: '4★', city: 'Dammam' },
    { slug: 'howard-johnson-by-wyndham-dammam', name: 'Howard Johnson by Wyndham Dammam', category: '3★', city: 'Dammam' },
    { slug: 'eastyard-dammam-hotel', name: 'Eastyard Dammam Hotel', category: '3★', city: 'Dammam' },
    { slug: 'elaf-hotel', name: 'Elaf Hotel', category: '3★', city: 'Dammam' },
    { slug: 'beach-view-hotel', name: 'Beach View Hotel', category: '3★', city: 'Dammam' },
    { slug: 'carlton-al-moaibed-hotel', name: 'Carlton Al Moaibed Hotel', category: 'Business Hotel', city: 'Dammam' },
    { slug: 'morjan-resort', name: 'Morjan Resort', category: 'Resort', city: 'Dammam' },
    { slug: 'afam-residence-dammam', name: 'Afam Residence Dammam', category: 'Serviced Apartments', city: 'Dammam' },
    { slug: 'sendan-residence', name: 'Sendan Residence', category: 'Serviced Apartments', city: 'Dammam' },
    { slug: 'the-gate-hotel-apartments', name: 'The Gate Hotel & Apartments', category: 'Hotel Apartments', city: 'Dammam' },
    { slug: 'greek-home-dammam', name: 'Greek Home Dammam', category: 'Hotel Apartments', city: 'Dammam' },
    { slug: 'dammam-hotel', name: 'Dammam Hotel', category: 'Budget Hotel', city: 'Dammam' },
    { slug: 'karim-hotel', name: 'Karim Hotel', category: 'Budget Hotel', city: 'Dammam' },
    { slug: 'first-grand-hotel', name: 'First Grand Hotel', category: 'Business Hotel', city: 'Dammam' },
    { slug: 'boudl-al-corniche', name: 'Boudl Al Corniche', category: 'Serviced Apartments', city: 'Dammam' },
    { slug: 'boudl-al-shatea', name: 'Boudl Al Shatea', category: 'Serviced Apartments', city: 'Dammam' },
];

export function getDammamHotelBySlug(slug: string): Hotel | undefined {
    return dammamHotels.find((h) => h.slug === slug);
}

export function getAllDammamHotelSlugs(): string[] {
    return dammamHotels.map((h) => h.slug);
}

export const bahrainHotels: BahrainHotel[] = [
    { slug: 'four-seasons-hotel-bahrain-bay', name: 'Four Seasons Hotel Bahrain Bay', category: '5★ Luxury', area: 'Bahrain Bay' },
    { slug: 'the-ritz-carlton-bahrain', name: 'The Ritz-Carlton, Bahrain', category: '5★ Luxury', area: 'Seef' },
    { slug: 'intercontinental-bahrain', name: 'InterContinental Bahrain', category: '5★ Luxury', area: 'Manama' },
    { slug: 'conrad-bahrain-financial-harbour', name: 'Conrad Bahrain Financial Harbour', category: '5★ Luxury', area: 'Financial Harbour' },
    { slug: 'the-westin-city-centre-bahrain', name: 'The Westin City Centre Bahrain', category: '5★ Luxury', area: 'Seef' },
    { slug: 'le-meridien-city-centre-bahrain', name: 'Le Méridien City Centre Bahrain', category: '5★ Luxury', area: 'Seef' },
    { slug: 'sofitel-bahrain-zallaq-thalassa', name: 'Sofitel Bahrain Zallaq Thalassa Sea & Spa', category: '5★ Luxury', area: 'Zallaq' },
    { slug: 'raffles-al-areen-palace-bahrain', name: 'Raffles Al Areen Palace Bahrain', category: '5★ Luxury', area: 'Zallaq' },
    { slug: 'address-beach-resort-bahrain', name: 'Address Beach Resort Bahrain', category: '5★ Luxury', area: 'Zallaq' },
    { slug: 'gulf-hotel-bahrain', name: 'Gulf Hotel Bahrain', category: '5★ Luxury', area: 'Adliya' },
    { slug: 'downtown-rotana-bahrain', name: 'Downtown Rotana Bahrain', category: 'Business Hotel', area: 'Manama' },
    { slug: 'onyx-rotana', name: 'Onyx Rotana', category: 'Business Hotel', area: 'Seef' },
    { slug: 'swiss-belhotel-seef-bahrain', name: 'Swiss-Belhotel Seef Bahrain', category: 'Business Hotel', area: 'Seef' },
    { slug: 'mercure-grand-hotel-seef', name: 'Mercure Grand Hotel Seef', category: 'Business Hotel', area: 'Seef' },
    { slug: 'hilton-garden-inn-bahrain-bay', name: 'Hilton Garden Inn Bahrain Bay', category: 'Business Hotel', area: 'Bahrain Bay' },
    { slug: 'the-k-hotel-bahrain', name: 'The K Hotel Bahrain', category: 'Business Hotel', area: 'Juffair' },
    { slug: 'swiss-belsuites-admiral-juffair', name: 'Swiss-Belsuites Admiral Juffair', category: 'Business Hotel', area: 'Juffair' },
    { slug: 'palmyard-hotel', name: 'Palmyard Hotel', category: 'Business Hotel', area: 'Adliya' },
    { slug: 'the-seven-hotel', name: 'The Seven Hotel', category: 'Business Hotel', area: 'Juffair' },
    { slug: 'the-art-hotel-resort', name: 'The ART Hotel & Resort', category: 'Resort', area: 'Amwaj Islands' },
    { slug: 'vida-beach-resort-marassi-al-bahrain', name: 'Vida Beach Resort Marassi Al Bahrain', category: 'Resort', area: 'Amwaj Islands' },
    { slug: 'ramada-amwaj-islands-manama', name: 'Ramada Hotel & Suites by Wyndham Amwaj Islands Manama', category: 'Resort', area: 'Amwaj Islands' },
    { slug: 'solymar-hotel-beach', name: 'Solymar Hotel & Beach', category: 'Resort', area: 'Amwaj Islands' },
    { slug: 'gulf-suites-hotel-amwaj', name: 'Gulf Suites Hotel Amwaj', category: 'Serviced Apartments', area: 'Amwaj Islands' },
    { slug: 'gulf-executive-hotel-residence-juffair', name: 'Gulf Executive Hotel & Residence', category: 'Serviced Apartments', area: 'Juffair' },
    { slug: 'asdal-boutique-hotel-seef', name: 'Asdal Boutique Hotel Seef', category: '3★', area: 'Seef' },
    { slug: 'sheraton-bahrain-hotel', name: 'Sheraton Bahrain Hotel', category: '5★ Luxury', area: 'Manama' },
    { slug: 'wyndham-grand-manama', name: 'Wyndham Grand Manama', category: '5★ Luxury', area: 'Manama' },
    { slug: 'novotel-al-dana-resort', name: 'Novotel Al Dana Resort', category: 'Resort', area: 'Manama' },
    { slug: 'swiss-international-palace-hotel', name: 'Swiss International Palace Hotel', category: '4★', area: 'Gudaibiya, Manama' },
    { slug: 'ramee-baisan-hotel', name: 'Ramee Baisan Hotel', category: '4★', area: 'Manama' },
];

export function getBahrainHotelBySlug(slug: string): BahrainHotel | undefined {
    return bahrainHotels.find((h) => h.slug === slug);
}

export function getAllBahrainHotelSlugs(): string[] {
    return bahrainHotels.map((h) => h.slug);
}
