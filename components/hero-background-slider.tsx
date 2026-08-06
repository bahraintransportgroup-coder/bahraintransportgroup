'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';

const slides = [
    { src: '/hero/slide-1.webp', alt: 'Black GMC Yukon luxury chauffeur SUV at Bahrain World Trade Center' },
    { src: '/hero/slide-2.webp', alt: 'Professional chauffeur opening a Mercedes-Benz E-Class door at a luxury hotel in Manama' },
    { src: '/hero/slide-3.webp', alt: 'Luxury SUV crossing the King Fahad Causeway between Bahrain and Saudi Arabia' },
    { src: '/hero/slide-4.webp', alt: 'Premium airport chauffeur meet and greet service at Bahrain International Airport' },
    { src: '/hero/slide-5.webp', alt: 'Luxury chauffeur car driving along the Manama corniche at night' },
];

export function HeroBackgroundSlider() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden bg-slate-900">
            <AnimatePresence mode="sync">
                <motion.div
                    key={slides[index].src}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 1.5, ease: 'easeInOut' }, scale: { duration: 6, ease: 'linear' } }}
                    className="absolute inset-0"
                >
                    <Image
                        src={slides[index].src}
                        alt={slides[index].alt}
                        fill
                        priority={index === 0}
                        className="object-cover"
                        sizes="100vw"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Overlay: dark at top for the heading, fading to white where the content cards sit */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/55 to-white" />
            <div className="absolute inset-0 bg-slate-900/15" />

            {/* Slide indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {slides.map((s, i) => (
                    <button
                        key={s.src}
                        onClick={() => setIndex(i)}
                        aria-label={`Show slide ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-amber-400' : 'w-1.5 bg-white/50'}`}
                    />
                ))}
            </div>
        </div>
    );
}
