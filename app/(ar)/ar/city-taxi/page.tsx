import { HeroPhoto } from '@/components/photo';
import { TripInfo } from '@/components/trip-info';
import { GuideSections } from '@/components/arabic-guide';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { Clock, DollarSign, MapPin, Zap, Shield, ThumbsUp } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
    title: 'تاكسي داخل مدينة البحرين | خدمة على مدار 24 ساعة',
    description: 'خدمة تاكسي داخل المدينة في جميع أنحاء البحرين لعام 2026. متوفرون على مدار الساعة في المنامة والمحرق والرفاع. استجابة سريعة وسائقون محترفون.',
    keywords: 'تاكسي المنامة, تاكسي المحرق, تاكسي الرفاع, خدمة تاكسي البحرين, تاكسي داخل المدينة',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/city-taxi',
});

const features = [
    { icon: Clock, title: 'متوفرون 24/7', description: 'خدمة على مدار الساعة لجميع تنقلاتك داخل المدينة' },
    { icon: Zap, title: 'استجابة سريعة', description: 'استقبال سريع خلال 10 دقائق في معظم المناطق' },
    { icon: DollarSign, title: 'أسعار تنافسية', description: 'أسعار ثابتة بدون رسوم مخفية' },
    { icon: Shield, title: 'رحلة آمنة', description: 'سائقون مرخصون وسيارات بحالة ممتازة' },
    { icon: MapPin, title: 'تغطية شاملة', description: 'خدمة في المنامة والمحرق والرفاع وكل المناطق' },
    { icon: ThumbsUp, title: 'حجز سهل', description: 'احجز عبر واتساب أو نموذج الحجز الإلكتروني' },
];

export default function ArabicCityTaxiPage() {
    const whatsappLink = "https://wa.me/97335319157?text=" + encodeURIComponent('مرحباً! أرغب في حجز تاكسي داخل المدينة.');

    return (
        <div className="bg-white" dir="rtl">
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="city-taxi" locale="ar" />
                
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-gold">
                            خدمة تاكسي داخل المدينة
                        </span>
                        <br />
                        <span className="text-white">في جميع أنحاء البحرين</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8">
                        تاكسي سريع وموثوق في المنامة والمحرق والرفاع وجميع مدن البحرين
                        <br />
                        <span className="text-gold">متوفرون 24/7 • أسعار تنافسية • سائقون محترفون</span>
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            احجز تاكسي عبر واتساب
                        </GradientButton>
                    </div>
                    <div className="bg-white backdrop-blur-sm border border-slate-200 rounded-lg p-4 mt-8 text-sm text-slate-700 leading-relaxed max-w-2xl text-right">
                        <strong className="text-ink block mb-1">ما هي المناطق التي تغطونها لخدمة التاكسي داخل المدينة؟</strong>
                        نوفر خدمة تاكسي شاملة على مدار الساعة في جميع أنحاء مملكة البحرين، بما في ذلك المنامة والمحرق والرفاع والمناطق الشمالية. يمكنكم حجز سائق محترف فوراً للرحلات الخاصة والتنقلات اليومية.
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">لماذا يثق بنا السكان والزوار</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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

            <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
              <GuideSections
  sections={[
    { heading: 'المناطق التي نغطيها', list: [['المنامة', 'السيف والمنطقة الدبلوماسية والعدلية والجفير، للتسوق والاجتماعات والمطاعم.'], ['المحرق', 'المدينة القديمة وعراد والحد وديار المحرق ومنطقة المطار.'], ['الرفاع', 'الرفاع الشرقي والغربي ورفاع فيوز وعالي، للتنقل اليومي والمدارس والمواعيد الطبية.'], ['المنطقة الشمالية', 'البديع وسار والجنبية وباربار، وكذلك جزر أمواج.']] },
    { heading: 'رحلات مطلوبة', list: [['من المنامة', 'إلى المحرق والمطار والرفاع.'], ['من السيف', 'إلى الرفاع والبديع والمنطقة الدبلوماسية.'], ['من سار وأمواج', 'إلى الجفير والسيف ومجمع سيتي سنتر.'], ['من مدينة عيسى', 'إلى العدلية ووسط المنامة.']] },
    { heading: 'صفحات المناطق', links: [{ href: '/ar/locations/manama', label: 'تاكسي في المنامة' }, { href: '/ar/locations/muharraq', label: 'تاكسي في المحرق' }, { href: '/ar/locations/riffa', label: 'تاكسي في الرفاع' }, { href: '/ar/locations', label: 'كل مناطق البحرين' }] },
    { heading: 'أدلة مفيدة', links: [{ href: '/ar/blog/bahrain-taxi-prices', label: 'كم تكلفة التاكسي؟' }, { href: '/ar/blog/uber-vs-taxi-bahrain', label: 'أوبر أم التاكسي المحلي؟' }, { href: '/ar/blog/top-5-best-taxi-companies-bahrain', label: 'شركات التاكسي في البحرين' }] },
  ]}
  faqs={[
    ['كم سعر التاكسي داخل البحرين؟', 'يعتمد على المسافة والسيارة. أرسل مكان الانطلاق والوجهة على واتساب ونعطيك سعراً ثابتاً لا يتغير مع الزحام.'],
    ['هل أوبر أرخص من التاكسي؟', 'قد يكون أرخص في رحلة قصيرة وقت الهدوء، لكن السعر يرتفع مع زيادة الطلب. السعر الثابت أوضح في أوقات الذروة والرحلات المخطط لها.'],
    ['هل يمكن حجز رحلة يومية إلى العمل؟', 'نعم. أخبرنا بالأوقات والعنوان ونعطيك سعراً أسبوعياً أو شهرياً.'],
    ['هل السعر للشخص أم للسيارة؟', 'للسيارة كاملة، حتى عدد مقاعدها.'],
  ]}
/>
<div className="h-16" />
<TripInfo locale="ar" />
            </div>

            <CTASection locale="ar" />
        </div>
    );
}
