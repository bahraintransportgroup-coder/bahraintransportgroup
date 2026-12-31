import { PagePhoto } from '@/components/photo';
import { FareTable } from '@/components/fare-table';
import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { RelatedRoutes } from '@/components/related-routes';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Shield, Clock } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain to Dammam Taxi Service | From 35 BHD, Toll Included',
    description: 'Private taxi from Bahrain to Dammam from 35 BHD per car, causeway toll included. Door to door in the same car, about 1.5 to 2 hours, 24/7. Book on WhatsApp.',
    keywords: 'taxi bahrain to dammam, bahrain to saudi taxi price, dammam airport transfer from bahrain, king fahad causeway taxi',
    canonicalUrl: 'https://bahraintransportgroup.com/bahrain-to-dammam-taxi',
});

const facts = [
    { label: 'Distance', value: 'About 90 km from Manama' },
    { label: 'Travel time', value: 'About 1.5 to 2 hours. Border queues can add up to 4 hours at weekend and holiday peaks.' },
    { label: 'Price', value: 'From 35 BHD per car, one way. We confirm your price before pickup.' },
    { label: 'Causeway toll', value: 'Included (SAR 35, about BHD 3.500)' },
    { label: 'Pickup', value: 'Bahrain Airport, hotels, homes and offices' },
    { label: 'Cars', value: 'Sedans for 4, and vans and SUVs for up to 7' },
    { label: 'Booking', value: 'WhatsApp +973 3531 9157, day and night' },
];

const steps = [
    'Send your pickup place, Dammam address, date and time on WhatsApp.',
    'Tell us how many passengers and bags you have. We suggest a car and send one fixed price.',
    'Your driver collects you and takes you to your door in Dammam. You do not change cars at the border.',
];

const faqs = [
    { question: 'How much is a taxi from Bahrain to Dammam?', answer: 'From 35 BHD one way for the whole car, with the causeway toll included. Dammam Airport starts from 45 BHD. The price depends on the car, the number of passengers and public holidays. Send your trip on WhatsApp and you will have the full price before you book.' },
    { question: 'How long does it take from Bahrain to Dammam by taxi?', answer: 'About 1.5 to 2 hours in normal traffic. Border queues can add up to 4 hours at weekend and holiday peaks.' },
    { question: 'Do I change cars at the border?', answer: 'No. The same car and driver take you from your pickup in Bahrain to your address in Dammam.' },
    { question: 'What documents do I need?', answer: 'Your original passport or GCC ID, plus a valid Saudi visa or residence permit if your nationality needs one.' },
    { question: 'Can I book a taxi from Bahrain to Dammam Airport?', answer: 'Yes. We drive directly to King Fahd International Airport (DMM). Send us your flight time so we can plan for the border.' },
    { question: 'Is the King Fahd Causeway toll included?', answer: 'Yes. The toll is SAR 35, about BHD 3.500, for a car each way, and it is already in your price.' },
];

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=I%20want%20to%20book%20a%20taxi%20from%20Bahrain%20to%20Dammam.%20Please%20provide%20a%20fixed%20quote.";

    return (
        <div className="bg-white">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs items={[{ label: 'Saudi Arabia', href: '/saudi-causeway' }, { label: 'Bahrain to Dammam Taxi' }]} />
                <header className="page-band mb-12">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        Bahrain to <span className="text-gold">Dammam</span> Taxi Service
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        A private taxi from Bahrain to Dammam starts from 35 BHD per car, one way, with the causeway toll included. The trip takes about 1.5 to 2 hours in normal traffic, and you stay in the same car all the way.
                    </p>
                    <GradientButton href={whatsappLink} variant="whatsapp" className="mt-6" external>
                        Get your fixed price on WhatsApp
                    </GradientButton>
                </header>
                <PagePhoto path="bahrain-to-dammam-taxi" />

                <section className="mb-12">
                    <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">The trip at a glance</h2>
                    <dl className="border-t border-slate-200">
                        {facts.map(({ label, value }) => (
                            <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-slate-200 py-3">
                                <dt className="font-semibold text-ink">{label}</dt>
                                <dd className="text-slate-700">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="mb-12 grid gap-10 md:grid-cols-2">
                    <div>
                        <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">How to book</h2>
                        <ol className="list-decimal space-y-3 ps-5 text-slate-700">
                            {steps.map((step) => <li key={step}>{step}</li>)}
                        </ol>
                    </div>
                    <div>
                        <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">When should you cross?</h2>
                        <p className="leading-relaxed text-slate-700">Thursday evenings, Fridays, Saturdays and public holidays are the busiest times on the causeway. For a flight or a meeting, tell us the time you need to arrive and we will suggest when to leave.</p>
                    </div>
                </section>

                <FareTable current="dammam" />

                <TripInfo crossBorder />

                {/* FAQ Section for AI Search Snippets */}
                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">Frequently Asked Questions</h2>
                    <FaqGrid>
                        {faqs.map(({ question, answer }) => (
                            <div key={question} className="bg-sand p-6 rounded-lg border border-slate-200">
                                <h3 className="font-bold text-ink mb-2">{question}</h3>
                                <p className="text-sm text-slate-600">{answer}</p>
                            </div>
                        ))}
                    </FaqGrid>
                </section>

                {/* Author Bio for EEAT */}
                <section className="p-8 border-t border-b border-slate-200 mb-20 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="w-20 h-20 bg-sand rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-600">ZB</div>
                    <div>
                        <p className="text-xs font-bold text-gold-dark mb-1">Logistics Authority</p>
                        <h4 className="text-xl font-bold text-ink mb-2">Zahra Al-Bahraini</h4>
                        <p className="text-sm text-slate-600 max-w-lg">Senior Logistics Lead at BTG. With a decade of experience in cross-border transport, Zahra ensures every chauffeur follows the same-car rule.</p>
                    </div>
                </section>

                <div className="border-t border-slate-200 pt-12 text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> 24/7 Availability
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> Ministry Approved
                    </div>
                    <p className="mt-6">
                        Traveling the other way? See our <Link href="/dammam-to-bahrain-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Dammam to Bahrain taxi</Link> page, or book a direct <Link href="/bahrain-to-dammam-airport-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">Bahrain to Dammam Airport (DMM) transfer</Link>. Staying at a specific hotel? See our <Link href="/dammam-hotel-transfer" className="text-gold-dark font-semibold hover:text-gold-dark">Dammam hotel transfer directory</Link>.
                    </p>
                </div>

                <RelatedRoutes currentSlug="bahrain-to-dammam-taxi" />


            </main>

            <CTASection />
        </div>
    );
}
