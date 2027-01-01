'use client';

import { useEffect } from 'react';
import { CONSENT_EVENT, CONSENT_KEY, GA_ID, trackWhatsApp } from '@/lib/analytics';

function start() {
  if (window.gtag || location.pathname.startsWith('/admin') || localStorage.getItem(CONSENT_KEY) !== 'accepted') return;
  window.dataLayer = window.dataLayer || [];
  // Google's tag reads the arguments object itself, an array is ignored
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function placementOf(link: Element) {
  if (link.closest('[data-wa]')) return link.closest('[data-wa]')!.getAttribute('data-wa')!;
  if (link.closest('table')) return 'price_table';
  if (link.closest('footer')) return 'footer';
  return 'page';
}

/** Google Analytics, loaded only after the visitor accepts cookies. Counts every WhatsApp link on the site. */
export function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href*="wa.me/"]');
      if (link) trackWhatsApp(placementOf(link));
    };
    start();
    window.addEventListener(CONSENT_EVENT, start);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener(CONSENT_EVENT, start);
      document.removeEventListener('click', onClick, true);
    };
  }, []);
  return null;
}
