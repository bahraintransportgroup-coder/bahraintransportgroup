import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { getFleetVehicleBySlug } from '@/lib/fleet';
import type { ChauffeurClusterEntry } from '@/lib/chauffeur-clusters';

const linkClass = 'font-semibold text-gold-dark underline underline-offset-4 hover:text-ink';

/** Booking options, cars and checklist for a chauffeur page that has a `guide`. */
export function ChauffeurGuide({ guide }: { guide: NonNullable<ChauffeurClusterEntry['guide']> }) {
    const cars = guide.cars.rows.map((row) => ({ ...row, car: getFleetVehicleBySlug(row.slug)! }));

    return (
        <div className="mb-16 space-y-14">
            <section>
                <h2 className="mb-5 font-display text-3xl text-ink">{guide.options.heading}</h2>
                <dl className="border-t border-slate-200">
                    {guide.options.rows.map((row) => (
                        <div key={row.href} className="grid gap-x-6 gap-y-1 border-b border-slate-200 py-4 sm:grid-cols-[13rem_1fr_9.5rem]">
                            <dt className="font-semibold text-ink">{row.need}</dt>
                            <dd className="text-slate-700">{row.detail}</dd>
                            <dd><Link href={row.href} className={linkClass}>{row.link}</Link></dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section>
                <h2 className="mb-5 font-display text-3xl text-ink">{guide.cars.heading}</h2>
                <dl className="border-t border-slate-200">
                    {cars.map(({ slug, why, car }) => (
                        <div key={slug} className="grid gap-x-6 gap-y-1 border-b border-slate-200 py-4 sm:grid-cols-[13rem_1fr_9.5rem]">
                            <dt><Link href={`/fleet/${slug}`} className={linkClass}>{car.name}</Link></dt>
                            <dd className="text-slate-700">{why}</dd>
                            <dd className="text-slate-600">{car.passengers} people, {car.luggage} bags</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section>
                <h2 className="mb-5 font-display text-3xl text-ink">{guide.checklist.heading}</h2>
                <ul className="space-y-3">
                    {guide.checklist.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-slate-700">
                            <CheckCircle className="mt-1 h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                            {item}
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
