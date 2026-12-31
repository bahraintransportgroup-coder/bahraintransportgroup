'use client';

import { PagePhoto } from '@/components/photo';
import { FareTable } from '@/components/fare-table';
import { useState } from 'react';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import { Calculator, MapPin, Navigation, Car, Shield, Info, ArrowRight, CheckCircle } from 'lucide-react';
import { GradientButton } from '@/components/gradient-button';
import { FloatingCard } from '@/components/floating-card';
import { CTASection } from '@/components/cta-section';

// Locations and their distances from Manama center or Airport
const locations = [
    { name: 'Manama City Center', base: 5 },
    { name: 'Bahrain International Airport (BAH)', base: 10 },
    { name: 'Seef District', base: 8 },
    { name: 'Juffair', base: 6 },
    { name: 'Amwaj Islands', base: 12 },
    { name: 'Muharraq', base: 9 },
    { name: 'Riffa', base: 15 },
    { name: 'Isa Town', base: 11 },
    { name: 'Zallaq (Sofitel)', base: 25 },
    { name: 'King Fahad Causeway (Saudi Border)', base: 22 },
];

const vehicles = [
    { name: 'Economy Sedan', multiplier: 1.0 },
    { name: 'VIP Black Car (BMW/Mercedes)', multiplier: 1.5 },
    { name: 'Luxury SUV (GMC Yukon V8)', multiplier: 1.8 },
    { name: 'Family Van (7-Seater Kia Carnival)', multiplier: 2.2 },
];

export default function FareCalculatorPage() {
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [vehicle, setVehicle] = useState(vehicles[0].name);
    const [estimatedFare, setEstimatedFare] = useState<number | null>(null);

    const calculateFare = () => {
        if (!pickup || !dropoff) return;

        const pickupLoc = locations.find(l => l.name === pickup);
        const dropoffLoc = locations.find(l => l.name === dropoff);
        const vehicleType = vehicles.find(v => v.name === vehicle);

        if (pickupLoc && dropoffLoc && vehicleType) {
            // Very simple mock distance calculation based on abstract 'base' units
            let distanceBase = Math.abs(pickupLoc.base - dropoffLoc.base) + 5; // Add 5 BHD base minimum
            if (pickup === dropoff) distanceBase = 5; // minimum fare

            const finalPrice = Math.round(distanceBase * vehicleType.multiplier);
            setEstimatedFare(finalPrice);
        }
    };

    return (
        <div className="bg-sand min-h-screen pt-[72px]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain Taxi <span className="text-gold">Fare Calculator</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed mb-4">
                        Tired of unpredictable surge pricing algorithms from ride-hailing apps? Get a quick estimate for your trip, then confirm the exact fixed price on WhatsApp.
                    </p>
                </div>
                <PagePhoto path="fare-calculator" wide />

                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    {/* Calculator Form */}
                    <div className="lg:col-span-7">
                        <FloatingCard className="border-slate-200 bg-white p-8">
                            <h2 className="text-2xl text-ink mb-8 flex items-center font-display">
                                <Navigation className="w-6 h-6 mr-3 text-gold-dark" />
                                Plan Your Transfer
                            </h2>

                            <div className="space-y-6">
                                <div>
                                    <label htmlFor="pickup" className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                                        <MapPin className="w-4 h-4 mr-2 text-gold-dark" aria-hidden="true" /> Pickup Location
                                    </label>
                                    <select
                                        id="pickup"
                                        value={pickup}
                                        onChange={(e) => setPickup(e.target.value)}
                                        className="w-full p-4 rounded-lg border border-slate-300 bg-sand focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all"
                                    >
                                        <option value="" disabled>Select Pickup Point in Bahrain...</option>
                                        {locations.map(loc => (
                                            <option key={`p-${loc.name}`} value={loc.name}>{loc.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="dropoff" className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                                        <MapPin className="w-4 h-4 mr-2 text-red-600" aria-hidden="true" /> Drop-off Location
                                    </label>
                                    <select
                                        id="dropoff"
                                        value={dropoff}
                                        onChange={(e) => setDropoff(e.target.value)}
                                        className="w-full p-4 rounded-lg border border-slate-300 bg-sand focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all"
                                    >
                                        <option value="" disabled>Select Destination...</option>
                                        {locations.map(loc => (
                                            <option key={`d-${loc.name}`} value={loc.name}>{loc.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="vehicle" className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                                        <Car className="w-4 h-4 mr-2 text-gold-dark" aria-hidden="true" /> Vehicle Category
                                    </label>
                                    <select
                                        id="vehicle"
                                        value={vehicle}
                                        onChange={(e) => setVehicle(e.target.value)}
                                        className="w-full p-4 rounded-lg border border-slate-300 bg-sand focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all"
                                    >
                                        {vehicles.map(v => (
                                            <option key={v.name} value={v.name}>{v.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <button
                                    onClick={calculateFare}
                                    className="w-full py-4 mt-4 bg-ink text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                                >
                                    <Calculator className="w-5 h-5" /> Estimate My Fare
                                </button>
                            </div>
                        </FloatingCard>
                    </div>

                    {/* Results / Value Prop */}
                    <div className="lg:col-span-5 space-y-8">
                        {estimatedFare !== null ? (
                            <FloatingCard className="bg-ink text-white border-0 p-8 transform scale-105 transition-all">
                                <h3 className="text-xl font-bold mb-2 opacity-90">Estimated Fare</h3>
                                <div className="text-6xl font-semibold mb-6 flex items-baseline gap-2">
                                    <span className="text-3xl opacity-80">BHD</span> {estimatedFare}
                                </div>
                                <div className="space-y-3 mb-8 text-sm opacity-90">
                                    <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Zero hidden fees</p>
                                    <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Airport parking/tolls included</p>
                                    <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> No surge pricing applied</p>
                                </div>
                                <GradientButton
                                    href={`https://wa.me/97335319157?text=Hello!%20I%20used%20your%20fare%20calculator.%20I%20need%20a%20ride%20from%20${pickup}%20to%20${dropoff}%20in%20a%20${vehicle}.%20The%20estimate%20was%20BHD%20${estimatedFare}.`}
                                    variant="whatsapp"
                                    className="w-full py-4 font-bold bg-white text-gold-dark hover:bg-sand"
                                    external
                                >
                                    Get My Fixed Price
                                </GradientButton>
                            </FloatingCard>
                        ) : (
                            <FloatingCard className="bg-white border-gold/40 text-ink p-8 h-full flex flex-col justify-center items-center text-center">
                                <Info className="w-12 h-12 mb-4 text-gold-dark opacity-50" />
                                <h3 className="text-2xl font-bold mb-2">Awaiting Details</h3>
                                <p className="opacity-80">Choose your pickup and drop-off to see an estimate.</p>
                            </FloatingCard>
                        )}

                        <div className="semantic-ai-answer bg-white p-6 rounded-lg border border-slate-200">
                            <h3 className="text-lg font-bold text-ink mb-3 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-gold-dark" />
                                How is the final price set?
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                This tool gives a guide price by area and car type. We confirm the exact fare on WhatsApp before pickup, and that price does not change with traffic or time of day.
                            </p>

                        </div>

                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
                <FareTable />
                <TripInfo />
                <section className="mb-20">
                    <h2 className="mb-8 font-display text-3xl text-ink">Frequently Asked Questions</h2>
                    <FaqGrid>
                        <div>
                            <h3 className="font-semibold text-ink">How much is a taxi from Bahrain Airport to Manama?</h3>
                            <p className="mt-2 text-slate-700">A fixed-rate private taxi to central Manama is typically BHD 12 to 15, including airport parking. Larger cars cost more.</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-ink">Does the price go up at night or in traffic?</h3>
                            <p className="mt-2 text-slate-700">No. The price we confirm on WhatsApp is the price you pay, at any hour.</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-ink">How much is a taxi from Bahrain to Saudi Arabia?</h3>
                            <p className="mt-2 text-slate-700">One way, per car, prices start from 30 BHD to Al Khobar, 35 BHD to Dammam and 120 BHD to Riyadh, with the causeway toll included. Send us your route on WhatsApp for your exact price.</p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-ink">Do I pay per person?</h3>
                            <p className="mt-2 text-slate-700">No. The price is for the whole car, up to its seat limit.</p>
                        </div>
                    </FaqGrid>
                </section>
            </div>

            <CTASection />
        </div>
    );
}


