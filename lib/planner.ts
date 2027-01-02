import { fares } from './fares';
import { dammamAirportSar } from './dammam-airport-prices';

type Locale = 'en' | 'ar';
export type Country = 'bh' | 'sa' | 'kw' | 'qa';

export interface PlannerPlace {
  id: string;
  country: Country;
  en: string;
  ar: string;
}

/** Cities and airports the trip planner offers, grouped by country in this order. */
export const plannerPlaces: PlannerPlace[] = [
  { id: 'manama', country: 'bh', en: 'Manama (Bahrain)', ar: 'المنامة (البحرين)' },
  { id: 'bah', country: 'bh', en: 'Bahrain Airport (BAH)', ar: 'مطار البحرين (BAH)' },
  { id: 'khobar', country: 'sa', en: 'Al Khobar', ar: 'الخبر' },
  { id: 'dhahran', country: 'sa', en: 'Dhahran', ar: 'الظهران' },
  { id: 'dammam', country: 'sa', en: 'Dammam', ar: 'الدمام' },
  { id: 'dmm', country: 'sa', en: 'Dammam Airport (DMM)', ar: 'مطار الدمام (DMM)' },
  { id: 'qatif', country: 'sa', en: 'Qatif', ar: 'القطيف' },
  { id: 'ras-tanura', country: 'sa', en: 'Ras Tanura', ar: 'رأس تنورة' },
  { id: 'jubail', country: 'sa', en: 'Jubail', ar: 'الجبيل' },
  { id: 'abqaiq', country: 'sa', en: 'Abqaiq', ar: 'بقيق' },
  { id: 'al-ahsa', country: 'sa', en: 'Al Ahsa (Hofuf)', ar: 'الأحساء (الهفوف)' },
  { id: 'khafji', country: 'sa', en: 'Khafji', ar: 'الخفجي' },
  { id: 'hafar-al-batin', country: 'sa', en: 'Hafar Al Batin', ar: 'حفر الباطن' },
  { id: 'riyadh', country: 'sa', en: 'Riyadh', ar: 'الرياض' },
  { id: 'al-kharj', country: 'sa', en: 'Al Kharj', ar: 'الخرج' },
  { id: 'buraidah', country: 'sa', en: 'Buraidah', ar: 'بريدة' },
  { id: 'unaizah', country: 'sa', en: 'Unaizah', ar: 'عنيزة' },
  { id: 'hail', country: 'sa', en: 'Hail', ar: 'حائل' },
  { id: 'madinah', country: 'sa', en: 'Madinah', ar: 'المدينة المنورة' },
  { id: 'makkah', country: 'sa', en: 'Makkah', ar: 'مكة المكرمة' },
  { id: 'jeddah', country: 'sa', en: 'Jeddah', ar: 'جدة' },
  { id: 'taif', country: 'sa', en: 'Taif', ar: 'الطائف' },
  { id: 'yanbu', country: 'sa', en: 'Yanbu', ar: 'ينبع' },
  { id: 'alula', country: 'sa', en: 'AlUla', ar: 'العلا' },
  { id: 'tabuk', country: 'sa', en: 'Tabuk', ar: 'تبوك' },
  { id: 'al-baha', country: 'sa', en: 'Al Baha', ar: 'الباحة' },
  { id: 'abha', country: 'sa', en: 'Abha', ar: 'أبها' },
  { id: 'jizan', country: 'sa', en: 'Jizan', ar: 'جازان' },
  { id: 'najran', country: 'sa', en: 'Najran', ar: 'نجران' },
  { id: 'kuwait', country: 'kw', en: 'Kuwait City', ar: 'مدينة الكويت' },
  { id: 'doha', country: 'qa', en: 'Doha', ar: 'الدوحة' },
];

const countryNames: Record<Country, Record<Locale, string>> = {
  bh: { en: 'Bahrain', ar: 'البحرين' },
  sa: { en: 'Saudi Arabia', ar: 'السعودية' },
  kw: { en: 'Kuwait', ar: 'الكويت' },
  qa: { en: 'Qatar', ar: 'قطر' },
};

export const plannerGroups = (locale: Locale) =>
  (['bh', 'sa', 'kw', 'qa'] as const).map((c) => ({ label: countryNames[c][locale], places: plannerPlaces.filter((p) => p.country === c) }));

export const placeById = (id: string) => plannerPlaces.find((p) => p.id === id);

/** Main roads between neighbouring places: [from, to, km, driving minutes]. Other trips add these up. */
const roads: [string, string, number, number][] = [
  ['manama', 'bah', 8, 15], ['manama', 'khobar', 50, 55], ['bah', 'khobar', 57, 65],
  ['khobar', 'dhahran', 10, 15], ['khobar', 'dammam', 20, 25], ['dhahran', 'dammam', 20, 25],
  ['dammam', 'dmm', 40, 40], ['dhahran', 'dmm', 50, 45], ['khobar', 'dmm', 55, 50],
  ['dammam', 'qatif', 25, 30], ['qatif', 'dmm', 35, 35], ['qatif', 'ras-tanura', 40, 40], ['ras-tanura', 'dmm', 60, 70],
  ['dmm', 'jubail', 80, 60], ['dammam', 'jubail', 90, 65], ['qatif', 'jubail', 70, 60], ['ras-tanura', 'jubail', 65, 55],
  ['dmm', 'al-ahsa', 170, 120], ['dmm', 'abqaiq', 100, 75], ['dmm', 'al-kharj', 450, 295],
  ['dhahran', 'abqaiq', 70, 50], ['dammam', 'abqaiq', 75, 55], ['abqaiq', 'al-ahsa', 75, 55], ['khobar', 'al-ahsa', 145, 95],
  ['jubail', 'khafji', 215, 140], ['khafji', 'kuwait', 115, 85], ['riyadh', 'kuwait', 670, 435],
  ['al-ahsa', 'doha', 250, 180], ['khobar', 'doha', 330, 240], ['dammam', 'doha', 330, 240], ['riyadh', 'doha', 590, 390],
  ['dmm', 'riyadh', 400, 240], ['dammam', 'riyadh', 410, 250], ['khobar', 'riyadh', 430, 265], ['al-ahsa', 'riyadh', 330, 210],
  ['abqaiq', 'riyadh', 350, 215], ['dmm', 'hafar-al-batin', 470, 310], ['hafar-al-batin', 'riyadh', 480, 310],
  ['riyadh', 'al-kharj', 90, 70], ['al-ahsa', 'al-kharj', 300, 200],
  ['riyadh', 'buraidah', 350, 215], ['riyadh', 'unaizah', 355, 220], ['buraidah', 'unaizah', 35, 35],
  ['buraidah', 'hail', 290, 180], ['riyadh', 'hail', 640, 390], ['buraidah', 'madinah', 510, 310], ['unaizah', 'madinah', 490, 300],
  ['hail', 'madinah', 430, 270], ['hail', 'alula', 430, 280], ['hail', 'tabuk', 620, 400],
  ['madinah', 'alula', 330, 220], ['madinah', 'yanbu', 230, 150], ['madinah', 'makkah', 450, 280], ['madinah', 'jeddah', 415, 255],
  ['alula', 'tabuk', 290, 200], ['alula', 'yanbu', 330, 230], ['jeddah', 'yanbu', 330, 205],
  ['makkah', 'jeddah', 85, 70], ['makkah', 'taif', 90, 90], ['riyadh', 'taif', 780, 480],
  ['taif', 'al-baha', 220, 170], ['al-baha', 'abha', 340, 280], ['abha', 'jizan', 200, 175], ['jeddah', 'jizan', 710, 440],
  ['riyadh', 'abha', 940, 600], ['abha', 'najran', 280, 205], ['riyadh', 'najran', 950, 590], ['riyadh', 'al-baha', 900, 590],
];

/** Distances that already appear on a route page, so the planner never disagrees with it */
const published: [string, string, number, number][] = [
  ['manama', 'dammam', 70, 75], ['manama', 'dhahran', 55, 60], ['manama', 'kuwait', 480, 300], ['manama', 'doha', 370, 255],
  ['manama', 'al-ahsa', 195, 145], ['manama', 'riyadh', 480, 300],
  ['manama', 'jubail', 150, 125], ['manama', 'ras-tanura', 115, 95], ['manama', 'al-kharj', 540, 345],
];

const key = (a: string, b: string) => [a, b].sort().join('|');
const direct = new Map(published.map(([a, b, km, min]) => [key(a, b), { km, min }]));

const graph = new Map<string, { to: string; km: number; min: number }[]>();
for (const [a, b, km, min] of roads) {
  graph.set(a, [...(graph.get(a) ?? []), { to: b, km, min }]);
  graph.set(b, [...(graph.get(b) ?? []), { to: a, km, min }]);
}

/** Shortest road by driving time. Trips from Bahrain Airport use the published Manama figure, as it is about as far from the Causeway. */
export function roadBetween(from: string, to: string): { km: number; min: number } | null {
  if (from === to) return null;
  const asManama = (id: string) => (id === 'bah' ? 'manama' : id);
  const known = direct.get(key(asManama(from), asManama(to)));
  if (known) return known;
  const best = new Map([[from, { km: 0, min: 0 }]]);
  const done = new Set<string>();
  for (;;) {
    let here: string | undefined;
    best.forEach((v, id) => {
      if (!done.has(id) && (here === undefined || v.min < best.get(here)!.min)) here = id;
    });
    if (here === undefined) return null;
    const at = best.get(here)!;
    if (here === to) return at;
    done.add(here);
    for (const road of graph.get(here) ?? []) {
      const min = at.min + road.min;
      if (min < (best.get(road.to)?.min ?? Infinity)) best.set(road.to, { km: at.km + road.km, min });
    }
  }
}

const borders = {
  causeway: { en: 'King Fahd Causeway', ar: 'جسر الملك فهد' },
  salwa: { en: 'Salwa and Abu Samra', ar: 'سلوى وأبو سمرة' },
  khafji: { en: 'Khafji and Nuwaiseeb', ar: 'الخفجي والنويصيب' },
};

/** Borders crossed between two countries, all of which are reached through Saudi Arabia. */
export function bordersBetween(a: Country, b: Country, locale: Locale): string[] {
  if (a === b) return [];
  const gate: Partial<Record<Country, keyof typeof borders>> = { bh: 'causeway', qa: 'salwa', kw: 'khafji' };
  return [gate[a], gate[b]].flatMap((g) => (g ? [borders[g][locale]] : []));
}

const fareIds: Record<string, string> = { khobar: 'khobar', dammam: 'dammam', dmm: 'dammam-airport', jubail: 'jubail', 'al-ahsa': 'al-ahsa', riyadh: 'riyadh', kuwait: 'kuwait', doha: 'qatar' };

/** Published starting price for one drive, or undefined when the price is agreed on WhatsApp. */
export function startingPrice(from: string, to: string, locale: Locale): string | undefined {
  const bahrain = (id: string) => placeById(id)?.country === 'bh';
  const other = bahrain(from) ? to : bahrain(to) ? from : undefined;
  if (other) {
    const bhd = fares.find((f) => f.id === fareIds[other])?.bhd;
    return bhd && (locale === 'ar' ? `من ${bhd} ديناراً` : `From ${bhd} BHD`) || undefined;
  }
  // Prices inside Saudi Arabia are only published for trips that start at Dammam Airport
  const sar = from === 'dmm' ? dammamAirportSar[to] : undefined;
  return sar ? (locale === 'ar' ? `من ${sar} ريالاً` : `From ${sar} SAR`) : undefined;
}

/** Rounded to 5 km for short drives and 10 km for long ones, since routes inside cities differ. */
export const roundKm = (km: number) => (km < 100 ? Math.max(5, Math.round(km / 5) * 5) : Math.round(km / 10) * 10);

export function formatDrive(min: number, locale: Locale): string {
  const quarter = Math.max(15, Math.round(min / 15) * 15);
  const h = Math.floor(quarter / 60), m = quarter % 60;
  if (locale === 'ar') return [h && `${h} س`, m && `${m} د`].filter(Boolean).join(' و');
  return [h && `${h} h`, m && `${m} min`].filter(Boolean).join(' ');
}
