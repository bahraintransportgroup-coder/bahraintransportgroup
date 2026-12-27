import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
    title: 'حاسبة أجرة تاكسي البحرين',
    description: 'احسب السعر التقديري لرحلتك بالتاكسي في البحرين حسب المنطقة ونوع السيارة، ثم أكّد السعر الثابت عبر واتساب.',
    keywords: 'حاسبة أجرة تاكسي البحرين, أسعار التاكسي في البحرين, سعر تاكسي مطار البحرين',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/fare-calculator',
});

export default function FareCalculatorLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
