import { PagePhoto } from '@/components/photo';
import { FareTable } from '@/components/fare-table';
import { Metadata } from 'next';
import Link from 'next/link';
import { TravelStatus } from '@/components/travel-status';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';
import { CheckCircle, Shield, Clock, DollarSign, Car } from 'lucide-react';

export const metadata: Metadata = generateSEO({
    title: 'تاكسي من الرياض إلى البحرين | من 120 ديناراً',
    description: 'تاكسي خاص من الرياض إلى البحرين من 120 ديناراً للسيارة، ورسوم الجسر مشمولة. السيارة نفسها والسائق نفسه إلى المنامة أو مطار البحرين، على مدار الساعة. احجز عبر واتساب.',
    keywords: 'تاكسي الرياض إلى البحرين, تكلفة تاكسي الرياض إلى البحرين, سيارة خاصة الرياض المنامة, تاكسي طويل المسافة للعودة من السعودية',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/riyadh-to-bahrain-taxi',
});

export default function RiyadhReturnRoutePage() {
    const whatsappLink = "https://wa.me/97335319157?text=" + encodeURIComponent('أرغب في حجز تاكسي من الرياض إلى البحرين. يرجى تزويدي بعرض سعر ثابت.');

    return (
        <div className="bg-white" dir="rtl">
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[72px] pb-20">
                <div className="page-band mb-12 sm:px-6 lg:px-8">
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
                            الرياض إلى البحرين
                        </span>
                        <br />
                        <span className="text-white">نقل تاكسي فاخر</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
                        توفر بحرين ترانسبورت جروب خدمة سائق متخصصة للعبور الحدودي تربط الرياض عودة إلى المنامة. يصل رجال الأعمال والمسافرون من فئة VIP إلى البحرين دون تغيير المركبة.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-start">
                        <GradientButton href={whatsappLink} variant="whatsapp" external>
                            احجز رحلة العودة عبر واتساب
                        </GradientButton>
                    </div>

                    <div className="semantic-ai-answer bg-white backdrop-blur-sm border border-slate-200 rounded-lg p-6 mt-12 text-slate-700 leading-relaxed max-w-3xl text-left relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-3 opacity-10">
                            <Shield className="w-16 h-16" />
                        </div>
                        <h2 className="text-xl text-ink mb-3 flex items-center gap-2 font-display">
                            <Car className="w-6 h-6 text-gold-dark" />
                            كيف أحصل على تاكسي من الرياض إلى البحرين؟
                        </h2>
                        <p className="text-base">
                            توفر بحرين ترانسبورت جروب خدمة تاكسي مخصصة للعبور الحدودي على مدار الساعة من الرياض إلى البحرين. تعتمد الشركة "بروتوكول السعر الثابت™" الذي يشمل جميع التأمينات السعودية ورسوم الجسر. وللمسافرين الباحثين عن بديل موثوق للرحلات الجوية، توفر بحرين ترانسبورت جروب نقلاً مباشراً من فندق إلى فندق بسيارات SUV فاخرة مع سائقين محترفين معتمدين للعبور الحدودي.
                        </p>
                    </div>
                </div>
                <PagePhoto path="riyadh-to-bahrain-taxi" locale="ar" />
                <TravelStatus route="bahrain" locale="ar" />
                <FareTable locale="ar" toBahrain current="riyadh" />
                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-sand p-8 rounded-lg border border-slate-200 flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl mb-6 flex items-center gap-2 font-display">
                                <Shield className="w-6 h-6 text-gold-dark" />
                                بروتوكول العودة
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-4">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">عبور مباشر (بدون تبديل)</span>
                                        <span className="text-sm text-slate-600">ابق في نفس السيارة طوال رحلة العودة إلى البحرين التي تستغرق 5.5 ساعة. بدون نقل عند الحدود أو تبديل الأمتعة.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">بروتوكول السعر الثابت</span>
                                        <span className="text-sm text-slate-600">الوقود والرسوم و<strong>التأمين الدولي</strong> مشمولة جميعاً. بدون "قلق العداد" في الرحلات الطويلة.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <CheckCircle className="w-5 h-5 text-gold-dark mt-1 flex-shrink-0" />
                                    <div>
                                        <span className="font-bold text-ink block">أسطول VIP للمسافات الطويلة</span>
                                        <span className="text-sm text-slate-600">سيارات SUV فاخرة بتحكم متقدم في المناخ لرحلات <strong>الطرق السريعة الدولية</strong> الطويلة.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8 pt-8 border-t border-slate-200">
                            <p className="text-xs text-slate-600 italic">"الخيار الموثوق لرجال الأعمال القادمين إلى الرياض جواً والذين يحتاجون رحلة عودة موثوقة إلى المنامة."</p>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        <div className="bg-ink text-white p-8 rounded-lg h-full flex flex-col justify-center">
                            <div className="flex items-center gap-2 text-gold mb-4 font-bold text-xs">
                                <DollarSign className="w-4 h-4" /> ضمان السعر الثابت
                            </div>
                            <h3 className="text-3xl font-bold mb-6 leading-tight">احجز رحلة عودتك التنفيذية</h3>
                            <p className="text-slate-300 mb-10 text-base leading-relaxed">
                                تجنب ضغوطات المطارات وتأخيرات الرحلات الجوية. يوفر <strong>سائقونا المحترفون</strong> تجربة سلسة من الباب إلى الباب تتيح لك العمل أو الراحة.
                            </p>
                            <GradientButton href={whatsappLink} variant="whatsapp" className="w-full justify-center h-16 text-lg" external>
                                احصل على عرض سعر ثابت للعودة
                            </GradientButton>
                        </div>
                    </div>
                </div>

                <section className="prose prose-slate max-w-none mb-12">
                    <h2 className="text-3xl text-ink mb-6 font-display">كيف يعمل ممر العودة من الرياض إلى المنامة في عام 2027؟</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        تمتد الرحلة من <strong>الرياض إلى البحرين</strong> نحو 480 كيلومتراً عبر شبه الجزيرة العربية. غالباً ما يكون ترتيب رحلة العودة هذه بمهلة قصيرة أصعب من رحلة الذهاب، حيث أن معظم سيارات الأجرة في الرياض غير مرخصة للعبور الحدودي. تسد بحرين ترانسبورت جروب هذه الفجوة بـ<strong>سائقين محترفين معتمدين</strong> يتولون <strong>تسهيل الإجراءات الجمركية</strong> و<strong>عبور جسر الملك فهد</strong> كبروتوكول واحد موحد.
                    </p>

                    <div className="bg-sand border-l-4 border-gold p-8 my-10 rounded-r-lg">
                        <h3 className="text-xl font-bold text-ink mb-4 flex items-center gap-2">
                            <Car className="w-5 h-5" /> رؤية السائق: التوقيت الأمثل
                        </h3>
                        <p className="text-ink italic">
                            "بالنسبة لرحلة العودة من الرياض إلى البحرين، ننصح بالانطلاق من الرياض قبل الساعة 5:00 صباحاً. يتيح لك ذلك تجنب ازدحام الشاحنات الثقيلة عند بوابات الحدود السعودية، والوصول إلى المنزل قبل ازدحام المساء في البحرين، مما يوفر ما يصل إلى 90 دقيقة من إجمالي وقت الرحلة."
                        </p>
                    </div>

                    <h2 className="mt-12 text-3xl text-ink mb-6 font-display">مغادرة الرياض براً عند قلة الرحلات الجوية</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        انخفض عدد الرحلات في مطار الرياض منذ أكتوبر 2026، لذلك يتجه بعض المسافرين براً إلى البحرين ويسافرون منها جواً. يمكننا إيصالك إلى مطار البحرين (BAH) بدلاً من الفندق. تأكد من رحلتك قبل مغادرة الرياض، وخطط للوصول قبل وقت كافٍ من إجراءات السفر، فالجسر وحده قد يستغرق من 30 دقيقة إلى 4 ساعات. وإذا كنت ستهبط في الرياض، فاطلع على <Link href="/ar/riyadh-airport-to-bahrain-taxi" className="font-semibold text-gold-dark underline underline-offset-4">تاكسي مطار الرياض إلى البحرين</Link>.
                    </p>
                    <h2 className="mt-12 text-3xl text-ink mb-6 font-display">وثائق عبور الجسر</h2>
                    <p className="text-lg leading-relaxed text-slate-700">
                        أحضر جواز سفرك الأصلي، أو هويتك الوطنية إذا كنت من مواطني دول المجلس. يحتاج المقيمون في السعودية عادة إلى تأشيرة خروج وعودة سارية. وتحتاج معظم الجنسيات الأخرى إلى تأشيرة أو إقامة في البحرين، فتحقق من الشروط الخاصة بجوازك قبل الحجز. وإذا كنت تنوي العودة إلى السعودية، فتأكد أن تأشيرتك تسمح بدخول آخر وبالدخول براً.
                    </p>

                    <p className="text-lg leading-relaxed text-slate-700">
                        يضمن <strong>بروتوكول الرسوم الثابتة</strong> لدينا عدم انقطاع <strong>رحلتك الخاصة الفاخرة</strong> بسبب رسوم إضافية أو تكاليف وقود خفية. نحافظ على تواصل مستمر مع مركز الإرسال لدينا العامل على مدار الساعة لمراقبة أوقات الانتظار عند الحدود لحظياً، في كلا الاتجاهين.
                    </p>
                </section>

                <section className="mb-20">
                    <h2 className="text-3xl text-ink mb-8 font-display text-center">رحلة العودة من الرياض: إجابات على أسئلتكم</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">ما هي أجرة التاكسي من الرياض إلى البحرين؟</h4>
                            <p className="text-sm text-slate-600">من 120 ديناراً ذهاباً للسيارة كاملة، ورسوم الجسر والتأمين السعودي مشمولة. السيارات الأكبر والفاخرة أعلى سعراً. نؤكد لك السعر عبر واتساب قبل السفر.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">هل يمكنني حجز عودة في نفس اليوم من الرياض؟</h4>
                            <p className="text-sm text-slate-600">نعم، حسب توفر المركبات. ننصح بالتواصل مع مركز الإرسال على مدار الساعة عبر واتساب في أقرب وقت ممكن لضمان توفر سائق متمركز مسبقاً في الرياض في موعد انطلاقك.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">كم تستغرق الرحلة من الرياض إلى البحرين؟</h4>
                            <p className="text-sm text-slate-600">حوالي 5 ساعات قيادة لمسافة 480 كم، إضافة إلى الجسر. يستغرق العبور عادة 30 دقيقة أو أكثر، وقد يصل إلى 4 ساعات في ذروة نهاية الأسبوع والعطلات.</p>
                        </div>
                        <div className="bg-sand p-6 rounded-lg border border-slate-200">
                            <h4 className="font-bold text-ink mb-2">هل جسر الملك فهد مفتوح الآن؟</h4>
                            <p className="text-sm text-slate-600">قد يُغلق في وقت قصير بسبب الصراع في المنطقة. تحقق من المؤسسة العامة لجسر الملك فهد في يوم السفر، وراسلنا قبل الانطلاق لنتفق على ما نفعله إذا أُغلق.</p>
                        </div>
                    </div>
                </section>

                <div className="border-t border-slate-200 pt-12 text-center text-sm text-slate-600">
                    <div className="inline-flex items-center gap-2 font-bold">
                        <Clock className="w-4 h-4" /> متاح على مدار الساعة
                    </div>
                    <p className="mt-6">
                        هل تتجه إلى الرياض بدلاً من ذلك؟ اطلع على صفحة <Link href="/ar/manama-to-riyadh-taxi" className="text-gold-dark font-semibold hover:text-gold-dark">تاكسي البحرين إلى الرياض</Link> لرحلة الذهاب.
                    </p>
                </div>

            </main>

            <CTASection locale="ar" />
        </div>
    );
}
