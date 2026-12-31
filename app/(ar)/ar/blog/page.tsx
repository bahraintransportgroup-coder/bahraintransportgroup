import { HeroCta } from '@/components/hero-cta';
import { CardPhoto, HeroPhoto } from '@/components/photo';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import Link from 'next/link';
import { BookOpen, TrendingUp, DollarSign, Shield, Award } from 'lucide-react';
import { FloatingCard } from '@/components/floating-card';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
    title: 'مدونة النقل في البحرين وأدلة الإرشاد [2026] | نصائح التاكسي والدليل المحلي',
    description: 'الدليل الشامل للتنقل في البحرين. اقرأ أدلتنا المتخصصة حول أسعار التاكسي، النقل من المطار، نصائح السلامة، والتنقل في أنحاء المملكة.',
    keywords: 'مدونة تاكسي البحرين, دليل النقل في البحرين, أسعار تاكسي البحرين, التنقل في البحرين, أوبر في البحرين',
    canonicalUrl: 'https://bahraintransportgroup.com/ar/blog',
});

const blogPosts = [
    {
        title: 'رسوم جسر الملك فهد 2026 بالريال والدينار',
        slug: 'king-fahd-causeway-toll-price-2026',
        excerpt: 'رسوم العبور للسيارات والحافلات منذ فبراير 2026، وباقات تطبيق جسر المخفضة، ومن يُستثنى من الزيادة.',
        icon: DollarSign,
        category: 'دليل الحدود',
        date: 'ديسمبر 2026'
    },
    {
        title: 'أين تجد التاكسي في مطار البحرين وكم سعره؟',
        slug: 'bahrain-airport-taxi-pickup-guide',
        excerpt: 'مكان موقف التاكسي الرسمي ورسوم العداد، وكيف يعمل الاستقبال المحجوز مسبقاً في صالة الوصول.',
        icon: BookOpen,
        category: 'نصائح المطار',
        date: 'ديسمبر 2026'
    },
    {
        title: 'كم تكلفة التاكسي في البحرين؟ (دليل أسعار 2026)',
        slug: 'bahrain-taxi-prices',
        excerpt: 'تفصيل شامل لأسعار التاكسي في البحرين، يشمل تكاليف النقل من المطار، تقديرات الرحلات داخل المدينة، ولماذا تتفوق خدمات التاكسي الخاص بالسعر الثابت على تسعير الذروة في تطبيقات طلب السيارات.',
        icon: DollarSign,
        category: 'دليل الأسعار',
        date: 'فبراير 2026'
    },
    {
        title: 'أوبر مقابل سيارات الأجرة المحلية في البحرين: ما تحتاج معرفته',
        slug: 'uber-vs-taxi-bahrain',
        excerpt: 'مقارنة بين أوبر وتطبيقات طلب السيارات الأخرى وخدمات التاكسي المحلية الاحترافية في البحرين. نظرة معمقة على التوفر، تسعير الذروة، الرسوم الخفية، والسلامة.',
        icon: TrendingUp,
        category: 'نصائح السفر',
        date: 'فبراير 2026'
    },
    {
        title: 'الدليل الشامل للنقل من مطار البحرين الدولي',
        slug: 'bahrain-airport-transfers-guide',
        excerpt: 'كل ما تحتاج معرفته عند الوصول إلى مطار البحرين الدولي (BAH): التنقل في صالة الوصول، شرائح الاتصال، تجنب طوابير التاكسي، وتأمين نقل بسعر ثابت إلى المنامة.',
        icon: Shield,
        category: 'نصائح المطار',
        date: 'فبراير 2026'
    },
    {
        title: 'أفضل 5 شركات تاكسي في البحرين (تصنيفات 2026)',
        slug: 'top-5-best-taxi-companies-bahrain',
        excerpt: 'تصنيف شامل لأفضل شركات النقل، وبدائل أوبر وكريم، وخدمات السائق الخاص في البحرين استناداً إلى الموثوقية وشفافية التسعير الثابت.',
        icon: Award,
        category: 'التصنيفات',
        date: 'فبراير 2026'
    },
    {
        title: 'تأشيرة السعودية وقواعد عبور جسر الملك فهد 2026',
        slug: 'saudi-visa-king-fahad-causeway',
        excerpt: 'المستندات والتأشيرات المطلوبة حسب نوع المسافر، والرسوم، وخطوات الحدود، وأفضل وقت للعبور.',
        icon: Shield,
        category: 'دليل الحدود',
        date: 'فبراير 2026'
    },
    {
        title: 'البحرين إلى الرياض: بالطائرة أم بالتاكسي؟',
        slug: 'bahrain-to-riyadh-flight-vs-taxi',
        excerpt: 'مقارنة بين الوقت والتكلفة والراحة في السفر جواً أو بسيارة خاصة من الباب إلى الباب.',
        icon: TrendingUp,
        category: 'مقارنات',
        date: 'فبراير 2026'
    },
    {
        title: 'أفضل تاكسي من البحرين إلى الرياض 2026',
        slug: 'best-bahrain-to-riyadh-taxi-2026',
        excerpt: 'ما الذي تبحث عنه عند اختيار سيارة إلى الرياض: السعر الثابت والراحة والعبور دون تغيير السيارة.',
        icon: Award,
        category: 'التصنيفات',
        date: 'فبراير 2026'
    },
    {
        title: 'أوبر أم كريم أم بحرين ترانسبورت جروب؟',
        slug: 'uber-vs-careem-vs-btg-bahrain',
        excerpt: 'مقارنة بين الخيارات الثلاثة من حيث التوفر والأسعار والعبور إلى السعودية.',
        icon: TrendingUp,
        category: 'مقارنات',
        date: 'فبراير 2026'
    },
    {
        title: 'أفضل تاكسي في البحرين 2026',
        slug: 'best-taxi-bahrain-2026',
        excerpt: 'كيف تختار خدمة التاكسي المناسبة لك في البحرين حسب نوع الرحلة والميزانية.',
        icon: Award,
        category: 'التصنيفات',
        date: 'فبراير 2026'
    }
];

export default function BlogIndexPage() {
    return (
        <div className="bg-white" dir="rtl">
            <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
              <HeroPhoto path="blog" locale="ar" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-20">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
                        <span className="text-gold">
                            أدلة النقل
                        </span>
                        <br />
                        <span className="text-white">ونصائح الخبراء</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 mb-8">
                        مصدرك الموثوق للتنقل في البحرين بأمان وبأسعار معقولة وبراحة تامة في عام 2026.
                    </p>
                    <HeroCta locale="ar" />

                    <div className="semantic-ai-answer bg-white backdrop-blur-sm border border-slate-200 rounded-lg p-4 mt-8 text-sm text-slate-700 leading-relaxed max-w-2xl text-right text-balance">
                        <strong className="text-ink block mb-1">ما هي أفضل طريقة للتنقل في البحرين؟</strong>
                        أوثق طريقة للتنقل في البحرين هي الاستعانة بخدمة تاكسي أو سائق خاص احترافية يُحجز مسبقاً. ورغم وجود سيارات الأجرة العادية وتطبيقات طلب السيارات، تشرح أدلتنا كيف يلغي النقل الخاص بالسعر الثابت تسعير الذروة، ويضمن التوفر على مدار الساعة، ويكفل تنقلاً آمناً للسياح ورجال الأعمال على حد سواء في المنامة والمحرق وما وراءهما.
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post, index) => {
                            const Icon = post.icon;
                            return (
                                <FloatingCard key={index} delay={index * 0.1}>
                                    <Link href={`/ar/blog/${post.slug}`} className="block group h-full flex flex-col">
                                        <CardPhoto path={`blog/${post.slug}`} locale="ar" />
                                        <div className="mb-6 flex items-center justify-between">
                                            <span className="px-3 py-1 bg-sand text-ink text-xs font-semibold rounded-md">
                                                {post.category}
                                            </span>
                                            <Icon className="w-5 h-5 text-gold-dark" />
                                        </div>
                                        <h2 className="text-2xl text-ink mb-3 group-hover:text-gold-dark transition-colors font-display">
                                            {post.title}
                                        </h2>
                                        <p className="text-slate-600 text-sm mb-6 flex-grow leading-relaxed">
                                            {post.excerpt}
                                        </p>
                                        <div className="mt-auto pt-4 border-t border-slate-200 flex items-center justify-between text-sm">
                                            <span className="text-slate-600 font-medium">{post.date}</span>
                                            <span className="text-gold-dark font-bold group-hover:-translate-x-1 transition-transform flex items-center">
                                                اقرأ الدليل <span className="mr-1">←</span>
                                            </span>
                                        </div>
                                    </Link>
                                </FloatingCard>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CTASection locale="ar" />
        </div>
    );
}
