import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ClusterLink {
    href: string;
    label: string;
}

const clusterLinks: ClusterLink[] = [
    { href: '/chauffeur-service', label: 'Hourly & Daily Chauffeur Hire' },
    { href: '/corporate-travel', label: 'Corporate & Executive Chauffeur' },
    { href: '/wedding-transport', label: 'Wedding Chauffeur & Convoys' },
    { href: '/weekly-monthly-chauffeur-hire', label: 'Weekly & Monthly Chauffeur Hire' },
    { href: '/private-driver-bahrain', label: 'Private Driver in Bahrain' },
];

export function ChauffeurClusterLinks({ currentHref }: { currentHref: string }) {
    const links = clusterLinks.filter((l) => l.href !== currentHref);

    return (
        <section className="py-12 bg-white border-t border-slate-100">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Chauffeur Services</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {links.map((l) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            className="group flex items-center justify-between gap-2 bg-slate-50 hover:bg-amber-50 border border-slate-100 hover:border-amber-200 rounded-xl px-4 py-3 text-sm transition-colors"
                        >
                            <span className="text-slate-700 group-hover:text-amber-700 font-medium">{l.label}</span>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-amber-500 shrink-0" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
