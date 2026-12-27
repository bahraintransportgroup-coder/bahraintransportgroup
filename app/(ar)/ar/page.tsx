import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import Link from 'next/link';
import { Plane, Building2, Briefcase, Map, GraduationCap, Dog, Heart, Shield, Clock, DollarSign, Star, ArrowLeft } from 'lucide-react';
import { GradientButton } from '@/components/gradient-button';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
  title: 'بحرين ترانسبورت جروب | خدمة تاكسي بسعر ثابت على مدار 24 ساعة',
  description: 'أفضل خدمة تاكسي في البحرين. توصيل مطار بسعر ثابت، تاكسي داخل المدينة، ونقل عبر جسر الملك فهد دون تغيير السيارة عند الحدود. احجز الآن عبر واتساب.',
  keywords: 'تاكسي البحرين, توصيل مطار البحرين, تاكسي المنامة, جسر الملك فهد تاكسي, نقل الشركات البحرين',
  canonicalUrl: 'https://bahraintransportgroup.com/ar',
});

const services = [
  { icon: Plane, title: 'توصيل المطار', description: 'استقبال وتوصيل بسعر ثابت من وإلى مطار البحرين الدولي، مع متابعة موعد الرحلة واستقبال داخل صالة الوصول.', href: '/ar/airport-transfer' },
  { icon: Building2, title: 'تاكسي داخل المدينة', description: 'تنقل يومي موثوق داخل المنامة والمحرق والرفاع، بدون تسعير مفاجئ وقت الازدحام.', href: '/ar/city-taxi' },
  { icon: Briefcase, title: 'نقل الشركات', description: 'خدمة سائق خاص للاجتماعات التجارية والزيارات الدبلوماسية في جميع أنحاء المملكة.', href: '/ar/city-taxi' },
  { icon: Map, title: 'جسر الملك فهد', description: 'عبور حدودي مباشر إلى الدمام والخبر والرياض دون تغيير السيارة عند الجسر.', href: '/ar/saudi-causeway' },
];

const features = [
  { icon: Clock, title: 'متوفرون على مدار الساعة', description: 'خدمة حجز واستجابة سريعة 24 ساعة طوال أيام الأسبوع.' },
  { icon: DollarSign, title: 'سعر ثابت مضمون', description: 'لا رسوم مفاجئة ولا زيادة أسعار وقت الذروة أو وصول الرحلات.' },
  { icon: Shield, title: 'سائقون معتمدون', description: 'جميع السائقين مسجلون رسمياً وخاضعون للتحقق الأمني.' },
];

export default function ArabicHomePage() {
  const whatsappLink = "https://wa.me/97335319157?text=" + encodeURIComponent('مرحباً! أرغب في حجز تاكسي في البحرين.');

  return (
    <div className="bg-white" dir="rtl">
      <section className="bg-ink pt-[72px] text-white">
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl mb-6 font-display">
            <span className="text-gold">
              بحرين ترانسبورت جروب
            </span>
            <br />
            <span className="text-white">تاكسي بسعر ثابت، على مدار الساعة</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-200 mb-8 leading-relaxed">
            توصيل مطار، تاكسي داخل المدينة، ونقل عبر جسر الملك فهد بسعر ثابت 100% بدون مفاجآت. احجز الآن عبر واتساب واحصل على تأكيد فوري.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-start">
            <GradientButton href={whatsappLink} variant="whatsapp" external>
              احجز الآن عبر واتساب
            </GradientButton>
            <GradientButton href="/ar/fare-calculator" variant="secondary">
              احسب السعر التقديري
            </GradientButton>
          </div>
        </div>
      </section>

      <section className="py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-white p-8 rounded-lg border border-slate-200 text-center">
                  <div className="w-16 h-16 rounded-lg bg-gold flex items-center justify-center mb-4 mx-auto">
                    <Icon className="w-8 h-8 text-ink" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-ink">{f.title}</h3>
                  <p className="text-slate-600">{f.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl mb-4 font-display">
              <span className="text-gold-dark">خدماتنا</span>
            </h2>
            <p className="text-xl text-slate-600">حلول نقل شاملة ومنظمة لجميع احتياجاتكم في مملكة البحرين.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-12">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="flex gap-6">
                  <div className="w-16 h-16 rounded-full bg-sand flex items-center justify-center border border-gold/40 flex-shrink-0">
                    <Icon className="w-8 h-8 text-gold-dark" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-ink">{s.title}</h3>
                    <p className="text-slate-600 mb-4 leading-relaxed">{s.description}</p>
                    <Link href={s.href} className="inline-flex items-center text-gold-dark font-semibold hover:text-ink">
                      اعرف المزيد <ArrowLeft className="w-4 h-4 mr-2" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-ink text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4 font-display">احجز رحلتك عبر واتساب</h2>
          <p className="text-slate-300 mb-8">أرسل موقعك ووجهتك وسنرد عليك بسعر ثابت قبل الانطلاق.</p>
          <GradientButton href={whatsappLink} variant="whatsapp" external>
            تحدث معنا الآن
          </GradientButton>
        </div>
      </section>

      <CTASection locale="ar" />
    </div>
  );
}
