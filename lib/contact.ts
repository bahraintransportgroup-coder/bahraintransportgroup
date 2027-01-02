export const PHONE_E164 = '+97335319157';
export const PHONE_DISPLAY = '+973 3531 9157';
export const TEL_HREF = `tel:${PHONE_E164}`;

export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${PHONE_E164.slice(1)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

type Locale = 'en' | 'ar';

/** The details every customer fills in, in the order the dispatcher asks for them */
export const tripFields: Record<Locale, string[]> = {
  en: ['Date and time', 'Pickup location', 'Drop-off location', 'Number of passengers', 'Number of luggage bags'],
  ar: ['تاريخ ووقت الرحلة', 'موقع الاستلام', 'موقع الوصول', 'عدد الركاب', 'عدد الحقائب'],
};

/** Message followed by a short form, so the customer only fills in the blanks. Values already known can be passed by field position. */
export function withTripForm(message: string, known: Record<number, string | number> = {}): string {
  // The first letter decides, because English messages can hold an Arabic place name
  const locale: Locale = /^[^a-z]*[\u0600-\u06FF]/i.test(message) ? 'ar' : 'en';
  const heading = locale === 'ar' ? 'تفاصيل رحلتي:' : 'My trip details:';
  return [message.trim(), '', heading, ...tripFields[locale].map((f, i) => `• ${f}: ${known[i] ?? ''}`)].join('\n');
}

/** WhatsApp link that opens with the message and the trip form */
export function tripHref(message: string, known?: Record<number, string | number>): string {
  return whatsappHref(withTripForm(message, known));
}
