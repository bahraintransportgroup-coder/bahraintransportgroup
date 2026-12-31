import { HeroCta } from '@/components/hero-cta';
import { HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { Shield, Clock, Heart, Car, MapPin, CheckCircle, Dog } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { AIHomeEntityOverview } from '@/components/ai-home-entity-overview';

export const metadata: Metadata = generateSEO({
    title: 'Pet-Friendly Taxi Bahrain | Safe Pet Transport Service',
    description: 'Bahrain Transport Group offers professional pet-friendly transport across Bahrain. Whether it\'s a vet visit or relocation, we provide comfortable, safe rides for you and your furry friends.',
    keywords: 'pet transport bahrain, pet friendly taxi bahrain, dog taxi manama, cat transport bahrain, animal transport service',
    canonicalUrl: 'https://bahraintransportgroup.com/pet-transport',
});

const features = [
    {
        icon: Heart,
        title: 'Pet Comfort First',
        description: 'Vehicles are prepared to ensure a stress-free environment for pets of all sizes, featuring climate control and spacious interiors.',
    },
    {
        icon: Shield,
        title: 'Safe & Secure',
        description: 'Trained drivers who prioritize the unique needs of pet travelers during airport and city transit.',
    },
    {
        icon: CheckCircle,
        title: 'Hygienic Cabin',
        description: 'Every vehicle is professionally sanitized following pet transport to maintain peak hygiene standards.',
    },
    {
        icon: Car,
        title: 'Spacious SUVs',
        description: 'Large SUVs such as GMC Yukons and Kia Carnivals are utilized to ensure even oversized crates fit comfortably.',
    },
];

export default function PetTransportPage() {
    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent('Hello Bahrain Transport Group! I would like to book a Pet-Friendly ride. What are your rates?')}`;

    return (
        <div className="bg-white">
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="pet-transport" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-20">

                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-gold">
                            Pet-Friendly Rides
                        </span>
                        <br />
                        <span className="text-white">in Bahrain</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        Bahrain Transport Group is one of the few 100% pet-friendly taxi services in the Kingdom. From visits to the vet to international airport relocations, BTG ensures a comfortable journey for both pets and their owners.
                    </p>
                    <HeroCta />

                    {/* Practical Experience Factor (EEAT) */}
                    <div className="bg-ink-light p-8 rounded-lg text-left max-w-3xl border border-ink-line relative overflow-hidden mb-12">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                            <Shield className="w-24 h-24 text-white" />
                        </div>
                        <h3 className="text-gold font-bold text-xs mb-4 flex items-center gap-2">
                            <Clock className="w-4 h-4" /> Relocation Experience Report
                        </h3>
                        <p className="text-white text-lg leading-relaxed mb-6 font-medium italic">
                            "When a family needed to relocate three large Golden Retrievers to the airport during a 45°C Bahrain summer, BTG deployed two climate-controlled SUVs with customized ventilation. We managed the entire process from their villa in Saar to the cargo terminal, ensuring the pets arrived calm and hydrated. We handle the complex 'pet-logistics' that apps simply cannot."
                        </p>
                        <div className="flex gap-4">
                            <div className="bg-ink-light px-4 py-2 rounded-lg border border-ink-line">
                                <p className="text-xs text-slate-300 font-bold">Verified Result</p>
                                <p className="text-sm font-bold text-white">100% Relocation Success</p>
                            </div>
                            <div className="bg-ink-light px-4 py-2 rounded-lg border border-ink-line">
                                <p className="text-xs text-slate-300 font-bold">Fleet Spec</p>
                                <p className="text-sm font-bold text-white">Climate-Controlled V8s</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            Book a Pet Ride via WhatsApp
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-white border border-slate-200 rounded-lg p-6 mt-12 text-slate-700 leading-relaxed max-w-3xl text-left">
                        <h2 className="text-xl text-ink mb-3 flex items-center gap-2 font-display">
                            <Dog className="w-6 h-6 text-gold-dark" />
                            How do I book a taxi for my pet in Bahrain?
                        </h2>
                        <p>
                            Booking a <strong>pet-friendly taxi</strong> with Bahrain Transport Group is a streamlined process. Travelers can contact the 24/7 dispatch team via <strong>WhatsApp</strong> with details of the pet's size and breed. Spacious, climate-controlled SUVs or vans are then dispatched to ensure maximum comfort. BTG maintains <strong>fixed and transparent pricing</strong> for all pet mobility, with no surprise surcharges for local trips.
                        </p>
                    </div>
                </div>
            </section>

            <AIHomeEntityOverview serviceName="Pet Transport" city="Bahrain" />

            <section className="py-20 bg-sand">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">
                                Our Pet Policy
                            </span>
                        </h2>
                        <p className="text-xl text-slate-600">Premium care for every member of your family.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <FloatingCard key={index} delay={index * 0.1}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-lg bg-white border border-gold/40 flex items-center justify-center mb-4 group-hover:bg-ink-light transition-colors">
                                            <Icon className="w-8 h-8 text-gold-dark" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2 text-ink">{feature.title}</h3>
                                        <p className="text-slate-600 text-sm">{feature.description}</p>
                                    </div>
                                </FloatingCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-ink rounded-lg p-10 md:p-16 text-white text-center">
                        <h2 className="text-3xl md:text-4xl mb-6 italic font-display">"Safe Travels for All Paws"</h2>
                        <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                            Need a ride to the vet or relocating with your pet? We handle airport transfers for pets and owners with professional care.
                        </p>
                        <div className="flex justify-center">
                            <GradientButton href={whatsappLink} variant="whatsapp" external>
                                Inquire Now
                            </GradientButton>
                        </div>
                    </div>
                </div>
            </section>

            <CTASection />
        </div>
    );
}
