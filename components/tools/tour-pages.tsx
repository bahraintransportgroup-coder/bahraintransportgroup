import Link from 'next/link';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { tourPlans, type TourPlan } from '@/lib/tour-plans';
import { formatDrive, placeById, roadBetween, roundKm } from '@/lib/planner';
import { whatsappHref } from '@/lib/contact';
import { CardPhoto, PagePhoto } from '@/components/photo';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { ToolPage } from './tool-page';

type Locale = 'en' | 'ar';
const SITE = 'https://bahraintransportgroup.com';

const copy = {
  en: {
    crumb: 'Tour plans', title: 'Tour plans from Bahrain by private car', seo: 'Tour Plans from Bahrain by Private Car | Saudi & Doha',
    intro: 'Trips of two to eight days, planned day by day. Take one as it is, or ask us to change the days and stops.',
    description: 'Day-by-day plans from Bahrain by private car: Khobar and Dammam, Al Ahsa, Riyadh, Doha, and Umrah by road. Change any plan and ask for a price on WhatsApp.',
    days: (n: number) => `${n} days`, see: 'See the plan', own: 'Have your own plan in mind?', ownText: 'Put your cities in order in the trip planner and see the distance, driving time and borders.', planner: 'Open the trip planner',
    day: (n: number) => `Day ${n}`, program: 'Day by day', drives: 'The drives', know: 'Good to know', about: 'about', km: 'km', sep: ', ', arrow: '→',
    includes: 'What we arrange', list: ['A private car with driver for every drive in the plan, for your group only', 'One price for the whole car, agreed before you book', 'Your own departure times and stops on the way'],
    not: 'What you arrange', notList: ['Hotels, meals and entry tickets', 'Visas, permits and travel documents'],
    ask: 'Get a price on WhatsApp', change: 'Change this trip in the planner', message: (t: string) => `Hello, I would like a price for the plan "${t}".`, fields: 'Start date:\nPeople:\nLarge bags:', more: 'More tour plans',
    times: 'Distances and times are planning figures for normal traffic, without the border.',
  },
  ar: {
    crumb: 'برامج الرحلات', title: 'برامج رحلات من البحرين بسيارة خاصة', seo: 'برامج رحلات من البحرين بسيارة خاصة | السعودية والدوحة',
    intro: 'رحلات من يومين إلى ثمانية أيام مرتبة يوماً بيوم. خذ البرنامج كما هو، أو اطلب تغيير الأيام والمحطات.',
    description: 'برامج يومية من البحرين بسيارة خاصة: الخبر والدمام، الأحساء، الرياض، الدوحة، والعمرة براً. غيّر أي برنامج واسأل عن السعر عبر واتساب.',
    days: (n: number) => (n === 2 ? 'يومان' : `${n} أيام`), see: 'عرض البرنامج', own: 'لديك خطة خاصة؟', ownText: 'رتب مدنك في مخطط الرحلة لترى المسافة ووقت القيادة والمنافذ.', planner: 'افتح مخطط الرحلة',
    day: (n: number) => `اليوم ${n}`, program: 'البرنامج يوماً بيوم', drives: 'المسافات', know: 'معلومات مفيدة', about: 'حوالي', km: 'كم', sep: '، ', arrow: '←',
    includes: 'ما نرتبه نحن', list: ['سيارة خاصة مع سائق لكل مسافة في البرنامج، لمجموعتك فقط', 'سعر واحد للسيارة كاملة نتفق عليه قبل الحجز', 'مواعيد انطلاق ومحطات توقف تختارها أنت'],
    not: 'ما ترتبه أنت', notList: ['الفنادق والوجبات وتذاكر الدخول', 'التأشيرات والتصاريح ووثائق السفر'],
    ask: 'اعرف السعر عبر واتساب', change: 'غيّر هذه الرحلة في المخطط', message: (t: string) => `مرحباً، أريد سعر برنامج "${t}".`, fields: 'تاريخ البداية:\nعدد الأشخاص:\nالحقائب الكبيرة:', more: 'برامج أخرى',
    times: 'المسافات والأوقات تقديرية في الحركة العادية، ولا تشمل وقت المنفذ الحدودي.',
  },
};

const base = (locale: Locale) => (locale === 'ar' ? '/ar' : '');

export const tourIndexMetadata = (locale: Locale): Metadata =>
  generateSEO({ title: copy[locale].seo, description: copy[locale].description, keywords: locale === 'ar' ? 'برامج رحلات من البحرين, عمرة براً من البحرين, رحلة الأحساء' : 'tours from bahrain by car, umrah by road from bahrain, bahrain to riyadh trip plan, al ahsa from bahrain', canonicalUrl: `${SITE}${base(locale)}/tour-plans` });

export const tourMetadata = (plan: TourPlan, locale: Locale): Metadata =>
  generateSEO({ title: plan.seoTitle[locale], description: plan.summary[locale], keywords: `${plan.title[locale]}, ${copy[locale].crumb}`, canonicalUrl: `${SITE}${base(locale)}/tour-plans/${plan.slug}` });

function PlanCards({ plans, locale }: { plans: TourPlan[]; locale: Locale }) {
  const t = copy[locale];
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {plans.map((p) => (
        <li key={p.slug} className="relative overflow-hidden rounded-lg border border-slate-200 p-8 transition-colors hover:border-gold">
          <CardPhoto path={p.photo} locale={locale} />
          <p className="text-sm font-semibold text-gold-dark">{t.days(p.days)}</p>
          <h3 className="mt-1 font-display text-2xl text-ink">
            <Link href={`${base(locale)}/tour-plans/${p.slug}`} className="after:absolute after:inset-0">{p.title[locale]}</Link>
          </h3>
          <p className="mt-2 leading-relaxed text-slate-700">{p.summary[locale]}</p>
        </li>
      ))}
    </ul>
  );
}

export function TourIndex({ locale = 'en' }: { locale?: Locale }) {
  const t = copy[locale];
  return (
    <ToolPage url={`${SITE}${base(locale)}/tour-plans`} breadcrumbs={[{ label: t.crumb }]} title={t.title} intro={t.intro} locale={locale}>
      <h2 className="sr-only">{t.crumb}</h2>
      <PlanCards plans={tourPlans} locale={locale} />
      <div className="mt-14">
        <h2 className="font-display text-2xl text-ink lg:text-3xl">{t.own}</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">{t.ownText}</p>
        <Link href={`${base(locale)}/trip-planner`} className="mt-3 inline-block font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">{t.planner}</Link>
      </div>
    </ToolPage>
  );
}

export function TourPage({ plan, locale = 'en' }: { plan: TourPlan; locale?: Locale }) {
  const t = copy[locale];
  const legs = plan.stops.slice(1).map((to, i) => ({ from: plan.stops[i], to, road: roadBetween(plan.stops[i], to)! }));
  const name = (id: string) => placeById(id)![locale];
  const ask = (
    <a href={whatsappHref(`${t.message(plan.title[locale])}\n${t.fields}`)} target="_blank" rel="noopener noreferrer" data-wa="tour_plan" className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-md bg-[#0f7a43] px-6 text-lg font-semibold text-white hover:bg-[#0b6135] sm:w-fit">
      <WhatsAppIcon className="h-6 w-6" />{t.ask}
    </a>
  );
  return (
    <ToolPage
      url={`${SITE}${base(locale)}/tour-plans/${plan.slug}`}
      breadcrumbs={[{ label: t.crumb, href: `${base(locale)}/tour-plans` }, { label: plan.title[locale] }]}
      title={`${plan.title[locale]}${t.sep}${t.days(plan.days)}`}
      intro={plan.summary[locale]}
      header={ask}
      locale={locale}
    >
      <PagePhoto path={plan.photo} locale={locale} wide />
      <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <section>
          <h2 className="font-display text-2xl text-ink lg:text-3xl">{t.program}</h2>
          <ol className="mt-5 border-t border-slate-200">
            {plan.program.map((d, i) => (
              <li key={i} className="border-b border-slate-200 py-6">
                <p className="text-sm font-semibold text-gold-dark">{t.day(i + 1)}</p>
                <h3 className="mt-1 text-xl font-semibold text-ink">{d.title[locale]}</h3>
                <p className="mt-2 text-lg leading-relaxed text-slate-700">{d.text[locale]}</p>
              </li>
            ))}
          </ol>
        </section>
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-2xl text-ink">{t.drives}</h2>
            <ul className="mt-4 border-t border-slate-200">
              {legs.map((l, i) => (
                <li key={i} className="border-b border-slate-200 py-3">
                  <p className="font-semibold text-ink">{name(l.from)} {t.arrow} {name(l.to)}</p>
                  <p className="text-slate-700">{t.about} {roundKm(l.road.km).toLocaleString('en')} {t.km}{t.sep}{formatDrive(l.road.min, locale)}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate-600">{t.times}</p>
            <Link href={`${base(locale)}/trip-planner?stops=${plan.stops.join(',')}`} rel="nofollow" className="mt-3 inline-block font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">{t.change}</Link>
          </section>
          {[[t.know, plan.know.map((k) => k[locale])], [t.includes, t.list], [t.not, t.notList]].map(([heading, items]) => (
            <section key={heading as string}>
              <h2 className="font-display text-2xl text-ink">{heading}</h2>
              <ul className="mt-3 list-disc space-y-2 ps-5 leading-relaxed text-slate-700 marker:text-gold-dark">
                {(items as string[]).map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
      </div>
      <section className="mt-16">
        <h2 className="mb-6 font-display text-2xl text-ink lg:text-3xl">{t.more}</h2>
        <PlanCards plans={tourPlans.filter((p) => p.slug !== plan.slug).slice(0, 3)} locale={locale} />
      </section>
    </ToolPage>
  );
}
