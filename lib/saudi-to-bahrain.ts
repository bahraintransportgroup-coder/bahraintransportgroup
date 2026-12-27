import { getRouteBySlug } from './routes-data';
import { saudiCities, type SaudiCity } from './saudi-cities';

/** What is different when the trip starts in this city and ends in Bahrain. */
const pickupNotes: Record<string, string> = {
  dhahran: 'We collect from homes, offices, the university and Ithra. For addresses inside an Aramco or university gate, meet the driver at the gate unless you can arrange a pass for the car.',
  qatif: 'We collect from Qatif, Tarout, Saihat and Safwa. The road to the Causeway passes Dammam and Khobar, so leave earlier if you travel in the late afternoon.',
  jubail: 'Tell us whether you are in Jubail Industrial City or the older town, and send the camp, compound or gate name. Groups going home through Bahrain Airport can share one van.',
  'ras-tanura': 'If you live or work inside a company compound, arrange a gate pass for the car or agree a meeting point outside. The road south runs through Safwa and Dammam before the Causeway.',
  abqaiq: 'We collect from homes, company housing and Abqaiq railway station. The road to the coast is direct, so the border queue is the main thing to plan for.',
  'al-ahsa': 'We collect from Hofuf, Mubarraz and the villages of the oasis. The border is busiest on Thursday evening, so book a morning pickup if you can.',
  khafji: 'We collect from Khafji and, if you have come from Kuwait, from the Saudi side of the border. The coast road goes south past Jubail to the Causeway.',
  'hafar-al-batin': 'Leave with a full day in hand. There are few services on the first part of the road, so we plan a fuel and rest stop before the coast.',
  'al-kharj': 'We collect from the city, the industrial area and nearby farms. The car joins the Riyadh to Dammam highway, so you do not have to change in Riyadh.',
  buraidah: 'Most of the journey is motorway, past Riyadh and on to the Eastern Province. An early morning start gets you to Bahrain by the evening.',
  unaizah: 'We can collect in Unaizah and Buraidah on the same booking, as they are close together. After that it is motorway for almost the whole journey.',
  hail: 'This is a full day on the road. We suggest a break in Al Qassim, or an overnight stop if you are travelling with children or older relatives.',
  madinah: 'We collect from hotels around the Prophet’s Mosque and from the airport. If you are finishing Umrah, tell us your checkout time and how many bags of Zamzam and gifts you carry, so we send the right car.',
  jeddah: 'We collect from hotels, homes and the airport. Pilgrims going home through Bahrain can add a pickup in Makkah, which is on the way.',
  taif: 'The road from Taif heads straight for Riyadh, which makes the capital the usual place to rest overnight.',
  yanbu: 'Say whether you are in Yanbu Al Bahr or Yanbu Industrial City. The drive crosses the whole country, so we plan it over two days.',
  tabuk: 'This is the longest trip on our list. We plan it over two days with a hotel stop, and agree the stop with you before you pay anything.',
  alula: 'We collect from resorts and guesthouses in the valley and from the airport. Mobile coverage is weak in places, so fix the meeting point with us in advance.',
  sakaka: 'The northern highway leads from Sakaka to the Gulf coast. It is quiet and long, and we recommend daylight driving for most of it.',
  arar: 'We follow the northern highway past Rafha and Hafar Al Batin towards the coast, with rest stops agreed before departure.',
  'al-baha': 'The first part is mountain road, so we prefer a morning start. An overnight stop in Riyadh breaks the journey well.',
  abha: 'We collect from Abha, Al Soudah and the airport. The drive goes through Riyadh, where most groups stay the night.',
  'khamis-mushait': 'We collect from Khamis Mushait and from Abha, which is close by. Plan for two days with a night in Riyadh.',
  najran: 'The desert road to Riyadh has long gaps between services, so we plan the fuel and rest stops with you before departure.',
  jizan: 'We collect from the city and from the Farasan ferry port. This is a two-day drive with a hotel stop on the way.',
};

export interface SaudiToBahrainCity extends SaudiCity {
  pickup: string;
  airportToBahrain?: { href: string; label: string };
}

export function getSaudiToBahrainCity(slug: string): SaudiToBahrainCity | undefined {
  const city = saudiCities.find((c) => c.slug === slug);
  if (!city) return undefined;
  const partner = getRouteBySlug(getRouteBySlug(city.airportHref?.slice(1) ?? '')?.partner ?? '');
  return {
    ...city,
    pickup: pickupNotes[slug],
    ...(partner && { airportToBahrain: { href: `/${partner.slug}`, label: `${partner.place} to Bahrain taxi` } }),
  };
}

export const saudiToBahrainPath = (slug: string) => `/saudi-to-bahrain-taxi/${slug}`;

/** Cities whose trip to Bahrain already has its own top-level page */
export const existingPagesToBahrain = [
  { name: 'Khobar', region: 'Eastern Province', km: 50, href: '/khobar-to-bahrain-taxi' },
  { name: 'Dammam', region: 'Eastern Province', km: 70, href: '/dammam-to-bahrain-taxi' },
  { name: 'Riyadh', region: 'Riyadh Region', km: 470, href: '/riyadh-to-bahrain-taxi' },
  { name: 'Makkah', region: 'Makkah Region', km: 1335, href: '/makkah-to-bahrain-taxi' },
];
