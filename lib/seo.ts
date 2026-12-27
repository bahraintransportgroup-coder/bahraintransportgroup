import { PHONE_E164 } from '@/lib/contact';
import { hasArabicPage } from '@/lib/arabic-pages';
import { Metadata } from 'next';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
}

function getLocaleAlternates(canonicalUrl: string) {
  try {
    const url = new URL(canonicalUrl);
    const isAr = url.pathname === '/ar' || url.pathname.startsWith('/ar/');
    const enPath = isAr ? (url.pathname.replace(/^\/ar/, '') || '/') : url.pathname;
    const arPath = isAr ? url.pathname : (url.pathname === '/' ? '/ar' : `/ar${url.pathname}`);
    // Never point search engines at an Arabic page that does not exist
    if (!isAr && !hasArabicPage(enPath)) return null;
    const base = `${url.protocol}//${url.host}`;
    return { en: `${base}${enPath}`, ar: `${base}${arPath}` };
  } catch {
    return null;
  }
}

const TITLE_LIMIT = 65;
const DESCRIPTION_LIMIT = 160;

/** Adds the brand once, and only when the result still fits in a search result. */
function fitTitle(title: string, siteName: string): string {
  if (title.includes(siteName)) return title;
  const segments = title.split(' | ');
  while (segments.length > 1 && segments.join(' | ').length > TITLE_LIMIT) segments.pop();
  const base = segments.join(' | ');
  const branded = `${base} | ${siteName}`;
  return branded.length <= TITLE_LIMIT ? branded : base;
}

/** Search engines cut long descriptions mid-word, so end on a full sentence or word instead. */
function fitDescription(description: string): string {
  if (description.length <= DESCRIPTION_LIMIT) return description;
  const cut = description.slice(0, DESCRIPTION_LIMIT);
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  if (sentenceEnd >= 90) return cut.slice(0, sentenceEnd + 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:—–-]+$/, '')}…`;
}

export function generateSEO({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = '/og-image.jpg',
}: SEOProps): Metadata {
  const isArabic = /\/ar(\/|$)/.test(canonicalUrl ?? '');
  const siteName = isArabic ? 'بحرين ترانسبورت جروب' : 'Bahrain Transport Group';
  const fullTitle = fitTitle(title, siteName);
  description = fitDescription(description);
  const localeAlternates = canonicalUrl ? getLocaleAlternates(canonicalUrl) : null;

  return {
    metadataBase: new URL('https://bahraintransportgroup.com'),
    title: fullTitle,
    description,
    keywords: keywords || 'taxi service near me, transport bahrain, taxi company near me, bah taxi, bah transportation, local cab service near me, 24 hour taxi near me, bah airport pickup, bahrain airport taxi, taxi service bahrain',
    authors: [{ name: siteName }],
    openGraph: {
      title: fullTitle,
      description,
      siteName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: isArabic ? 'ar_BH' : 'en_BH',
      type: 'website',
      url: canonicalUrl,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
    alternates: canonicalUrl ? {
      canonical: canonicalUrl.endsWith('/') ? canonicalUrl : `${canonicalUrl}/`,
      languages: localeAlternates ? {
        'en': localeAlternates.en,
        'ar': localeAlternates.ar,
        'x-default': localeAlternates.en,
      } : undefined,
    } : undefined,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Breadcrumb {
  name: string;
  item: string;
}

const SITE = 'https://bahraintransportgroup.com';

export function faqPageSchema(faqs: FAQ[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

/** Schema for one page's own content. The company itself is described once, in the site layout. */
export function getPageSchema(url: string, faqs?: FAQ[], breadcrumbs?: Breadcrumb[]) {
  const graph: object[] = [];
  if (faqs?.length) graph.push({ ...faqPageSchema(faqs), '@id': `${url}#faq` });
  if (breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Company, website and page schema, emitted once per page by the site layout. */
export function getSiteSchema(url: string, locale: 'en' | 'ar') {
  const path = url.replace(SITE, '');
  const pageType = path.includes('/about') ? 'AboutPage' : path.includes('/contact') ? 'ContactPage' : 'WebPage';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}/#website`,
        url: `${SITE}/`,
        name: 'Bahrain Transport Group',
        alternateName: 'BTG',
        inLanguage: ['en', 'ar'],
        publisher: { '@id': `${SITE}/#organization` },
      },
      {
        // One node for the company: a TaxiService is already a LocalBusiness and an Organization.
        '@type': 'TaxiService',
        '@id': `${SITE}/#organization`,
        name: 'Bahrain Transport Group',
        legalName: 'Bahrain Transport Group W.L.L.',
        alternateName: 'BTG',
        url: `${SITE}/`,
        logo: `${SITE}/favicon.svg`,
        image: `${SITE}/og-image.jpg`,
        description:
          'Pre-booked taxi and chauffeur company in Manama, Bahrain. Airport transfers, city rides and direct trips across the King Fahd Causeway to Saudi Arabia, at a price fixed before pickup.',
        foundingDate: '2014',
        telephone: PHONE_E164,
        email: 'info@bahraintransportgroup.com',
        currenciesAccepted: 'BHD, SAR, USD',
        paymentAccepted: 'Cash, Credit Card',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Building 1131, Road 2113, Block 321',
          addressLocality: 'Manama',
          addressRegion: 'Capital Governorate',
          addressCountry: 'BH',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 26.2285, longitude: 50.586 },
        hasMap: 'https://www.google.com/maps?cid=0xe9f79b1adfb4f3c0',
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'reservations',
          telephone: PHONE_E164,
          url: `https://wa.me/${PHONE_E164.replace('+', '')}`,
          availableLanguage: ['English', 'Arabic'],
        },
        areaServed: [
          { '@type': 'Country', name: 'Bahrain' },
          ...['Manama', 'Muharraq', 'Riffa', 'Juffair', 'Seef', 'Dammam', 'Khobar', 'Dhahran', 'Riyadh'].map((name) => ({
            '@type': 'City',
            name,
          })),
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Taxi and chauffeur services',
          itemListElement: [
            ['Bahrain Airport transfer', '/airport-transfer/'],
            ['Taxi from Bahrain to Saudi Arabia', '/saudi-causeway/'],
            ['City taxi in Bahrain', '/city-taxi/'],
            ['Chauffeur service', '/chauffeur-service/'],
            ['Hotel pickup', '/hotel-pickup/'],
            ['Corporate travel', '/corporate-travel/'],
          ].map(([name, href]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, url: `${SITE}${href}`, provider: { '@id': `${SITE}/#organization` } },
          })),
        },
        sameAs: [
          'https://www.facebook.com/bahraintransportgroup',
          'https://www.instagram.com/bahraintransportgroup',
          'https://x.com/bahraintransport',
          'https://www.linkedin.com/company/bahraintransportgroup',
        ],
      },
      {
        '@type': pageType,
        '@id': `${url}#webpage`,
        url,
        inLanguage: locale,
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': `${SITE}/#organization` },
      },
    ],
  };
}
