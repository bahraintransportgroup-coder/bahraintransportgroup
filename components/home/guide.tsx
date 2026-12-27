import Link from 'next/link';
import { Plus } from 'lucide-react';
import { homeFaqs } from '@/lib/home-faqs';
import { governorates } from '@/lib/locations';

const comparison = [
  ['Price', 'Changes with demand', 'Fixed before you book'],
  ['Vehicle', 'Whichever is nearby', 'The one you choose'],
  ['Airport meet and greet', 'Not included', 'Included'],
  ['Crossing to Saudi Arabia', 'Depends on the driver', 'Same car all the way'],
];

const guides = [
  { title: 'What a taxi in Bahrain should cost', href: '/blog/bahrain-taxi-prices' },
  { title: 'Uber, Careem or a private driver?', href: '/blog/uber-vs-careem-vs-btg-bahrain' },
  { title: 'Crossing the King Fahd Causeway', href: '/blog/saudi-visa-king-fahad-causeway' },
];

export function HomeGuide() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <section className="bg-white py-20 lg:py-28" id="comprehensive-guide">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div>
            <h2 className="[text-wrap:balance] font-display text-4xl text-ink lg:text-5xl">Questions before you book</h2>
            <p className="mt-5 text-lg text-slate-600">
              Something else? <Link href="/help-center" className="font-semibold text-gold-dark underline underline-offset-4">Visit the help center</Link>.
            </p>
          </div>
          <div className="border-t border-slate-200">
            {homeFaqs.map((f) => (
              <details key={f.question} className="group border-b border-slate-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <Plus className="h-5 w-5 shrink-0 text-gold-dark transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-2xl pb-6 leading-relaxed text-slate-700">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8 leading-relaxed text-slate-700">
            <div>
              <h2 className="font-display text-3xl text-ink">Taxi service in Bahrain, explained</h2>
              <p className="mt-4">
                Bahrain Transport Group runs pre-booked private taxis and chauffeur cars for visitors, families and companies. If you are searching for a taxi near you, message us with your location and we send a driver, day or night.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">Getting from Bahrain Airport to Manama</h3>
              <p className="mt-2">
                A fixed-rate private taxi to central Manama is typically 12 to 15 BHD, including airport parking and tolls. Your driver meets you in arrivals with a name board.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">What decides the price</h3>
              <p className="mt-2">
                The vehicle you choose and the distance. Tolls, airport parking and standard waiting time are in the quote, and it does not change for traffic, rain or Grand Prix weekend. Try the{' '}
                <Link href="/fare-calculator" className="font-semibold text-gold-dark underline underline-offset-4">fare calculator</Link>.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">Changing your plans</h3>
              <p className="mt-2">You can cancel up to 2 hours before pickup without a penalty.</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-ink">Private driver or ride-hailing app?</h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b-2 border-gold text-sm text-slate-600">
                    <th scope="col" className="py-3 pr-4 font-medium"><span className="sr-only">Feature</span></th>
                    <th scope="col" className="py-3 pr-4 font-medium">Apps and street cabs</th>
                    <th scope="col" className="py-3 font-semibold text-ink">Bahrain Transport</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(([feature, apps, btg]) => (
                    <tr key={feature} className="border-b border-slate-200 align-top">
                      <th scope="row" className="py-4 pr-4 font-medium text-ink">{feature}</th>
                      <td className="py-4 pr-4 text-slate-600">{apps}</td>
                      <td className="py-4 font-semibold text-ink">{btg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-12 text-xl font-semibold text-ink">Travel guides</h3>
            <ul className="mt-3 space-y-3">
              {guides.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="text-gold-dark underline underline-offset-4 hover:text-ink">{g.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24 border-t border-slate-200 pt-12">
          <h2 className="font-display text-3xl text-ink">Where we pick up</h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {governorates.map((gov) => (
              <div key={gov.name}>
                <h3 className="font-semibold text-ink">{gov.name}</h3>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {gov.locations.map((l) => (
                    <li key={l.slug}>
                      <Link href={`/locations/${l.slug}`} className="text-slate-600 hover:text-gold-dark hover:underline">{l.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
