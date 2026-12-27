import Image from 'next/image';
import Link from 'next/link';

const services = [
  { name: 'City taxi', detail: 'Point-to-point rides across Manama, Muharraq and Riffa', href: '/city-taxi' },
  { name: 'Hotel pickup', detail: 'Door-to-door to and from any hotel or resort', href: '/hotel-pickup' },
  { name: 'Chauffeur service', detail: 'A private driver for the occasion or the day', href: '/chauffeur-service' },
  { name: 'Hire by the hour', detail: 'Car and driver for 4, 8 or 12 hours', href: '/city-tour' },
  { name: 'Corporate travel', detail: 'Meetings, delegations and roadshows', href: '/corporate-travel' },
  { name: 'Weddings and events', detail: 'Decorated cars and multi-car convoys', href: '/wedding-transport' },
  { name: 'Student transport', detail: 'Daily school and university runs', href: '/student-transport' },
  { name: 'Pet transport', detail: 'Vet visits, airport trips and relocations', href: '/pet-transport' },
];

export function HomeServices() {
  return (
    <section className="bg-sand py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-ink">
            <Image
              src="/hero/slide-4.webp"
              alt="Chauffeur holding a name board beside a black car at Bahrain International Airport"
              fill
              sizes="(min-width: 1024px) 660px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">Met at the airport, by name</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-700">
              Your driver tracks the flight and waits in arrivals with a name board. If you land late, the pickup moves with you at no extra charge. Parking and tolls are already in the price.
            </p>
            <Link href="/airport-transfer" className="mt-7 inline-block rounded-md bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-ink-light">
              See airport transfers
            </Link>
          </div>
        </div>

        <h3 className="mt-20 font-display text-2xl text-ink lg:text-3xl">Every other kind of ride</h3>
        <ul className="mt-6 grid gap-x-8 border-t border-[#dcd5c5] sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.href} className="border-b border-[#dcd5c5]">
              <Link href={s.href} className="group block h-full py-5">
                <span className="block text-lg font-semibold text-ink group-hover:text-gold-dark">{s.name}</span>
                <span className="mt-1 block text-slate-600">{s.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
