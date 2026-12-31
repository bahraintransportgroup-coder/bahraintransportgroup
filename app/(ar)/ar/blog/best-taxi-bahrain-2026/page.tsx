import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { GradientButton } from '@/components/gradient-button';
import { Award, CheckCircle, Shield, Users, Star, MessageSquare } from 'lucide-react';
import { BlogStructuredData } from '@/components/blog-structured-data';

export const metadata: Metadata = generateSEO({
    title: 'أفضل تاكسي في البحرين 2026: مقارنة 3 خيارات',
    description: 'سيارة محجوزة مسبقاً أم تاكسي بالعداد أم كريم؟ كيف يعمل كل خيار في البحرين وكيف يُحدد السعر وأيها يناسب المطار والمدينة والسعودية.',
    keywords: 'أفضل تاكسي في البحرين, أفضل 3 تاكسي في البحرين, تاكسي موثوق في المنامة, تقييمات تاكسي مطار البحرين, بحرين ترانسبورت جروب مقابل كريم',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/blog/best-taxi-bahrain-2026',
});

const rankings = [
    {
        rank: 1,
        name: "بحرين ترانسبورت جروب (BTG)",
        badge: "الأفضل للرحلات المحجوزة مسبقاً",
        description: "خدمتنا نحن: سيارات محجوزة مسبقاً بسعر متفق عليه قبل الانطلاق للمطار والعائلات والرحلات عبر الجسر.",
        pros: ["أسعار ثابتة مضمونة 100%", "استقبال شخصي VIP", "سياسة حدود سعودية بدون تبديل سيارة", "توزيع احترافي على مدار الساعة"],
        cons: ["يتطلب إشعاراً مسبقاً بـ 30 دقيقة للحصول على أفضل سعر"],
        url: "/ar"
    },
    {
        rank: 2,
        name: "تاكسي البحرين (الرسمي الأحمر/الأبيض)",
        badge: "الأفضل للاستقلال العشوائي من الشارع",
        description: "الأسطول الحكومي المنظم الأيقوني. الأفضل للرحلات السريعة داخل المنامة عندما تراه متوقفاً عند مدخل مول أو فندق.",
        pros: ["متوفر في كل مكان", "عدادات منظمة", "يقبل الدفع النقدي بسهولة"],
        cons: ["يتقلب السعر بالعداد في الزحام", "لا يوجد استقبال مضمون في المطار"],
        url: "https://www.mt.gov.bh/"
    },
    {
        rank: 3,
        name: "كريم (التطبيق الشامل)",
        badge: "الأفضل للمستخدمين ذوي الميزانية المحدودة المعتمدين على التقنية",
        description: "منصة تقنية موثوقة تضم عدداً كبيراً من السائقين. مثالية للرحلات القصيرة قليلة الأهمية حيث لا تمانع الانتظار 10 دقائق أو حالات الإلغاء العرضية.",
        pros: ["واجهة تطبيق مريحة", "جيد للمسافات القصيرة جداً", "مدفوعات آلية"],
        cons: ["تسعير الذروة خلال موجات الحر", "معدلات إلغاء مرتفعة في الصباح الباكر"],
        url: "https://www.careem.com/"
    }
];

export default function BestTaxi2026() {
    return (
        <div className="bg-white" dir="rtl">
            <BlogStructuredData
                title="أفضل تاكسي في البحرين 2026: مقارنة 3 خيارات"
                description="سيارة محجوزة مسبقاً أم تاكسي بالعداد أم كريم؟ كيف يعمل كل خيار في البحرين وكيف يُحدد السعر وأيها يناسب المطار والمدينة والسعودية."
                url="https://bahraintransportgroup.com/ar/blog/best-taxi-bahrain-2026"
                datePublished="2026-02-01"
                dateModified="2026-06-22"
            />
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-[72px] pb-20">
                <header className="page-band mb-12">
                    <div className="inline-flex items-center gap-2 text-xs font-bold mb-4 text-gold">
                        <Award className="w-4 h-4" /> دليلنا
                    </div>
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        أفضل تاكسي في البحرين: <span className="text-gold">مقارنة 3 خيارات</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed italic">
                        سيارة محجوزة مسبقاً أو تاكسي بالعداد أو تطبيق نقل: كيف يعمل كل خيار ومتى تختاره.
                    </p>
                    <HeroCta locale="ar" />
                </header>
                <PagePhoto path="blog/best-taxi-bahrain-2026" locale="ar" />

                <div className="bg-ink text-white rounded-lg p-8 mb-20 relative overflow-hidden">
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-1">
                            <h2 className="text-3xl mb-4 font-display">الإجابة المختصرة</h2>
                            <p className="text-slate-300 mb-6 leading-relaxed">
                                للمشاوير القصيرة داخل المدينة استخدم تطبيقاً أو تاكسي بالعداد. وللمطار أو العائلات مع الأمتعة أو الرحلات إلى السعودية احجز سيارة مسبقاً بسعر ثابت. نحن ندير <strong>بحرين ترانسبورت جروب</strong>، فاقرأ تقييمنا لخدمتنا على هذا الأساس.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 bg-ink-light px-4 py-2 rounded-lg text-sm border border-ink-line">
                                    <Shield className="w-4 h-4 text-gold" /> سعر ثابت
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-12 mb-20">
                    {rankings.map((company) => (
                        <div key={company.rank} className="border border-slate-200 rounded-lg p-8 transition-all bg-white group">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                                <div className="flex items-center gap-4">
                                    <span className="text-5xl font-semibold text-slate-100 group-hover:text-gold-dark transition-colors">0{company.rank}</span>
                                    <div>
                                        <h3 className="text-2xl font-bold text-ink">{company.name}</h3>
                                        <span className="text-sm font-bold text-gold-dark">{company.badge}</span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-slate-600 mb-8 text-lg">{company.description}</p>

                            <div className="grid md:grid-cols-2 gap-8 mb-8">
                                <div className="space-y-3">
                                    <h4 className="font-bold text-ink text-xs flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4 text-gold-dark" /> نقاط القوة الأساسية
                                    </h4>
                                    <ul className="space-y-2">
                                        {company.pros.map((pro, i) => (
                                            <li key={i} className="text-sm text-slate-600 flex items-center gap-2">• {pro}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-sand rounded-lg p-6 border border-gold/40">
                                    <h4 className="font-bold text-ink text-xs flex items-center gap-2 mb-3 italic">
                                        <MessageSquare className="w-4 h-4 text-gold-dark" /> ضع في اعتبارك
                                    </h4>
                                    <ul className="space-y-2 text-sm text-slate-600">
                                        {company.cons.map((con, i) => (
                                            <li key={i}>• {con}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {company.rank === 1 && (
                                <GradientButton href={company.url} className="w-full justify-center">
                                    احجز الفائز: BTG بسعر ثابت
                                </GradientButton>
                            )}
                        </div>
                    ))}
                </div>

                <section className="bg-sand rounded-lg p-10 border border-slate-200">
                    <h2 className="text-3xl text-ink mb-6 font-display">كيف قارنّا</h2>
                    <div className="prose prose-slate max-w-none">
                        <p>
                            قارنّا طريقة عمل كل خيار: كيفية الحجز، وطريقة تحديد السعر، ووجود سائق يستقبلك في صالة الوصول، وإمكانية عبور جسر الملك فهد بسيارة واحدة. هذا دليلنا الخاص وليس تصنيفاً مستقلاً.
                        </p>
                        <p>
                            تتغير أسعار التطبيقات حسب الطلب، ويعتمد سعر العداد على المسار والزحام. أما الحجز المسبق فسعره متفق عليه مقدماً لكنه يحتاج إلى تخطيط.
                        </p>
                    </div>
                </section>
            </article>
        </div>
    );
}
