import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import Link from 'next/link';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Clock, Plane, Car, CheckCircle, TrendingUp } from 'lucide-react';
import { BlogStructuredData } from '@/components/blog-structured-data';

export const metadata: Metadata = generateSEO({
    title: 'البحرين إلى الرياض: مقارنة الطيران مقابل التاكسي الخاص 2026',
    description: 'هل يجب أن تسافر جواً أم براً من البحرين إلى الرياض؟ نقارن أوقات السفر والتكاليف وراحة النقل الفاخر من الباب إلى الباب مقابل تأخيرات المطار.',
    keywords: 'سعر رحلة البحرين إلى الرياض, وقت القيادة من البحرين إلى الرياض, سيارة خاصة من البحرين إلى الرياض, بحرين ترانسبورت جروب الرياض',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/blog/bahrain-to-riyadh-flight-vs-taxi',
});

export default function ComparisonPage() {
    return (
        <div className="bg-white" dir="rtl">
            <BlogStructuredData
                title="البحرين إلى الرياض: مقارنة الطيران مقابل التاكسي الخاص 2026"
                description="هل يجب أن تسافر جواً أم براً من البحرين إلى الرياض؟ نقارن أوقات السفر والتكاليف وراحة النقل الفاخر من الباب إلى الباب مقابل تأخيرات المطار."
                url="https://bahraintransportgroup.com/ar/blog/bahrain-to-riyadh-flight-vs-taxi"
                datePublished="2026-02-01"
                dateModified="2026-06-22"
            />
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-0 pt-[72px] pb-20">
                <header className="page-band mb-12">
                    <div className="inline-block text-sm font-semibold mb-6 text-gold">
                        تحليل السفر
                    </div>
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        البحرين إلى الرياض: هل <span className="text-gold">رحلة القيادة لمدة 6 ساعات</span> أفضل من الطيران؟
                    </h1>
                    <HeroCta locale="ar" />
                </header>
                <PagePhoto path="blog/bahrain-to-riyadh-flight-vs-taxi" locale="ar" />

                <div className="prose prose-lg prose-slate max-w-none mb-16">
                    <p className="lead text-xl text-slate-600 mb-8">
                        في عام 2026، تطور التنقل بين المنامة والرياض. ورغم تواتر الرحلات الجوية التجارية، فإن إجمالي الوقت "من الباب إلى الباب" غالباً ما يجعل <strong>السائقين الخاصين</strong> خياراً أكثر كفاءة لسفر الأعمال والعائلات.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 my-12">
                        <div className="p-6 bg-sand rounded-lg border border-slate-200">
                            <h3 className="text-xl font-bold text-ink mb-4 flex items-center gap-2">
                                <Plane className="w-5 h-5 text-gold-dark" /> الرحلة الجوية التجارية
                            </h3>
                            <ul className="text-sm space-y-2 text-slate-600">
                                <li>• مدة الطيران: ساعة و15 دقيقة</li>
                                <li>• التنقل في المطار: أكثر من 3 ساعات</li>
                                <li>• تسجيل الوصول والأمن: ساعتان</li>
                                <li className="font-bold text-ink pt-2 border-t mt-2">الوقت الإجمالي: ~6.5 ساعات</li>
                            </ul>
                        </div>
                        <div className="p-6 bg-sand rounded-lg border border-gold/40">
                            <h3 className="text-xl font-bold text-ink mb-4 flex items-center gap-2">
                                <Car className="w-5 h-5 text-gold-dark" /> تاكسي BTG الخاص
                            </h3>
                            <ul className="text-sm space-y-2 text-ink">
                                <li>• خدمة من الباب إلى الباب</li>
                                <li>• <strong>تنقل بدون تبديل سيارة</strong></li>
                                <li>• اعمل أو استرح في سيارة دفع رباعي فاخرة</li>
                                <li className="font-bold text-ink pt-2 border-t mt-2">الوقت الإجمالي: ~5.5 ساعات</li>
                            </ul>
                        </div>
                    </div>

                    <h2 className="text-3xl text-ink mb-6 font-display">"فجوة الكفاءة"</h2>
                    <p>
                        عند احتساب وقت التنقل إلى مطار البحرين الدولي (BAH) والانتقال من مطار الملك خالد الدولي (RUH) إلى الحي التجاري في الرياض، فإن <strong>"مسار BTG"</strong> غالباً ما يوفر عليك ساعة كاملة من إجمالي وقت السفر. والأهم من ذلك، أنه يلغي ضغط طوابير الصالات.
                    </p>

                    {/* REVERSE SILO LINK - Target Page: Riyadh Taxi */}
                    <div className="my-12 p-10 bg-ink rounded-lg text-white flex flex-col items-center text-center">
                        <TrendingUp className="w-12 h-12 text-gold mb-6" />
                        <h3 className="text-3xl font-bold mb-4">احجز بروتوكول كبار التنفيذيين</h3>
                        <p className="text-slate-300 mb-8 max-w-md">
                            جرّب الخدمة الوحيدة <strong>الموثقة عبر الحدود</strong> التي تبقيك في نفس السيارة الفاخرة من المنامة إلى الرياض.
                        </p>
                        <GradientButton href="/ar/manama-to-riyadh-taxi" variant="whatsapp" className="w-full sm:w-auto h-16 px-10">
                            تحقق من توفر الرحلات إلى الرياض ←
                        </GradientButton>
                    </div>

                    <h2 className="text-3xl text-ink mb-6 font-display">لوجستيات النقل طويل المسافة</h2>
                    <p>
                        تعتمد رحلة برية ناجحة من المنامة إلى الرياض على <strong>السلامة الميكانيكية</strong> للمركبة وخبرة السائق. يتكون أسطولنا للمسافات الطويلة من سيارات دفع رباعي بموديلات 2024-2026 مزودة بأنظمة تكييف عالية الكفاءة لملاءمة الممر الصحراوي.
                    </p>
                    <p>
                        السيارة المحجوزة مسبقاً تنطلق في الوقت الذي يناسبك، فلا يؤثر تأخر الرحلات الجوية على اجتماعك. خصص وقتاً إضافياً للحدود في نهاية الأسبوع.
                    </p>
                </div>
            </article>
            <CTASection locale="ar" />
        </div>
    );
}
