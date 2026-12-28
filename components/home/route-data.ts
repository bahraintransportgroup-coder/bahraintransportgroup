import { getSaudiCityBySlug, existingCityPages } from '@/lib/saudi-cities';
import { saudiCitiesAr } from '@/lib/ar/saudi';
import { ar } from '@/lib/ar/areas';

export type Locale = 'en' | 'ar';

/** A place we drive to from Bahrain. `path` has no slashes at either end. */
export interface Destination { path: string; name: string; km?: number }

export function saudiCity(slug: string, locale: Locale): Destination {
  const city = getSaudiCityBySlug(slug)!;
  return { path: `saudi-city-transfer/${slug}`, name: locale === 'ar' ? saudiCitiesAr[slug].name : city.name, km: city.km };
}

/** Cities with their own top-level page: Khobar, Dammam, Riyadh and Makkah */
export function mainCity(name: string, locale: Locale): Destination {
  const city = existingCityPages.find((c) => c.name === name)!;
  return { path: city.href.slice(1), name: locale === 'ar' ? ar(name) : name, km: city.km };
}

export function gulfCities(locale: Locale): Destination[] {
  return [
    { path: 'bahrain-to-doha-taxi', name: locale === 'ar' ? 'الدوحة' : 'Doha' },
    { path: 'bahrain-to-kuwait-taxi', name: locale === 'ar' ? 'الكويت' : 'Kuwait' },
    { path: 'bahrain-to-dubai-taxi', name: locale === 'ar' ? 'دبي' : 'Dubai' },
    { path: 'bahrain-to-abu-dhabi-taxi', name: locale === 'ar' ? 'أبوظبي' : 'Abu Dhabi' },
  ];
}

export const distance = (km: number, locale: Locale) =>
  locale === 'ar' ? `نحو ${km.toLocaleString('en')} كم من المنامة` : `About ${km.toLocaleString('en')} km from Manama`;
