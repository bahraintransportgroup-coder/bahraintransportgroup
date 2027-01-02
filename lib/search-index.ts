import sitemap from '@/app/sitemap';
import { navigation } from './nav';
import { getArabicPage } from './ar/pages';
import { gulfRoutes, routeName, routeSlug } from './gulf-routes';
import { tourPlans } from './tour-plans';
import type { SearchEntry } from './search';

type Locale = 'en' | 'ar';
const SITE = 'https://bahraintransportgroup.com';

/** Names for pages whose address does not read well as a title. Everything else is named from its data or address. */
const names: Record<string, [en: string, ar: string]> = {
  '/': ['Bahrain Transport Group home', 'الصفحة الرئيسية'],
  '/trip-planner': ['Trip planner', 'مخطط الرحلة'],
  '/tour-plans': ['Tour plans', 'برامج الرحلات'],
  '/compare-cars': ['Compare cars', 'مقارنة السيارات'],
  '/gulf-road-trips': ['All Gulf road routes', 'كل الطرق البرية في الخليج'],
  '/dubai-to-riyadh-taxi': ['Dubai to Riyadh', 'دبي إلى الرياض'],
  '/abu-dhabi-to-riyadh-taxi': ['Abu Dhabi to Riyadh', 'أبوظبي إلى الرياض'],
  '/fare-calculator': ['Fare calculator and prices', 'حاسبة الأجرة والأسعار'],
  '/privacy-policy': ['Privacy policy', 'سياسة الخصوصية'],
  '/terms-and-conditions': ['Terms and conditions', 'الشروط والأحكام'],
  '/dammam-to-bahrain-taxi': ['Dammam to Bahrain taxi', 'تاكسي من الدمام إلى البحرين'],
  '/riyadh-to-bahrain-taxi': ['Riyadh to Bahrain taxi', 'تاكسي من الرياض إلى البحرين'],
  '/dammam-airport-to-bahrain-taxi': ['Dammam Airport to Bahrain taxi', 'تاكسي من مطار الدمام إلى البحرين'],
  '/blog/bahrain-taxi-prices': ['Bahrain taxi prices guide', 'دليل أسعار التاكسي في البحرين'],
  '/blog/uber-vs-taxi-bahrain': ['Uber or taxi in Bahrain', 'أوبر أم التاكسي في البحرين'],
  '/blog/bahrain-airport-transfers-guide': ['Bahrain Airport transfers guide', 'دليل توصيل مطار البحرين'],
  '/blog/top-5-best-taxi-companies-bahrain': ['Top 5 taxi companies in Bahrain', 'أفضل 5 شركات تاكسي في البحرين'],
  '/blog/best-taxi-bahrain-2026': ['Best taxi in Bahrain', 'أفضل تاكسي في البحرين'],
  '/blog/best-bahrain-to-riyadh-taxi-2026': ['Best Bahrain to Riyadh taxi', 'أفضل تاكسي من البحرين إلى الرياض'],
  '/blog/uber-vs-careem-vs-btg-bahrain': ['Uber, Careem or a private taxi', 'أوبر أو كريم أو تاكسي خاص'],
  '/blog/saudi-visa-king-fahad-causeway': ['Saudi visa at the King Fahd Causeway', 'التأشيرة السعودية عند جسر الملك فهد'],
  '/blog/bahrain-to-riyadh-flight-vs-taxi': ['Bahrain to Riyadh: flight or taxi', 'البحرين إلى الرياض: طائرة أم تاكسي'],
  '/blog/king-fahd-causeway-toll-price-2026': ['King Fahd Causeway toll price', 'رسوم جسر الملك فهد'],
  '/blog/bahrain-airport-taxi-pickup-guide': ['Where to find your taxi at Bahrain Airport', 'أين تجد التاكسي في مطار البحرين'],
};

const groups: [pattern: RegExp, en: string, ar: string][] = [
  [/^\/tour-plans/, 'Tour plan', 'برنامج رحلة'],
  [/^\/blog/, 'Guide', 'دليل'],
  [/^\/(fleet|compare-cars)/, 'Car', 'سيارة'],
  [/hotel-transfer/, 'Hotel', 'فندق'],
  [/^\/dammam-airport-taxi/, 'From Dammam Airport', 'من مطار الدمام'],
  [/^\/saudi-to-bahrain-taxi/, 'To Bahrain', 'إلى البحرين'],
  [/^\/saudi-city-transfer/, 'From Bahrain', 'من البحرين'],
  [/^\/(airports|saudi-arabia-airports)|airport/, 'Airport', 'مطار'],
  [/-to-|causeway/, 'Route', 'رحلة'],
  [/^\/locations/, 'Area in Bahrain', 'منطقة في البحرين'],
  [/^\/school-transfer/, 'School', 'مدرسة'],
  [/-transfer\//, 'Place', 'مكان'],
  [/^\/chauffeur-services|taxi|transport|travel|tour|pickup|chauffeur|-transfer/, 'Service', 'خدمة'],
];

const upper = new Set(['bic', 'gmc', 'bmw', 'suv', 'vip', 'gcc', 'uae', 'kfupm', 'lmra', 'npra']);
function readable(path: string): string {
  const words = (path.split('/').pop() ?? '').split('-').map((w) => (upper.has(w) ? w.toUpperCase() : /^(to|and|of|in|at|the|by|from)$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)));
  const text = words.join(' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** One entry per page in the sitemap, so search never offers a page that does not exist. */
export function buildSearchIndex(locale: Locale): SearchEntry[] {
  const fromNav = new Map<string, string>();
  for (const item of navigation[locale]) for (const l of item.links ?? (item.href ? [{ name: item.name, href: item.href }] : [])) fromNav.set(l.href, l.name);

  return sitemap().flatMap(({ url }) => {
    const href = url.replace(SITE, '').replace(/\/$/, '') || '/';
    const isArabic = href === '/ar' || href.startsWith('/ar/');
    if (isArabic !== (locale === 'ar')) return [];
    const path = href.replace(/^\/ar(?=\/|$)/, '') || '/';
    const plan = path.startsWith('/tour-plans/') && tourPlans.find((p) => path.endsWith(`/${p.slug}`));
    const gulf = gulfRoutes.find((r) => path === `/${routeSlug(r)}`);
    const title = (plan && plan.title[locale])
      || (gulf && routeName(gulf, locale))
      || names[path]?.[locale === 'ar' ? 1 : 0]
      || fromNav.get(href)
      || (isArabic ? getArabicPage(path.slice(1))?.props.title : readable(path));
    if (!title) return [];
    const group = groups.find(([pattern]) => pattern.test(path));
    // The address holds the English name, which helps on Arabic pages too
    return [{ h: url.replace(SITE, ''), t: title, g: group?.[locale === 'ar' ? 2 : 1] ?? '', k: path.replace(/[/-]+/g, ' ').trim() }];
  });
}
