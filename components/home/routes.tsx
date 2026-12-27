import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const routes = [
  { to: 'Khobar', href: '/bahrain-to-khobar-taxi' },
  { to: 'Dammam', href: '/bahrain-to-dammam-taxi' },
  { to: 'Dammam Airport (DMM)', href: '/bahrain-to-dammam-airport-taxi' },
  { to: 'Riyadh', href: '/manama-to-riyadh-taxi' },
  { to: 'Makkah for Umrah', href: '/bahrain-to-makkah-umrah-taxi' },
  { to: 'Doha', href: '/bahrain-to-doha-taxi' },
  { to: 'Kuwait', href: '/bahrain-to-kuwait-taxi' },
  { to: 'Dubai', href: '/bahrain-to-dubai-taxi' },
];

export function HomeRoutes() {
  return (
    <section className="bg-ink text-white">
      <div className="relative h-64 sm:h-96 lg:h-[460px]">
        <Image
          src="/hero/slide-3.webp"
          alt="Black SUV crossing the King Fahd Causeway at sunset"
          fill
          sizes="100vw"
          className="object-cover object-[50%_75%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-16 lg:px-8 lg:pb-28">
        <div>
          <h2 className="[text-wrap:balance] font-display text-4xl lg:text-5xl">Across the Causeway in one car</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-200">
            No changing vehicles at the border. The same car and driver take you from your door in Bahrain to your door in Saudi Arabia or beyond, tolls included.
          </p>
          <Link href="/saudi-causeway" className="mt-7 inline-block rounded-md bg-gold px-6 py-3.5 font-semibold text-ink transition-colors hover:bg-gold-light">
            How the crossing works
          </Link>
        </div>
        <ul className="grid content-start border-t border-ink-line sm:grid-cols-2 sm:gap-x-8">
          {routes.map((r) => (
            <li key={r.href} className="border-b border-ink-line">
              <Link href={r.href} className="group flex items-center justify-between gap-4 py-4 text-lg transition-colors hover:text-gold-light">
                <span>Bahrain to {r.to}</span>
                <ArrowRight className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              </Link>
            </li>
          ))}
          <li className="pt-5 sm:col-span-2">
            <Link href="/saudi-city-transfer" className="font-semibold text-gold-light underline underline-offset-4 hover:text-white">
              See all Saudi cities
            </Link>
            <Link href="/saudi-to-bahrain-taxi" className="mt-3 block font-semibold text-gold-light underline underline-offset-4 hover:text-white sm:ms-8 sm:mt-0 sm:inline">
              Saudi Arabia to Bahrain
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
