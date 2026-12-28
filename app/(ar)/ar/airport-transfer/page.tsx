import { HeroPhoto } from '@/components/photo';
import { TripInfo } from '@/components/trip-info';
import { StructuredData } from '@/components/structured-data';
import { GuideSections } from '@/components/arabic-guide';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { Plane, Clock, Shield, Luggage, MapPin, CheckCircle } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
    title: 'توصيل مطار البحرين | تاكسي بسعر ثابت من وإلى المطار',
    description: 'توصيل مطار البحرين الدولي (BAH) بسعر ثابت. متابعة موعد الرحلة، استقبال داخل صالة الوصول، وأولوية الوصول للمحطة. احجز الآن عبر واتساب.',
    keywords: 'توصيل مطار البحرين, تاكسي مطار البحرين, استقبال مطار البحرين, أجرة توصيل المطار',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/airport-transfer',
});

const features = [
    { icon: Clock, title: 'متابعة موعد الرحلة', description: 'نتابع رحلتك مباشرة، فسواء تأخرت أو وصلت مبكراً، يكون السائق بانتظارك.' },
    { icon: Luggage, title: 'مساعدة في الأمتعة', description: 'سائقونا يساعدونك في حمل الحقائب من صالة الوصول إلى السيارة مباشرة.' },
    { icon: Shield, title: 'سعر ثابت 100%', description: 'لا رسوم انتظار مخفية ولا زيادة سعر عند وصول الرحلات الليلية.' },
    { icon: MapPin, title: 'استقبال داخل الصالة', description: 'سائق يحمل لوحة باسمك وينتظرك داخل صالة الوصول مباشرة.' },
];

export default function ArabicAirportTransferPage() {
    const whatsappLink = "https://wa.me/97335319157?text=" + encodeURIComponent('مرحباً! أرغب في حجز توصيل من/إلى مطار البحرين.');

    const faqs = [
        { q: 'هل يمكنكم استقبالي من داخل صالة الوصول في مطار البحرين؟', a: 'نعم، يقف سائقنا داخل صالة الوصول حاملاً لوحة باسمك، ويتابع رحلتك لضمان وصوله في الوقت المناسب حتى لو تأخرت الرحلة.' },
        { q: 'هل السعر يشمل رسوم الانتظار والركن؟', a: 'نعم، سعرنا ثابت 100% ويشمل جميع رسوم الانتظار والركن في المطار، بدون أي مفاجآت عند الوصول.' },
    { q: 'متى يجب أن أحجز توصيل المطار؟', a: 'ننصح بالحجز قبل 24 ساعة على الأقل، ونقبل الحجوزات العاجلة حسب التوفر.' },
    { q: 'ماذا يحدث إذا تأخرت رحلتي إلى البحرين؟', a: 'نتابع رقم الرحلة ونعدل موعد الاستقبال تلقائياً دون رسوم إضافية. والانتظار مجاني لمدة 45 دقيقة من وقت الهبوط.' },
    ];

    return (
        <div className="bg-white" dir="rtl">
            <StructuredData faqs={faqs.map((f) => ({ question: f.q, answer: f.a }))} />
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="airport-transfer" locale="ar" />
                
                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-gold">
                            توصيل مطار البحرين
                        </span>
                        <br />
                        <span className="text-white">بسعر ثابت ومضمون</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        استقبال وتوصيل من وإلى مطار البحرين الدولي (BAH) مع متابعة موعد الرحلة واستقبال احترافي داخل صالة الوصول.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            احجز توصيل المطار عبر واتساب
                        </GradientButton>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg p-6 mt-12 text-slate-700 leading-relaxed max-w-3xl text-right">
                        <h2 className="text-xl text-ink mb-3 font-display">كيف أحجز توصيل من مطار البحرين؟</h2>
                        <p>
                            تواصل مع فريق الحجز عبر واتساب على مدار الساعة مع تفاصيل رحلتك. سيقوم سائقنا بمتابعة موعد الهبوط والانتظار داخل صالة الوصول، مع سعر ثابت متفق عليه مسبقاً دون أي رسوم إضافية.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-sand">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">لماذا يثق بنا المسافرون</span>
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

            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">الأسئلة الشائعة</span>
                        </h2>
                    </div>
                    <div className="space-y-6">
                        {faqs.map((faq, i) => (
                            <div key={i} className="bg-sand border border-slate-200 rounded-lg p-6">
                                <h3 className="text-xl font-bold text-ink mb-3 flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-gold-dark" /> {faq.q}
                                </h3>
                                <p className="text-slate-700">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
              <GuideSections sections={[
  { heading: 'كيف تتم الخدمة؟', list: [['1. احجز', 'أرسل رقم الرحلة وعنوان الوجهة وعدد الركاب والحقائب.'], ['2. نتابع الرحلة', 'نراقب موعد الهبوط ونعدل وقت الاستقبال إذا تغير.'], ['3. لقاء السائق', 'ينتظرك في صالة الوصول ومعه لوحة باسمك ويساعدك في الحقائب.'], ['4. إلى وجهتك', 'سيارة مكيفة ونظيفة إلى الفندق أو المنزل أو السعودية مباشرة.']] },
  { heading: 'سيارة محجوزة أم تطبيق عند الوصول؟', table: { head: ['المقارنة', 'تطبيقات التوصيل', 'السيارة المحجوزة'], rows: [['السعر', 'يتغير حسب الطلب', 'ثابت قبل السفر'], ['مكان اللقاء', 'خارج الصالة', 'داخل صالة الوصول'], ['تأخر الرحلة', 'تطلب سيارة بعد الوصول', 'يتغير الموعد مع الرحلة'], ['الحقائب الكثيرة', 'حسب السيارة القريبة', 'تختار سيارة تتسع لها']] } },
  { heading: 'الوصول ليلاً أو السفر بمفردك', text: 'نرسل لك اسم السائق ورقم السيارة عبر واتساب قبل الموعد، فتعرف من ينتظرك. السعر نفسه في كل الأوقات، ولا توجد زيادة ليلية.' },
  { heading: 'من المطار إلى أين؟', links: [{ href: '/ar/bahrain-hotel-transfer', label: 'فنادق البحرين' }, { href: '/ar/airports', label: 'كل مطارات البحرين' }, { href: '/ar/bahrain-to-khobar-taxi', label: 'الخبر' }, { href: '/ar/bahrain-to-dammam-taxi', label: 'الدمام' }, { href: '/ar/manama-to-riyadh-taxi', label: 'الرياض' }, { href: '/ar/saudi-arabia-airports', label: 'مطارات السعودية' }] },
  { heading: 'أدلة مفيدة', links: [{ href: '/ar/blog/bahrain-airport-taxi-pickup-guide', label: 'أين تجد التاكسي في المطار؟' }, { href: '/ar/blog/bahrain-taxi-prices', label: 'أسعار التاكسي في البحرين' }, { href: '/ar/blog/uber-vs-careem-vs-btg-bahrain', label: 'مقارنة أوبر وكريم والسائق الخاص' }] },
]} />
<div className="h-16" />
<TripInfo locale="ar" />
            </div>

            <CTASection locale="ar" />
        </div>
    );
}
