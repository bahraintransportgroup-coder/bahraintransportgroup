export const PHONE_E164 = '+97335319157';
export const PHONE_DISPLAY = '+973 3531 9157';
export const TEL_HREF = `tel:${PHONE_E164}`;

export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${PHONE_E164.slice(1)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
