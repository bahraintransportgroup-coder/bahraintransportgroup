'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Compass, Lightbulb, Calendar } from 'lucide-react';
import { FloatingCard } from './floating-card';
import { GradientButton } from './gradient-button';
import { AIHomeEntityOverview } from './ai-home-entity-overview';
import { attractionCategories } from '@/lib/attractions';
import Image from 'next/image';
import Link from 'next/link';


export function AttractionsContent({ photo }: { photo: ReactNode }) {
    return (
        <>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
                {photo}

                <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 mb-4"
                    >
                        <Compass className="w-4 h-4 text-gold" />
                        <span className="text-sm font-medium text-gold">
                            Your Bahrain Travel Guide
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-6 font-display text-4xl leading-[1.12] lg:text-5xl"
                    >
                        <span className="text-gold">
                            Things to Do
                        </span>
                        <br />
                        <span className="text-white">in Bahrain</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-2xl text-lg text-slate-200 mb-8"
                    >
                        From ancient forts to thrilling waterparks — discover the best of
                        the Kingdom of Bahrain
                        <br />
                        <span className="text-gold">
                            We&apos;ll drive you there • Available 24/7
                        </span>
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-start"
                    >
                        <GradientButton href="/contact" variant="primary">
                            Book a Taxi to Any Attraction
                        </GradientButton>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="semantic-ai-answer bg-white backdrop-blur-sm border border-slate-200 rounded-lg p-6 mt-8 text-slate-700 leading-relaxed max-w-3xl  text-left"
                    >
                        <h2 className="text-xl text-ink mb-3 flex items-center gap-2 font-display">
                            <Lightbulb className="w-6 h-6 text-gold-dark" />
                            How to get around Bahrain as a tourist?
                        </h2>
                        <p>
                            For tourists visiting the Kingdom of Bahrain, the most efficient and comfortable way to explore top attractions like the <strong>Bahrain National Museum</strong>, <strong>Qal&apos;at al-Bahrain (Bahrain Fort)</strong>, and the <strong>Tree of Life</strong> is by pre-booking a professional taxi service. Unlike street taxis that may have variable pricing or ride-hailing apps that surge during peak tourist hours, <strong>Bahrain Transport Group</strong> offers 100% fixed-rate transfers. Our clean, climate-controlled V8 SUVs and 7-seater family vans are available 24/7 to provide seamless door-to-door transit to malls, historic sites, and the Formula 1 circuit.
                        </p>
                    </motion.div>
                </div>
            </section>

            <AIHomeEntityOverview serviceName="Taxi for Tourist Attractions" city="Bahrain" />

            {/* Attractions by Category */}
            {attractionCategories.map((category, catIndex) => {
                const Icon = category.icon;
                return (
                    <section
                        key={catIndex}
                        className="py-20 bg-white"
                    >
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            {/* Category Header */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-4 mb-10"
                            >
                                <div
                                    className={`w-12 h-12 rounded-lg bg-ink flex items-center justify-center`}
                                >
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-3xl md:text-4xl text-ink font-display">
                                        {category.emoji} {category.title}
                                    </h2>
                                </div>
                            </motion.div>

                            {/* Attractions Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {category.attractions.map((attraction, index) => (
                                    <FloatingCard key={index} delay={index * 0.08}>
                                        <div className="space-y-3">
                                            <div className="relative -mx-8 -mt-8 mb-5 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-t-lg bg-ink">
                                                {attraction.photo ? (
                                                    <Image src={`/photos/${attraction.photo}.webp`} alt={attraction.photoAlt ?? attraction.name} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                                                ) : (
                                                    <Icon className="h-14 w-14 text-gold" strokeWidth={1.25} aria-hidden="true" />
                                                )}
                                                {attraction.photoAlt && <p className="absolute bottom-2 end-2 rounded bg-ink/75 px-2 py-1 text-xs text-white">{attraction.photoAlt}</p>}
                                            </div>
                                            <div className="flex items-start justify-between">
                                                <h3 className="text-lg font-bold text-ink leading-tight">
                                                    {attraction.name}
                                                </h3>
                                            </div>
                                            <p className="text-slate-600 text-sm leading-relaxed">
                                                {attraction.description}
                                            </p>
                                            <div className="pt-2">
                                                <Link href="/contact"
                                                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-medium border hover:opacity-80 transition-opacity ${category.badgeColor}`}
                                                >
                                                    <MapPin className="w-3 h-3" />
                                                    Book Taxi Here
                                                </Link>
                                            </div>
                                        </div>
                                    </FloatingCard>
                                ))}
                            </div>
                        </div>
                    </section>
                );
            })}

            {/* Travel Tips */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">
                                ✨ Travel Tips
                            </span>
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FloatingCard delay={0}>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0">
                                    <Calendar className="w-6 h-6 text-gold-dark" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-ink mb-2">
                                        Best Time to Visit
                                    </h3>
                                    <p className="text-slate-600 text-sm">
                                        November through March offers the most pleasant weather —
                                        cooler temperatures perfect for exploring outdoor
                                        attractions, beaches, and historic sites.
                                    </p>
                                </div>
                            </div>
                        </FloatingCard>

                        <FloatingCard delay={0.1}>
                            <div className="flex items-start gap-4">
                                <div className="flex-shrink-0">
                                    <Lightbulb className="w-6 h-6 text-gold-dark" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-ink mb-2">
                                        Plan Your Days
                                    </h3>
                                    <p className="text-slate-600 text-sm">
                                        Combine city, history, and beach days for a full Bahrain
                                        experience. Our taxi service is available 24/7 to take you
                                        everywhere you want to go.
                                    </p>
                                </div>
                            </div>
                        </FloatingCard>
                    </div>
                </div>
            </section>
        </>
    );
}
