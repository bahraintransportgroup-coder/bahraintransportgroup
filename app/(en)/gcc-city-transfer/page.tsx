import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { MapPin, Building2 } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { gccCityLocations } from '@/lib/gcc-cities';

export const metadata: Metadata = generateSEO({
    title: 'Doha, Dubai & Abu Dhabi to Bahrain Taxi | GCC City Directory',
    description: 'Fixed-rate taxi transfers between Bahrain and major hotels, business districts, and malls in Doha (Qatar), Dubai, and Abu Dhabi (UAE). Our own licensed fleet on every leg.',
    keywords: 'doha to bahrain taxi, dubai to bahrain taxi, abu dhabi to bahrain taxi, gcc taxi service bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/gcc-city-transfer',
});

const cities: Array<'Doha' | 'Dubai' | 'Abu Dhabi'> = ['Doha', 'Dubai', 'Abu Dhabi'];

export default function GccCityTransferHubPage() {
    return (
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Doha, Dubai & Abu Dhabi <span className="text-gold">to Bahrain</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate transfers between Bahrain and major hotels, business districts, and malls across Qatar and the UAE. As a licensed GCC-wide operator, our own fleet handles both ends of every trip.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="gcc-city-transfer" />

                {cities.map((city) => {
                    const items = gccCityLocations.filter((l) => l.city === city);
                    if (items.length === 0) return null;
                    const country = items[0].country;

                    return (
                        <div key={city} className="mb-14">
                            <h2 className="text-2xl text-ink mb-6 font-display">{city} <span className="text-slate-600 text-base font-normal">({country})</span></h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((location) => (
                                    <Link
                                        key={location.slug}
                                        href={`/gcc-city-transfer/${location.slug}`}
                                        className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{location.name}</p>
                                            <p className="text-xs text-slate-600 mt-1">{location.category}</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-600 text-sm mt-8">
                    Going by road? See <Link href="/bahrain-to-doha-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Doha</Link> and <Link href="/bahrain-to-kuwait-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Kuwait</Link> with prices.
                </p>
                <section className="mt-16">
                    <h2 className="text-3xl text-ink mb-6 font-display">Is it better to drive or fly?</h2>
                    <p className="mb-4 text-lg leading-relaxed text-slate-700">There is no direct road from Bahrain to Qatar or the UAE. Every trip crosses the King Fahd Causeway and then drives through Saudi Arabia, so you pass more than one border.</p><p className="mb-4 text-lg leading-relaxed text-slate-700">For one or two people with light bags, a flight is usually faster. A private car suits families, groups with a lot of luggage, travelers who prefer not to fly, and trips with stops in Saudi Arabia.</p>
                </section>
                <div className="mt-16"><TripInfo crossBorder /></div>
                <section className="mb-4">
                    <h2 className="text-3xl text-ink mb-8 font-display">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h3 className="font-bold text-ink mb-2">Do I need visas for every country on the way?</h3>
                            <p className="text-slate-600">You need the right visa or residence permit for each country you enter, including Saudi Arabia. Rules depend on your nationality, so check before you book.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h3 className="font-bold text-ink mb-2">How early should I book?</h3>
                            <p className="text-slate-600">Give us at least 24 to 48 hours so we can confirm the car, the driver and the paperwork.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h3 className="font-bold text-ink mb-2">Is the price per person?</h3>
                            <p className="text-slate-600">No. It is one fixed price per car, agreed before the trip.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h3 className="font-bold text-ink mb-2">Can we stop on the way?</h3>
                            <p className="text-slate-600">Yes. Tell us about meals, prayer or rest stops when you book.</p>
                        </div>
                    </FaqGrid>
                </section>
            </div>

            <CTASection />
        </div>
    );
}
