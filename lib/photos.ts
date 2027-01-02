import { gulfRoutePhotos } from './gulf-routes';
import { bahrainHotels } from './hotels';
import { businessLocations } from './business-locations';
import { diplomaticIndustrialLocations } from './diplomatic-industrial';
import { entertainmentVenues } from './entertainment';
import { residentialLeisureLocations } from './residential-leisure';
import { goldenTriangleLocations } from './saudi-golden-triangle';
import { photos, type Photo, type PhotoKey } from './photo-data';

export type { Photo } from './photo-data';

/** Pages with their own photo. Paths have no language prefix or outer slashes. */
const byPath: Record<string, PhotoKey> = {
  about: 'manama-skyline',
  'airport-transfer': 'car-airport',
  blog: 'manama-from-muharraq',
  'chauffeur-service': 'car-hotel',
  'chauffeur-services': 'car-wtc',
  'city-taxi': 'bab-al-bahrain-night',
  'city-tour': 'bahrain-fort',
  contact: 'car-corniche',
  'corporate-travel': 'meeting-room',
  'fare-calculator': 'wtc',
  fleet: 'car-wtc',
  'help-center': 'car-airport',
  'hotel-pickup': 'car-hotel',
  locations: 'manama-from-muharraq',
  'locations/manama': 'manama-skyline',
  'locations/seef': 'bahrain-bay-aerial',
  'locations/juffair': 'fateh-mosque',
  'locations/karbabad': 'bahrain-fort',
  'pet-transport': 'dog-in-car',
  'saudi-causeway': 'causeway-island',
  'student-transport': 'classroom',
  'things-to-do': 'bahrain-fort',
  'wedding-transport': 'bouquet',

  // Routes
  'bahrain-to-dammam-taxi': 'causeway',
  'dammam-to-bahrain-taxi': 'dammam',
  'bahrain-to-khobar-taxi': 'khobar-tower',
  'khobar-to-bahrain-taxi': 'khobar-night',
  'manama-to-riyadh-taxi': 'riyadh',
  'riyadh-to-bahrain-taxi': 'riyadh-dusk',
  'routes/bahrain-to-dammam-taxi': 'causeway',
  'routes/bahrain-to-khobar-taxi': 'khobar-tower',
  'routes/manama-to-riyadh-taxi': 'riyadh',
  'bahrain-to-makkah-umrah-taxi': 'makkah',
  'makkah-to-bahrain-taxi': 'makkah',
  'bahrain-to-kuwait-taxi': 'kuwait',
  'kuwait-to-bahrain-taxi': 'kuwait',
  'bahrain-to-doha-taxi': 'doha',
  'doha-to-bahrain-taxi': 'doha-dhows',
  'bahrain-to-dubai-taxi': 'dubai',
  'dubai-to-bahrain-taxi': 'business-bay',
  'bahrain-to-abu-dhabi-taxi': 'abu-dhabi',
  'abu-dhabi-to-bahrain-taxi': 'abu-dhabi',
  ...gulfRoutePhotos,
  'gulf-road-trips': 'causeway',
  'dubai-to-riyadh-taxi': 'business-bay',
  'abu-dhabi-to-riyadh-taxi': 'abu-dhabi',
  'bahrain-to-jeddah-port-taxi': 'jeddah-port',
  'jeddah-port-to-bahrain-taxi': 'jeddah-port',
  'dammam-train-station-to-bahrain-taxi': 'dammam-train',

  // Directories
  airports: 'gulf-air',
  'saudi-arabia-airports': 'riyadh-airport',
  'saudi-city-transfer': 'riyadh-dusk',
  'saudi-to-bahrain-taxi': 'causeway-rail',
  'gcc-city-transfer': 'dubai',
  'dammam-hotel-transfer': 'dammam',
  'khobar-hotel-transfer': 'khobar-mosque',
  'saudi-golden-triangle-transfer': 'ithra',
  'bahrain-hotel-transfer': 'bahrain-bay-aerial',
  'bahrain-business-transfer': 'financial-harbour',
  'bahrain-landmark-transfer': 'fateh-mosque',
  'bahrain-venue-transfer': 'bahrain-bay-wharf',
  'bahrain-service-transfer': 'hospital-corridor',
  'bahrain-residential-transfer': 'amwaj',
  'bahrain-embassy-transfer': 'national-theatre',
  'bahrain-heritage-transfer': 'museum',
  'school-transfer': 'classroom',

  // Guides
  'blog/bahrain-taxi-prices': 'wtc',
  'blog/uber-vs-taxi-bahrain': 'bab-al-bahrain-night',
  'blog/bahrain-airport-transfers-guide': 'car-airport',
  'blog/top-5-best-taxi-companies-bahrain': 'car-wtc',
  'blog/bahrain-airport-taxi-pickup-guide': 'gulf-air',
  'blog/king-fahd-causeway-toll-price-2026': 'toll-plaza',
  'blog/saudi-visa-king-fahad-causeway': 'causeway-island',
  'blog/bahrain-to-riyadh-flight-vs-taxi': 'riyadh-airport',
  'blog/best-bahrain-to-riyadh-taxi-2026': 'riyadh',
  'blog/uber-vs-careem-vs-btg-bahrain': 'financial-harbour',
  'blog/best-taxi-bahrain-2026': 'car-corniche',

  // Bahrain airports
  'airports/bahrain-international-airport': 'gulf-air',
  'airports/muharraq-airport': 'causeway-bridge-bahrain',
  'airports/bic-heliport': 'bahrain-circuit',
  'airports/sakhir-air-base': 'airshow',
  'airports/shaikh-isa-air-base': 'tree-of-life',
  'airports/amwaj-heliport': 'amwaj',
  'airports/hawar-island-heliport': 'zallaq',
  'airports/bahrain-defense-force-heliport': 'riffa-fort',

  // Business, landmarks, heritage
  'bahrain-business-transfer/bahrain-world-trade-center': 'wtc',
  'bahrain-business-transfer/bahrain-financial-harbour': 'financial-harbour',
  'bahrain-business-transfer/bahrain-bay': 'bahrain-bay',
  'bahrain-landmark-transfer/bahrain-international-circuit': 'f1-circuit',
  'bahrain-landmark-transfer/al-fateh-grand-mosque': 'fateh-mosque',
  'bahrain-landmark-transfer/bahrain-international-exhibition-centre': 'manama-skyline',
  'bahrain-heritage-transfer/manama-souq': 'bab-al-bahrain',
  'bahrain-heritage-transfer/gold-souq-manama': 'souq',
  'bahrain-heritage-transfer/souq-al-baraha': 'bab-al-bahrain-night',
  'bahrain-heritage-transfer/souq-al-qaysariya': 'muharraq-house',
  'bahrain-heritage-transfer/bahrain-national-museum': 'museum',
  'bahrain-heritage-transfer/bahrain-fort-qalat-al-bahrain': 'bahrain-fort',
  'bahrain-heritage-transfer/beit-al-quran': 'beit-al-quran',
  'bahrain-heritage-transfer/bahrain-pearling-trail-muharraq': 'pearling',
  'bahrain-heritage-transfer/sheikh-isa-bin-ali-house': 'isa-bin-ali-house',
  'bahrain-heritage-transfer/bahrain-financial-harbour-marina': 'dhow',
  'bahrain-heritage-transfer/bahrain-yacht-club-marina': 'sitra-dhows',
  'bahrain-heritage-transfer/amwaj-marina': 'amwaj',
  'bahrain-heritage-transfer/exhibition-world-bahrain-grand-hall': 'bahrain-circuit',
  'bahrain-heritage-transfer/alnaseej-wedding-hall': 'bouquet',
  'bahrain-heritage-transfer/the-heaven-bahrain': 'bouquet',

  // Malls, cinemas, clubs
  'bahrain-venue-transfer/al-aali-mall': 'al-aali-mall',
  'bahrain-venue-transfer/vox-cinemas-city-centre-bahrain': 'cinema',
  'bahrain-venue-transfer/vox-cinemas-the-avenues': 'cinema',
  'bahrain-venue-transfer/cineco-seef': 'cinema',
  'bahrain-venue-transfer/epix-cinemas-dana-mall': 'cinema',
  'bahrain-venue-transfer/lost-paradise-of-dilmun': 'water-slides',
  'bahrain-venue-transfer/wahooo-waterpark': 'water-slides',
  'bahrain-residential-transfer/riffa-views': 'riffa-fort',

  // Eastern Province
  'saudi-golden-triangle-transfer/kfupm-dhahran': 'kfupm',

  // Gulf cities
  'gcc-city-transfer/the-dubai-mall': 'dubai-mall',
  'gcc-city-transfer/address-dubai-mall': 'dubai-mall',
  'gcc-city-transfer/business-bay-dubai': 'business-bay',

  'dammam-hotel-transfer/radisson-hotel-apartments-dammam-industrial-city': 'dammam',
  'khobar-hotel-transfer/hilton-al-khobar-king-fahd-causeway': 'causeway',
  'khobar-hotel-transfer/hilton-garden-inn-al-khobar-king-fahd-causeway': 'causeway',

  'fleet/toyota-camry': 'toyota-camry',
  'fleet/hyundai-sonata': 'hyundai-sonata',
  'fleet/kia-carnival': 'kia-carnival',
  'fleet/gmc-yukon': 'gmc-yukon',
  'fleet/ford-expedition': 'ford-expedition',
  'fleet/mercedes-e-class': 'mercedes-e-class',
  'fleet/bmw-5-series': 'bmw-5-series',

  'chauffeur-services/wedding-chauffeur': 'bouquet',
  'chauffeur-services/executive-chauffeur': 'car-hotel',
  'chauffeur-services/business-chauffeur': 'financial-harbour',
  'chauffeur-services/corporate-chauffeur': 'meeting-room',
};

/** Photos shared by pages of one kind; each page keeps the same one. */
const rotating: Record<string, PhotoKey[]> = {
  'chauffeur-services': ['car-hotel', 'car-wtc', 'car-corniche'],
  'dammam-hotel-transfer': ['dammam', 'hotel-lobby', 'dammam-airport'],
  'khobar-hotel-transfer': ['khobar-tower', 'khobar-mosque', 'khobar-night', 'hotel-lobby'],
  'bahrain-service-transfer': ['hospital-corridor'],
  'school-transfer': ['classroom', 'old-school'],
};

/** Airport routes run both ways: "bahrain-to-x-airport-taxi" and "x-airport-to-bahrain-taxi". */
const saudiAirports: Record<string, PhotoKey> = {
  dammam: 'dammam-airport',
  riyadh: 'riyadh-airport',
  jeddah: 'jeddah-airport',
  medina: 'madinah',
  qassim: 'buraidah',
  hail: 'hail',
  abha: 'asir',
  albaha: 'al-baha',
  aljawf: 'jouf',
  alula: 'alula',
  jizan: 'jizan',
  tabuk: 'tabuk',
  taif: 'taif-road',
  yanbu: 'yanbu',
};

const saudiCities: Record<string, PhotoKey> = {
  abha: 'abha',
  abqaiq: 'al-ahsa',
  'al-ahsa': 'al-ahsa',
  'al-baha': 'al-baha',
  'al-kharj': 'al-kharj',
  alula: 'hegra',
  arar: 'arar',
  buraidah: 'buraidah',
  dhahran: 'ithra',
  'hafar-al-batin': 'hafar',
  hail: 'hail',
  jeddah: 'jeddah',
  jizan: 'jizan',
  jubail: 'jubail',
  khafji: 'khafji',
  'khamis-mushait': 'asir',
  madinah: 'madinah',
  najran: 'najran',
  qatif: 'qatif',
  'ras-tanura': 'qatif',
  sakaka: 'jouf',
  tabuk: 'tabuk',
  taif: 'taif',
  unaizah: 'buraidah',
  yanbu: 'yanbu',
};

const gulfCities: [string, PhotoKey][] = [
  ['doha', 'doha-dhows'],
  ['regis', 'doha'],
  ['abu-dhabi', 'abu-dhabi'],
  ['', 'dubai'],
];

/** Nearest recognisable sight for each Bahrain town or district. */
const bahrainAreas: [RegExp, PhotoKey | PhotoKey[]][] = [
  [/amwaj|galali|samaheej|hawar/, 'amwaj'],
  [/diyar|dilmunia/, 'manama-from-muharraq'],
  [/arad\b|hidd/, 'arad-fort'],
  [/busaiteen/, 'causeway-bridge-bahrain'],
  [/muharraq/, 'muharraq-mosque'],
  [/bahrain.bay|avenues/, 'bahrain-bay'],
  [/financial.harbour/, 'financial-harbour'],
  [/diplomatic/, 'national-theatre'],
  [/juffair|adliya|mahooz|gudaibiya/, ['fateh-mosque', 'manama-from-muharraq']],
  [/seef|sanabis|karbabad|jid.ali/, ['bahrain-fort', 'bahrain-bay-aerial', 'al-aali-mall']],
  [/ras.rumman|hoora/, 'museum'],
  [/zinj|tubli|salmabad/, 'bahrain-bay-aerial'],
  [/barbar|diraz|bani.jamra|abu.saiba|budaiya|karranah|sehla|jurdab/, 'barbar-temple'],
  [/saar|janabiya|jasra|hamala|malkiya/, 'causeway-rail'],
  [/zallaq/, 'zallaq'],
  [/sitra|nuwaidrat|ekir|sanad/, 'sitra-dhows'],
  [/sakhir|southern/, 'bahrain-circuit'],
  [/awali|askar|jaww|durrat/, 'tree-of-life'],
  [/riffa|isa.town|hamad|aali/, 'riffa-fort'],
  [/./, ['manama-skyline', 'wtc', 'bab-al-bahrain', 'dhow']],
];

const areaOf = new Map<string, string>(
  [bahrainHotels, businessLocations, diplomaticIndustrialLocations, entertainmentVenues, residentialLeisureLocations]
    .flatMap((list) => list as { slug: string; area: string }[])
    .map((item) => [item.slug, item.area]),
);
const goldenTriangleCity = new Map(goldenTriangleLocations.map((l) => [l.slug, l.city]));

/** Same slug, same photo on every build. */
function pick(keys: PhotoKey | PhotoKey[], slug: string): PhotoKey {
  if (!Array.isArray(keys)) return keys;
  const sum = Array.from(slug).reduce((n, c) => n + c.charCodeAt(0), 0);
  return keys[sum % keys.length];
}

function keyFor(path: string): PhotoKey {
  if (byPath[path]) return byPath[path];

  const airport = path.match(/^bahrain-to-(\w+)-airport-taxi$/) ?? path.match(/^(\w+)-airport-to-bahrain-taxi$/);
  if (airport && saudiAirports[airport[1]]) return saudiAirports[airport[1]];

  const [section, slug = ''] = path.split('/');
  if (section === 'saudi-city-transfer' || section === 'saudi-to-bahrain-taxi') return saudiCities[slug] ?? 'causeway';
  if (section === 'dammam-airport-taxi') {
    if (!slug) return 'dammam-airport';
    const own: Record<string, PhotoKey> = { dammam: 'dammam', khobar: 'khobar-tower', riyadh: 'riyadh', makkah: 'makkah' };
    return own[slug] ?? saudiCities[slug];
  }
  if (section === 'gcc-city-transfer') return gulfCities.find(([part]) => slug.includes(part))![1];
  if (section === 'saudi-golden-triangle-transfer') {
    const city = goldenTriangleCity.get(slug);
    return city === 'Dammam' ? 'dammam' : city === 'Dhahran' ? 'ithra' : 'khobar-tower';
  }
  if (rotating[section]) return pick(rotating[section], slug);
  if (slug) {
    const place = `${section === 'locations' ? '' : areaOf.get(slug) ?? ''} ${slug}`.toLowerCase();
    return pick(bahrainAreas.find(([pattern]) => pattern.test(place))![1], slug);
  }
  return 'manama-skyline';
}

/** Photo for a page. `path` is the site path without `/ar`, e.g. "bahrain-hotel-transfer/gulf-hotel". */
export function photoFor(path: string): Photo {
  return photos[keyFor(path)];
}
