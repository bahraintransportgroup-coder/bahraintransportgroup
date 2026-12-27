import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';

export interface Guide {
    href: string;
    label: string;
}

interface Props {
    guides: Guide[];
    title?: string;
}

export function RelatedGuides({ guides, title = 'Helpful Guides' }: Props) {
    if (guides.length === 0) return null;

    return (
        <section className="py-12 bg-sand border-t border-slate-200">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-lg font-bold text-ink mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-gold-dark" />
                    {title}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {guides.map((g) => (
                        <Link
                            key={g.href}
                            href={g.href}
                            className="group flex items-center justify-between gap-2 bg-white hover:bg-sand border border-slate-200 hover:border-gold/40 rounded-lg px-4 py-3 text-sm transition-colors"
                        >
                            <span className="text-slate-700 group-hover:text-gold-dark font-medium">{g.label}</span>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-gold-dark shrink-0" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
