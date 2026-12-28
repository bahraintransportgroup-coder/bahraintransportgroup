import { HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import Link from 'next/link';
import { Building2, Briefcase, UserCheck, Shield, Clock, MessageCircle, Star } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
    title: 'سائق شركات وVIP في البحرين | سفر أعمال تنفيذي',
    description: 'خدمات نقل شركات وسائق VIP فاخرة في البحرين. سائقون محترفون، أسطول فاخر، وإدارة حسابات مخصصة للشركات والبعثات الدبلوماسية.',
    keywords: 'تاكسي شركات البحرين, سائق تنفيذي المنامة, نقل VIP البحرين, سفر أعمال البحرين, نقل دبلوماسي',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/corporate-travel',
});

const features = [
    {
        icon: Briefcase,
        title: 'مقصورة درجة رجال الأعمال',
        description: 'سيارات سيدان وSUV فاخرة محافظ عليها بعناية تشمل مرسيدس بنز وبي إم دبليو، توفر بيئة هادئة للعمل أو الاسترخاء.',
    },
    {
        icon: UserCheck,
        title: 'سائقون محترفون',
        description: 'سائقون يتحدثون الإنجليزية والعربية، بملابس رسمية ومدربون على آداب التعامل التنفيذي والكتمان.',
    },
    {
        icon: Clock,
        title: 'التزام موثوق بالمواعيد',
        description: 'وصول في الوقت المحدد مضمون لاجتماعات مجلس الإدارة ووصول المطار والجولات الترويجية للشركات في جميع أنحاء المملكة.',
    },
    {
        icon: Shield,
        title: 'أمان VIP',
        description: 'معالجة ذات أولوية ودعم لوجستي متخصص للبعثات الدبلوماسية والمدراء التنفيذيين البارزين.',
    },
];

export default function CorporateTravelArabicPage() {
    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent('مرحباً بحرين ترانسبورت جروب! أرغب في مناقشة خدمات النقل للشركات لشركتي.')}`;

    return (
        <div className="bg-white" dir="rtl">
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="corporate-travel" locale="ar" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-white">
                            الشركات وVIP
                        </span>
                        <br />
                        <span className="text-gold">حلول السفر</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        بحرين ترانسبورت جروب هي الشريك اللوجستي المفضل للمدراء التنفيذيين للشركات والبعثات الدبلوماسية والمسافرين الفاخرين في البحرين. نقدم حلول سائق خاص مصممة خصيصاً تعكس المعايير المهنية لمؤسستكم.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="primary" external>
                            افتح حساب شركات
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-ink-light border border-ink-line rounded-lg p-6 mt-12 text-slate-300 leading-relaxed max-w-3xl text-right">
                        <h2 className="text-xl text-white mb-3 flex items-center gap-2 font-display">
                            <Building2 className="w-6 h-6 text-gold" />
                            لماذا تختارونا لنقل الشركات؟
                        </h2>
                        <p>
                            نوفر <strong>مدراء حسابات مخصصين</strong>، وفوترة موحدة، وخط إرسال ذو أولوية على مدار الساعة لشركائنا من الشركات. يتكون أسطولنا حصرياً من <strong>سيارات تنفيذية حديثة الطراز</strong>، مما يضمن سفر عملائكم ومدرائكم التنفيذيين بأقصى درجات الراحة. نغطي جميع مراكز الأعمال الرئيسية بما في ذلك <strong>ميناء البحرين المالي</strong>، و<strong>منطقة السيف</strong>، و<strong>منتزه البحرين الدولي للاستثمار (BIIP)</strong>.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-ink">
                                معايير التنقل التنفيذي
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <FloatingCard key={index} delay={index * 0.1}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-full bg-sand flex items-center justify-center mb-4 border border-slate-200 group-hover:bg-ink-light transition-all duration-300">
                                            <Icon className="w-8 h-8 text-ink group-hover:text-gold-dark" />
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

            <section className="py-20 bg-sand">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl mb-6 font-display">أسطولنا للأعمال</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto mb-10">
                            اختاروا من فئات مركباتنا الفاخرة المصممة خصيصاً لمتطلبات الأعمال.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {['سيارة VIP سوداء', 'SUV للأعمال', 'فان فاخر'].map((v, i) => (
                            <div key={i} className="bg-white p-6 rounded-lg border border-slate-200 text-center">
                                <h3 className="font-bold text-ink mb-2">{v}</h3>
                                <p className="text-sm text-slate-600 mb-4">ما يعادل مرسيدس/بي إم دبليو</p>
                                <Link href="/ar/fleet" className="text-gold-dark text-sm font-semibold hover:underline">عرض التفاصيل</Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection locale="ar" />
        </div>
    );
}
