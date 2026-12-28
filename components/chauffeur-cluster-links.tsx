import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface ClusterLink {
    href: string;
    label: string;
}

const clusterLinks: ClusterLink[] = [
    { href: '/chauffeur-service', label: 'Hourly & Daily Chauffeur Hire' },
    { href: '/chauffeur-services/executive-chauffeur', label: 'Executive Car with Driver' },
    { href: '/corporate-travel', label: 'Corporate Travel Accounts' },
    { href: '/wedding-transport', label: 'Wedding Chauffeur & Convoys' },
    { href: '/chauffeur-services', label: 'Explore All Chauffeur Services' },
];

export function ChauffeurClusterLinks({ currentHref }: { currentHref: string }) {
    const links = clusterLinks.filter((l) => l.href !== currentHref);

    return (
        <section className="py-12 bg-white border-t border-slate-200">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h3 className="text-lg font-bold text-ink mb-4">Chauffeur Services</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {links.map((l) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            className="group flex items-center justify-between gap-2 bg-sand hover:bg-sand border border-slate-200 hover:border-gold/40 rounded-lg px-4 py-3 text-sm transition-colors"
                        >
                            <span className="text-slate-700 group-hover:text-gold-dark font-medium">{l.label}</span>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-gold-dark shrink-0" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
