import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { BlogStructuredData } from '@/components/blog-structured-data';
import { CausewayGuide } from '@/components/causeway-guide';
import { CTASection } from '@/components/cta-section';

const title = 'King Fahd Causeway 2026: Visa, Documents & Toll';
const description = 'What you need to cross the King Fahd Causeway: documents and visas by traveler type, 2026 toll prices, border steps and the best time to travel.';
const url = 'https://bahraintransportgroup.com/blog/saudi-visa-king-fahad-causeway';

export const metadata: Metadata = generateSEO({ title, description, keywords: 'saudi visa for bahrain residents, king fahad causeway rules 2026, bahrain to saudi road trip, causeway toll fees', canonicalUrl: url });

export default function CausewayGuidePage() {
    return (
        <>
            <BlogStructuredData title={title} description={description} url={url} datePublished="2026-02-01" dateModified="2026-12-27" />
            <CausewayGuide locale="en" />
            <CTASection />
        </>
    );
}
