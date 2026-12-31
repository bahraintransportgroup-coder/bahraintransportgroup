import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { DollarSign, Clock, CheckCircle, Info, Smartphone, Car } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { BlogStructuredData } from '@/components/blog-structured-data';

export const metadata: Metadata = generateSEO({
    title: 'King Fahd Causeway Toll Price 2026 (Exact SAR & BHD Rates)',
    description: 'The exact 2026 King Fahd Causeway crossing fee for cars, how the Jesr app discount packages work, and why a fixed-rate taxi quote already includes the toll.',
    keywords: 'king fahd causeway toll price 2026, king fahad causeway fees, causeway toll bahrain saudi, jesr app discount, causeway crossing fee car',
    canonicalUrl: 'https://bahraintransportgroup.com/blog/king-fahd-causeway-toll-price-2026',
});

export default function CausewayTollPricePage() {
    return (
        <div className="bg-white">
            <BlogStructuredData
                title="King Fahd Causeway Toll Price 2026 (Exact SAR & BHD Rates)"
                description="The exact 2026 King Fahd Causeway crossing fee for cars, how the Jesr app discount packages work, and why a fixed-rate taxi quote already includes the toll."
                url="https://bahraintransportgroup.com/blog/king-fahd-causeway-toll-price-2026"
                datePublished="2026-08-06"
                dateModified="2026-08-06"
            />
            <article className="pt-[72px] pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <header className="page-band mb-12">
                        <span className="inline-block text-xs font-semibold mb-4 text-gold">
                            Border Guide
                        </span>
                        <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                            King Fahd Causeway Toll Price 2026 <br />
                            <span className="text-gold">(Exact SAR &amp; BHD Rates)</span>
                        </h1>
                        <p className="max-w-2xl text-lg text-slate-200 mb-8">
                            Crossing between Bahrain and Saudi Arabia by road? Here's exactly what the King Fahd Causeway toll costs in 2026, how the fee changed in February, and how to avoid overpaying.
                        </p>

                        <div className="flex items-center justify-start gap-4 border-t border-b border-ink-line py-4 max-w-2xl">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-sand">
                                <img src="/favicon.svg" alt="Bahrain Transport Group Editorial Team" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <p className="font-bold text-white text-sm">By Bahrain Transport Group Operations</p>
                                <p className="text-xs text-slate-200">Logistics Experts & Cross-Border Fleet Managers (10+ Years Experience)</p>
                            </div>
                        </div>
                        <HeroCta />
                    </header>
                    <PagePhoto path="blog/king-fahd-causeway-toll-price-2026" />

                    <div className="bg-sand border border-gold/40 rounded-lg p-6 mb-12">
                        <h2 className="text-lg text-ink mb-3 flex items-center gap-2 font-display">
                            <Clock className="w-5 h-5 text-gold-dark" />
                            TL;DR: Key Takeaways
                        </h2>
                        <ul className="space-y-2 text-slate-700 text-sm list-disc pl-5">
                            <li>Since <strong>18 February 2026</strong>, the standard car/motorcycle toll is <strong>SAR 35 (≈ BHD 3.500) one-way</strong>, or roughly <strong>SAR 70 / BHD 7.000 for a round trip</strong>.</li>
                            <li>The <strong>Jesr app</strong> offers prepaid packages with discounts up to 40% for frequent crossers.</li>
                            <li>Students, people with disabilities, and verified frequent travelers are exempt from the February increase.</li>
                            <li>When you book a fixed-rate cross-border transfer with Bahrain Transport Group, the <strong>causeway toll is already included</strong> in your quote — no separate payment at the booth.</li>
                        </ul>
                    </div>

                    <div className="semantic-ai-answer bg-sand border border-slate-200 rounded-lg p-6 mb-12">
                        <h2 className="text-xl text-ink flex items-center gap-2 mb-3 font-display">
                            <DollarSign className="w-6 h-6 text-gold-dark" />
                            The Short Answer: How Much Is the Causeway Toll?
                        </h2>
                        <p className="text-slate-700 leading-relaxed mb-4">
                            As of 18 February 2026, a standard passenger car or motorcycle crossing the King Fahd Causeway pays <strong>SAR 35 one-way</strong> (roughly <strong>BHD 3.500</strong> at the pegged exchange rate), up from the previous SAR 25. A round trip works out to approximately <strong>SAR 70 / BHD 7.000</strong>. Minibuses pay SAR 55, large buses SAR 70, and trucks are charged SAR 7 per ton. Rates are set by the King Fahd Causeway Authority and can change — always confirm the current fee in the Jesr app before a self-drive crossing.
                        </p>
                    </div>

                    <div className="prose prose-lg prose-slate max-w-none">
                        <h2 className="text-3xl text-ink mt-12 mb-6 font-display">Why the Toll Increased in February 2026</h2>
                        <p className="text-slate-600 mb-6">
                            The King Fahd Causeway Authority raised the standard car toll from SAR 25 to SAR 35 effective 18 February 2026 — the first major increase in several years. The Authority paired the increase with new prepaid discount packages through the <strong>Jesr app</strong>, aimed at softening the impact for residents who cross regularly for work, family, or business rather than occasional travelers.
                        </p>

                        <FloatingCard delay={0.1} className="mb-10 bg-white">
                            <ul className="space-y-4 mb-0 pl-0 list-none">
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 text-gold-dark"><Smartphone className="w-5 h-5" /></div>
                                    <div>
                                        <strong className="text-ink block">Frequent Traveler Package:</strong>
                                        <span className="text-sm text-slate-600">Roughly SAR 850, valid for one month or 40 crossings — up to a 40% discount per crossing for regular commuters.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 text-gold-dark"><Car className="w-5 h-5" /></div>
                                    <div>
                                        <strong className="text-ink block">Round-Trip Package:</strong>
                                        <span className="text-sm text-slate-600">Roughly SAR 60, valid for one week from your first crossing, covering two crossings at up to a 15% discount versus paying twice at the standard rate.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="mt-1 flex-shrink-0 text-[#0b6135]"><CheckCircle className="w-5 h-5" /></div>
                                    <div>
                                        <strong className="text-ink block">Exemptions:</strong>
                                        <span className="text-sm text-slate-600">Students, people with disabilities, and verified daily travelers are excluded from the February 2026 rate increase.</span>
                                    </div>
                                </li>
                            </ul>
                        </FloatingCard>

                        <h2 className="text-3xl text-ink mt-12 mb-6 font-display">Self-Drive vs. Pre-Booked Taxi: What's Actually Cheaper?</h2>
                        <p className="text-slate-600 mb-6">
                            If you're only crossing once, the calculation is straightforward: the toll itself is a fixed government fee whether you drive yourself or ride with us — nobody can discount that part. The real cost difference comes from everything <em>around</em> the toll.
                        </p>

                        <div className="overflow-x-auto mb-12 rounded-lg border border-slate-200">
                            <table className="min-w-full divide-y divide-slate-200 text-left">
                                <thead className="bg-sand">
                                    <tr>
                                        <th className="px-6 py-4 text-sm font-bold text-ink">Cost Factor</th>
                                        <th className="px-6 py-4 text-sm font-bold text-ink">Self-Drive</th>
                                        <th className="px-6 py-4 text-sm font-bold text-ink">BTG Fixed-Rate Taxi</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-200">
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-medium">Causeway Toll</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Paid separately at the booth or via Jesr</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Already included in your fixed quote</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-medium">Cross-Border Insurance</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Must be arranged separately before crossing</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Covered as part of the trip</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-medium">Return Car Rental / Parking</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Needed if flying back or staying overnight</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Not applicable — one-way or return, driver handles it</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 text-sm text-slate-700 font-medium">Price Certainty</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">Subject to Jesr package terms and fuel costs</td>
                                        <td className="px-6 py-4 text-sm text-slate-600">One fixed price agreed before you travel</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h2 className="text-3xl text-ink mt-12 mb-6 font-display">Booking a Fixed-Rate Causeway Transfer</h2>
                        <p className="text-slate-600 mb-8">
                            Whether you're heading to <Link href="/bahrain-to-dammam-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Dammam</Link>, <Link href="/bahrain-to-khobar-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Khobar</Link>, or all the way to <Link href="/bahrain-to-riyadh-airport-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Riyadh</Link>, our <Link href="/saudi-causeway" className="text-gold-dark font-semibold hover:text-gold-dark">Saudi Causeway service</Link> quotes one all-inclusive fixed price — toll, insurance, and customs facilitation already built in — before you leave home.
                        </p>

                        <div className="flex justify-center mb-16">
                            <GradientButton href="https://wa.me/97335319157?text=Hello%21%20I%20am%20reading%20the%20King%20Fahd%20Causeway%20toll%20guide%20and%20would%20like%20a%20fixed%20quote%20across%20the%20causeway." variant="whatsapp" className="w-full sm:w-auto text-lg px-8 py-4" external>
                                Get a Fixed Causeway Quote on WhatsApp
                            </GradientButton>
                        </div>

                        <div className="bg-sand border border-slate-200 rounded-lg p-6 flex gap-3 items-start">
                            <Info className="w-5 h-5 text-gold-dark flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-slate-600">
                                Toll rates are set by the King Fahd Causeway Authority and can change without notice. If you're driving yourself, confirm the current fee in the official Jesr app before you travel.
                            </p>
                        </div>
                    </div>
                </div>
            </article>

            <CTASection />
        </div>
    );
}
