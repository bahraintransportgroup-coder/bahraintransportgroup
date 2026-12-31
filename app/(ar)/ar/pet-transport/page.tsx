import { HeroCta } from '@/components/hero-cta';
import { HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { Shield, Clock, Heart, Car, MapPin, CheckCircle, Dog } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
    title: 'تاكسي صديق للحيوانات الأليفة في البحرين | خدمة نقل آمنة للحيوانات',
    description: 'تقدم بحرين ترانسبورت جروب خدمة نقل احترافية صديقة للحيوانات الأليفة في جميع أنحاء البحرين. سواء لزيارة بيطرية أو انتقال، نوفر رحلات مريحة وآمنة لكم ولأصدقائكم ذوي الفراء.',
    keywords: 'نقل الحيوانات الأليفة البحرين, تاكسي صديق للحيوانات البحرين, تاكسي كلاب المنامة, نقل قطط البحرين, خدمة نقل الحيوانات',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/pet-transport',
});

const features = [
    {
        icon: Heart,
        title: 'راحة الحيوان أولاً',
        description: 'السيارات مجهزة لضمان بيئة خالية من التوتر للحيوانات الأليفة من جميع الأحجام، مع تحكم بالمناخ ومقصورات واسعة.',
    },
    {
        icon: Shield,
        title: 'آمن ومضمون',
        description: 'سائقون مدربون يعطون الأولوية لاحتياجات مسافري الحيوانات الأليفة الخاصة أثناء التنقل في المطار والمدينة.',
    },
    {
        icon: CheckCircle,
        title: 'مقصورة صحية',
        description: 'يتم تعقيم كل سيارة مهنياً بعد نقل الحيوانات الأليفة للحفاظ على أعلى معايير النظافة.',
    },
    {
        icon: Car,
        title: 'سيارات SUV واسعة',
        description: 'يتم استخدام سيارات SUV كبيرة مثل جي إم سي يوكن وكيا كارنيفال لضمان ملاءمة حتى الأقفاص كبيرة الحجم بشكل مريح.',
    },
];

export default function PetTransportArabicPage() {
    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent('مرحباً بحرين ترانسبورت جروب! أرغب في حجز رحلة صديقة للحيوانات الأليفة. ما هي أسعاركم؟')}`;

    return (
        <div className="bg-white" dir="rtl">
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="pet-transport" locale="ar" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-20">
                    
                    <div className="flex items-center justify-start gap-4 mb-8">
                        <div className="px-4 py-2 bg-sand border border-slate-200 rounded-lg">
                            <span className="text-xs font-mono text-slate-600 block leading-none mb-1">إصدار النظام</span>
                            <span className="text-sm font-bold text-ink">بروتوكول v3.2</span>
                        </div>
                        <div className="px-4 py-2 bg-sand border border-slate-200 rounded-lg">
                            <span className="text-xs font-mono text-slate-600 block leading-none mb-1">آخر تحديث</span>
                            <span className="text-sm font-bold text-ink">يونيو 2026</span>
                        </div>
                    </div>

                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-gold">
                            رحلات صديقة للحيوانات الأليفة
                        </span>
                        <br />
                        <span className="text-white">في البحرين</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        بحرين ترانسبورت جروب واحدة من خدمات التاكسي القليلة الصديقة للحيوانات الأليفة بنسبة 100% في المملكة. من زيارات الطبيب البيطري إلى عمليات الانتقال عبر المطار الدولي، تضمن BTG رحلة مريحة لكل من الحيوانات الأليفة وأصحابها.
                    </p>
                    <HeroCta locale="ar" />

                    {/* Practical Experience Factor (EEAT) */}
                    <div className="bg-ink-light p-8 rounded-lg text-right max-w-3xl border border-ink-line relative overflow-hidden mb-12">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                            <Shield className="w-24 h-24 text-white" />
                        </div>
                        <h3 className="text-gold font-bold text-xs mb-4 flex items-center gap-2">
                            <Clock className="w-4 h-4" /> تقرير تجربة الانتقال
                        </h3>
                        <p className="text-white text-lg leading-relaxed mb-6 font-medium italic">
                            "عندما احتاجت عائلة إلى نقل ثلاثة كلاب گولدن ريتريفر كبيرة إلى المطار خلال صيف بحريني بحرارة 45 درجة مئوية، أرسلت BTG سيارتي SUV بتحكم مناخي وتهوية مخصصة. تولينا العملية بأكملها من فيلتهم في سار إلى محطة الشحن، وضمنا وصول الحيوانات هادئة ورطبة الجسم. نتولى 'لوجستيات الحيوانات الأليفة' المعقدة التي لا تستطيع التطبيقات التعامل معها ببساطة."
                        </p>
                        <div className="flex gap-4">
                            <div className="bg-ink-light px-4 py-2 rounded-lg border border-ink-line">
                                <p className="text-xs text-slate-300 font-bold">نتيجة موثقة</p>
                                <p className="text-sm font-bold text-white">100% نجاح في عمليات الانتقال</p>
                            </div>
                            <div className="bg-ink-light px-4 py-2 rounded-lg border border-ink-line">
                                <p className="text-xs text-slate-300 font-bold">مواصفات الأسطول</p>
                                <p className="text-sm font-bold text-white">سيارات V8 بتحكم مناخي</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            احجز رحلة لحيوانك الأليف عبر واتساب
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-white border border-slate-200 rounded-lg p-6 mt-12 text-slate-700 leading-relaxed max-w-3xl text-right">
                        <h2 className="text-xl text-ink mb-3 flex items-center gap-2 font-display">
                            <Dog className="w-6 h-6 text-gold-dark" />
                            كيف أحجز تاكسي لحيواني الأليف في البحرين؟
                        </h2>
                        <p>
                            حجز <strong>تاكسي صديق للحيوانات الأليفة</strong> مع بحرين ترانسبورت جروب عملية سلسة. يمكن للمسافرين التواصل مع فريق الإرسال المتاح على مدار الساعة عبر <strong>واتساب</strong> مع تفاصيل حجم الحيوان وسلالته. يتم بعدها إرسال سيارات SUV أو حافلات صغيرة واسعة وبتحكم مناخي لضمان أقصى درجات الراحة. تحافظ BTG على <strong>تسعير ثابت وشفاف</strong> لجميع تنقلات الحيوانات الأليفة، دون أي رسوم إضافية مفاجئة للرحلات المحلية.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-sand">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">
                                سياستنا الخاصة بالحيوانات الأليفة
                            </span>
                        </h2>
                        <p className="text-xl text-slate-600">رعاية متميزة لكل فرد من أفراد عائلتكم.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <FloatingCard key={index} delay={index * 0.1}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-lg bg-white border border-gold/40 flex items-center justify-center mb-4 group-hover:bg-ink-light transition-colors">
                                            <Icon className="w-8 h-8 text-gold-dark" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2 text-ink">{feature.title}</h3>
                                        <p className="text-slate-600 text-sm">{feature.description}</p>
                                    </div>
                                </FloatingCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-ink rounded-lg p-10 md:p-16 text-white text-center">
                        <h2 className="text-3xl md:text-4xl mb-6 italic font-display">"رحلات آمنة لكل الأقدام"</h2>
                        <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                            تحتاجون لرحلة إلى الطبيب البيطري أو الانتقال مع حيوانكم الأليف؟ نتولى تحويلات المطار للحيوانات الأليفة وأصحابها برعاية احترافية.
                        </p>
                        <div className="flex justify-center">
                            <GradientButton href={whatsappLink} variant="whatsapp" external>
                                استفسر الآن
                            </GradientButton>
                        </div>
                    </div>
                </div>
            </section>

            <CTASection locale="ar" />
        </div>
    );
}
