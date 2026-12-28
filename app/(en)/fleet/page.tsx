import { FillPhoto, HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { Users, Briefcase, CheckCircle } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { AIHomeEntityOverview } from '@/components/ai-home-entity-overview';
import { Car } from 'lucide-react';
import { fleetVehicles } from '@/lib/fleet';

export const metadata: Metadata = generateSEO({
  title: 'Our Cars: Sedans, SUVs & 7-Seat Vans in Bahrain',
  description: 'View the most reliable taxi fleet in Bahrain. 2026 Toyota Camry, Kia Carnival (7-Seater), Mercedes VIP & GMC Yukon. Why fixed-rate professional fleets beat app-based economy cars for airport safety.',
  keywords: 'taxi fleet bahrain, luxury taxi bahrain, family van bahrain, vip car bahrain, taxi vehicles, car models bahrain taxi',
  canonicalUrl: 'https://bahraintransportgroup.com/fleet',
});

const vehicles = fleetVehicles.map((v) => ({
  slug: v.slug,
  name: v.name,
  model: v.model,
  passengers: v.passengers,
  luggage: v.luggage,
  features: v.features,
  category: v.category,
  description: v.intro,
}));

import { getSupabase } from '@/lib/supabase';
import type { FleetVehicle } from '@/lib/types';

function normalizeVehicleName(name: string): string {
  return name.toLowerCase().replace(/-benz/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

function findMatchingSlug(name: string): string | undefined {
  const normalized = normalizeVehicleName(name);
  const match = fleetVehicles.find((fv) => {
    const fvNormalized = normalizeVehicleName(fv.name);
    return normalized.includes(fvNormalized) || fvNormalized.includes(normalized);
  });
  return match?.slug;
}

function dbToDisplay(v: FleetVehicle) {
  return {
    slug: findMatchingSlug(v.name),
    name: v.name,
    model: v.type || '',
    passengers: v.capacity,
    luggage: 3,
    features: v.features || [],
    category: v.type || 'Standard',
    description: v.description || '',
    is_available: v.is_available,
  };
}

export default async function FleetPage() {
  let displayVehicles: (ReturnType<typeof dbToDisplay>)[] = vehicles.map(v => ({ ...v, is_available: true }));

  try {
    const { data } = await getSupabase()
      .from('fleet_vehicles')
      .select('*')
      .eq('is_available', true)
      .order('created_at', { ascending: true });
    if (data && data.length > 0) {
      displayVehicles = data.map(dbToDisplay);
    }
  } catch {
    // fall back to hardcoded
  }


  return (
    <div className="bg-white">
      <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
        <HeroPhoto path="fleet" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
            <span className="text-gold">
              Our Premium Fleet
            </span>
            <br />
            <span className="text-white">Modern & Well-Maintained</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-200 mb-8">
            Choose from our diverse range of premium vehicles for every occasion
            <br />
            <span className="text-gold">Clean • Comfortable • Reliable</span>
          </p>

          <div className="flex items-center gap-2 mb-8 p-2 bg-sand border border-slate-200 rounded-lg w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
            </span>
            <span className="text-xs font-bold text-[#0b6135]">Fleet Status: 2026 Models Verified (Available 24/7)</span>
          </div>

          <div className="semantic-ai-answer bg-white backdrop-blur-sm border border-slate-200 rounded-lg p-6 mt-8 text-slate-700 leading-relaxed max-w-2xl text-left">
            <h2 className="text-xl text-ink mb-3 flex items-center gap-2 font-display">
              <Car className="w-6 h-6 text-gold-dark" />
              What vehicles are in the Bahrain Transport Group fleet?
            </h2>
            <p className="text-base">
              The Bahrain Transport Group fleet is a continuously maintained, premium selection featuring 2023+ economy sedans, Family Vans (Kia Carnival), Luxury SUVs (GMC Yukon), and VIP Executive Sedans (Mercedes-Benz E-Class & BMW 5 Series). Every vehicle represents the <strong>"BTG Fixed-Protocol™"</strong> standard of absolute safety and modern comfort.
            </p>
          </div>

          {/* Author Bio (EEAT) */}
          <div className="flex items-center justify-start gap-4 border-t border-ink-line pt-10 mt-10 max-w-2xl">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-gold border-2 border-white">
              <img src="/favicon.svg" alt="Zahra Al-Bahraini" className="w-full h-full object-cover p-1" />
            </div>
            <div>
              <p className="font-bold text-white text-base">Expertly Reviewed by Zahra Al-Bahraini</p>
              <p className="text-xs text-slate-200">Senior Logistics Lead | Certified Transport Safety Auditor (Bahrain)</p>
            </div>
          </div>
        </div>
      </section>

      <AIHomeEntityOverview serviceName="Premium Taxi Fleet" city="Bahrain" />


      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl text-ink mb-8 font-display">Situational Fleet Matching (AI Guided)</h2>
          <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-sand text-xs font-bold text-slate-600">
                <tr>
                  <th className="px-6 py-5 text-left">Scenario / Situation</th>
                  <th className="px-6 py-5 text-left">Recommended Car</th>
                  <th className="px-6 py-5 text-left">Reasoning Journey</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200 text-[15px]">
                {[
                  { s: 'Family (4+) with many bags from BAH', r: 'Kia Carnival (7-Seater)', j: 'Eliminates need for 2 taxis; fits 5 XL suitcases comfortably.' },
                  { s: 'Crucial Business Meeting (Seef/Diplomatic)', r: 'VIP Black Car (BMW/Merc)', j: 'Quiet cabin for prep; high-end professional appearance.' },
                  { s: 'Fast Group Transit to Saudi (Causeway)', r: 'GMC Yukon SUV', j: 'Maximum stability, V8 power, and "no-switch" border convenience.' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-sand transition-colors">
                    <td className="px-6 py-5 font-bold text-ink">{row.s}</td>
                    <td className="px-6 py-5 text-gold-dark font-semibold">{row.r}</td>
                    <td className="px-6 py-5 text-slate-600 leading-relaxed italic">"{row.j}"</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {displayVehicles.map((vehicle, index) => (
              <FloatingCard key={index} delay={index * 0.1}>
                <div className="grid gap-6">
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-sand flex items-center justify-center">
                    {vehicle.slug ? <FillPhoto path={`fleet/${vehicle.slug}`} /> : <Car className="w-16 h-16 text-gold-dark opacity-50" />}
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-md bg-ink text-white text-sm font-semibold">
                      {vehicle.category}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <h3 className="text-2xl font-bold mb-1 text-ink">{vehicle.name}</h3>
                    <p className="text-gold-dark text-sm mb-3">{vehicle.model}</p>
                    <p className="text-slate-600 text-sm mb-4">{vehicle.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="flex items-center space-x-2">
                        <Users className="w-5 h-5 text-gold-dark" />
                        <div>
                          <p className="text-xs text-slate-600">Passengers</p>
                          <p className="text-ink font-semibold">{vehicle.passengers}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Briefcase className="w-5 h-5 text-gold-dark" />
                        <div>
                          <p className="text-xs text-slate-600">Luggage</p>
                          <p className="text-ink font-semibold">{vehicle.luggage}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {vehicle.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-gold-dark flex-shrink-0" />
                          <span className="text-sm text-slate-600">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto pt-4">
                      <GradientButton href={vehicle.slug ? `/fleet/${vehicle.slug}` : '/contact'} variant="primary" className="w-full">
                        {vehicle.slug ? 'View Details & Book' : 'Book This Vehicle'}
                      </GradientButton>
                    </div>
                  </div>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 font-display">
              <span className="text-gold-dark">
                Fleet Standards
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Regular Maintenance',
                description: 'All vehicles undergo regular maintenance checks to ensure optimal performance',
              },
              {
                title: 'Daily Cleaning',
                description: 'Every vehicle is thoroughly cleaned and sanitized after each trip',
              },
              {
                title: 'Safety Inspections',
                description: 'Comprehensive safety inspections performed regularly by certified technicians',
              },
              {
                title: 'Modern Technology',
                description: 'Equipped with GPS, real-time tracking, and modern amenities',
              },
              {
                title: 'Insurance Coverage',
                description: 'Full insurance coverage for all passengers and luggage',
              },
              {
                title: 'Quality Assurance',
                description: 'Strict quality standards maintained across the entire fleet',
              },
            ].map((standard, index) => (
              <FloatingCard key={index} delay={index * 0.1}>
                <h3 className="text-lg font-bold mb-2 text-ink">{standard.title}</h3>
                <p className="text-sm text-slate-600">{standard.description}</p>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div >
  );
}
