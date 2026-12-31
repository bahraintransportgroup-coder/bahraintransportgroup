import { HeroCta } from '@/components/hero-cta';
import { HeroPhoto } from '@/components/photo';
import { TripInfo } from '@/components/trip-info';
import { FareTable } from '@/components/fare-table';
import { StructuredData } from '@/components/structured-data';
import { GuideSections } from '@/components/arabic-guide';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { Car, Clock, Shield, DollarSign, Map } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
    title: 'تاكسي جسر الملك فهد | نقل بين البحرين والسعودية',
    description: 'احجز تاكسي عبر جسر الملك فهد بين البحرين والسعودية. عبور مباشر بدون تغيير السيارة، رسوم الجسر مشمولة، حجز على مدار الساعة.',
    keywords: 'تاكسي البحرين السعودية, تاكسي جسر الملك فهد, تاكسي حدود البحرين السعودية, تاكسي الدمام الخبر الرياض',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/saudi-causeway',
});

const features = [
    { icon: Clock, title: 'إجراءات سريعة', description: 'سائقون يعرفون إجراءات الجسر جيداً لتقليل وقت الانتظار.' },
    { icon: Map, title: 'من الباب إلى الباب', description: 'استقبال وتوصيل مباشر بين البحرين والسعودية دون انقطاع.' },
    { icon: DollarSign, title: 'سعر ثابت شامل', description: 'سعر واضح يشمل جميع رسوم العبور والتأمين.' },
    { icon: Shield, title: 'إجراءات آمنة', description: 'جميع أوراق العبور ومعايير السلامة موثقة رسمياً.' },
];

export default function ArabicSaudiCausewayPage() {
    const whatsappLink = "https://wa.me/97335319157?text=" + encodeURIComponent('مرحباً! أرغب في حجز تاكسي عبر جسر الملك فهد.');

    const faqs = [
        { q: 'هل أحتاج لتغيير السيارة عند الحدود السعودية البحرينية؟', a: 'لا، مع بحرين ترانسبورت جروب تبقى في نفس السيارة من البحرين إلى السعودية. أسطولنا يملك تصاريح عبور حدودي خاصة لرحلة سلسة.' },
        { q: 'ما هو سعر التاكسي من البحرين إلى الدمام؟', a: 'نقدم نظام تسعير ثابت 100% يشمل جميع الرسوم. تواصل مع فريق الحجز عبر واتساب على مدار الساعة للحصول على عرض سعر محدد.' },
        { q: 'هل يمكنني الحصول على تاكسي من مطار البحرين إلى السعودية؟', a: 'نعم، نوفر نقل مباشر من مطار البحرين الدولي إلى أي وجهة في السعودية مع خدمة استقبال داخل الصالة.' },
    ];

    return (
        <div className="bg-white" dir="rtl">
            <StructuredData faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="saudi-causeway" locale="ar" />
                
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-20">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-gold">
                            جسر الملك فهد
                        </span>
                        <br />
                        <span className="text-white">نقل حدودي بسعر ثابت</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-4 leading-relaxed">
                        خدمة تاكسي فاخرة وسلسة للعبور الحدودي بين مملكة البحرين والمملكة العربية السعودية. سواء كنت مسافراً بين المنامة والظهران للأعمال أو رحلة عائلية إلى الخبر، نضمن لك رحلة مريحة.
                    </p>
                    <HeroCta locale="ar" />
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        أسطولنا يحمل تصاريح عبور حدودي خاصة، مما يتيح لك السفر عبر جسر الملك فهد دون انقطاع تغيير السيارة عند نقطة التفتيش.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="whatsapp" className="hidden lg:inline-flex" external>
                            احجز عبور الجسر عبر واتساب
                        </GradientButton>
                    </div>
                    <div className="bg-white backdrop-blur-sm border border-slate-200 rounded-lg p-6 mt-12 text-slate-700 leading-relaxed max-w-3xl text-right">
                        <h2 className="text-xl text-ink mb-3 flex items-center gap-2 font-display">
                            <Car className="w-6 h-6 text-gold-dark" />
                            كيف أحجز تاكسي من البحرين إلى السعودية؟
                        </h2>
                        <p>
                            نوفر خدمة تاكسي بسعر ثابت على مدار الساعة بين البحرين والسعودية عبر جسر الملك فهد. يبقى الركاب في نفس السيارة طوال الرحلة، بينما يتولى سائقونا المعتمدون جميع إجراءات الجمارك والرسوم إلى الدمام أو الخبر أو الرياض.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">مميزات عبور الجسر</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((f, i) => {
                            const Icon = f.icon;
                            return (
                                <FloatingCard key={i} delay={i * 0.1}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-lg bg-gold flex items-center justify-center mb-4">
                                            <Icon className="w-8 h-8 text-ink" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2 text-ink">{f.title}</h3>
                                        <p className="text-slate-600">{f.description}</p>
                                    </div>
                                </FloatingCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-sand">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">الأسئلة الشائعة</span>
                        </h2>
                    </div>
                    <div className="space-y-6">
                        {faqs.map((faq, i) => (
                            <div key={i} className="bg-white border border-slate-200 rounded-lg p-6">
                                <h3 className="text-xl font-bold text-ink mb-3">{faq.q}</h3>
                                <p className="text-slate-700">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
              <GuideSections sections={[
  { heading: 'كيف تتم الرحلة عبر الجسر؟', list: [['1. الاستقبال', 'من باب منزلك أو فندقك أو المطار، في البحرين أو السعودية.'], ['2. العبور', 'في السيارة نفسها. لا تبديل عند الجسر ولا حمل للحقائب.'], ['3. الحدود', 'يرشدك السائق إلى خطوات الجوازات والجمارك.'], ['4. الوصول', 'إلى العنوان الذي أرسلته بالضبط.']] },
  { heading: 'سيارة خاصة أم تاكسي عادي؟', table: { head: ['المقارنة', 'تاكسي عادي أو تطبيق', 'سيارة خاصة معنا'], rows: [['عند الحدود', 'قد تحتاج إلى تغيير السيارة', 'تبقى في السيارة نفسها'], ['رسوم الجسر', 'تدفعها منفصلة', 'مشمولة في السعر'], ['الزحام', 'قد يزيد السعر', 'السعر لا يتغير']] } },
  { heading: 'الوجهات', links: [{ href: '/ar/bahrain-to-khobar-taxi', label: 'من البحرين إلى الخبر' }, { href: '/ar/khobar-to-bahrain-taxi', label: 'من الخبر إلى البحرين' }, { href: '/ar/bahrain-to-dammam-taxi', label: 'من البحرين إلى الدمام' }, { href: '/ar/manama-to-riyadh-taxi', label: 'من البحرين إلى الرياض' }, { href: '/ar/saudi-city-transfer', label: 'كل المدن السعودية' }, { href: '/ar/saudi-to-bahrain-taxi', label: 'من السعودية إلى البحرين' }] },
  { heading: 'أدلة مفيدة', links: [{ href: '/ar/blog/king-fahd-causeway-toll-price-2026', label: 'رسوم الجسر 2026' }, { href: '/ar/blog/saudi-visa-king-fahad-causeway', label: 'التأشيرة والمستندات' }, { href: '/ar/blog/bahrain-to-riyadh-flight-vs-taxi', label: 'الرياض: بالطائرة أم بالسيارة؟' }] },
]} />
<div className="h-16" />
<FareTable locale="ar" current="causeway" />
<TripInfo crossBorder locale="ar" />
            </div>

            <CTASection locale="ar" />
        </div>
    );
}
