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
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain <span className="text-amber-600">Airports & Air Bases</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Every airport, air base, and heliport across the Kingdom, with fixed-rate taxi transfers to and from each.
                    </p>
                </div>

                {categories.map((category) => {
                    const items = airports.filter((a) => a.category === category);
                    if (items.length === 0) return null;
                    const Icon = category === 'International Airports' ? Plane : category === 'Military Air Bases' ? Shield : Navigation;

                    return (
                        <div key={category} className="mb-16">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Icon className="w-6 h-6 text-amber-600" /> {category}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((airport) => (
                                    <Link
                                        key={airport.slug}
                                        href={`/airports/${airport.slug}`}
                                        className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{airport.name}</p>
                                            <p className="text-xs text-slate-500 mt-1">{airport.codes && `${airport.codes} • `}{airport.location}</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}
                <section className="mt-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-6 font-display">How do you get from Bahrain Airport to your hotel?</h2>
                    <p className="mb-4 text-lg leading-relaxed text-slate-700">Bahrain International Airport (BAH) in Muharraq is the only airport in Bahrain with scheduled passenger flights. It has one passenger terminal, so there is no terminal to choose when you book.</p><p className="mb-4 text-lg leading-relaxed text-slate-700">You can take a metered taxi from the rank, book an app ride, or have a driver waiting for you. A pre-booked car makes the most sense with children, several bags, a late-night arrival or an onward trip to Saudi Arabia.</p><p className="mb-4 text-lg leading-relaxed text-slate-700">Military bases and heliports are listed for reference. Pickups there depend on access permission, so contact us before you book.</p>
                </section>
                <div className="mt-16"><TripInfo /></div>
                <section className="mb-4">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 font-display">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-2">How long is the drive from Bahrain Airport to Manama?</h3>
                            <p className="text-slate-600">Usually 15 to 20 minutes, depending on traffic.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-2">Where will the driver meet me?</h3>
                            <p className="text-slate-600">Inside the arrivals hall, after baggage claim, with a sign showing your name.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-2">What if my flight is late?</h3>
                            <p className="text-slate-600">We track your flight and adjust the pickup. A delayed flight does not add a waiting fee.</p>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-2">Can I go straight from the airport to Saudi Arabia?</h3>
                            <p className="text-slate-600">Yes. The same car takes you across the King Fahd Causeway to Khobar, Dammam or Riyadh. The toll is included in your fixed price.</p>
                        </div>
                    </FaqGrid>
                </section>
            </div>

            <CTASection />
        </div>
    );
}
