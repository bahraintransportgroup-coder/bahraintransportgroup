/** Google Analytics 4 measurement ID. Nothing loads while this is empty. */
export const GA_ID: string = 'G-9D3V7Q7Y70';

export const CONSENT_KEY = 'btg-cookie-consent';
/** Fired by the cookie notice, so Analytics starts without a page reload */
export const CONSENT_EVENT = 'btg-cookie-consent-change';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Counts a tap that opens WhatsApp. Does nothing until the visitor has accepted cookies. */
export function trackWhatsApp(placement: string) {
  window.gtag?.('event', 'whatsapp_click', { placement });
}
