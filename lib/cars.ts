import { fleetVehicles } from './fleet';
import { fleetAr } from './ar/fleet';

export interface Car { slug: string; name: string; seats: number; bags: number; type: string; bestFor: string }

const types = { en: { Standard: 'Sedan', Van: 'Family van', Luxury: 'Luxury' }, ar: { Standard: 'سيدان', Van: 'فان عائلي', Luxury: 'فاخرة' } };

const bestForAr: Record<string, string> = {
  'toyota-camry': 'المسافر الفرد ورحلات العمل وتوصيل المطار لشخص أو شخصين',
  'hyundai-sonata': 'المشاوير الأطول لمن يريد مقاعد جلدية دون حجز سيارة فاخرة',
  'kia-carnival': 'العائلات من 5 إلى 7 أشخاص والمجموعات مع حقائب كثيرة',
  'gmc-yukon': 'وفود الشركات وعبور الجسر والمجموعات التي تحمل حقائب كبيرة',
  'ford-expedition': 'المجموعات حتى 7 أشخاص مع حقائب قليلة',
  'mercedes-e-class': 'كبار الضيوف ورجال الأعمال',
  'bmw-5-series': 'رجال الأعمال والمناسبات',
};
const bestForEn: Record<string, string> = {
  'toyota-camry': 'Solo travelers, business trips and airport rides for one or two',
  'hyundai-sonata': 'Longer rides with leather seats, without booking a luxury car',
  'kia-carnival': 'Families of 5 to 7 and groups with a lot of bags',
  'gmc-yukon': 'Company delegations, Causeway trips and groups with large bags',
  'ford-expedition': 'Groups of up to 7 with fewer bags',
  'mercedes-e-class': 'VIP guests and executives',
  'bmw-5-series': 'Executives and events',
};

/** Short car facts for the comparison and the trip planner. Seats and bags come from lib/fleet. */
export function carsFor(locale: 'en' | 'ar'): Car[] {
  return fleetVehicles.map((v) => ({
    slug: v.slug,
    name: locale === 'ar' ? fleetAr[v.slug]?.name ?? v.name : v.name,
    seats: v.passengers,
    bags: v.luggage,
    type: types[locale][v.category],
    bestFor: (locale === 'ar' ? bestForAr : bestForEn)[v.slug] ?? '',
  }));
}
