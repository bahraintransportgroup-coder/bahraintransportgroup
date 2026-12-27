import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { routes, getRouteBySlug, RouteInfo } from '@/lib/routes-data';

function anchorFor(route: RouteInfo): string {
    if (route.direction === 'outbound') {
        return route.group === 'saudi-airport' ? `Bahrain to ${route.place} Transfer` : `Taxi from Bahrain to ${route.place}`;
    }
    return `${route.place} to Bahrain Taxi`;
}

interface Props {
    currentSlug: string;
}

export function RelatedRoutes({ currentSlug }: Props) {
    const current = getRouteBySlug(currentSlug);
    if (!current) return null;

    const partner = current.partner ? getRouteBySlug(current.partner) : undefined;

    const seenPlaces = new Set<string>([current.place]);
    const siblingPicks: RouteInfo[] = [];
    for (const r of routes) {
        if (r.slug === currentSlug || r.slug === current.partner) continue;
        if (r.group !== current.group) continue;
        if (r.direction !== current.direction) continue;
        if (seenPlaces.has(r.place)) continue;
        seenPlaces.add(r.place);
        siblingPicks.push(r);
        if (siblingPicks.length >= 3) break;
    }

    const crossHref = current.group === 'gcc-city' ? '/gcc-city-transfer' : '/saudi-causeway';
    const crossLabel = current.group === 'gcc-city' ? 'More GCC City Transfers' : 'King Fahd Causeway Taxi Service';

    const hubHref = current.group === 'saudi-airport' ? '/saudi-arabia-airports' : current.group === 'gcc-city' ? '/gcc-city-transfer' : current.direction === 'inbound' ? '/saudi-to-bahrain-taxi' : '/saudi-city-transfer';
    const hubLabel = current.group === 'saudi-airport' ? 'All Saudi Arabia Airport Transfers' : current.group === 'gcc-city' ? 'All GCC City Transfers' : current.direction === 'inbound' ? 'All Saudi Cities to Bahrain' : 'All Saudi Cities';

    return (
        <section className="border-t border-slate-200 pt-12 mt-4">
            <h3 className="text-lg font-bold text-ink mb-4">Related Routes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {partner && (
                    <Link
                        href={`/${partner.slug}`}
                        className="group flex items-center justify-between gap-2 bg-sand hover:bg-sand border border-slate-200 hover:border-gold/40 rounded-lg px-4 py-3 text-sm transition-colors"
                    >
                        <span className="text-slate-700 group-hover:text-gold-dark font-medium">{anchorFor(partner)}</span>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-gold-dark shrink-0" />
                    </Link>
                )}
                {siblingPicks.map((r) => (
                    <Link
                        key={r.slug}
                        href={`/${r.slug}`}
                        className="group flex items-center justify-between gap-2 bg-sand hover:bg-sand border border-slate-200 hover:border-gold/40 rounded-lg px-4 py-3 text-sm transition-colors"
                    >
                        <span className="text-slate-700 group-hover:text-gold-dark font-medium">{anchorFor(r)}</span>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-gold-dark shrink-0" />
                    </Link>
                ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm text-slate-600">
                <Link href={crossHref} className="text-gold-dark font-semibold hover:text-gold-dark">{crossLabel}</Link>
                {hubHref && (
                    <span className="flex items-center gap-2">
                        <span className="text-slate-300">·</span>
                        <Link href={hubHref} className="text-gold-dark font-semibold hover:text-gold-dark">{hubLabel}</Link>
                    </span>
                )}
            </div>
        </section>
    );
}
