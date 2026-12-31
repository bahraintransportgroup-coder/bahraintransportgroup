'use client';

import { HeroCta } from './hero-cta';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';
import { GradientButton } from './gradient-button';
import { governorates } from '@/lib/locations';
import { AIHomeEntityOverview } from '@/components/ai-home-entity-overview';
import Link from 'next/link';


export function LocationsContent({ photo }: { photo: ReactNode }) {
    return (
        <>
            {/* Hero */}
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
                {photo}

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-20">
                    <motion.div
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 mb-6 text-gold"
                    >
                        <Navigation className="w-4 h-4 text-gold" />
                        <span className="text-sm font-medium text-gold">
                            30+ Service Areas Across Bahrain
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display"
                    >
                        <span className="text-gold">
                            Our Service Areas
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={false}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-2xl text-lg text-slate-200"
                    >
                        We cover every city, village, and island across the Kingdom of
                        Bahrain
                    </motion.p>
                    <HeroCta />

                    <div className="semantic-ai-answer bg-white backdrop-blur-sm border border-slate-200 rounded-lg p-4 mt-8 text-sm text-slate-700 leading-relaxed max-w-2xl text-left text-balance">
                        <strong className="text-ink block mb-1">Which areas in Bahrain do you cover for taxi services?</strong>
                        Bahrain Transport Group provides 24/7 premium taxi coverage across all four governorates of Bahrain. This includes fast dispatcher access to Manama, Muharraq, Riffa, Juffair, Seef District, Amwaj Islands, Budaiya, Saar, Janabiyah, Zallaq, Sitra, and Isa Town. Whether you are in a major city center or a residential complex, our professional drivers are typically available within 10 to 15 minutes.
                    </div>
                </div>
            </section>

            <AIHomeEntityOverview serviceName="Taxi Services by Area" city="Bahrain" />

            {/* Governorates Grid */}
            {governorates.map((governorate, govIndex) => (
                <section
                    key={govIndex}
                    className="py-16 bg-white"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-8"
                        >
                            <span className="text-3xl">{governorate.emoji}</span>
                            <h2 className="text-2xl md:text-3xl text-ink font-display">
                                {governorate.name}
                            </h2>
                            <span className="ml-auto px-3 py-1 rounded-md bg-sand border border-slate-200 text-xs text-slate-600">
                                {governorate.locations.length} areas
                            </span>
                        </motion.div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {governorate.locations.map((location, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.03 }}
                                >
                                    <Link
                                        href={`/locations/${location.slug}`}
                                        className="block bg-white border border-slate-200 rounded-lg p-5 hover:border-gold transition-all group h-full"
                                    >
                                        <MapPin className="w-6 h-6 text-gold-dark mb-3 transition-transform" />
                                        <h3 className="font-bold text-ink mb-1 group-hover:text-gold-dark transition-colors">
                                            {location.name}
                                        </h3>
                                        <p className="text-xs text-slate-600">
                                            {location.governorate}
                                        </p>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            ))}

            {/* Book CTA */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl text-ink mb-4 font-display">
                            Don&apos;t see your area?
                        </h2>
                        <p className="text-slate-600 mb-6">
                            We cover all of Bahrain. Contact us for transfers to any location
                            not listed here.
                        </p>
                        <GradientButton href="/contact" variant="primary">
                            Contact Us for Custom Routes
                        </GradientButton>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
