import Link from 'next/link';
import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { carsFor } from '@/lib/cars';
import { ToolPage } from './tool-page';
import { TripPlanner } from './trip-planner';
import { CarCompare } from './car-compare';
import { SavedList } from './saved-list';

type Locale = 'en' | 'ar';
const SITE = 'https://bahraintransportgroup.com';
const url = (path: string, locale: Locale) => `${SITE}${locale === 'ar' ? '/ar' : ''}/${path}`;

const planner = {
  en: {
    seo: 'Trip Planner: Bahrain, Saudi Arabia, Kuwait & Qatar', crumb: 'Trip planner', title: 'Plan your trip by private car',
    intro: 'Choose your cities and see the distance, driving time, border and starting price. Add stops for a longer trip.',
    description: 'Plan a private car trip between Bahrain, Saudi Arabia, Kuwait and Qatar. See distance, driving time, borders and prices, add stops, and book on WhatsApp.',
    how: 'How a booking works',
    steps: [['Plan the trip', 'Pick your cities, people and bags above. There is no account and no card.'], ['Agree the price', 'Send the plan on WhatsApp. We reply with one fixed price for the whole car.'], ['Travel', 'We confirm your driver and car before pickup. The price does not change after you accept.']],
    tours: 'Or start from a ready tour plan',
    faqs: [
      { question: 'Is the price per person?', answer: 'No. Every price is for the whole car, whether one person travels or the car is full.' },
      { question: 'Can I stop in several cities?', answer: 'Yes. Add up to seven places in the order you want to visit them. We give one price for the whole trip.' },
      { question: 'Why do some trips show no price?', answer: 'We publish starting prices for the routes people ask for most. For other trips the price depends on the car, the dates and the stops, so we send it on WhatsApp.' },
      { question: 'Does using the planner book a car?', answer: 'No. Nothing is booked until you have a price from us and accept it.' },
      { question: 'Do I need a visa to cross the Causeway?', answer: 'GCC citizens can usually travel with their national ID. Other travelers need a passport and a Saudi visa or residence permit. Check the rules for your nationality before you travel.' },
    ],
  },
  ar: {
    seo: 'مخطط الرحلات: البحرين والسعودية والكويت وقطر', crumb: 'مخطط الرحلة', title: 'خطط رحلتك بسيارة خاصة',
    intro: 'اختر مدنك لترى المسافة ووقت القيادة والمنفذ الحدودي والسعر الذي تبدأ منه الرحلة. وأضف محطات لرحلة أطول.',
    description: 'خطط رحلة بسيارة خاصة بين البحرين والسعودية والكويت وقطر. شاهد المسافة ووقت القيادة والمنافذ والأسعار، وأضف محطات، ثم احجز عبر واتساب.',
    how: 'كيف يتم الحجز؟',
    steps: [['خطط الرحلة', 'اختر المدن وعدد الأشخاص والحقائب أعلاه. لا حاجة إلى حساب أو بطاقة.'], ['اتفق على السعر', 'أرسل الخطة عبر واتساب، ونرد عليك بسعر ثابت واحد للسيارة كاملة.'], ['انطلق', 'نؤكد لك السائق والسيارة قبل الموعد. ولا يتغير السعر بعد موافقتك.']],
    tours: 'أو ابدأ من برنامج رحلة جاهز',
    faqs: [
      { question: 'هل السعر للشخص الواحد؟', answer: 'لا. كل الأسعار للسيارة كاملة، سواء سافر شخص واحد أو امتلأت السيارة.' },
      { question: 'هل يمكنني التوقف في عدة مدن؟', answer: 'نعم. أضف حتى سبعة أماكن بالترتيب الذي تريده، ونعطيك سعراً واحداً للرحلة كلها.' },
      { question: 'لماذا لا يظهر سعر لبعض الرحلات؟', answer: 'ننشر الأسعار التي تبدأ منها أكثر الرحلات طلباً. أما الرحلات الأخرى فيعتمد سعرها على السيارة والتواريخ والمحطات، لذلك نرسله عبر واتساب.' },
      { question: 'هل يحجز المخطط سيارة؟', answer: 'لا. لا يتم أي حجز حتى يصلك السعر منا وتوافق عليه.' },
      { question: 'هل أحتاج إلى تأشيرة لعبور الجسر؟', answer: 'يمكن لمواطني دول المجلس السفر بالهوية الوطنية عادة. ويحتاج غيرهم إلى جواز سفر وتأشيرة سعودية أو إقامة. راجع الشروط الخاصة بجنسيتك قبل السفر.' },
    ],
  },
};

const compare = {
  en: {
    seo: 'Compare Our Cars by Passengers and Bags', crumb: 'Compare cars', fleet: 'Fleet', title: 'Which car fits your group?',
    intro: 'Enter how many people and large bags you have, and see which of our cars fit.',
    description: 'Compare our private cars with driver in Bahrain by passengers and large bags. Camry, Sonata, Kia Carnival, GMC Yukon, Ford Expedition, Mercedes and BMW.',
    faqs: [
      { question: 'What counts as a large bag?', answer: 'A checked suitcase of about 23 kg. Backpacks and cabin bags usually fit as well, but tell us if you have a pram, a wheelchair or sports equipment.' },
      { question: 'Can I ask for a specific car?', answer: 'Yes. Name the car when you message us, and we confirm whether it is free on your date.' },
      { question: 'What if my group does not fit in one car?', answer: 'We send two cars that travel together, and give you one price for both.' },
    ],
  },
  ar: {
    seo: 'قارن سياراتنا حسب الركاب والحقائب', crumb: 'مقارنة السيارات', fleet: 'الأسطول', title: 'أي سيارة تناسب مجموعتك؟',
    intro: 'أدخل عدد الأشخاص والحقائب الكبيرة لترى السيارات المناسبة من أسطولنا.',
    description: 'قارن سياراتنا الخاصة مع سائق في البحرين حسب عدد الركاب والحقائب الكبيرة: كامري وسوناتا وكيا كرنفال وGMC يوكن وفورد إكسبيديشن ومرسيدس وBMW.',
    faqs: [
      { question: 'ما المقصود بالحقيبة الكبيرة؟', answer: 'حقيبة شحن بوزن 23 كغ تقريباً. وتتسع السيارة عادة لحقائب الظهر والمقصورة أيضاً، لكن أخبرنا إذا كان معك عربة أطفال أو كرسي متحرك أو معدات رياضية.' },
      { question: 'هل يمكنني طلب سيارة محددة؟', answer: 'نعم. اذكر اسم السيارة في رسالتك، وسنؤكد لك توفرها في تاريخك.' },
      { question: 'ماذا لو لم تتسع سيارة واحدة لمجموعتي؟', answer: 'نرسل سيارتين تسيران معاً، ونعطيك سعراً واحداً لهما.' },
    ],
  },
};

const saved = {
  en: { seo: 'Your Saved Trips', crumb: 'Saved', title: 'Your saved trips', intro: 'Pages you save stay here, on this device only. You do not need an account.', description: 'Routes, hotels and tour plans you saved on this device.' },
  ar: { seo: 'رحلاتك المحفوظة', crumb: 'المحفوظات', title: 'رحلاتك المحفوظة', intro: 'تبقى الصفحات التي تحفظها هنا على هذا الجهاز فقط، دون حاجة إلى حساب.', description: 'الرحلات والفنادق والبرامج التي حفظتها على هذا الجهاز.' },
};

export const plannerMetadata = (locale: Locale): Metadata => generateSEO({ title: planner[locale].seo, description: planner[locale].description, keywords: locale === 'ar' ? 'مخطط رحلات الخليج, المسافة من البحرين إلى الرياض, رحلة برية من البحرين' : 'bahrain trip planner, bahrain to saudi distance, gcc road trip, multi city trip bahrain saudi', canonicalUrl: url('trip-planner', locale) });
export const compareMetadata = (locale: Locale): Metadata => generateSEO({ title: compare[locale].seo, description: compare[locale].description, keywords: locale === 'ar' ? 'مقارنة سيارات مع سائق البحرين, سيارة 7 ركاب البحرين' : 'compare cars with driver bahrain, 7 seater taxi bahrain, suv with driver bahrain', canonicalUrl: url('compare-cars', locale) });
export const savedMetadata = (locale: Locale): Metadata => ({ ...generateSEO({ title: saved[locale].seo, description: saved[locale].description, canonicalUrl: url('saved', locale) }), robots: { index: false, follow: true } });

export function PlannerPage({ locale = 'en' }: { locale?: Locale }) {
  const t = planner[locale];
  return (
    <ToolPage url={url('trip-planner', locale)} breadcrumbs={[{ label: t.crumb }]} title={t.title} intro={t.intro} faqs={t.faqs} locale={locale}>
      <TripPlanner cars={carsFor(locale)} locale={locale} />
      <section className="mt-16">
        <h2 className="font-display text-2xl text-ink lg:text-3xl">{t.how}</h2>
        <ol className="mt-6 grid gap-8 md:grid-cols-3">
          {t.steps.map(([name, text], i) => (
            <li key={name} className="border-t-2 border-gold pt-5">
              <h3 className="text-lg font-semibold text-ink">{i + 1}. {name}</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{text}</p>
            </li>
          ))}
        </ol>
        <Link href={locale === 'ar' ? '/ar/tour-plans' : '/tour-plans'} className="mt-8 inline-block font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">{t.tours}</Link>
      </section>
    </ToolPage>
  );
}

export function ComparePage({ locale = 'en' }: { locale?: Locale }) {
  const t = compare[locale];
  return (
    <ToolPage url={url('compare-cars', locale)} breadcrumbs={[{ label: t.fleet, href: locale === 'ar' ? '/ar/fleet' : '/fleet' }, { label: t.crumb }]} title={t.title} intro={t.intro} faqs={t.faqs} locale={locale}>
      <CarCompare cars={carsFor(locale)} locale={locale} />
    </ToolPage>
  );
}

export function SavedPage({ locale = 'en' }: { locale?: Locale }) {
  const t = saved[locale];
  return (
    <ToolPage url={url('saved', locale)} breadcrumbs={[{ label: t.crumb }]} title={t.title} intro={t.intro} locale={locale}>
      <div className="max-w-3xl"><SavedList locale={locale} /></div>
    </ToolPage>
  );
}
