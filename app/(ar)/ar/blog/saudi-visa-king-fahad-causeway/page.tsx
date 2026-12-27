import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { BlogStructuredData } from '@/components/blog-structured-data';
import { CausewayGuide } from '@/components/causeway-guide';
import { CTASection } from '@/components/cta-section';

const title = 'جسر الملك فهد 2026: التأشيرة والمستندات والرسوم';
const description = 'ما تحتاجه لعبور جسر الملك فهد: المستندات والتأشيرات حسب نوع المسافر، ورسوم 2026، وخطوات الحدود، وأفضل وقت للسفر.';
const url = 'https://bahraintransportgroup.com/ar/blog/saudi-visa-king-fahad-causeway';

export const metadata: Metadata = generateSEO({ title, description, keywords: 'تأشيرة سعودية لمقيمي البحرين, قواعد جسر الملك فهد 2026, رحلة برية من البحرين إلى السعودية, رسوم عبور الجسر', canonicalUrl: url });

export default function CausewayGuidePage() {
    return (
        <>
            <BlogStructuredData title={title} description={description} url={url} datePublished="2026-02-01" dateModified="2026-12-27" />
            <CausewayGuide locale="ar" />
            <CTASection locale="ar" />
        </>
    );
}
