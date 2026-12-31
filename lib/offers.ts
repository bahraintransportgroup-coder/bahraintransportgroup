import { fares } from './fares';
import { dammamAirportSar } from './dammam-airport-prices';
import { whatsappHref } from './contact';

type Locale = 'en' | 'ar';

export interface Offer {
  /** Starting price for the page's route, ready to show. Missing when the page has no fixed route */
  price?: string;
  /** Trip name for the WhatsApp message, such as "Bahrain to Dammam" */
  trip?: string;
}

/** Pages for the way back to Bahrain. They share the price of the outbound route */
const toBahrain: Record<string, string> = {
  '/khobar-to-bahrain-taxi': 'khobar',
  '/dammam-to-bahrain-taxi': 'dammam',
  '/dammam-airport-to-bahrain-taxi': 'dammam-airport',
  '/riyadh-to-bahrain-taxi': 'riyadh',
  '/kuwait-to-bahrain-taxi': 'kuwait',
  '/doha-to-bahrain-taxi': 'qatar',
};

const clean = (pathname: string) => pathname.replace(/^\/ar(?=\/|$)/, '').replace(/\/$/, '') || '/';

/** Trip between Bahrain and a place on the price list, without the "by road" note */
export function tripName(place: string, back: boolean, locale: Locale): string {
  const name = place.replace(/, by road$|، بالطريق البري$/, '');
  if (locale === 'ar') return back ? `من ${name} إلى البحرين` : `من البحرين إلى ${name}`;
  return back ? `${name} to Bahrain` : `Bahrain to ${name}`;
}

/** Price and trip name that belong to a page. */
export function offerFor(pathname: string, locale: Locale): Offer {
  const path = clean(pathname);
  const isArabic = locale === 'ar';

  const sar = path.startsWith('/dammam-airport-taxi/') && dammamAirportSar[path.split('/')[2]];
  if (sar) return { price: isArabic ? `من ${sar} ريالاً` : `From ${sar} SAR` };

  const back = toBahrain[path];
  const fare = fares.find((f) => (back ? f.id === back : f.href === path));
  if (!fare) return {};
  const price = isArabic ? `من ${fare.bhd} ديناراً` : `From ${fare.bhd} BHD`;
  // The Causeway page covers every Saudi destination, so the customer names the trip
  if (fare.id === 'causeway') return { price };
  return { price, trip: tripName(fare[locale], Boolean(back), locale) };
}

/** Pages whose heading names one trip or place, so the heading can stand in for a missing trip name */
export function headingIsTrip(pathname: string): boolean {
  const path = clean(pathname);
  return !path.startsWith('/blog') && /-to-|-transfer\/|^\/(dammam-airport-taxi|locations|areas)\//.test(path);
}

/** WhatsApp link that opens with a short form to fill in, so the customer does not start from an empty chat. */
export function bookingHref(locale: Locale, trip?: string): string {
  return whatsappHref(
    locale === 'ar'
      ? ['مرحباً، أريد سعر تاكسي.', trip ? `الرحلة: ${trip}` : 'من:\nإلى:', 'التاريخ والوقت:', 'عدد الركاب:'].join('\n')
      : ['Hello, I would like a taxi price.', trip ? `Trip: ${trip}` : 'From:\nTo:', 'Date and time:', 'Passengers:'].join('\n'),
  );
}
