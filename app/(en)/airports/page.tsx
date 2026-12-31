import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Plane, Shield, Navigation, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { airports, AirportCategory } from '@/lib/airports';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Airports & Air Bases | Taxi Transfer Directory',
    description: 'Every airport, air base, and heliport in the Kingdom of Bahrain, with fixed-rate taxi transfer options for each.',
    keywords: 'bahrain airports, bahrain international airport taxi, bahrain air bases, bahrain heliports taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/airports',
});

const categories: AirportCategory[] = ['International Airports', 'Military Air Bases', 'Helipads & Airfields'];

export default function AirportsIndexPage() {
    return (
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain <span className="text-gold">Airports & Air Bases</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Every airport, air base, and heliport across the Kingdom, with fixed-rate taxi transfers to and from each.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="airports" />

                {categories.map((category) => {
                    const items = airports.filter((a) => a.category === category);
                    if (items.length === 0) return null;
                    const Icon = category === 'International Airports' ? Plane : category === 'Military Air Bases' ? Shield : Navigation;

                    return (
                        <div key={category} className="mb-16">
                            <h2 className="text-2xl text-ink mb-6 flex items-center gap-2 font-display">
                                <Icon className="w-6 h-6 text-gold-dark" /> {category}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((airport) => (
                                    <Link
                                        key={airport.slug}
                                        href={`/airports/${airport.slug}`}
                                        className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{airport.name}</p>
                                            <p className="text-xs text-slate-600 mt-1">{airport.codes && `${airport.codes} • `}{airport.location}</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}
                <section className="mt-16">
                    <h2 className="text-3xl text-ink mb-6 font-display">How do you get from Bahrain Airport to your hotel?</h2>
                    <p className="mb-4 text-lg leading-relaxed text-slate-700">Bahrain International Airport (BAH) in Muharraq is the only airport in Bahrain with scheduled passenger flights. It has one passenger terminal, so there is no terminal to choose when you book.</p><p className="mb-4 text-lg leading-relaxed text-slate-700">You can take a metered taxi from the rank, book an app ride, or have a driver waiting for you. A pre-booked car makes the most sense with children, several bags, a late-night arrival or an onward trip to Saudi Arabia.</p><p className="mb-4 text-lg leading-relaxed text-slate-700">Military bases and heliports are listed for reference. Pickups there depend on access permission, so contact us before you book.</p>
                </section>
                <div className="mt-16"><TripInfo /></div>
                <section className="mb-4">
                    <h2 className="text-3xl text-ink mb-8 font-display">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h3 className="font-bold text-ink mb-2">How long is the drive from Bahrain Airport to Manama?</h3>
                            <p className="text-slate-600">Usually 15 to 20 minutes, depending on traffic.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h3 className="font-bold text-ink mb-2">Where will the driver meet me?</h3>
                            <p className="text-slate-600">Inside the arrivals hall, after baggage claim, with a sign showing your name.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h3 className="font-bold text-ink mb-2">What if my flight is late?</h3>
                            <p className="text-slate-600">We track your flight and adjust the pickup. A delayed flight does not add a waiting fee.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h3 className="font-bold text-ink mb-2">Can I go straight from the airport to Saudi Arabia?</h3>
                            <p className="text-slate-600">Yes. The same car takes you across the King Fahd Causeway to Khobar, Dammam or Riyadh. The toll is included in your fixed price.</p>
                        </div>
                    </FaqGrid>
                </section>
            </div>

            <CTASection />
        </div>
    );
}
