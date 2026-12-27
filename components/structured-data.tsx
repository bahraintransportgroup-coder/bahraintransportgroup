'use client';

import { usePathname } from 'next/navigation';
import { getPageSchema, getSiteSchema, FAQ, Breadcrumb } from '@/lib/seo';

const DOMAIN = 'https://bahraintransportgroup.com';

/** Company-wide schema. Rendered once, by the site layout. */
export function SiteStructuredData({ locale }: { locale: 'en' | 'ar' }) {
    const url = `${DOMAIN}${usePathname()}`;
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getSiteSchema(url, locale)) }} />;
}

/** Schema for a page's own FAQs and breadcrumbs. */
export function StructuredData({ faqs, breadcrumbs }: { faqs?: FAQ[]; breadcrumbs?: Breadcrumb[] }) {
    const url = `${DOMAIN}${usePathname()}`;
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getPageSchema(url, faqs, breadcrumbs)) }} />;
}
