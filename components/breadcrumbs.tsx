import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

const DOMAIN = 'https://bahraintransportgroup.com';

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: DOMAIN },
            ...items.map((item, i) => ({
                '@type': 'ListItem',
                position: i + 2,
                name: item.label,
                item: item.href ? `${DOMAIN}${item.href}` : `${DOMAIN}#${item.label}`,
            })),
        ],
    };

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-x-1.5 gap-y-1 text-xs text-slate-500 mb-8">
                <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
                {items.map((item, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                        <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
                        {item.href ? (
                            <Link href={item.href} className="hover:text-amber-600 transition-colors">{item.label}</Link>
                        ) : (
                            <span className="text-slate-700 font-medium truncate max-w-[220px] sm:max-w-none" aria-current="page">{item.label}</span>
                        )}
                    </span>
                ))}
            </nav>
        </>
    );
}
