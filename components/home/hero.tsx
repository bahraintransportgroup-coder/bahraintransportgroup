import Image from 'next/image';
import { QuickBooking } from './quick-booking';

export function HomeHero() {
  return (
    <section className="bg-ink pt-[72px] text-white lg:grid lg:min-h-[min(100vh,820px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="relative h-52 sm:h-80 lg:order-2 lg:h-auto">
        <Image
          src="/hero/slide-5.webp"
          alt="Black Mercedes-Benz chauffeur car on the Manama corniche at night"
          fill
          priority
          sizes="(min-width: 1024px) 54vw, 100vw"
          className="object-cover object-[12%_80%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent lg:bg-gradient-to-r lg:via-30%" />
      </div>

      <div className="relative px-4 pb-14 pt-6 sm:px-6 lg:flex lg:flex-col lg:justify-center lg:py-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-6">
        <h1 className="font-display [text-wrap:balance] text-[2.375rem] leading-[1.12] sm:text-5xl lg:text-[2.75rem] xl:text-5xl">
          Your driver in Bahrain, at a fixed price
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-200">
          Airport transfers, city rides and Saudi Causeway crossings with Bahrain Transport Group, 24 hours a day.
        </p>
        <div className="mt-7 max-w-xl">
          <QuickBooking />
        </div>
      </div>
    </section>
  );
}
