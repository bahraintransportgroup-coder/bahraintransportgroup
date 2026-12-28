import { HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO, getPageSchema } from '@/lib/seo';
import { Compass, Clock, MapPin, Camera, Shield, Landmark } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
    title: 'استئجار تاكسي بالساعة وجولة المدينة في البحرين | باقات نصف يوم ويوم كامل',
    description: 'استأجروا سائقاً مخصصاً بالساعة لاستكشاف البحرين بالوتيرة التي تناسبكم. باقات جولة مدينة لمدة 4 أو 8 أو 12 ساعة تغطي متحف البحرين الوطني وباب البحرين وقلعة البحرين.',
    keywords: 'جولة مدينة البحرين, استئجار تاكسي بالساعة البحرين, جولة سياحية المنامة, تاكسي جولة يومية البحرين, جولة نصف يوم البحرين',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/city-tour',
});

const packages = [
    { duration: '4 ساعات', title: 'مستكشف نصف اليوم', description: 'مثالية لزيارة مركزة لـ 2-3 مواقع رئيسية، مثل متحف البحرين الوطني وسوق باب البحرين.' },
    { duration: '8 ساعات', title: 'اكتشاف اليوم الكامل', description: 'يوم كامل هادئ يغطي المواقع التاريخية وقلعة البحرين والتسوق وتوقف غداء من اختياركم.' },
    { duration: '12 ساعة', title: 'برنامج ممتد', description: 'للزوار الذين يرغبون بالجمع بين المشاهدة السياحية واجتماعات العمل أو الزيارات العائلية في أنحاء الجزيرة.' },
];

const features = [
    {
        icon: Clock,
        title: 'وتيرتكم، توقفاتكم',
        description: 'ينتظر السائق في كل موقع؛ لا عداد يعمل أثناء تجولكم السياحي.',
    },
    {
        icon: Compass,
        title: 'معرفة محلية بالطرق',
        description: 'سائقون على دراية بمتاحف المنامة وأسواقها وقلاعها وأفضل نقاط التصوير.',
    },
    {
        icon: Shield,
        title: 'سعر باقة ثابت',
        description: 'سعر واحد متفق عليه لكامل فترة الاستئجار، بغض النظر عن الازدحام أو عدد التوقفات.',
    },
    {
        icon: Camera,
        title: 'برنامج مرن',
        description: 'أضيفوا أو احذفوا توقفات في اليوم نفسه؛ تتكيف الخطة معكم، وليست نصاً ثابتاً.',
    },
];

export default function CityTourArabicPage() {
    const whatsappMsg = `مرحباً بحرين ترانسبورت جروب! أرغب في حجز جولة مدينة بالساعة. المدة المفضلة لدي هي: `;
    const whatsappLink = `https://wa.me/97335319157?text=${encodeURIComponent(whatsappMsg)}`;

    const faqs = [
        {
            question: 'هل يمكنني حجز تاكسي لجولة مدينة لمدة 4 ساعات في المنامة؟',
            answer: 'نعم. تقدم بحرين ترانسبورت جروب خدمات استئجار بالساعة مع سائق مخصص لمدة 4 أو 8 أو 12 ساعة، مما يتيح لكم زيارة متحف البحرين الوطني وباب البحرين وقلعة البحرين بالوتيرة التي تناسبكم.',
        },
        {
            question: 'هل السعر ثابت لكامل الجولة، أم يتغير حسب الازدحام؟',
            answer: 'السعر ثابت لكامل فترة الاستئجار التي تحجزونها، سواء كانت 4 أو 8 أو 12 ساعة، بغض النظر عن عدد التوقفات التي تقومون بها أو مقدار الازدحام المروري الذي تواجهونه.',
        },
        {
            question: 'هل يمكنني تغيير برنامجي أثناء الجولة؟',
            answer: 'نعم، بما أن السيارة والسائق مستأجَران لكامل المدة، يمكنكم تعديل التوقفات أو إضافة مواقع إضافية أو تمديد المسار طالما بقيتم ضمن الساعات المحجوزة.',
        },
    ];

    return (
        <div className="bg-white" dir="rtl">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(getPageSchema('https://bahraintransportgroup.com/ar/city-tour', faqs)) }}
            />
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="city-tour" locale="ar" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-gold">
                            استئجار بالساعة
                        </span>
                        <br />
                        <span className="text-white">تاكسي جولة المدينة</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        سائق واحد، سيارة واحدة، مستأجَرة لعدد من الساعات حتى تتمكنوا من استكشاف متاحف المنامة وأسواقها وقلاعها دون مراقبة عداد أو إعادة حجز بين التوقفات.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            احجز جولة مدينة عبر واتساب
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-white border border-slate-200 rounded-lg p-6 mt-12 text-slate-700 leading-relaxed max-w-3xl text-right">
                        <h2 className="text-xl text-ink mb-3 flex items-center gap-2 font-display">
                            <Compass className="w-6 h-6 text-gold-dark" />
                            هل يمكنني حجز تاكسي لجولة مدينة في المنامة؟
                        </h2>
                        <p>
                            نعم، تقدم BTG خدمات "الاستئجار بالساعة". يمكنكم الحصول على سائق مخصص لمدة 4 أو 8 أو 12 ساعة لزيارة متحف البحرين الوطني وباب البحرين وقلعة البحرين بالوتيرة التي تناسبكم، وكل ذلك بسعر ثابت واحد.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-sand">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">
                                باقات الجولات
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {packages.map((pkg, index) => (
                            <FloatingCard key={index} delay={index * 0.1}>
                                <div className="text-center">
                                    <span className="inline-block px-4 py-1 bg-sand text-gold-dark rounded-md text-sm font-bold mb-4">{pkg.duration}</span>
                                    <h3 className="text-xl font-bold mb-2 text-ink">{pkg.title}</h3>
                                    <p className="text-slate-600 text-sm">{pkg.description}</p>
                                </div>
                            </FloatingCard>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl mb-4 font-display">
                            <span className="text-gold-dark">
                                لماذا الاستئجار بالساعة
                            </span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <FloatingCard key={index} delay={index * 0.1}>
                                    <div className="flex flex-col items-center text-center">
                                        <div className="w-16 h-16 rounded-lg bg-gold flex items-center justify-center mb-4">
                                            <Icon className="w-8 h-8 text-ink" />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2 text-ink">{feature.title}</h3>
                                        <p className="text-slate-600">{feature.description}</p>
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
                            <span className="text-gold-dark">
                                الأسئلة الشائعة
                            </span>
                        </h2>
                    </div>

                    <div className="space-y-6">
                        {faqs.map((faq, i) => (
                            <div key={i} className="bg-white border border-slate-200 rounded-lg p-6">
                                <h3 className="text-xl font-bold text-ink mb-3">{faq.question}</h3>
                                <p className="text-slate-700">{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTASection locale="ar" />
        </div>
    );
}
