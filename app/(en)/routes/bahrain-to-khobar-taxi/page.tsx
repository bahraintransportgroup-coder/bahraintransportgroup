import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { CheckCircle, Shield, Clock, DollarSign, Car } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain to Khobar Taxi | Fixed Price No-Switch Border Transfer',
    description: 'Direct door-to-door taxi from Bahrain to Khobar. No car switch at the border. Professional chauffeurs, VIP fleet, 24/7 service. Fixed rates including tolls.',
    keywords: 'taxi bahrain to khobar, bahrain to saudi taxi price, king fahad causeway taxi to khobar, khobar transfer from bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/routes/bahrain-to-khobar-taxi',
});

export default function KhobarRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20taxi%20from%20Bahrain%20to%20Khobar.%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[72px] pb-20">
                <header className="page-band mb-12">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Bahrain to <span className="text-gold">Khobar</span> Taxi
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        Premium fixed-rate transfers between Bahrain and Khobar. No switches, no hidden fees, just seamless cross-border mobility.
                    </p>
                </header>
                <PagePhoto path="routes/bahrain-to-khobar-taxi" />

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200">
                        <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                            <Car className="w-6 h-6 text-gold-dark" />
                            The Khobar Advantage
                        </h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Zero-Switch Standard</span>
                                    <span className="text-sm text-slate-600">Stay in your comfortable BTG vehicle across the entire King Fahad Causeway.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Fixed Quote Policy</span>
                                    <span className="text-sm text-slate-600">The price we quote on WhatsApp is exactly what you pay. No meter stress.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                <div>
                                    <span className="font-bold text-ink block">Causeway Experts</span>
                                    <span className="text-sm text-slate-600">Our drivers are vetted for cross-border transit, handling all border island paperwork.</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="bg-ink text-white p-8 rounded-lg">
                            <div className="flex items-center gap-2 text-gold mb-2 font-bold text-xs">
                                <Shield className="w-4 h-4" /> Secure Your Transfer
                            </div>
                            <h3 className="text-3xl font-bold mb-4">Instant Khobar Booking</h3>
                            <p className="text-slate-300 mb-8 text-sm leading-relaxed">
                                Don't gamble with app drivers who might cancel at the border. Book a professional transfer with a 99.4% punctuality rate.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center" external>
                                Book Khobar Taxi
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl text-ink mb-6 font-display">Seamless Bahrain to Khobar Transit</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Whether you are heading to Khobar for a business meeting at the <strong>Khobar Corniche</strong>, a weekend at <strong>Al Rashid Mall</strong>, or returning to your residence in the Eastern Province, our Bahrain to Khobar taxi service is designed for maximum efficiency.
                    </p>
                    <p className="text-lg leading-relaxed text-slate-700">
                        Typical transit time is approximately 75 to 90 minutes. We provide a range of vehicles including <strong>Executive Sedans</strong>, <strong>7-Seater Family Vans</strong>, and <strong>Luxury SUVs</strong> (GMC Yukon) specifically for the Saudi route. All rides include complete insurance coverage for both Saudi and Bahraini territories.
                    </p>
                </section>

                <div className="border-t border-slate-200 pt-12 text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                </div>

            </main>

            <CTASection />
        </div>
    );
}
