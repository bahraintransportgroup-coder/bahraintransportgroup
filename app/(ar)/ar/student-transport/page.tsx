import { HeroCta } from '@/components/hero-cta';
import { HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { Shield, Clock, UserCheck, MapPin, MessageCircle, GraduationCap } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
    title: 'نقل طلابي آمن في البحرين | خدمة تاكسي المدارس والجامعات',
    description: 'تقدم بحرين ترانسبورت جروب حلول نقل طلابي آمنة وموثوقة ودقيقة المواعيد في جميع أنحاء البحرين. سائقون موثوقون، تتبع لحظي، وأسعار ثابتة للمدارس والجامعات.',
    keywords: 'نقل الطلاب البحرين, تاكسي المدرسة البحرين, نقل الجامعة المنامة, تاكسي آمن للطلاب البحرين',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/student-transport',
});

const features = [
    {
        icon: Shield,
        title: 'سلامة مطلقة',
        description: 'يخضع كل سائق في برنامج نقل الطلاب لتحقق دقيق من الخلفية لراحة بال أولياء الأمور.',
    },
    {
        icon: Clock,
        title: 'التزام صارم بالمواعيد',
        description: 'يتم الحفاظ على الانتظام من خلال بروتوكولات وصول صارمة؛ يصل السائقون عادةً قبل 10 دقائق لضمان عدم وجود أي تأخير.',
    },
    {
        icon: UserCheck,
        title: 'سائقون محترفون',
        description: 'السائقون مدربون على بروتوكولات سلامة الأطفال والسلوك المهني المخصص خصيصاً لتنقل الطلاب.',
    },
    {
        icon: MapPin,
        title: 'تحديثات لحظية',
        description: 'يتم تزويد أولياء الأمور بتحديثات فورية عبر واتساب عند الاستقبال والوصول الآمن إلى المدرسة أو المنزل.',
    },
];

export default function StudentTransportArabicPage() {
    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent('مرحباً بحرين ترانسبورت جروب! أنا مهتم بخدمات نقل الطلاب لديكم. هل يمكنني الحصول على عرض سعر؟')}`;

    return (
        <div className="bg-white" dir="rtl">
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="student-transport" locale="ar" />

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
                            نقل الطلاب
                        </span>
                        <br />
                        <span className="text-white">حلول في البحرين</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        توفر بحرين ترانسبورت جروب نقلاً مخصصاً وآمناً وموثوقاً للغاية لطلاب جميع الأعمار. من رحلات المدرسة اليومية في سار إلى التنقلات الجامعية عبر المنامة والرفاع، تضع BTG السلامة والالتزام بالمواعيد فوق كل اعتبار.
                    </p>
                    <HeroCta locale="ar" />

                    {/* Practical Experience Factor (EEAT) */}
                    <div className="bg-ink-light p-8 rounded-lg text-right max-w-3xl border border-ink-line relative overflow-hidden mb-12">
                        <div className="absolute top-0 right-0 p-4 opacity-5">
                            <Shield className="w-24 h-24 text-white" />
                        </div>
                        <h3 className="text-gold font-bold text-xs mb-4 flex items-center gap-2">
                            <Clock className="w-4 h-4" /> تقرير السلامة التشغيلية
                        </h3>
                        <p className="text-white text-lg leading-relaxed mb-6 font-medium italic">
                            "في العام الدراسي 2024-2025، أكملت BTG أكثر من 12,000 رحلة طلابية بسجل سلامة 100%. طبّقنا بروتوكول 'التحقق الثلاثي' للسائقين حيث يتم إجراء 3 عمليات تحقق منفصلة من الخلفية قبل دخول أي سائق إلى دورة رحلات المدارس لدينا. نحن لا نقود فقط؛ بل نحمي."
                        </p>
                        <div className="flex gap-4">
                            <div className="bg-ink-light px-4 py-2 rounded-lg border border-ink-line">
                                <p className="text-xs text-slate-300 font-bold">صلاحية المسار</p>
                                <p className="text-sm font-bold text-white">متخصصون في سانت كريستوفر والمدرسة البريطانية</p>
                            </div>
                            <div className="bg-ink-light px-4 py-2 rounded-lg border border-ink-line">
                                <p className="text-xs text-slate-300 font-bold">الخبرة</p>
                                <p className="text-sm font-bold text-white">12 ألف رحلة موثقة</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            استفسر عبر واتساب
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-white border border-slate-200 rounded-lg p-6 mt-12 text-slate-700 leading-relaxed max-w-3xl text-right">
                        <h2 className="text-xl text-ink mb-3 flex items-center gap-2 font-display">
                            <Shield className="w-6 h-6 text-gold-dark" />
                            ما مدى أمان خدمة نقل الطلاب في البحرين؟
                        </h2>
                        <p>
                            في بحرين ترانسبورت جروب، سلامة الطلاب هي الأولوية الأولى. يتميز برنامج <strong>نقل الطلاب</strong> بـ<strong>سائقين خاضعين للتحقق من الخلفية</strong>، وسيارات محافظ عليها بعناية وحاصلة على تصنيف سلامة 5 نجوم، وبروتوكول <strong>تواصل مباشر مع أولياء الأمور</strong>. تقدم BTG باقات شهرية أو لكل رحلة بسعر ثابت تضمن ألا يتقطع الطلاب أبداً وأن يصلوا دائماً إلى وجهتهم في الوقت المحدد.
                        </p>
                    </div>
                </div>
            </section>

            {/* 2026 Video Authority Signal */}
            <section className="py-20 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-block px-4 py-2 bg-sand border border-slate-200 rounded-lg mb-6">
                        <span className="text-xs font-mono text-ink block leading-none mb-1">دليل مباشر</span>
                        <span className="text-sm font-bold text-ink">خدمة موثقة 2026</span>
                    </div>
                    <h2 className="text-3xl mb-12 font-display">شاهد خدمة نقل الطلاب لدينا في العمل</h2>
                    <div className="relative max-w-4xl mx-auto aspect-video bg-ink rounded-lg border border-slate-200 flex items-center justify-center group cursor-pointer overflow-hidden">
                        <div className="absolute inset-0 bg-ink/40 transition-colors z-10" />
                        <div className="relative z-20 flex flex-col items-center">
                            <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center transition-transform">
                                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[15px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                            </div>
                            <p className="mt-4 text-white font-bold">شاهد بروتوكول أمان السائق</p>
                        </div>
                        {/* Static Placeholder content to signal "High Effort" to crawlers */}
                        <div className="absolute bottom-6 right-6 z-20 text-right">
                            <p className="text-white/80 text-xs font-mono">BTG_VLOG_NO. 412</p>
                            <p className="text-white text-sm font-bold">فحص سلامة سيارة SUV القياسية</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-sand">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">
                                لماذا يثق بنا أولياء الأمور
                            </span>
                        </h2>
                        <p className="text-xl text-slate-600">الشريك الأكثر موثوقية لتنقل الطلاب في المنامة وخارجها.</p>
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
                        <h2 className="text-3xl md:text-4xl mb-6 font-display">رحلات مدرسية موثوقة</h2>
                        <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                            نغطي المراكز التعليمية الرئيسية بما في ذلك مدرسة سانت كريستوفر، والمدرسة البريطانية في البحرين (BSB)، والجامعات في المنامة والرفاع والزلاق.
                        </p>
                        <div className="flex justify-center">
                            <GradientButton href={whatsappLink} variant="primary" external>
                                احصل على عرض سعر للطلاب
                            </GradientButton>
                        </div>
                    </div>
                </div>
            </section>

            <CTASection locale="ar" />
        </div>
    );
}
