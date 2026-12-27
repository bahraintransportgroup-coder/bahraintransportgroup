import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface RelatedLinkItem {
    slug: string;
    name: string;
    group?: string;
}

export interface CrossLink {
    href: string;
    label: string;
}

interface RelatedLinksProps {
    basePath: string;
    currentSlug: string;
    items: RelatedLinkItem[];
    currentGroup?: string;
    title?: string;
    hubHref: string;
    hubLabel: string;
    crossLinks?: CrossLink[];
    max?: number;
}

export function RelatedLinks({
    basePath,
    currentSlug,
    items,
    currentGroup,
    title = 'You Might Also Need',
    hubHref,
    hubLabel,
    crossLinks = [],
    max = 6,
}: RelatedLinksProps) {
    const candidates = items.filter((i) => i.slug !== currentSlug);
    const sameGroup = currentGroup ? candidates.filter((i) => i.group === currentGroup) : [];
    const otherGroup = candidates.filter((i) => !sameGroup.includes(i));
    const related = [...sameGroup, ...otherGroup].slice(0, max);

    return (
        <section className="border-t border-slate-200 pt-12 mt-4">
            {related.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-lg font-bold text-ink mb-4">{title}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {related.map((item) => (
                            <Link
                                key={item.slug}
                                href={`${basePath}/${item.slug}`}
                                className="group flex items-center justify-between gap-2 bg-sand hover:bg-sand border border-slate-200 hover:border-gold/40 rounded-lg px-4 py-3 text-sm transition-colors"
                            >
                                <span className="text-slate-700 group-hover:text-gold-dark font-medium">{item.name}</span>
                                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-gold-dark shrink-0" />
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            <div className="text-center text-sm text-slate-600">
                <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
                    <span>
                        See all{' '}
                        <Link href={hubHref} className="text-gold-dark font-semibold hover:text-gold-dark">
                            {hubLabel}
                        </Link>
                    </span>
                    {crossLinks.map((link) => (
                        <span key={link.href} className="flex items-center gap-2">
                            <span className="text-slate-300">·</span>
                            <Link href={link.href} className="text-gold-dark font-semibold hover:text-gold-dark">
                                {link.label}
                            </Link>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
