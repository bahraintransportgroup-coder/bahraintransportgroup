import { PagePhoto } from '@/components/photo';
import { FareTable } from '@/components/fare-table';
import { Metadata } from 'next';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { TripInfo } from '@/components/trip-info';
import { FaqGrid } from '@/components/faq-grid';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { Shield, Clock } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'تاكسي من البحرين إلى الدمام | من 35 ديناراً شاملاً الجسر',
    description: 'تاكسي خاص من البحرين إلى الدمام من 35 ديناراً للسيارة، ورسوم الجسر مشمولة. من الباب إلى الباب في السيارة نفسها، على مدار الساعة. احجز عبر واتساب.',
    keywords: 'تاكسي البحرين إلى الدمام, سعر تاكسي البحرين السعودية, نقل مطار الدمام من البحرين, تاكسي جسر الملك فهد',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/bahrain-to-dammam-taxi',
});

const facts = [
    { label: 'المسافة', value: 'حوالي 90 كيلومتراً من المنامة' },
    { label: 'مدة الرحلة', value: 'حوالي ساعة ونصف إلى ساعتين. قد يضيف ازدحام الحدود حتى 4 ساعات في ذروة نهاية الأسبوع والعطلات.' },
    { label: 'السعر', value: 'من 35 ديناراً للسيارة، ذهاب فقط. نؤكد سعرك قبل الانطلاق.' },
    { label: 'رسوم الجسر', value: 'مشمولة (35 ريالاً، حوالي 3.500 دينار)' },
    { label: 'الانطلاق', value: 'مطار البحرين والفنادق والمنازل والمكاتب' },
    { label: 'السيارات', value: 'سيارات سيدان لـ 4 ركاب، وسيارات عائلية ودفع رباعي حتى 7 ركاب' },
    { label: 'الحجز', value: <>واتساب <span dir="ltr">+973 3531 9157</span>، ليلاً ونهاراً</> },
];

const steps = [
    'أرسل مكان الانطلاق وعنوانك في الدمام والتاريخ والوقت عبر واتساب.',
    'أخبرنا بعدد الركاب والحقائب، فنقترح السيارة المناسبة ونرسل لك سعراً واحداً ثابتاً.',
    'يصلك السائق ويوصلك إلى باب وجهتك في الدمام، دون تبديل السيارة عند الحدود.',
];

const faqs = [
    { question: 'كم سعر التاكسي من البحرين إلى الدمام؟', answer: 'من 35 ديناراً ذهاب فقط للسيارة كاملة، ورسوم الجسر مشمولة. ويبدأ سعر مطار الدمام من 45 ديناراً. يعتمد السعر على السيارة وعدد الركاب والعطلات الرسمية. أرسل تفاصيل رحلتك عبر واتساب وستعرف السعر كاملاً قبل الحجز.' },
    { question: 'كم تستغرق الرحلة من البحرين إلى الدمام بالتاكسي؟', answer: 'حوالي ساعة ونصف إلى ساعتين في الحركة العادية. وقد يضيف ازدحام الحدود حتى 4 ساعات في ذروة نهاية الأسبوع والعطلات.' },
    { question: 'هل أبدل السيارة عند الحدود؟', answer: 'لا. السيارة نفسها والسائق نفسه من مكان انطلاقك في البحرين إلى عنوانك في الدمام.' },
    { question: 'ما المستندات المطلوبة؟', answer: 'جواز السفر الأصلي أو الهوية الخليجية، مع تأشيرة سعودية أو إقامة سارية إذا كانت جنسيتك تتطلب ذلك.' },
    { question: 'هل يمكنني حجز تاكسي من البحرين إلى مطار الدمام؟', answer: 'نعم. نوصلك مباشرة إلى مطار الملك فهد الدولي (DMM). أرسل لنا موعد رحلتك لنحسب وقت الحدود.' },
    { question: 'هل رسوم جسر الملك فهد مشمولة؟', answer: 'نعم. الرسوم 35 ريالاً، أي حوالي 3.500 دينار، للسيارة لكل اتجاه، وهي ضمن السعر.' },
];

export default function CompactRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=" + encodeURIComponent('أرغب في حجز تاكسي من البحرين إلى الدمام. يرجى تزويدي بعرض سعر ثابت.');

    return (
        <div className="bg-white" dir="rtl">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] pb-20">
                <Breadcrumbs locale="ar" items={[{ label: 'السعودية', href: '/ar/saudi-causeway' }, { label: 'تاكسي البحرين إلى الدمام' }]} />
                <header className="page-band mb-12">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 text-white font-display">
                        تاكسي من البحرين إلى <span className="text-gold">الدمام</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200">
                        يبدأ سعر التاكسي الخاص من البحرين إلى الدمام من 35 ديناراً للسيارة، ذهاب فقط، ورسوم الجسر مشمولة. تستغرق الرحلة حوالي ساعة ونصف إلى ساعتين في الحركة العادية، وتبقى في السيارة نفسها طوال الطريق.
                    </p>
                    <GradientButton href={whatsappLink} variant="whatsapp" className="mt-6" external>
                        احصل على سعرك الثابت عبر واتساب
                    </GradientButton>
                </header>
                <PagePhoto path="bahrain-to-dammam-taxi" locale="ar" />

                <section className="mb-12">
                    <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">الرحلة باختصار</h2>
                    <dl className="border-t border-slate-200">
                        {facts.map(({ label, value }) => (
                            <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-slate-200 py-3">
                                <dt className="font-semibold text-ink">{label}</dt>
                                <dd className="text-slate-700">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                <section className="mb-12 grid gap-10 md:grid-cols-2">
                    <div>
                        <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">كيف تحجز؟</h2>
                        <ol className="list-decimal space-y-3 ps-5 text-slate-700">
                            {steps.map((step) => <li key={step}>{step}</li>)}
                        </ol>
                    </div>
                    <div>
                        <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">متى تعبر الجسر؟</h2>
                        <p className="leading-relaxed text-slate-700">أكثر الأوقات ازدحاماً على الجسر هي مساء الخميس ويوما الجمعة والسبت والعطلات الرسمية. إذا كانت لديك رحلة طيران أو اجتماع، أخبرنا بوقت الوصول المطلوب ونقترح عليك وقت الانطلاق.</p>
                    </div>
                </section>

                <FareTable locale="ar" current="dammam" />

                <TripInfo crossBorder locale="ar" />

                {/* FAQ Section for AI Search Snippets */}
                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">الأسئلة الشائعة</h2>
                    <FaqGrid>
                        {faqs.map(({ question, answer }) => (
                            <div key={question} className="bg-sand p-6 rounded-lg border border-slate-200">
                                <h3 className="font-bold text-ink mb-2">{question}</h3>
                                <p className="text-sm text-slate-600">{answer}</p>
                            </div>
                        ))}
                    </FaqGrid>
                </section>

                {/* Author Bio for EEAT */}
                <section className="p-8 border-t border-b border-slate-200 mb-20 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="w-20 h-20 bg-sand rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-600">ZB</div>
                    <div>
                        <p className="text-xs font-bold text-gold-dark mb-1">خبيرة لوجستيات</p>
                        <h4 className="text-xl font-bold text-ink mb-2">زهراء البحريني</h4>
                        <p className="text-sm text-slate-600 max-w-lg">كبيرة مسؤولي اللوجستيات في بحرين ترانسبورت جروب. بخبرة تمتد لعقد من الزمن في النقل العابر للحدود، تضمن زهراء التزام كل سائق ببروتوكول "عدم التبديل".</p>
                    </div>
                </section>

                <div className="border-t border-slate-200 pt-12 text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> متاح على مدار الساعة
                        <span className="mx-4 text-slate-200">|</span>
                        <Shield className="w-4 h-4" /> معتمد من الوزارة
                    </div>
                    <p className="mt-6">
                        هل تسافر بالاتجاه المعاكس؟ اطلع على صفحة <Link href="/ar/dammam-to-bahrain-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">تاكسي الدمام إلى البحرين</Link>، أو احجز <Link href="/ar/bahrain-to-dammam-airport-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">نقلاً مباشراً إلى مطار الدمام (DMM) من البحرين</Link>.
                    </p>
                </div>

            </main>

            <CTASection locale="ar" />
        </div>
    );
}
