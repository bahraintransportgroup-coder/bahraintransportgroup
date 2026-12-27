import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { fleetVehicles, type FleetVehicleEntry } from '@/lib/fleet';

const photos: Record<string, { src: string; alt: string; position: string }> = {
  'gmc-yukon': { src: '/hero/slide-1.webp', alt: 'Black GMC Yukon with chauffeur at the Bahrain World Trade Center', position: 'object-[20%_100%]' },
  'mercedes-e-class': { src: '/hero/slide-2.webp', alt: 'Chauffeur opening the door of a black Mercedes-Benz at a Manama hotel', position: 'object-[15%_60%]' },
};

const capacity = (v: FleetVehicleEntry) => `${v.passengers} passengers, ${v.luggage} bags`;

export function HomeFleet() {
  const featured = fleetVehicles.filter((v) => photos[v.slug]);
  const others = fleetVehicles.filter((v) => !photos[v.slug]);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">Choose your car</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          You book a specific vehicle, and that is the one that arrives.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {featured.map((v) => (
            <Link key={v.slug} href={`/fleet/${v.slug}`} className="group block">
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-ink">
                <Image
                  src={photos[v.slug].src}
                  alt={photos[v.slug].alt}
                  fill
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none ${photos[v.slug].position}`}
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl text-ink group-hover:text-gold-dark">{v.name}</h3>
                <span className="shrink-0 text-sm text-slate-600">{capacity(v)}</span>
              </div>
              <p className="mt-2 text-slate-600">{v.tagline}</p>
            </Link>
          ))}
        </div>

        <ul className="mt-14 grid border-t border-slate-200 md:grid-cols-2 md:gap-x-8">
          {others.map((v) => (
            <li key={v.slug} className="border-b border-slate-200">
              <Link href={`/fleet/${v.slug}`} className="group flex items-center justify-between gap-4 py-5">
                <span>
                  <span className="block text-lg font-semibold text-ink group-hover:text-gold-dark">{v.name}</span>
                  <span className="mt-0.5 block text-sm text-slate-600">{capacity(v)}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/fleet" className="mt-8 inline-block font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">
          Compare all vehicles
        </Link>
      </div>
    </section>
  );
}
