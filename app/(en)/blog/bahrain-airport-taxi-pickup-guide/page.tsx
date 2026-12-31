import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Plane, MapPin, Clock, CheckCircle, DollarSign, Info } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { BlogStructuredData } from '@/components/blog-structured-data';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Airport (BAH) Taxi Pickup Guide 2026: Where & How',
    description: 'Exactly where to find a taxi at Bahrain International Airport, what the official meter rate costs, and how a pre-booked fixed-rate meet-and-greet avoids the queue.',
    keywords: 'bahrain airport taxi pickup, bah airport taxi, bahrain international airport taxi rank, bahrain airport meet and greet, bah arrivals taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/blog/bahrain-airport-taxi-pickup-guide',
});

export default function AirportPickupGuidePage() {
    return (
        <div className="bg-white">
            <BlogStructuredData
                title="Bahrain Airport (BAH) Taxi Pickup Guide 2026: Where & How"
                description="Exactly where to find a taxi at Bahrain International Airport, what the official meter rate costs, and how a pre-booked fixed-rate meet-and-greet avoids the queue."
                url="https://bahraintransportgroup.com/blog/bahrain-airport-taxi-pickup-guide"
                datePublished="2026-08-06"
                dateModified="2026-08-06"
            />
            <article className="pt-[72px] pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <header className="page-band mb-12">
                        <span className="inline-block text-xs font-semibold mb-4 text-gold">
                            Airport Tips
                        </span>
                        <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                            Bahrain Airport (BAH) Taxi Pickup Guide <br />
                            <span className="text-gold">Where to Go, What It Costs</span>
                        </h1>
                        <p className="max-w-2xl text-lg text-slate-200 mb-8">
                            Landing at Bahrain International Airport and not sure where the taxi rank is, or whether to queue for a metered cab? Here's exactly how it works, and a faster alternative.
                        </p>

                        <div className="flex items-center justify-start gap-4 border-t border-b border-ink-line py-4 max-w-2xl">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-sand">
                                <img src="/favicon.svg" alt="Bahrain Transport Group Editorial Team" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="font-bold text-white text-sm">By Bahrain Transport Group Operations</p>
                                <p className="text-xs text-slate-200">Logistics Experts & Airport Meet-and-Greet Team (10+ Years Experience)</p>
                            </div>
                        </div>
                        <HeroCta />
                    </header>
                    <PagePhoto path="blog/bahrain-airport-taxi-pickup-guide" />

                    <div className="bg-sand border border-gold/40 rounded-lg p-6 mb-12">
                        <h2 className="text-lg text-ink mb-3 flex items-center gap-2 font-display">
                            <Clock className="w-5 h-5 text-gold-dark" />
                            TL;DR: Key Takeaways
                        </h2>
                        <ul className="space-y-2 text-slate-700 text-sm list-disc pl-5">
                            <li>The official taxi rank is at <strong>Car Park B</strong>, reached by following signs from Baggage Reclaim — look for the marked footpath and information boards.</li>
                            <li>Metered taxis start at <strong>BHD 2.000</strong> plus a <strong>BHD 2.000 pickup charge</strong>, then run on the meter — the final fare isn't known until you arrive.</li>
                            <li>A <strong>pre-booked meet-and-greet</strong> skips the taxi rank entirely: your driver holds a name board inside the arrivals hall and the fare is fixed before you land.</li>
                            <li>Flight delays are tracked automatically with a pre-booked service, so there's no risk of arriving to an empty pickup point.</li>
                        </ul>
                    </div>

                    <div className="semantic-ai-answer bg-sand border border-slate-200 rounded-lg p-6 mb-12">
                        <h2 className="text-xl text-ink flex items-center gap-2 mb-3 font-display">
                            <Plane className="w-6 h-6 text-gold-dark" />
                            The Short Answer: Where Do I Find a Taxi at BAH?
                        </h2>
                        <p className="text-slate-700 leading-relaxed mb-4">
                            After clearing customs and immigration, follow the marked footpath from the Baggage Reclaim area to <strong>Car Park B</strong>, where the airport's official taxi rank operates. Metered taxis charge a BHD 2.000 flag-fall plus a BHD 2.000 pickup fee before the per-kilometre rate applies. If you'd rather skip the walk and the queue, a pre-booked driver can meet you inside the arrivals hall with a name board, at one fixed price agreed before you fly.
                        </p>
                    </div>

                    <div className="prose prose-lg prose-slate max-w-none">
                        <h2 className="text-3xl text-ink mt-12 mb-6 font-display">Option 1: The Official Taxi Rank</h2>
                        <p className="text-slate-600 mb-6">
                            Bahrain International Airport's arrivals level holds baggage claim and the security check, with ground transport — including the taxi rank — just outside the terminal building. Three operators run from Car Park B, and information boards with footmarks guide you there from Baggage Reclaim.
                        </p>

                        <FloatingCard delay={0.1} className="mb-10 bg-white">
                            <ul className="space-y-4 mb-0 pl-0 list-none">
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 text-gold-dark"><MapPin className="w-5 h-5" /></div>
                                    <div>
                                        <strong className="text-ink block">Location:</strong>
                                        <span className="text-sm text-slate-600">Car Park B, a short walk from the Baggage Reclaim exit — follow the signage rather than the general car park signs.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 text-gold-dark"><DollarSign className="w-5 h-5" /></div>
                                    <div>
                                        <strong className="text-ink block">Metered Pricing:</strong>
                                        <span className="text-sm text-slate-600">BHD 2.000 initial charge plus a BHD 2.000 pickup fee, then the standard per-kilometre meter rate applies for the rest of the trip.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 text-gold-dark"><Clock className="w-5 h-5" /></div>
                                    <div>
                                        <strong className="text-ink block">Wait Times:</strong>
                                        <span className="text-sm text-slate-600">Usually short outside peak arrival banks, but there's no way to guarantee a car is waiting the moment you land.</span>
                                    </div>
                                </li>
                            </ul>
                        </FloatingCard>

                        <h2 className="text-3xl text-ink mt-12 mb-6 font-display">Option 2: Pre-Booked Fixed-Rate Meet-and-Greet</h2>
                        <p className="text-slate-600 mb-6">
                            The alternative is arranging your ride before you land. With Bahrain Transport Group, you send your flight number in advance, and a driver tracks the flight and is waiting inside the arrivals hall with a name board — no walk to Car Park B, no meter running while you find a car, and no fare surprises.
                        </p>

                        <div className="overflow-x-auto mb-12 rounded-lg border border-slate-200">
                            <table className="min-w-full divide-y divide-slate-200 text-left">
                                <thead className="bg-sand">
                                    <tr>
                                        <th className="px-6 py-4 text-sm font-bold text-ink">Factor</th>
                                        <th className="px-6 py-4 text-sm font-bold text-ink">Official Taxi Rank</th>
                                        <th className="px-6 py-4 text-sm font-bold text-ink">BTG Meet-and-Greet</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-medium">Pricing</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Metered, final fare unknown until arrival</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Fixed price agreed before you fly</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-medium">Pickup Point</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Car Park B, a walk from Baggage Reclaim</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Driver waits inside the arrivals hall</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-medium">Flight Delays</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Not tracked — you queue when you land</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Flight tracked, pickup adjusts automatically</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-medium">Luggage Help</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Not guaranteed</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Driver assists from the arrivals hall</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2 className="text-3xl text-ink mt-12 mb-6 font-display">Book Your Airport Pickup</h2>
                        <p className="text-slate-600 mb-8">
                            Whether you're heading to a <Link href="/bahrain-hotel-transfer" className="text-gold-dark font-semibold hover:text-gold-dark">Manama hotel</Link>, straight on to a <Link href="/bahrain-business-transfer" className="text-gold-dark font-semibold hover:text-gold-dark">business meeting</Link>, or continuing across the <Link href="/saudi-causeway" className="text-gold-dark font-semibold hover:text-gold-dark">King Fahad Causeway</Link>, send us your flight number for a fixed quote before you take off.
                        </p>

                        <div className="flex justify-center mb-16">
                            <GradientButton href="https://wa.me/97335319157?text=Hello%21%20I%20am%20reading%20the%20BAH%20Airport%20Taxi%20Pickup%20guide%20and%20would%20like%20to%20book%20a%20meet-and-greet." variant="whatsapp" className="w-full sm:w-auto text-lg px-8 py-4" external>
                                Get a Fixed Airport Pickup Quote
                            </GradientButton>
                        </div>

                        <div className="bg-sand border border-slate-200 rounded-lg p-6 flex gap-3 items-start">
                            <Info className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-slate-600">
                                Airport layout, taxi operators, and metered rates are set by the relevant Bahrain authorities and can change — this guide reflects the general process as of 2026.
                            </p>
                        </div>
                    </div>
                </div>
            </article>

            <CTASection />
        </div>
    );
}
