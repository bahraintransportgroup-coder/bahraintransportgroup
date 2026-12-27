import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain Taxi Fare Calculator',
    description: 'Estimate your taxi fare in Bahrain by area and car type, then confirm the exact fixed price on WhatsApp. Airport, city and causeway trips.',
    keywords: 'bahrain taxi fare calculator, taxi prices bahrain, how much is taxi in bahrain, bahrain rideshare prices',
    canonicalUrl: 'https://bahraintransportgroup.com/fare-calculator',
});

export default function FareCalculatorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
