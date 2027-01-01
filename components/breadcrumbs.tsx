import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { SaveButton } from './tools/save-button';

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

const DOMAIN = 'https://bahraintransportgroup.com';

export function Breadcrumbs({ items, locale = 'en' }: { items: BreadcrumbItem[]; locale?: 'en' | 'ar' }) {
    const home = locale === 'ar' ? { label: 'الرئيسية', href: '/ar' } : { label: 'Home', href: '/' };
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: home.label, item: `${DOMAIN}${home.href}` },
            ...items.map((item, i) => ({
                '@type': 'ListItem',
                position: i + 2,
                name: item.label,
                // The last crumb is the current page, so it needs no link
                ...(item.href && { item: `${DOMAIN}${item.href}` }),
            })),
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <div className="mb-5 flex items-center justify-between gap-4 lg:mb-8">
            <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-x-1.5 gap-y-1 text-xs text-slate-600">
                <Link href={home.href} className="hover:text-gold-dark transition-colors">{home.label}</Link>
                {items.map((item, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                        <ChevronRight className="w-3 h-3 text-slate-300 shrink-0 rtl:rotate-180" />
                        {item.href ? (
                            <Link href={item.href} className="hover:text-gold-dark transition-colors">{item.label}</Link>
                        ) : (
                            <span className="text-slate-700 font-medium truncate max-w-[220px] sm:max-w-none" aria-current="page">{item.label}</span>
                        )}
                    </span>
                ))}
            </nav>
            <SaveButton locale={locale} className="-my-3.5 shrink-0 text-slate-700 hover:text-ink" />
            </div>
        </>
    );
}
