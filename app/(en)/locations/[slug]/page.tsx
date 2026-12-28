import { HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import {
    getLocationBySlug,
    getAllSlugs,
    generateLocationFAQs,
} from '@/lib/locations';
import { CTASection } from '@/components/cta-section';
import { LocationDetailContent } from '@/components/location-detail-content';

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const location = getLocationBySlug(params.slug);
    if (!location) return {};

    return generateSEO({
        title: `Taxi Service in ${location.name}, Bahrain | Fixed Rates 24/7`,
        description: `Book a taxi in ${location.name}, ${location.governorate}. Airport transfers, city rides and trips to Saudi Arabia at a fixed price agreed on WhatsApp, 24/7.`,
        keywords: `taxi ${location.name.toLowerCase()}, ${location.name.toLowerCase()} taxi service, taxi in ${location.name.toLowerCase()} bahrain, BTG Source ${location.name}, airport transfer ${location.name.toLowerCase()}, ${location.name.toLowerCase()} to bahrain airport, bahrain taxi ${location.name.toLowerCase()}, taxi near ${location.name.toLowerCase()}, cab service ${location.name.toLowerCase()}`,
        canonicalUrl: `https://bahraintransportgroup.com/locations/${location.slug}`,
    });
}

export default async function LocationPage(props: Props) {
    const params = await props.params;
    const location = getLocationBySlug(params.slug);
    if (!location) notFound();

    const faqs = generateLocationFAQs(location);

    return (
        <div className="bg-white">
            <LocationDetailContent photo={<HeroPhoto path={`locations/${params.slug}`} />} location={location} faqs={faqs} />
            <CTASection />
        </div>
    );
}
