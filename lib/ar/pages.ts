/**
 * Every Arabic page that is built from data. Pages with their own file under app/(ar)/ar are not listed here.
 * Server-only: it pulls in all the data files, so never import it from a client component.
 */
import type { ComponentProps } from 'react';
import type { TransferPage } from '@/components/transfer-page';
import type { DirectoryPage } from '@/components/directory-page';
import { dammamHotels, bahrainHotels, khobarHotels, type HotelCategory, type KhobarZone } from '@/lib/hotels';
import { airports } from '@/lib/airports';
import { businessLocations } from '@/lib/business-locations';
import { landmarks } from '@/lib/landmarks';
import { entertainmentVenues } from '@/lib/entertainment';
import { heritageVenues } from '@/lib/heritage-venues';
import { bahrainServiceLocations } from '@/lib/services';
import { residentialLeisureLocations } from '@/lib/residential-leisure';
import { diplomaticIndustrialLocations } from '@/lib/diplomatic-industrial';
import { bahrainSchools } from '@/lib/schools';
import { gccCityLocations } from '@/lib/gcc-cities';
import { goldenTriangleLocations } from '@/lib/saudi-golden-triangle';
import { chauffeurClusters } from '@/lib/chauffeur-clusters';
import { governorates } from '@/lib/locations';
import { fleetVehicles } from '@/lib/fleet';
import { saudiCities, existingCityPages, type SaudiCity } from '@/lib/saudi-cities';
import { existingPagesToBahrain, getSaudiToBahrainCity } from '@/lib/saudi-to-bahrain';
import { ar } from './areas';
import { hotelsAr } from './hotels';
import { placesAr } from './places';
import { locationsAr } from './locations';
import { fleetAr } from './fleet';
import { clustersAr, clusterCategoriesAr } from './chauffeur';
import { saudiCitiesAr, saudiAirportsAr } from './saudi';
import { getFare } from '@/lib/fares';
import { dammamAirportPath, dammamAirportTrips, nearbyTrips, tripTime, type DammamAirportTrip } from '@/lib/dammam-airport';

type TransferProps = Omit<ComponentProps<typeof TransferPage>, 'locale' | 'path'>;
type DirectoryProps = Omit<ComponentProps<typeof DirectoryPage>, 'locale' | 'path'>;
type Link = { href: string; label: string };
type Faq = { question: string; answer: string };

interface Base {
  /** Path below /ar, without slashes at either end */
  path: string;
  seoTitle: string;
  description: string;
}
export type ArabicPage = Base & ({ kind: 'transfer'; props: TransferProps } | { kind: 'directory'; props: DirectoryProps });

const pages: ArabicPage[] = [];
const transfer = (path: string, seoTitle: string, description: string, props: TransferProps) =>
  pages.push({ kind: 'transfer', path, seoTitle, description, props });
const directory = (path: string, seoTitle: string, description: string, props: DirectoryProps) =>
  pages.push({ kind: 'directory', path, seoTitle, description, props });

const faq = (question: string, answer: string): Faq => ({ question, answer });
const num = (n: number) => n.toLocaleString('en');

/** The entries after this one, wrapping round, so that every page in a list gets linked from its neighbours. */
function neighbours<T>(items: T[], current: T, count = 5): T[] {
  const start = items.indexOf(current);
  return Array.from({ length: Math.min(count, items.length - 1) }, (_, i) => items[(start + 1 + i) % items.length]);
}

function groupBy<T>(items: T[], key: (item: T) => string): [string, T[]][] {
  const groups = new Map<string, T[]>();
  for (const item of items) groups.set(key(item), [...(groups.get(key(item)) ?? []), item]);
  return Array.from(groups);
}

function place(slug: string): [string, string] {
  const entry = placesAr[slug];
  if (!entry) throw new Error(`Missing Arabic place: ${slug}`);
  return entry;
}

const priceFaq = (trip: string, toll = false, fare?: number | string) =>
  faq(`كم سعر التاكسي ${trip}؟`, `${fare ? `من ${typeof fare === 'number' ? `${fare} ديناراً` : fare} ذهاب فقط للسيارة كاملة. ` : ''}يعتمد السعر على السيارة وعدد الركاب وهل تريد رحلة عودة. أرسل تفاصيلك عبر النموذج أو واتساب ونرد عليك بسعر واحد ثابت${toll ? ' يشمل رسوم الجسر' : ''}.`);
const saudiVisaFaq = faq('هل أحتاج إلى تأشيرة لدخول السعودية؟', 'يحتاج إليها معظم الزوار ما عدا مواطني دول مجلس التعاون. جهز التأشيرة قبل السفر، فلا يمكن للسائق استخراجها عند الحدود.');
const bahrainDocsFaq = faq('ما المستندات المطلوبة لدخول البحرين؟', 'جواز السفر الأصلي أو الهوية الخليجية، مع تأشيرة البحرين إذا كانت جنسيتك تتطلب ذلك. يمكن لكثير من الزوار التقديم على التأشيرة الإلكترونية. ويحتاج المقيمون في السعودية إلى تأشيرة خروج وعودة سارية.');
const changeCarFaq = faq('هل أغيّر السيارة عند الحدود؟', 'لا. تبقى في السيارة نفسها ومع السائق نفسه طوال الرحلة، ويرشدك السائق إلى خطوات الجوازات والجمارك.');
const airportLink: Link = { href: '/ar/airport-transfer', label: 'توصيل مطار البحرين' };
const causewayLink: Link = { href: '/ar/saudi-causeway', label: 'كيف يتم عبور جسر الملك فهد' };

/* ---------- Places in Bahrain ---------- */

interface PlaceEntry { slug: string; area: string; category?: string; type?: string }
interface PlaceHub {
  hub: string;
  label: string;
  title: string;
  intro: string;
  seoTitle: string;
  description: string;
  /** Used when the entries have no category of their own */
  kind?: string;
  tip: { heading: string; text: string };
  items: PlaceEntry[];
}

const placeHubs: PlaceHub[] = [
  {
    hub: 'bahrain-business-transfer', label: 'مناطق الأعمال', kind: 'مركز أعمال', items: businessLocations,
    title: 'تاكسي إلى أبراج ومناطق الأعمال في البحرين',
    intro: 'سيارات خاصة إلى أبراج المكاتب والمراكز المالية في المنامة والسيف وخليج البحرين، بسعر ثابت قبل الانطلاق.',
    seoTitle: 'تاكسي إلى مناطق الأعمال في البحرين',
    description: 'دليل أبراج ومناطق الأعمال في البحرين مع سيارة خاصة من المطار أو الفندق إلى باب المكتب بسعر ثابت، على مدار الساعة.',
    tip: { heading: 'للاجتماعات والزيارات القصيرة', text: 'أخبرنا بموعد الاجتماع ونحدد وقت الانطلاق المناسب. يمكن للسائق أن ينتظرك ثم يأخذك إلى الاجتماع التالي أو المطار، ويمكنك الحجز بالساعة إذا كان لديك أكثر من موعد.' },
  },
  {
    hub: 'bahrain-landmark-transfer', label: 'المعالم', kind: 'معلم سياحي', items: landmarks,
    title: 'تاكسي إلى معالم البحرين',
    intro: 'سيارة خاصة إلى أشهر معالم البحرين مع إمكانية انتظار السائق حتى تنتهي زيارتك.',
    seoTitle: 'تاكسي إلى معالم البحرين السياحية',
    description: 'زر معالم البحرين بسيارة خاصة وسعر ثابت. استقبال من الفندق أو المطار مع إمكانية انتظار السائق أثناء الزيارة.',
    tip: { heading: 'انتظار السائق أثناء الزيارة', text: 'اطلب سعر الذهاب والعودة مع الانتظار، أو احجز السيارة بالساعة إذا أردت زيارة أكثر من معلم في اليوم نفسه. راجع أوقات الزيارة الرسمية قبل الانطلاق.' },
  },
  {
    hub: 'bahrain-venue-transfer', label: 'المجمعات والترفيه', items: entertainmentVenues,
    title: 'تاكسي إلى المجمعات وأماكن الترفيه في البحرين',
    intro: 'توصيل إلى المجمعات التجارية ودور السينما ومدن الألعاب في البحرين، مع سيارات تتسع للعائلة وأكياس التسوق.',
    seoTitle: 'تاكسي إلى مجمعات البحرين وأماكن الترفيه',
    description: 'توصيل بسعر ثابت إلى مجمعات البحرين التجارية ودور السينما ومدن الألعاب، ذهاباً وعودة، بسيارات تناسب العائلات.',
    tip: { heading: 'العودة بعد التسوق أو الترفيه', text: 'احجز العودة مع الذهاب وحدد الوقت ونقطة اللقاء، أو راسلنا على واتساب عندما تنتهي. إذا كنت مع العائلة أو تتوقع أكياساً كثيرة فاختر سيارة كيا كرنفال أو يوكن.' },
  },
  {
    hub: 'bahrain-service-transfer', label: 'المستشفيات والمراكز الحكومية', items: bahrainServiceLocations,
    title: 'تاكسي إلى المستشفيات والمراكز الحكومية في البحرين',
    intro: 'توصيل هادئ في الموعد إلى المستشفيات والعيادات والمراكز الحكومية في جميع أنحاء البحرين.',
    seoTitle: 'تاكسي إلى المستشفيات والمراكز الحكومية',
    description: 'سيارة خاصة إلى مستشفيات البحرين ومراكزها الحكومية بسعر ثابت، مع إمكانية انتظار السائق حتى ينتهي موعدك.',
    tip: { heading: 'للمواعيد', text: 'أرسل وقت الموعد ونقترح وقت الانطلاق. يمكن للسائق أن ينتظر حتى تنتهي ويعيدك. أخبرنا إذا كان معك كرسي متحرك قابل للطي لنرسل سيارة بمساحة كافية. في الحالات الطارئة اتصل بالإسعاف على 999.' },
  },
  {
    hub: 'bahrain-residential-transfer', label: 'المجمعات السكنية والأندية', items: residentialLeisureLocations,
    title: 'تاكسي إلى المجمعات السكنية والأندية والشواطئ',
    intro: 'استقبال من باب المنزل في المجمعات السكنية، وتوصيل إلى نوادي الغولف والشواطئ في البحرين.',
    seoTitle: 'تاكسي للمجمعات السكنية والأندية في البحرين',
    description: 'استقبال وتوصيل بسعر ثابت من المجمعات السكنية ونوادي الغولف والشواطئ في البحرين إلى المطار أو المدينة أو السعودية.',
    tip: { heading: 'الدخول من البوابة', text: 'أرسل رقم المبنى أو الفيلا وأبلغ حارس البوابة باسم السائق ورقم السيارة، ونرسلهما لك قبل الموعد. وإذا كانت معك حقيبة غولف أو معدات شاطئ فأخبرنا لنختار السيارة المناسبة.' },
  },
  {
    hub: 'bahrain-embassy-transfer', label: 'السفارات والمناطق الصناعية', items: diplomaticIndustrialLocations,
    title: 'تاكسي إلى السفارات والمناطق الصناعية في البحرين',
    intro: 'توصيل في الموعد إلى السفارات والمناطق الحرة والصناعية في البحرين بسعر ثابت.',
    seoTitle: 'تاكسي إلى السفارات والمناطق الصناعية بالبحرين',
    description: 'سيارة خاصة إلى سفارات البحرين ومناطقها الحرة والصناعية، مع انتظار السائق حتى تنتهي من موعدك وسعر ثابت.',
    tip: { heading: 'قبل أن تنطلق', text: 'تأكد من موعدك وساعات العمل مع الجهة نفسها، وجهز بطاقة الهوية أو جواز السفر وتصريح الدخول إذا كان مطلوباً. يمكن للسائق أن ينتظرك في الخارج حتى تنتهي.' },
  },
  {
    hub: 'bahrain-heritage-transfer', label: 'الأسواق والتراث', items: heritageVenues,
    title: 'تاكسي إلى الأسواق والمواقع التراثية في البحرين',
    intro: 'سيارة خاصة إلى الأسواق الشعبية والمتاحف والمراسي وقاعات الأفراح في البحرين.',
    seoTitle: 'تاكسي إلى أسواق ومتاحف البحرين',
    description: 'زيارة أسواق البحرين ومتاحفها ومراسيها وقاعات الأفراح بسيارة خاصة وسعر ثابت، مع إمكانية انتظار السائق.',
    tip: { heading: 'نقطة اللقاء والعودة', text: 'الشوارع حول الأسواق القديمة ضيقة ومزدحمة، لذلك نتفق معك على نقطة لقاء واضحة قبل النزول. وللمناسبات وقاعات الأفراح يمكن أن تبقى السيارة معكم طوال المساء.' },
  },
  {
    hub: 'school-transfer', label: 'المدارس والجامعات', items: bahrainSchools,
    title: 'توصيل المدارس والجامعات في البحرين',
    intro: 'رحلات يومية أو لمرة واحدة إلى المدارس الدولية والجامعات والكليات في البحرين، بسيارة خاصة وسعر ثابت.',
    seoTitle: 'توصيل المدارس والجامعات في البحرين',
    description: 'توصيل الطلاب إلى مدارس البحرين الدولية وجامعاتها وكلياتها بسيارة خاصة، يومياً أو شهرياً أو لمرة واحدة، بسعر متفق عليه.',
    tip: { heading: 'الرحلات اليومية والشهرية', text: 'أخبرنا بأوقات الدوام وعدد الطلاب والعنوان، ونعطيك سعراً شهرياً أو سعراً للرحلة الواحدة. التوصيل اليومي متاح بترتيب مسبق، ويمكن للإخوة أو الجيران مشاركة سيارة واحدة. أخبرنا بعمر الطفل لنجهز المقعد المناسب.' },
  },
];

const placeKind = (h: PlaceHub, p: PlaceEntry) => (p.category ?? p.type ? ar((p.category ?? p.type)!) : h.kind!);

for (const h of placeHubs) {
  directory(h.hub, h.seoTitle, h.description, {
    title: h.title,
    intro: h.intro,
    note: 'لم تجد وجهتك؟ أرسل لنا الموقع على واتساب، فنحن نصل إلى جميع أنحاء البحرين.',
    groups: groupBy(h.items, (p) => (p.category || p.type ? placeKind(h, p) : ar(p.area))).map(([heading, items]) => ({
      heading,
      items: items.map((p) => ({ href: `/ar/${h.hub}/${p.slug}`, name: place(p.slug)[0], detail: ar(p.area) })),
    })),
  });

  for (const p of h.items) {
    const [name, about] = place(p.slug);
    const area = ar(p.area);
    const kind = placeKind(h, p);
    transfer(`${h.hub}/${p.slug}`, `تاكسي إلى ${name}`, `${about} سيارة خاصة إلى ${name} من المطار أو الفندق أو المنزل بسعر ثابت قبل الانطلاق.`, {
      breadcrumbs: [{ label: h.label, href: `/ar/${h.hub}` }, { label: name }],
      title: `تاكسي إلى ${name}`,
      intro: `${about} نوصلك إليه أو نستقبلك منه بسيارة خاصة وسعر ثابت.`,
      defaultDropoff: name,
      crossBorder: false,
      facts: [
        { label: 'المنطقة', value: area },
        { label: 'النوع', value: kind },
        { label: 'السعر', value: 'ثابت قبل الانطلاق' },
        { label: 'الحجز', value: 'على مدار 24 ساعة' },
      ],
      sections: [
        h.tip,
        {
          heading: 'من مطار البحرين الدولي',
          text: `ينتظرك السائق في صالة الوصول ومعه لوحة باسمك ويتابع رحلتك إذا تأخرت، ثم يأخذك مباشرة إلى ${name}. أرسل رقم الرحلة مع الحجز.`,
          link: airportLink,
        },
        {
          heading: 'من فندق أو منزل',
          text: `نستقبلك من أي عنوان في البحرين. أرسل الموقع على واتساب مع عدد الركاب والحقائب، وسنؤكد السعر والسيارة قبل الموعد.`,
          link: { href: '/ar/city-taxi', label: 'تاكسي داخل مدن البحرين' },
        },
      ],
      faqs: [
        priceFaq(`إلى ${name}`),
        faq(`هل يمكن الذهاب إلى ${name} والعودة مع السائق نفسه؟`, 'نعم. اطلب سعر الذهاب والعودة مع الانتظار، وأخبرنا بالمدة المتوقعة. أول 15 دقيقة من الانتظار مجانية.'),
        faq(`هل توصلون من ${name} إلى السعودية؟`, 'نعم. نأخذك مباشرة إلى الخبر أو الدمام أو الرياض أو غيرها عبر جسر الملك فهد دون تغيير السيارة.'),
      ],
      related: {
        heading: `وجهات أخرى: ${h.label}`,
        links: [...neighbours(h.items, p).map((n) => ({ href: `/ar/${h.hub}/${n.slug}`, label: place(n.slug)[0] })), { href: `/ar/${h.hub}`, label: `كل ${h.label}` }],
      },
    });
  }
}

/* ---------- Bahrain airports and heliports ---------- */

const airportTips: Record<string, { heading: string; text: string }> = {
  'International Airports': { heading: 'الاستقبال والمغادرة', text: 'عند الوصول ينتظرك السائق ومعه لوحة باسمك، والانتظار مجاني لمدة 45 دقيقة من هبوط الطائرة. وعند المغادرة ننصح بالوصول قبل موعد الرحلة بنحو ثلاث ساعات.' },
  'Military Air Bases': { heading: 'الدخول بتصريح فقط', text: 'هذه منشأة عسكرية، ولا يمكن للسائق الدخول دون تصريح. نوصلك إلى البوابة أو إلى نقطة لقاء متفق عليها، ولا توجد فيها رحلات للمسافرين المدنيين.' },
  'Helipads & Airfields': { heading: 'التنسيق مع مشغل الرحلة', text: 'أرسل لنا موعد الهبوط أو الإقلاع واسم الجهة المشغلة، ونتفق معك على أقرب نقطة يمكن للسيارة الوصول إليها.' },
};

directory('airports', 'مطارات البحرين وقواعدها الجوية', 'دليل مطار البحرين الدولي والقواعد الجوية ومهابط المروحيات في البحرين، مع سيارة خاصة بسعر ثابت من وإلى كل منها.', {
  title: 'مطارات البحرين وقواعدها الجوية',
  intro: 'مطار البحرين الدولي في المحرق هو المطار الوحيد في البحرين الذي يستقبل رحلات ركاب منتظمة. وهنا أيضاً القواعد الجوية ومهابط المروحيات.',
  note: 'تستغرق الرحلة من مطار البحرين إلى وسط المنامة عادة من 15 إلى 20 دقيقة حسب حركة المرور.',
  groups: groupBy(airports, (a) => a.category).map(([category, items]) => ({
    heading: { 'International Airports': 'المطارات', 'Military Air Bases': 'القواعد الجوية', 'Helipads & Airfields': 'مهابط المروحيات' }[category]!,
    items: items.map((a) => ({ href: `/ar/airports/${a.slug}`, name: place(a.slug)[0], detail: [a.codes, ar(a.location)].filter(Boolean).join(' · ') })),
  })),
});

for (const a of airports) {
  const [name, about] = place(a.slug);
  transfer(`airports/${a.slug}`, `تاكسي ${name}`, `${about} سيارة خاصة من وإلى ${name} بسعر ثابت قبل الانطلاق، ليلاً ونهاراً.`, {
    breadcrumbs: [{ label: 'مطارات البحرين', href: '/ar/airports' }, { label: name }],
    title: `تاكسي من وإلى ${name}`,
    intro: `${about} نستقبلك أو نوصلك بسيارة خاصة وسعر ثابت.`,
    defaultDropoff: name,
    crossBorder: false,
    facts: [
      { label: 'الموقع', value: ar(a.location) },
      { label: 'النوع', value: ar(a.category) },
      ...(a.codes ? [{ label: 'الرمز', value: a.codes }] : []),
      { label: 'السعر', value: 'ثابت قبل الانطلاق' },
    ],
    sections: [
      airportTips[a.category],
      { heading: 'إلى الفنادق والمنازل', text: 'نأخذك إلى أي فندق أو عنوان في البحرين. أرسل اسم الفندق أو الموقع مع عدد الركاب والحقائب لنختار السيارة المناسبة.', link: { href: '/ar/bahrain-hotel-transfer', label: 'فنادق البحرين' } },
      { heading: 'إلى السعودية مباشرة', text: 'يمكنك الانطلاق من المطار إلى الخبر أو الدمام أو الرياض في السيارة نفسها. رسوم الجسر مشمولة في السعر.', link: causewayLink },
    ],
    faqs: [
      priceFaq(`من ${name}`),
      faq('ماذا لو تأخرت رحلتي؟', 'نتابع رقم الرحلة ونعدل موعد الاستقبال دون رسوم إضافية.'),
      faq('هل تتوفر مقاعد للأطفال؟', 'نعم، مقاعد ISOFIX دون رسوم إضافية. أخبرنا بعمر الطفل عند الحجز.'),
    ],
    related: {
      heading: 'مواقع أخرى',
      links: [...neighbours(airports, a, 4).map((n) => ({ href: `/ar/airports/${n.slug}`, label: place(n.slug)[0] })), airportLink, { href: '/ar/saudi-arabia-airports', label: 'مطارات السعودية' }],
    },
  });
}

/* ---------- Areas of Bahrain ---------- */

const areas = governorates.flatMap((g) => g.locations);
const area = (slug: string) => {
  const entry = locationsAr[slug];
  if (!entry) throw new Error(`Missing Arabic area: ${slug}`);
  return entry;
};

directory('locations', 'مناطق خدمة التاكسي في البحرين', 'نغطي جميع محافظات البحرين: المنامة والمحرق والرفاع والجفير والسيف وسار وجزر أمواج ومدينة عيسى وغيرها، بسعر ثابت على مدار الساعة.', {
  title: 'مناطق خدمة التاكسي في البحرين',
  intro: 'اختر منطقتك لترى تفاصيل الاستقبال والتوصيل. نصل إلى كل مدن البحرين وقراها ليلاً ونهاراً.',
  note: 'منطقتك غير مذكورة؟ أرسل الموقع على واتساب وسنصل إليك.',
  groups: governorates.map((g) => ({
    heading: ar(g.name),
    items: g.locations.map((l) => ({ href: `/ar/locations/${l.slug}`, name: area(l.slug)[0], detail: area(l.slug)[2] })),
  })),
});

for (const l of areas) {
  const [name, about, highlights] = area(l.slug);
  const siblings = areas.filter((x) => x.governorate === l.governorate);
  transfer(`locations/${l.slug}`, `تاكسي ${name} البحرين`, `احجز تاكسي في ${name}، ${ar(l.governorate)}. توصيل إلى المطار وداخل المدينة وإلى السعودية بسعر ثابت على مدار الساعة.`, {
    breadcrumbs: [{ label: 'مناطق الخدمة', href: '/ar/locations' }, { label: name }],
    title: `تاكسي في ${name}`,
    intro: `${about} نستقبلك من باب منزلك أو فندقك أو مكتبك.`,
    defaultPickup: name,
    crossBorder: false,
    facts: [
      { label: 'المحافظة', value: ar(l.governorate) },
      { label: 'أبرز الأماكن', value: highlights },
      { label: 'السعر', value: 'ثابت قبل الانطلاق' },
      { label: 'الخدمة', value: 'على مدار 24 ساعة' },
    ],
    sections: [
      { heading: `من ${name} إلى مطار البحرين`, text: 'أرسل موعد رحلتك ونقترح وقت الانطلاق المناسب. يساعدك السائق في الحقائب ويوصلك إلى صالة المغادرة. ولرحلات الوصول ينتظرك في الصالة ومعه لوحة باسمك.', link: airportLink },
      { heading: `من ${name} إلى السعودية`, text: 'نأخذك إلى الخبر أو الدمام أو الرياض أو أي مدينة سعودية في السيارة نفسها. السعر يشمل رسوم الجسر.', link: { href: '/ar/saudi-city-transfer', label: 'المدن السعودية التي نصل إليها' } },
      { heading: 'التنقل اليومي والحجز بالساعة', text: 'احجز رحلة واحدة إلى العمل أو التسوق، أو سيارة مع سائق لعدة ساعات إذا كانت لديك أكثر من وجهة.', link: { href: '/ar/chauffeur-services', label: 'خدمات السائق الخاص' } },
    ],
    faqs: [
      faq(`كيف أحجز تاكسي في ${name}؟`, 'املأ نموذج الحجز أو راسلنا على واتساب بمكان الانطلاق والوجهة والوقت. نرد عليك بالسعر والسيارة، ثم نؤكد الحجز.'),
      priceFaq(`من ${name} إلى المطار`),
      faq(`هل الخدمة متاحة في ${name} ليلاً؟`, 'نعم، نعمل على مدار 24 ساعة طوال أيام الأسبوع. إذا كان موعدك في الفجر فاحجز في الليلة السابقة.'),
    ],
    related: {
      heading: `مناطق أخرى في ${ar(l.governorate)}`,
      links: [...neighbours(siblings, l).map((n) => ({ href: `/ar/locations/${n.slug}`, label: area(n.slug)[0] })), { href: '/ar/locations', label: 'كل مناطق البحرين' }],
    },
  });
}

/* ---------- Hotels ---------- */

function hotelName(slug: string, category: HotelCategory): string {
  const name = hotelsAr[slug];
  if (!name) throw new Error(`Missing Arabic hotel: ${slug}`);
  if (/^(فندق|منتجع|شقق)/.test(name)) return name;
  const kind = ar(category);
  return kind.startsWith('شقق') ? name : `فندق ${name}`;
}

directory('bahrain-hotel-transfer', 'تاكسي فنادق البحرين', 'سيارة خاصة بين مطار البحرين الدولي وفنادق المنامة والجفير والسيف وأمواج، أو من فندقك إلى السعودية، بسعر ثابت.', {
  title: 'توصيل من وإلى فنادق البحرين',
  intro: 'اختر فندقك لحجز سيارة من المطار أو إليه، أو للسفر إلى السعودية مباشرة من باب الفندق.',
  note: 'فندقك غير موجود في القائمة؟ أرسل اسمه على واتساب، فنحن نستقبل من جميع فنادق البحرين.',
  groups: groupBy(bahrainHotels, (h) => ar(h.area)).map(([heading, items]) => ({
    heading,
    items: items.map((h) => ({ href: `/ar/bahrain-hotel-transfer/${h.slug}`, name: hotelName(h.slug, h.category), detail: ar(h.category) })),
  })),
});

for (const h of bahrainHotels) {
  const name = hotelName(h.slug, h.category);
  const where = ar(h.area);
  const nearby = [...bahrainHotels.filter((x) => x.area === h.area), ...bahrainHotels.filter((x) => x.area !== h.area)];
  transfer(`bahrain-hotel-transfer/${h.slug}`, `تاكسي ${name} | ${where}`, `سيارة خاصة بين مطار البحرين و${name} في ${where}، أو من الفندق إلى الخبر والدمام والرياض. سعر ثابت واستقبال باسمك.`, {
    breadcrumbs: [{ label: 'فنادق البحرين', href: '/ar/bahrain-hotel-transfer' }, { label: name }],
    title: `تاكسي من وإلى ${name}`,
    intro: `من مطار البحرين إلى ${name} في ${where}، أو من الفندق إلى المطار أو أي مدينة سعودية، بسيارة خاصة وسعر ثابت.`,
    defaultDropoff: name,
    crossBorder: false,
    facts: [
      { label: 'المنطقة', value: where },
      { label: 'النوع', value: ar(h.category) },
      { label: 'الاستقبال في المطار', value: 'لوحة باسمك' },
      { label: 'السعر', value: 'ثابت قبل الانطلاق' },
    ],
    sections: [
      { heading: 'من المطار إلى الفندق', text: 'ينتظرك السائق في صالة الوصول ومعه لوحة باسمك ويتابع رحلتك إذا تأخرت. يساعدك في الحقائب ويوصلك إلى مدخل الفندق.', link: airportLink },
      { heading: 'الاستقبال من الفندق', text: `أرسل اسمك وموعد المغادرة، ويقابلك السائق في بهو ${name}. لرحلات الطيران أرسل رقم الرحلة لنحدد وقت الانطلاق المناسب.`, link: { href: '/ar/hotel-pickup', label: 'خدمة الاستقبال من الفنادق' } },
      { heading: 'من الفندق إلى السعودية', text: 'نأخذك من باب الفندق إلى الخبر أو الدمام أو الرياض دون تغيير السيارة عند الحدود. السعر يشمل رسوم الجسر.', link: causewayLink },
    ],
    faqs: [
      priceFaq(`من المطار إلى ${name}`),
      faq(`هل يستقبلني السائق داخل ${name}؟`, 'نعم، يقابلك السائق في البهو أو عند المدخل الرئيسي، ونرسل لك اسمه ورقم السيارة قبل الموعد.'),
      faq('هل يمكن الحجز في وقت متأخر من الليل؟', 'نعم، نعمل على مدار 24 ساعة. أرسل رقم الرحلة أو موعد المغادرة مسبقاً.'),
    ],
    related: {
      heading: 'فنادق أخرى في البحرين',
      links: [...neighbours(nearby, h).map((n) => ({ href: `/ar/bahrain-hotel-transfer/${n.slug}`, label: hotelName(n.slug, n.category) })), { href: '/ar/bahrain-hotel-transfer', label: 'كل فنادق البحرين' }],
    },
  });
}

const zones: Record<KhobarZone, { place: string; heading: string; text: string }> = {
  city: { place: 'الخبر', heading: 'الانطلاق من وسط المدينة', text: 'تزدحم شوارع الخبر أكثر في آخر العصر والمساء. إذا كانت لديك رحلة طيران من البحرين فسنقترح موعداً يكفي لزحام المدينة والحدود معاً.' },
  corniche: { place: 'كورنيش الخبر', heading: 'الانطلاق من الكورنيش', text: 'يزدحم الكورنيش مساء الخميس والجمعة. يتفق معك السائق على المدخل مسبقاً حتى لا تبحث عن السيارة على الواجهة البحرية.' },
  causeway: { place: 'طريق الملك فهد، الخبر', heading: 'قريب من الجسر', text: 'هذا الجزء من الخبر قريب من بداية جسر الملك فهد، لذلك يعتمد وقت الرحلة على الحدود أكثر من زحام المدينة.' },
  'half-moon': { place: 'شاطئ نصف القمر', heading: 'الانطلاق من شاطئ نصف القمر', text: 'يقع الشاطئ جنوب المدينة، فخصص وقتاً أطول مما تحتاجه من وسط الخبر، خاصة في نهاية الأسبوع.' },
};

interface SaudiHotel { slug: string; category: HotelCategory; where: string; section: { heading: string; text: string } }
const saudiHotelHubs = [
  {
    hub: 'khobar-hotel-transfer', city: 'الخبر', km: 50, time: 'أقل من ساعة، بالإضافة إلى الحدود', route: { href: '/ar/khobar-to-bahrain-taxi', label: 'تاكسي من الخبر إلى البحرين' },
    items: khobarHotels.map((h): SaudiHotel => ({ slug: h.slug, category: h.category, where: zones[h.zone].place, section: zones[h.zone] })),
  },
  {
    hub: 'dammam-hotel-transfer', city: 'الدمام', km: 70, time: 'نحو ساعة، بالإضافة إلى الحدود', route: { href: '/ar/dammam-to-bahrain-taxi', label: 'تاكسي من الدمام إلى البحرين' },
    items: dammamHotels.map((h): SaudiHotel => ({
      slug: h.slug, category: h.category, where: 'الدمام',
      section: { heading: 'موعد الانطلاق من الدمام', text: 'يمر الطريق من الدمام بالخبر ثم جسر الملك فهد. إذا كانت لديك رحلة طيران من البحرين فأرسل رقمها، وسنقترح موعداً يكفي لزحام المدينة والحدود.' },
    })),
  },
];

for (const g of saudiHotelHubs) {
  directory(g.hub, `تاكسي من فنادق ${g.city} إلى البحرين`, `سيارة خاصة من فنادق ${g.city} إلى مطار البحرين أو المنامة وبالعكس، دون تغيير السيارة عند الحدود. سعر ثابت يشمل رسوم الجسر.`, {
    title: `من فنادق ${g.city} إلى البحرين`,
    intro: `اختر فندقك في ${g.city} لحجز سيارة خاصة إلى البحرين أو العودة منها. السعر يشمل رسوم جسر الملك فهد.`,
    note: `فندقك غير موجود؟ أرسل اسمه على واتساب، فنحن نستقبل من جميع فنادق ${g.city}.`,
    groups: groupBy(g.items, (h) => (g.hub === 'khobar-hotel-transfer' ? h.where : ar(h.category))).map(([heading, items]) => ({
      heading,
      items: items.map((h) => ({ href: `/ar/${g.hub}/${h.slug}`, name: hotelName(h.slug, h.category), detail: ar(h.category) })),
    })),
  });

  for (const h of g.items) {
    const name = hotelName(h.slug, h.category);
    transfer(`${g.hub}/${h.slug}`, `تاكسي من ${name} إلى البحرين${name.includes(g.city) ? '' : ` | ${g.city}`}`, `سيارة خاصة من ${name} في ${h.where} إلى مطار البحرين أو المنامة وبالعكس. السيارة نفسها عبر الجسر وسعر ثابت يشمل الرسوم.`, {
      breadcrumbs: [{ label: `فنادق ${g.city}`, href: `/ar/${g.hub}` }, { label: name }],
      title: `من ${name} إلى البحرين`,
      intro: `نستقبلك من ${name} ونوصلك إلى مطار البحرين أو فندقك أو أي عنوان في البحرين. وننقلك في الاتجاه المعاكس أيضاً.`,
      defaultPickup: name,
      facts: [
        { label: 'الموقع', value: h.where },
        { label: 'النوع', value: ar(h.category) },
        { label: 'المسافة إلى المنامة', value: `نحو ${g.km} كم` },
        { label: 'وقت القيادة', value: g.time },
      ],
      sections: [
        { heading: h.section.heading, text: h.section.text },
        { heading: 'إلى مطار البحرين الدولي', text: 'أرسل رقم الرحلة مع الحجز ونحسب موعد الانطلاق من وقت الإقلاع، مع إضافة وقت للجوازات والجمارك التي تطول مساء الخميس والجمعة.', link: airportLink },
        { heading: 'من البحرين إلى الفندق', text: `ينتظرك السائق في صالة الوصول بمطار البحرين أو في بهو فندقك، ثم يوصلك إلى ${name} دون تغيير السيارة.`, link: g.route },
      ],
      faqs: [
        faq(`كم تستغرق الرحلة من ${name} إلى البحرين؟`, `المسافة إلى وسط المنامة نحو ${g.km} كم، والقيادة ${g.time.split('،')[0]}. تضيف الجوازات والجمارك عادة 30 دقيقة أو أكثر، وتطول في نهاية الأسبوع.`),
        priceFaq(`من ${name} إلى البحرين`, true),
        bahrainDocsFaq,
      ],
      related: {
        heading: `فنادق أخرى في ${g.city}`,
        links: [...neighbours(g.items, h).map((n) => ({ href: `/ar/${g.hub}/${n.slug}`, label: hotelName(n.slug, n.category) })), { href: `/ar/${g.hub}`, label: `كل فنادق ${g.city}` }],
      },
    });
  }
}

/* ---------- Places in Dammam, Khobar and Dhahran ---------- */

directory('saudi-golden-triangle-transfer', 'تاكسي بين البحرين والدمام والخبر والظهران', 'سيارة خاصة بين البحرين ومستشفيات الدمام والخبر والظهران ومجمعاتها وجامعاتها ومقار الشركات فيها، بسعر ثابت يشمل الجسر.', {
  title: 'الدمام والخبر والظهران إلى البحرين',
  intro: 'دليل المستشفيات والمجمعات التجارية ومناطق الأعمال والجامعات في الدمام والخبر والظهران، مع سيارة خاصة من وإلى البحرين.',
  note: 'لديك وجهة أخرى في المنطقة الشرقية؟ أرسل الموقع على واتساب ونعطيك سعراً ثابتاً.',
  groups: groupBy(goldenTriangleLocations, (l) => ar(l.city)).map(([heading, items]) => ({
    heading,
    items: items.map((l) => ({ href: `/ar/saudi-golden-triangle-transfer/${l.slug}`, name: place(l.slug)[0], detail: ar(l.category) })),
  })),
});

const triangleTips: Record<string, string> = {
  Hospital: 'أخبرنا بوقت الموعد الطبي ونحسب موعد الانطلاق مع وقت الحدود. يمكن للسائق أن ينتظر ويعيدك في اليوم نفسه، ونختار سيارة أوسع إذا كان معك كرسي متحرك قابل للطي.',
  'Shopping Mall': 'احجز ذهاباً وعودة في اليوم نفسه، وحدد نقطة اللقاء مع السائق قبل الدخول. إذا كنت تتوقع مشتريات كثيرة فاختر سيارة عائلية، وتذكر أن المشتريات تمر على الجمارك عند العودة.',
  'Business District': 'أخبرنا بموعد الاجتماع ونحسب وقت الانطلاق مع وقت الحدود. إذا كان الموقع داخل بوابة فجهز تصريح الدخول، أو قابل السائق عند البوابة بعد انتهاء عملك.',
  University: 'يقابلك السائق عند بوابة الجامعة ما لم يكن للسيارة تصريح دخول. للطلاب المسافرين في نهاية الفصل، أخبرنا بعدد الحقائب لنختار السيارة المناسبة.',
  'Residential Compound': 'الدخول إلى المجمع يحتاج إلى تصريح. رتبه للسيارة قبل الموعد، أو اتفق معنا على اللقاء عند البوابة.',
};

for (const l of goldenTriangleLocations) {
  const [name, about] = place(l.slug);
  const city = ar(l.city);
  const km = l.city === 'Dammam' ? 70 : l.city === 'Khobar' ? 50 : 55;
  transfer(`saudi-golden-triangle-transfer/${l.slug}`, `تاكسي من البحرين إلى ${name}`, `${about} سيارة خاصة بين البحرين و${name} في ${city} بسعر ثابت يشمل رسوم الجسر.`, {
    breadcrumbs: [{ label: 'الدمام والخبر والظهران', href: '/ar/saudi-golden-triangle-transfer' }, { label: name }],
    title: `تاكسي بين البحرين و${name}`,
    intro: `${about} ننقلك إليه من البحرين أو منه إلى البحرين في سيارة واحدة عبر الجسر.`,
    defaultDropoff: name,
    facts: [
      { label: 'المدينة', value: city },
      { label: 'النوع', value: ar(l.category) },
      { label: 'المسافة من المنامة', value: `نحو ${km} كم` },
      { label: 'السعر', value: 'ثابت ويشمل رسوم الجسر' },
    ],
    sections: [
      { heading: 'قبل الرحلة', text: triangleTips[l.category] },
      { heading: 'من البحرين إلى الوجهة', text: 'نستقبلك من مطار البحرين أو فندقك أو منزلك، ونعبر الجسر في السيارة نفسها إلى المدخل الذي تحدده.', link: causewayLink },
      { heading: 'العودة إلى البحرين', text: 'احجز العودة مع الذهاب لتحصل على سعر واحد للرحلتين. وإذا كانت لديك رحلة طيران من البحرين فأرسل رقمها لنترك وقتاً كافياً للحدود.', link: { href: '/ar/saudi-to-bahrain-taxi', label: 'من السعودية إلى البحرين' } },
    ],
    faqs: [priceFaq(`من البحرين إلى ${name}`, true), changeCarFaq, saudiVisaFaq],
    related: {
      heading: 'وجهات قريبة',
      links: [...neighbours(goldenTriangleLocations, l).map((n) => ({ href: `/ar/saudi-golden-triangle-transfer/${n.slug}`, label: place(n.slug)[0] })), { href: '/ar/saudi-golden-triangle-transfer', label: 'كل الوجهات' }],
    },
  });
}

/* ---------- Saudi cities, both directions ---------- */

function hours(range: string): string {
  if (range === 'under 1 hour') return 'أقل من ساعة';
  const [from, to] = range.match(/[\d.]+/g)!.map(Number);
  const special: Record<number, string> = { 1: 'ساعة', 1.5: 'ساعة ونصف', 2: 'ساعتين', 2.5: 'ساعتين ونصف' };
  const unit = (n: number) => (n > 10 ? 'ساعة' : 'ساعات');
  if (to) return `من ${from} إلى ${to} ${unit(to)}`;
  return `نحو ${special[from] ?? `${from} ${unit(from)}`}`;
}

const LONG_DISTANCE_KM = 900;
const cityName = (c: { slug: string }) => saudiCitiesAr[c.slug].name;
const nearestCities = (city: SaudiCity) =>
  saudiCities
    .filter((c) => c.slug !== city.slug)
    .sort((a, b) => Number(b.region === city.region) - Number(a.region === city.region) || Math.abs(a.km - city.km) - Math.abs(b.km - city.km))
    .slice(0, 4);

for (const city of saudiCities) {
  const t = saudiCitiesAr[city.slug];
  if (!t) throw new Error(`Missing Arabic city: ${city.slug}`);
  const isLong = city.km > LONG_DISTANCE_KM;
  const distance = `نحو ${num(city.km)} كم`;
  const time = hours(city.driveTime);
  const fare = getFare(city.slug);
  const airportIn = getSaudiToBahrainCity(city.slug)?.airportToBahrain?.href;

  transfer(`saudi-city-transfer/${city.slug}`, `تاكسي من البحرين إلى ${t.name}${fare ? ` | من ${fare} ديناراً` : ''}`, `سيارة خاصة من مطار البحرين أو الفندق أو المنزل إلى ${t.name}، ${ar(city.region)}. ${distance} في سيارة واحدة ${fare ? `من ${fare} ديناراً للسيارة، ورسوم الجسر مشمولة` : 'بسعر ثابت قبل السفر'}.`, {
    breadcrumbs: [{ label: 'المدن السعودية', href: '/ar/saudi-city-transfer' }, { label: t.name }],
    title: `من البحرين إلى ${t.name} بالتاكسي`,
    intro: `سيارة خاصة من مطار البحرين أو فندقك أو منزلك إلى أي عنوان في ${t.name}، مع السائق نفسه عبر الحدود.`,
    defaultDropoff: t.name,
    facts: [
      fare ? { label: 'السعر، ذهاب فقط', value: `من ${fare} ديناراً للسيارة` } : { label: 'المنطقة', value: ar(city.region) },
      { label: 'المسافة من المنامة', value: distance },
      { label: 'وقت القيادة', value: `${time}، بالإضافة إلى الحدود` },
      { label: 'موعد الحجز', value: isLong ? 'قبل 48 إلى 72 ساعة' : 'قبل عدة ساعات على الأقل' },
    ],
    sections: [
      { heading: `عن ${t.name}`, text: `${t.about} ${t.trip}` },
      { heading: 'الاستقبال من مطار البحرين أو الفندق', text: 'في المطار ينتظرك السائق في صالة الوصول ومعه لوحة باسمك ويتابع رحلتك إذا تأخرت. وفي الفندق يقابلك في البهو. أرسل رقم الرحلة أو اسم الفندق مع الحجز.', link: { href: '/ar/bahrain-hotel-transfer', label: 'فنادق البحرين التي نستقبل منها' } },
      isLong
        ? {
            heading: 'بالسيارة أم بالطائرة؟',
            text: `لشخص أو شخصين، السفر جواً إلى ${t.name} أو أقرب مطار أسرع عادة. وتناسب الرحلة البرية العائلات والمجموعات التي معها حقائب كثيرة أو تريد التوقف في أكثر من مدينة. نخطط معك للاستراحات والمبيت عند الحاجة.`,
            ...(city.airportHref && { link: { href: `/ar${city.airportHref}`, label: 'الرحلة إلى أقرب مطار' } }),
          }
        : { heading: 'الذهاب والعودة', text: 'إذا كانت زيارتك قصيرة فاطلب سعر الذهاب والعودة مع الانتظار. يبقى السائق نفسه معك ويعيدك عبر الجسر.', link: causewayLink },
    ],
    faqs: [
      faq(`كم تبعد ${t.name} عن البحرين؟`, `${distance} بالطريق من وسط المنامة، وتستغرق القيادة ${time}. يضاف إليها وقت الحدود والاستراحات.`),
      priceFaq(`من البحرين إلى ${t.name}`, true, fare),
      saudiVisaFaq,
    ],
    related: {
      heading: 'مدن سعودية أخرى',
      links: [
        { href: `/ar/saudi-to-bahrain-taxi/${city.slug}`, label: `من ${t.name} إلى البحرين (العودة)` },
        ...nearestCities(city).map((c) => ({ href: `/ar/saudi-city-transfer/${c.slug}`, label: `من البحرين إلى ${cityName(c)}` })),
        { href: '/ar/saudi-city-transfer', label: 'كل المدن السعودية' },
      ],
    },
  });

  transfer(`saudi-to-bahrain-taxi/${city.slug}`, `تاكسي من ${t.name} إلى البحرين${fare ? ` | من ${fare} ديناراً` : ''}`, `سيارة خاصة من ${t.name} إلى مطار البحرين أو فنادق المنامة أو أي عنوان في البحرين. ${distance} في سيارة واحدة، ورسوم الجسر مشمولة.`, {
    breadcrumbs: [{ label: 'من السعودية إلى البحرين', href: '/ar/saudi-to-bahrain-taxi' }, { label: t.name }],
    title: `من ${t.name} إلى البحرين بالتاكسي`,
    intro: `سيارة خاصة من باب منزلك في ${t.name} إلى مطار البحرين الدولي أو فندقك أو أي عنوان في البحرين، دون تغيير السيارة عند الحدود.`,
    defaultPickup: t.name,
    facts: [
      { label: 'منطقة الانطلاق', value: ar(city.region) },
      { label: 'المسافة إلى المنامة', value: distance },
      { label: 'وقت القيادة', value: `${time}، بالإضافة إلى الحدود` },
      { label: 'موعد الحجز', value: isLong ? 'قبل 48 إلى 72 ساعة' : 'قبل يوم إن أمكن' },
    ],
    sections: [
      { heading: `الاستقبال في ${t.name}`, text: t.pickup, ...(airportIn && { link: { href: `/ar${airportIn}`, label: 'الاستقبال من أقرب مطار' } }) },
      isLong
        ? { heading: 'هل تناسبك الرحلة البرية؟', text: `لشخص أو شخصين، الطيران من ${t.name} أو أقرب مطار إلى البحرين أو الدمام أسرع عادة، ويمكننا استقبالك هناك. وتناسب السيارة العائلات والمجموعات ومن معه حقائب كثيرة.`, link: { href: '/ar/dammam-airport-to-bahrain-taxi', label: 'من مطار الدمام إلى البحرين' } }
        : { heading: 'اللحاق برحلة من البحرين', text: 'أرسل رقم الرحلة مع الحجز. نحسب الموعد من وقت الإقلاع ونترك وقتاً للجوازات والجمارك على الجسر، وهي تطول أكثر مساء الخميس والجمعة.', link: airportLink },
      { heading: 'أين نوصلك في البحرين؟', text: 'إلى صالة المغادرة في المطار، أو أي فندق في المنامة والجفير والسيف وأمواج، أو أي منزل أو مكتب. إذا كنت ستعود لاحقاً فاحجز العودة في الوقت نفسه ونعطيك سعراً واحداً للرحلتين.', link: { href: `/ar/saudi-city-transfer/${city.slug}`, label: `تاكسي من البحرين إلى ${t.name}` } },
    ],
    faqs: [
      faq(`كم تستغرق الرحلة من ${t.name} إلى البحرين؟`, `المسافة إلى وسط المنامة ${distance}، وتستغرق القيادة ${time}. يضاف إليها وقت الحدود والاستراحات.`),
      priceFaq(`من ${t.name} إلى البحرين`, true),
      bahrainDocsFaq,
    ],
    related: {
      heading: 'من مدن سعودية أخرى إلى البحرين',
      links: [
        ...nearestCities(city).map((c) => ({ href: `/ar/saudi-to-bahrain-taxi/${c.slug}`, label: `من ${cityName(c)} إلى البحرين` })),
        { href: '/ar/bahrain-hotel-transfer', label: 'فنادق البحرين' },
        { href: '/ar/saudi-to-bahrain-taxi', label: 'كل المدن إلى البحرين' },
      ],
    },
  });
}

function cityGroups(own: { name: string; region: string; km: number; href: string }[], hub: string) {
  const items = [
    ...own.map((c) => ({ region: c.region, km: c.km, name: ar(c.name), href: `/ar${c.href}` })),
    ...saudiCities.map((c) => ({ region: c.region, km: c.km, name: cityName(c), href: `/ar/${hub}/${c.slug}` })),
  ].sort((a, b) => a.km - b.km);
  return groupBy(items, (c) => ar(c.region)).map(([heading, list]) => ({
    heading,
    items: list.map((c) => ({ href: c.href, name: c.name, detail: `نحو ${num(c.km)} كم` })),
  }));
}

directory('saudi-city-transfer', 'تاكسي من البحرين إلى مدن السعودية', 'سيارة خاصة من البحرين إلى الخبر والدمام والرياض وجدة ومكة المكرمة وبقية المدن السعودية، بسعر ثابت ودون تغيير السيارة عند الحدود.', {
  title: 'من البحرين إلى جميع مدن السعودية',
  intro: 'اختر المدينة لترى المسافة ووقت القيادة وتفاصيل الاستقبال. السيارة نفسها والسائق نفسه من باب إلى باب.',
  note: 'المسافات بالطريق من وسط المنامة وتقريبية. مدينتك غير موجودة؟ راسلنا على واتساب.',
  groups: cityGroups(existingCityPages, 'saudi-city-transfer'),
});
const airportOrPort = [
  { name: 'مطار الملك فهد بالدمام (DMM)', km: 130, out: 'bahrain-to-dammam-airport-taxi', in: 'dammam-airport-to-bahrain-taxi' },
  { name: 'مطار الملك خالد بالرياض (RUH)', km: 480, out: 'bahrain-to-riyadh-airport-taxi', in: 'riyadh-airport-to-bahrain-taxi' },
  ...saudiAirportsAr,
  { name: 'ميناء جدة الإسلامي', km: 1415, out: 'bahrain-to-jeddah-port-taxi', in: 'jeddah-port-to-bahrain-taxi' },
].sort((a, b) => a.km - b.km);

directory('saudi-to-bahrain-taxi', 'تاكسي من السعودية إلى البحرين', 'سيارة خاصة من مدن السعودية ومطاراتها وفنادقها إلى مطار البحرين أو المنامة. السيارة نفسها عبر الجسر وسعر ثابت يشمل الرسوم.', {
  title: 'من السعودية إلى البحرين',
  intro: 'اختر المدينة أو المطار الذي تنطلق منه. نستقبلك من الباب ونوصلك إلى مطار البحرين أو فندقك أو منزلك.',
  note: 'المسافات بالطريق إلى وسط المنامة وتقريبية. مكان الانطلاق غير موجود؟ راسلنا على واتساب.',
  groups: [
    ...cityGroups(existingPagesToBahrain, 'saudi-to-bahrain-taxi'),
    { heading: 'المطارات والميناء ومحطة القطار', items: [...airportOrPort.map((a) => ({ href: `/ar/${a.in}`, name: a.name, detail: `نحو ${num(a.km)} كم` })), { href: '/ar/dammam-train-station-to-bahrain-taxi', name: 'محطة قطار الدمام', detail: 'نحو 70 كم' }] },
    { heading: 'الفنادق', items: [{ href: '/ar/khobar-hotel-transfer', name: 'فنادق الخبر' }, { href: '/ar/dammam-hotel-transfer', name: 'فنادق الدمام' }] },
  ],
});
directory('saudi-arabia-airports', 'تاكسي من البحرين إلى مطارات السعودية', 'دليل الرحلات بين البحرين ومطارات السعودية: الدمام والرياض وجدة والمدينة المنورة وأبها وتبوك وغيرها، في الاتجاهين وبسعر متفق عليه.', {
  title: 'من البحرين إلى مطارات السعودية',
  intro: 'رحلات مباشرة إلى المطارات القريبة، ورحلات خاصة طويلة بترتيب مسبق إلى المطارات البعيدة. وننقلك من أي مطار منها إلى البحرين.',
  note: 'للمطارات التي تبعد أكثر من 900 كم ننصح عادة بالسفر جواً إلا إذا كنتم مجموعة أو معكم حقائب كثيرة.',
  groups: [
    { heading: 'رحلات مباشرة في اليوم نفسه', items: airportOrPort.filter((a) => a.km <= 950).map((a) => ({ href: `/ar/${a.out}`, name: a.name, detail: `نحو ${num(a.km)} كم` })) },
    { heading: 'رحلات طويلة بترتيب مسبق', items: airportOrPort.filter((a) => a.km > 950).map((a) => ({ href: `/ar/${a.out}`, name: a.name, detail: `نحو ${num(a.km)} كم` })) },
    { heading: 'من المطارات السعودية إلى البحرين', items: airportOrPort.map((a) => ({ href: `/ar/${a.in}`, name: a.name, detail: 'إلى البحرين' })) },
  ],
});

/* ---------- Saudi airports, both directions ---------- */

for (const a of saudiAirportsAr) {
  const isLong = a.km > LONG_DISTANCE_KM;
  const distance = `نحو ${num(a.km)} كم`;
  const others = neighbours(saudiAirportsAr, a, 4);
  const notice = isLong ? 'قبل 72 ساعة على الأقل' : 'قبل يوم على الأقل';
  const crumbs = { label: 'مطارات السعودية', href: '/ar/saudi-arabia-airports' };
  const driveOrFly = isLong
    ? 'الطيران هو الخيار الأسرع لمعظم المسافرين، ويمكننا توصيلك إلى مطار البحرين أو مطار الدمام. وتناسب الرحلة البرية المجموعات والعائلات ومن معه أمتعة كثيرة أو معدات. نخطط معك للاستراحات والمبيت في الطريق.'
    : 'تناسب الرحلة البرية العائلات والمجموعات ومن معه حقائب كثيرة. ولمسافر واحد قد تكون الرحلة الجوية أسرع. نتوقف في الطريق للوقود والطعام والصلاة متى طلبت.';

  transfer(a.out, `تاكسي من البحرين إلى ${a.name}`, `سيارة خاصة من البحرين إلى ${a.name}، ${distance} بالطريق. حجز مسبق وسعر واحد متفق عليه قبل السفر يشمل رسوم الجسر.`, {
    breadcrumbs: [crumbs, { label: a.name }],
    title: `من البحرين إلى ${a.name}`,
    intro: `سيارة خاصة من أي عنوان في البحرين إلى ${a.name} أو إلى عنوانك في ${a.city}، بسعر واحد متفق عليه قبل السفر.`,
    defaultDropoff: a.name,
    facts: [
      { label: 'المسافة', value: distance },
      { label: 'نوع الرحلة', value: isLong ? 'رحلة خاصة طويلة' : 'رحلة مباشرة' },
      { label: 'موعد الحجز', value: notice },
      { label: 'السعر', value: 'حسب السيارة وعدد الركاب' },
    ],
    sections: [
      { heading: 'بالسيارة أم بالطائرة؟', text: driveOrFly, link: airportLink },
      { heading: 'موعد الانطلاق', text: `إذا كنت ستلحق برحلة من ${a.name} فأرسل رقمها وموعدها. نضيف وقتاً للحدود والاستراحات${isLong ? ' والمبيت' : ''} ونقترح عليك موعداً آمناً.` },
      { heading: 'المستندات', text: 'جهز جواز السفر الأصلي أو الهوية الخليجية والتأشيرة السعودية إذا كانت جنسيتك تتطلبها، قبل يوم السفر.', link: causewayLink },
    ],
    faqs: [
      faq(`كم المسافة من البحرين إلى ${a.name}؟`, `${distance} بالطريق عبر جسر الملك فهد، دون حساب وقت الحدود والاستراحات.`),
      priceFaq(`من البحرين إلى ${a.name}`, true),
      changeCarFaq,
    ],
    related: {
      heading: 'مطارات أخرى',
      links: [{ href: `/ar/${a.in}`, label: `من ${a.name} إلى البحرين` }, ...others.map((o) => ({ href: `/ar/${o.out}`, label: `إلى ${o.name}` })), { href: '/ar/saudi-arabia-airports', label: 'كل مطارات السعودية' }],
    },
  });

  transfer(a.in, `تاكسي من ${a.name} إلى البحرين`, `سيارة خاصة من ${a.name} إلى المنامة أو مطار البحرين، ${distance}. استقبال بلوحة باسمك وسعر متفق عليه يشمل رسوم الجسر.`, {
    breadcrumbs: [{ label: 'من السعودية إلى البحرين', href: '/ar/saudi-to-bahrain-taxi' }, { label: a.name }],
    title: `من ${a.name} إلى البحرين`,
    intro: `نستقبلك في ${a.name} ونوصلك إلى فندقك أو منزلك أو مطار البحرين في السيارة نفسها.`,
    defaultPickup: a.name,
    facts: [
      { label: 'المسافة إلى المنامة', value: distance },
      { label: 'الاستقبال', value: 'صالة الوصول بلوحة باسمك' },
      { label: 'موعد الحجز', value: notice },
      { label: 'السعر', value: 'حسب السيارة وعدد الركاب' },
    ],
    sections: [
      { heading: 'لقاء السائق', text: 'أرسل رقم الرحلة واسمك كما تريده على اللوحة. يتابع السائق الرحلة وينتظرك في صالة الوصول ويساعدك في الحقائب.' },
      { heading: 'هل الطريق البري مناسب لك؟', text: isLong ? 'رحلة جوية إلى البحرين أو الدمام أسرع لمعظم المسافرين، ويمكننا استقبالك هناك. وتناسب السيارة المجموعات والعائلات ومن معه أمتعة كثيرة، مع مبيت في الطريق عند الحاجة.' : 'السيارة مناسبة للعائلات والمجموعات ومن لا يجد رحلة مناسبة إلى البحرين. نتوقف للوقود والطعام والصلاة متى طلبت.', link: { href: '/ar/dammam-airport-to-bahrain-taxi', label: 'من مطار الدمام إلى البحرين' } },
      { heading: 'أين نوصلك في البحرين؟', text: 'إلى أي فندق أو منزل أو مكتب، أو إلى صالة المغادرة في مطار البحرين الدولي.', link: { href: '/ar/bahrain-hotel-transfer', label: 'فنادق البحرين' } },
    ],
    faqs: [
      faq(`كم المسافة من ${a.name} إلى البحرين؟`, `${distance} بالطريق إلى وسط المنامة، دون حساب وقت الحدود والاستراحات.`),
      priceFaq(`من ${a.name} إلى البحرين`, true),
      bahrainDocsFaq,
    ],
    related: {
      heading: 'مطارات أخرى إلى البحرين',
      links: [{ href: `/ar/${a.out}`, label: `من البحرين إلى ${a.name}` }, ...others.map((o) => ({ href: `/ar/${o.in}`, label: `من ${o.name}` })), { href: '/ar/saudi-to-bahrain-taxi', label: 'كل المدن إلى البحرين' }],
    },
  });
}

/* ---------- Riyadh Airport, Jeddah port, Khobar, train station and Makkah ---------- */

transfer('bahrain-to-riyadh-airport-taxi', 'تاكسي من البحرين إلى مطار الرياض (RUH)', 'سيارة خاصة من البحرين إلى مطار الملك خالد الدولي بالرياض، نحو 480 كم في سيارة واحدة. سعر ثابت يشمل رسوم الجسر.', {
  breadcrumbs: [{ label: 'مطارات السعودية', href: '/ar/saudi-arabia-airports' }, { label: 'مطار الرياض' }],
  title: 'من البحرين إلى مطار الرياض بالتاكسي',
  intro: 'نأخذك من منزلك أو فندقك أو مطار البحرين إلى صالة المغادرة في مطار الملك خالد الدولي، دون تغيير السيارة.',
  defaultDropoff: 'مطار الملك خالد الدولي بالرياض',
  facts: [{ label: 'المطار', value: 'الملك خالد الدولي (RUH)' }, { label: 'المسافة', value: 'نحو 480 كم' }, { label: 'وقت القيادة', value: 'من 5 إلى 5.5 ساعات، بالإضافة إلى الحدود' }, { label: 'موعد الحجز', value: 'قبل يوم على الأقل' }],
  sections: [
    { heading: 'متى تنطلق؟', text: 'أرسل رقم الرحلة والصالة. نحسب الموعد من وقت الإقلاع ونضيف وقتاً للحدود واستراحة في الطريق وإجراءات السفر في المطار.' },
    { heading: 'الطريق', text: 'نعبر جسر الملك فهد ثم نسلك الطريق السريع من المنطقة الشرقية إلى الرياض. نتوقف للوقود والطعام والصلاة متى طلبت.', link: causewayLink },
    { heading: 'وجهتك داخل مدينة الرياض؟', text: 'لدينا صفحة خاصة للرحلات إلى فنادق الرياض ومكاتبها ومنازلها.', link: { href: '/ar/manama-to-riyadh-taxi', label: 'تاكسي من البحرين إلى الرياض' } },
  ],
  faqs: [faq('كم تستغرق الرحلة من البحرين إلى مطار الرياض؟', 'نحو 480 كم، أي من 5 إلى 5.5 ساعات قيادة. تضيف الجوازات والجمارك عادة 30 دقيقة أو أكثر، وتطول في نهاية الأسبوع.'), priceFaq('من البحرين إلى مطار الرياض', true), saudiVisaFaq],
  related: { heading: 'رحلات ذات صلة', links: [{ href: '/ar/riyadh-airport-to-bahrain-taxi', label: 'من مطار الرياض إلى البحرين' }, { href: '/ar/bahrain-to-dammam-airport-taxi', label: 'من البحرين إلى مطار الدمام' }, { href: '/ar/bahrain-to-qassim-airport-taxi', label: 'من البحرين إلى مطار القصيم' }, { href: '/ar/blog/bahrain-to-riyadh-flight-vs-taxi', label: 'الرياض: بالطائرة أم بالسيارة؟' }, { href: '/ar/saudi-arabia-airports', label: 'كل مطارات السعودية' }] },
});

transfer('riyadh-airport-to-bahrain-taxi', 'تاكسي من مطار الرياض (RUH) إلى البحرين', 'سيارة خاصة من مطار الملك خالد الدولي بالرياض إلى البحرين. استقبال بلوحة باسمك ومتابعة الرحلة، نحو 480 كم ورسوم الجسر مشمولة.', {
  breadcrumbs: [{ label: 'من السعودية إلى البحرين', href: '/ar/saudi-to-bahrain-taxi' }, { label: 'مطار الرياض' }],
  title: 'من مطار الرياض إلى البحرين بالتاكسي',
  intro: 'انزل في مطار الملك خالد الدولي وانطلق مباشرة إلى البحرين. يستقبلك السائق في صالة الوصول ويوصلك إلى فندقك أو منزلك أو مطار البحرين في السيارة نفسها.',
  defaultPickup: 'مطار الملك خالد الدولي بالرياض',
  facts: [{ label: 'المطار', value: 'الملك خالد الدولي (RUH)' }, { label: 'المسافة إلى المنامة', value: 'نحو 480 كم' }, { label: 'وقت القيادة', value: 'من 5 إلى 5.5 ساعات، بالإضافة إلى الحدود' }, { label: 'موعد الحجز', value: 'قبل يوم على الأقل' }],
  sections: [
    { heading: 'لقاء السائق في المطار', text: 'أرسل رقم الرحلة والصالة. يتابع السائق الرحلة وينتظر في صالة الوصول ومعه لوحة باسمك ويساعدك في الحقائب. إذا تأخرت الرحلة تأخر الموعد معها.' },
    { heading: 'الطريق إلى البحرين', text: 'يمتد الطريق السريع من الرياض إلى المنطقة الشرقية ثم جسر الملك فهد. نتوقف للوقود والطعام والصلاة متى طلبت. وإذا وصلت متأخراً يمكنك المبيت في الرياض والانطلاق صباحاً.', link: { href: '/ar/riyadh-to-bahrain-taxi', label: 'تنطلق من مدينة الرياض؟' } },
    { heading: 'بالسيارة أم برحلة أخرى؟', text: 'رحلة جوية مكملة أسرع لمسافر واحد إذا كان الانتظار قصيراً. والسيارة أسهل للعائلات والمجموعات ومن معه حقائب كثيرة أو لا يجد رحلة في اليوم نفسه.' },
  ],
  faqs: [faq('كم تستغرق الرحلة من مطار الرياض إلى البحرين؟', 'نحو 480 كم، أي من 5 إلى 5.5 ساعات قيادة. تضيف الجوازات والجمارك عادة 30 دقيقة أو أكثر، وتطول في نهاية الأسبوع.'), priceFaq('من مطار الرياض إلى البحرين', true), faq('ما المستندات المطلوبة؟', 'ستدخل السعودية أولاً ثم البحرين، لذلك تحتاج إلى استيفاء شروط الدخول في البلدين. تأكد من التأشيرتين لجنسيتك قبل الحجز.')],
  related: { heading: 'رحلات ذات صلة', links: [{ href: '/ar/bahrain-to-riyadh-airport-taxi', label: 'من البحرين إلى مطار الرياض' }, { href: '/ar/dammam-airport-to-bahrain-taxi', label: 'من مطار الدمام إلى البحرين' }, { href: '/ar/qassim-airport-to-bahrain-taxi', label: 'من مطار القصيم إلى البحرين' }, { href: '/ar/saudi-to-bahrain-taxi', label: 'كل المدن والمطارات السعودية' }] },
});

const portAdvice = 'الطيران إلى جدة أسرع لمعظم المسافرين. وتناسب السيارة المجموعات ومن معه أمتعة كثيرة، مثل ركاب السفن. القيادة وحدها من 13 إلى 14 ساعة، لذلك ننصح بالمبيت في الطريق.';
transfer('bahrain-to-jeddah-port-taxi', 'تاكسي من البحرين إلى ميناء جدة الإسلامي', 'رحلة خاصة من البحرين إلى ميناء جدة الإسلامي، نحو 1,415 كم، للمجموعات وأصحاب الأمتعة الكثيرة. سعر متفق عليه وحجز مسبق.', {
  breadcrumbs: [{ label: 'مطارات السعودية', href: '/ar/saudi-arabia-airports' }, { label: 'ميناء جدة الإسلامي' }],
  title: 'من البحرين إلى ميناء جدة الإسلامي',
  intro: 'سيارة خاصة للمجموعات والعائلات من أي عنوان في البحرين إلى ميناء جدة، مع استراحات ومبيت في الطريق عند الحاجة.',
  defaultDropoff: 'ميناء جدة الإسلامي',
  facts: [{ label: 'المسافة', value: 'نحو 1,415 كم' }, { label: 'وقت القيادة', value: 'من 13 إلى 14 ساعة، بالإضافة إلى الحدود' }, { label: 'موعد الحجز', value: 'قبل 72 ساعة على الأقل' }, { label: 'السعر', value: 'حسب السيارة وعدد الركاب' }],
  sections: [{ heading: 'بالسيارة أم بالطائرة؟', text: portAdvice, link: { href: '/ar/bahrain-to-jeddah-airport-taxi', label: 'من البحرين إلى مطار جدة' } }, { heading: 'موعد السفينة', text: 'أرسل اسم السفينة وموعد الحضور المطلوب ورقم البوابة إن وجد. نترك وقتاً إضافياً للحدود والطريق.' }, { heading: 'تسافر للعمرة؟', text: 'يمكن أن تشمل الرحلة التوقف في الميقات ثم مكة المكرمة.', link: { href: '/ar/bahrain-to-makkah-umrah-taxi', label: 'من البحرين إلى مكة المكرمة' } }],
  faqs: [faq('كم المسافة من البحرين إلى ميناء جدة؟', 'نحو 1,415 كم بالطريق، أي من 13 إلى 14 ساعة قيادة دون حساب الحدود والاستراحات.'), priceFaq('من البحرين إلى ميناء جدة', true), saudiVisaFaq],
  related: { heading: 'رحلات ذات صلة', links: [{ href: '/ar/jeddah-port-to-bahrain-taxi', label: 'من ميناء جدة إلى البحرين' }, { href: '/ar/saudi-city-transfer/jeddah', label: 'من البحرين إلى جدة' }, { href: '/ar/bahrain-to-makkah-umrah-taxi', label: 'من البحرين إلى مكة المكرمة' }, { href: '/ar/saudi-arabia-airports', label: 'كل مطارات السعودية' }] },
});
transfer('jeddah-port-to-bahrain-taxi', 'تاكسي من ميناء جدة الإسلامي إلى البحرين', 'رحلة خاصة من ميناء جدة الإسلامي إلى المنامة أو مطار البحرين، نحو 1,415 كم، للمجموعات وأصحاب الأمتعة الكثيرة. حجز مسبق وسعر متفق عليه.', {
  breadcrumbs: [{ label: 'من السعودية إلى البحرين', href: '/ar/saudi-to-bahrain-taxi' }, { label: 'ميناء جدة الإسلامي' }],
  title: 'من ميناء جدة الإسلامي إلى البحرين',
  intro: 'نستقبلك عند وصول السفينة ونوصلك إلى أي عنوان في البحرين في السيارة نفسها، مع استراحات ومبيت عند الحاجة.',
  defaultPickup: 'ميناء جدة الإسلامي',
  facts: [{ label: 'المسافة إلى المنامة', value: 'نحو 1,415 كم' }, { label: 'وقت القيادة', value: 'من 13 إلى 14 ساعة، بالإضافة إلى الحدود' }, { label: 'موعد الحجز', value: 'قبل 72 ساعة على الأقل' }, { label: 'السعر', value: 'حسب السيارة وعدد الركاب' }],
  sections: [{ heading: 'لقاء السائق', text: 'أرسل اسم السفينة وموعد الوصول ورقم جوال يعمل في السعودية. يقابلك السائق عند بوابة خروج الركاب، ونعدل الموعد إذا تأخرت السفينة.' }, { heading: 'بالسيارة أم بالطائرة؟', text: portAdvice, link: { href: '/ar/jeddah-airport-to-bahrain-taxi', label: 'من مطار جدة إلى البحرين' } }, { heading: 'الأمتعة الكثيرة', text: 'أخبرنا بعدد الحقائب وحجمها قبل الحجز. قد تحتاج المجموعات إلى سيارتين، ونوضح لك ذلك مع السعر.' }],
  faqs: [faq('كم المسافة من ميناء جدة إلى البحرين؟', 'نحو 1,415 كم بالطريق، أي من 13 إلى 14 ساعة قيادة دون حساب الحدود والاستراحات.'), priceFaq('من ميناء جدة إلى البحرين', true), bahrainDocsFaq],
  related: { heading: 'رحلات ذات صلة', links: [{ href: '/ar/bahrain-to-jeddah-port-taxi', label: 'من البحرين إلى ميناء جدة' }, { href: '/ar/saudi-to-bahrain-taxi/jeddah', label: 'من جدة إلى البحرين' }, { href: '/ar/makkah-to-bahrain-taxi', label: 'من مكة المكرمة إلى البحرين' }, { href: '/ar/saudi-to-bahrain-taxi', label: 'كل المدن إلى البحرين' }] },
});

transfer('khobar-to-bahrain-taxi', 'تاكسي من الخبر إلى البحرين', 'سيارة خاصة من الخبر إلى المنامة أو مطار البحرين أو أي عنوان في البحرين. نحو 50 كم في سيارة واحدة بسعر ثابت يشمل رسوم الجسر.', {
  breadcrumbs: [{ label: 'من السعودية إلى البحرين', href: '/ar/saudi-to-bahrain-taxi' }, { label: 'الخبر' }],
  title: 'من الخبر إلى البحرين بالتاكسي',
  intro: 'نستقبلك من منزلك أو فندقك أو مكتبك في الخبر ونعبر بك جسر الملك فهد إلى أي عنوان في البحرين، دون تغيير السيارة.',
  defaultPickup: 'الخبر',
  facts: [{ label: 'المسافة إلى المنامة', value: 'نحو 50 كم' }, { label: 'وقت القيادة', value: 'أقل من ساعة، بالإضافة إلى الحدود' }, { label: 'رسوم الجسر', value: 'مشمولة في السعر' }, { label: 'الخدمة', value: 'على مدار 24 ساعة' }],
  sections: [
    { heading: 'من أين نستقبلك؟', text: 'من أي عنوان في الخبر: المنازل والفنادق والمكاتب والمستشفيات والمجمعات التجارية. أرسل الموقع على واتساب ونؤكد لك السائق ورقم السيارة.', link: { href: '/ar/khobar-hotel-transfer', label: 'فنادق الخبر' } },
    { heading: 'اللحاق برحلة من مطار البحرين', text: 'أرسل رقم الرحلة ونحسب الموعد من وقت الإقلاع. تطول الحدود مساء الخميس والجمعة وفي العطلات، فنقترح موعداً أبكر في هذه الأيام.', link: airportLink },
    { heading: 'الذهاب والعودة في اليوم نفسه', text: 'إذا كانت لديك زيارة قصيرة أو اجتماع في البحرين فاطلب سعر الذهاب والعودة مع الانتظار، ويعيدك السائق نفسه.', link: { href: '/ar/bahrain-to-khobar-taxi', label: 'تاكسي من البحرين إلى الخبر' } },
  ],
  faqs: [faq('كم تستغرق الرحلة من الخبر إلى البحرين؟', 'المسافة نحو 50 كم وتستغرق القيادة أقل من ساعة. تضيف الجوازات والجمارك عادة 30 دقيقة أو أكثر، وقد تصل إلى 4 ساعات في ذروة العطلات.'), priceFaq('من الخبر إلى البحرين', true), changeCarFaq, bahrainDocsFaq],
  related: { heading: 'رحلات ذات صلة', links: [{ href: '/ar/bahrain-to-khobar-taxi', label: 'من البحرين إلى الخبر' }, { href: '/ar/dammam-to-bahrain-taxi', label: 'من الدمام إلى البحرين' }, { href: '/ar/dammam-airport-to-bahrain-taxi', label: 'من مطار الدمام إلى البحرين' }, { href: '/ar/saudi-to-bahrain-taxi/dhahran', label: 'من الظهران إلى البحرين' }, { href: '/ar/saudi-golden-triangle-transfer', label: 'وجهات الدمام والخبر والظهران' }, { href: '/ar/saudi-to-bahrain-taxi', label: 'كل المدن إلى البحرين' }] },
});

transfer('dammam-train-station-to-bahrain-taxi', 'تاكسي من محطة قطار الدمام إلى البحرين', 'سيارة خاصة بين محطة قطار الدمام ومدن البحرين أو مطارها في الاتجاهين. نستقبل ركاب قطارات الرياض والهفوف بسعر ثابت.', {
  breadcrumbs: [{ label: 'من السعودية إلى البحرين', href: '/ar/saudi-to-bahrain-taxi' }, { label: 'محطة قطار الدمام' }],
  title: 'من محطة قطار الدمام إلى البحرين',
  intro: 'انزل من القطار القادم من الرياض أو الهفوف أو بقيق واركب سيارة خاصة إلى البحرين. وننقلك أيضاً من البحرين إلى المحطة قبل موعد قطارك.',
  defaultPickup: 'محطة قطار الدمام',
  facts: [{ label: 'المحطة', value: 'حي عبدالله فؤاد، الدمام' }, { label: 'المسافة إلى المنامة', value: 'نحو 70 كم' }, { label: 'وقت القيادة', value: 'نحو ساعة، بالإضافة إلى الحدود' }, { label: 'محطات الخط', value: 'الدمام، بقيق، الهفوف، الرياض' }],
  sections: [
    { heading: 'عند الوصول بالقطار', text: 'أرسل موعد القطار واسمك كما تريده على اللوحة. ينتظرك السائق عند مخرج المحطة ويساعدك في الحقائب. إذا تأخر القطار فراسلنا ونعدل الموعد.' },
    { heading: 'من البحرين إلى المحطة', text: 'نستقبلك من مطار البحرين أو أي فندق أو منزل. اترك ثلاث ساعات على الأقل بين موعد السيارة وموعد القطار في الأيام العادية، وأكثر في نهاية الأسبوع والعطلات، لأن زحام الجسر يصعب توقعه.', link: causewayLink },
    { heading: 'من البحرين إلى الرياض بالسيارة والقطار', text: 'يستغرق القطار بين الدمام والرياض أكثر من أربع ساعات بقليل. وهو خيار جيد إذا كنت لا تريد الرحلة البرية كاملة. احجز التذكرة أولاً من الخطوط الحديدية السعودية ثم أرسل لنا الموعد.', link: { href: '/ar/manama-to-riyadh-taxi', label: 'تفضل السيارة حتى الرياض؟' } },
  ],
  faqs: [faq('هل يوجد قطار من البحرين إلى السعودية؟', 'لا. أقرب محطة ركاب هي الدمام، على بعد نحو 70 كم من المنامة عبر جسر الملك فهد.'), faq('هل تأخذونني من المحطة إلى مطار البحرين مباشرة؟', 'نعم. أرسل موعد القطار ورقم الرحلة معاً، ونخبرك قبل الحجز هل الوقت كافٍ.'), faq('هل تبيعون تذاكر القطار؟', 'لا. التذاكر من الخطوط الحديدية السعودية (سار)، ونحن نوفر السيارة في الطرفين.')],
  related: { heading: 'رحلات ذات صلة', links: [{ href: '/ar/dammam-to-bahrain-taxi', label: 'من الدمام إلى البحرين' }, { href: '/ar/dammam-airport-to-bahrain-taxi', label: 'من مطار الدمام إلى البحرين' }, { href: '/ar/saudi-city-transfer/al-ahsa', label: 'من البحرين إلى الأحساء' }, { href: '/ar/dammam-hotel-transfer', label: 'فنادق الدمام' }, { href: '/ar/saudi-to-bahrain-taxi', label: 'كل المدن إلى البحرين' }] },
});

const permitFaq = faq('هل ترتبون تصريح العمرة؟', 'لا. يصدر المعتمر التصريح بنفسه عبر القنوات السعودية الرسمية قبل السفر، ونحن نوفر السيارة والسائق.');
transfer('bahrain-to-makkah-umrah-taxi', 'تاكسي من البحرين إلى مكة المكرمة للعمرة', 'رحلة عمرة من البحرين إلى مكة المكرمة بسيارة خاصة مع التوقف في الميقات، أو استقبال من مطار جدة إلى مكة. سعر متفق عليه قبل السفر.', {
  breadcrumbs: [{ label: 'المدن السعودية', href: '/ar/saudi-city-transfer' }, { label: 'مكة المكرمة' }],
  title: 'من البحرين إلى مكة المكرمة للعمرة',
  intro: 'سيارة خاصة للعائلات والمجموعات من باب المنزل إلى مكة المكرمة، أو توصيل إلى المطار في البحرين واستقبال في جدة إذا فضلت الطيران.',
  defaultDropoff: 'مكة المكرمة',
  facts: [{ label: 'المسافة من المنامة', value: 'نحو 1,335 كم' }, { label: 'من مطار جدة إلى مكة', value: 'نحو 90 كم' }, { label: 'موعد الحجز', value: 'قبل 72 ساعة على الأقل' }, { label: 'التوقف في الميقات', value: 'نعم، ضمن خطة الرحلة' }],
  sections: [
    { heading: 'الطيران إلى جدة ثم السيارة', text: 'هذا هو الخيار الأسرع لمعظم المعتمرين. نوصلك إلى مطار البحرين، ثم يستقبلك السائق في جدة ويأخذك إلى فندقك في مكة. من يسافر جواً يحرم قبل محاذاة الميقات، فجهز ملابس الإحرام معك.', link: airportLink },
    { heading: 'الطريق البري كاملاً', text: 'يناسب العائلات والمجموعات ومن معه كبار سن أو حقائب كثيرة. يمر الطريق بالرياض ثم الطائف، ونتوقف في الميقات للإحرام، ونخطط معك للاستراحات والمبيت.', link: { href: '/ar/saudi-city-transfer/taif', label: 'الطائف: محطة مبيت مناسبة' } },
    { heading: 'مكة والمدينة في رحلة واحدة', text: 'أخبرنا بعدد الليالي في مكة والمدينة ونعطيك سعراً واحداً للرحلة كاملة، ومنها العودة إلى البحرين.', link: { href: '/ar/saudi-city-transfer/madinah', label: 'من البحرين إلى المدينة المنورة' } },
  ],
  faqs: [faq('كم المسافة من البحرين إلى مكة المكرمة؟', 'نحو 1,335 كم بالطريق من وسط المنامة. ننصح بالمبيت في الطريق، خاصة مع الأطفال وكبار السن.'), priceFaq('من البحرين إلى مكة المكرمة', true), permitFaq, saudiVisaFaq],
  related: { heading: 'رحلات ذات صلة', links: [{ href: '/ar/makkah-to-bahrain-taxi', label: 'من مكة المكرمة إلى البحرين' }, { href: '/ar/bahrain-to-jeddah-airport-taxi', label: 'من البحرين إلى مطار جدة' }, { href: '/ar/bahrain-to-medina-airport-taxi', label: 'من البحرين إلى مطار المدينة' }, { href: '/ar/saudi-city-transfer', label: 'كل المدن السعودية' }] },
});
transfer('makkah-to-bahrain-taxi', 'تاكسي من مكة المكرمة إلى البحرين', 'العودة من العمرة إلى البحرين بسيارة خاصة من باب الفندق في مكة المكرمة، نحو 1,335 كم، أو توصيل إلى مطار جدة. سعر متفق عليه.', {
  breadcrumbs: [{ label: 'من السعودية إلى البحرين', href: '/ar/saudi-to-bahrain-taxi' }, { label: 'مكة المكرمة' }],
  title: 'من مكة المكرمة إلى البحرين',
  intro: 'نستقبلك من فندقك في مكة بعد العمرة ونوصلك إلى باب منزلك في البحرين، أو إلى مطار جدة إذا كنت ستعود جواً.',
  defaultPickup: 'مكة المكرمة',
  facts: [{ label: 'المسافة إلى المنامة', value: 'نحو 1,335 كم' }, { label: 'من مكة إلى مطار جدة', value: 'نحو 90 كم' }, { label: 'موعد الحجز', value: 'قبل 72 ساعة على الأقل' }, { label: 'السعر', value: 'حسب السيارة وعدد الركاب' }],
  sections: [
    { heading: 'الاستقبال من الفندق', text: 'أرسل اسم الفندق وموعد المغادرة وعدد الحقائب وماء زمزم. قد تغلق بعض الشوارع القريبة من الحرم وقت الصلاة، لذلك نتفق معك على نقطة لقاء واضحة.' },
    { heading: 'العودة بالسيارة أم بالطائرة؟', text: 'الطيران من جدة أسرع لشخص أو شخصين. والسيارة أسهل للعائلات والمجموعات والأمتعة الكثيرة، مع استراحات ومبيت في الطائف أو الرياض.', link: { href: '/ar/jeddah-airport-to-bahrain-taxi', label: 'من مطار جدة إلى البحرين' } },
    { heading: 'التوقف في المدينة المنورة', text: 'إذا أردت زيارة المدينة قبل العودة فأخبرنا بعدد الليالي ونضيفها إلى الرحلة.', link: { href: '/ar/saudi-to-bahrain-taxi/madinah', label: 'من المدينة المنورة إلى البحرين' } },
  ],
  faqs: [faq('كم المسافة من مكة المكرمة إلى البحرين؟', 'نحو 1,335 كم بالطريق إلى وسط المنامة. نقسم الرحلة عادة بمبيت أو استراحات طويلة.'), priceFaq('من مكة المكرمة إلى البحرين', true), bahrainDocsFaq],
  related: { heading: 'رحلات ذات صلة', links: [{ href: '/ar/bahrain-to-makkah-umrah-taxi', label: 'من البحرين إلى مكة المكرمة' }, { href: '/ar/saudi-to-bahrain-taxi/jeddah', label: 'من جدة إلى البحرين' }, { href: '/ar/saudi-to-bahrain-taxi/taif', label: 'من الطائف إلى البحرين' }, { href: '/ar/saudi-to-bahrain-taxi', label: 'كل المدن إلى البحرين' }] },
});

/* ---------- Dammam Airport to Saudi cities ---------- */

for (const t of dammamAirportTrips) {
  const name = t.name.ar;
  const isLong = t.km > LONG_DISTANCE_KM;
  const distance = `نحو ${num(t.km)} كم`;
  const time = tripTime(t.minutes, 'ar');
  const price = t.sar && `${num(t.sar)} ${t.sar >= 1000 ? 'ريال' : 'ريالاً'}`;
  transfer(`${dammamAirportPath}/${t.slug}`, price ? `تاكسي من مطار الدمام إلى ${name} | من ${price}` : `تاكسي من مطار الدمام إلى ${name} (DMM)`, `سيارة خاصة من مطار الدمام (DMM) إلى ${name}${price ? ` من ${price} للسيارة` : ''}. ${distance}، ${time}. يستقبلك السائق في صالة الوصول، ${price ? 'احجز عبر واتساب' : 'واحصل على سعر واحد ثابت عبر واتساب'}.`, {
    breadcrumbs: [{ label: 'تاكسي مطار الدمام', href: `/ar/${dammamAirportPath}` }, { label: name }],
    title: `من مطار الدمام إلى ${name} بالتاكسي`,
    intro: `سيارة خاصة من مطار الملك فهد الدولي (DMM) إلى أي عنوان في ${name}${price ? `، من ${price} ذهاب فقط للسيارة كاملة` : ''}. يستقبلك السائق في صالة الوصول ويتابع رحلتك إذا تأخرت.`,
    defaultPickup: 'مطار الدمام (DMM)',
    defaultDropoff: name,
    crossBorder: false,
    facts: [
      ...(price ? [{ label: 'السعر، ذهاب فقط', value: `من ${price} للسيارة` }] : []),
      { label: 'المسافة من المطار', value: distance },
      { label: 'وقت القيادة', value: time },
      t.airport ? { label: 'مطار المدينة', value: t.airport.code } : { label: 'المنطقة', value: ar(t.region) },
      { label: 'موعد الحجز', value: isLong ? 'قبل 48 إلى 72 ساعة' : 'قبل يوم على الأقل' },
    ],
    sections: [
      { heading: `الطريق إلى ${name}`, text: t.road.ar },
      { heading: `عن ${name}`, text: t.about.ar },
      ...(t.airport ? [{ heading: `من مطار الدمام إلى ${t.airport.name.ar}`, text: `نوصلك أيضاً إلى ${t.airport.name.ar} (${t.airport.code})، على بعد نحو ${num(t.airport.km)} كم من مطار الدمام بالطريق. إذا كانت لديك رحلة أخرى فأرسل رقمي الرحلتين لنتأكد من أن الوقت كافٍ.` }] : []),
      isLong
        ? { heading: 'بالسيارة أم بالطائرة؟', text: 'لشخص أو شخصين، تكون الرحلة الداخلية من الدمام أسرع عادة. وتناسب السيارة العائلات والمجموعات ومن لديه أمتعة كثيرة أو أكثر من محطة. نتفق معك على الاستراحات والمبيت قبل الحجز.' }
        : { heading: 'العودة إلى المطار', text: `نستقبلك أيضاً من ${name} لرحلة العودة. أرسل رقم الرحلة ونقترح موعداً يراعي الزحام وإجراءات السفر.` },
    ],
    faqs: [
      faq(`كم تبعد ${name} عن مطار الدمام؟`, `${distance} بالطريق من صالة المطار، وتستغرق القيادة ${time}${isLong ? ' دون احتساب الاستراحات' : ' في الحركة العادية'}.`),
      priceFaq(`من مطار الدمام إلى ${name}`, false, price),
      faq('أين أقابل السائق؟', 'في صالة الوصول بمطار الملك فهد الدولي ومعه لوحة باسمك. الانتظار مجاني لمدة 45 دقيقة من هبوط الطائرة.'),
    ],
    related: {
      heading: 'رحلات أخرى من مطار الدمام',
      links: [
        ...nearbyTrips(t).map((n) => ({ href: `/ar/${dammamAirportPath}/${n.slug}`, label: `من مطار الدمام إلى ${n.name.ar}` })),
        { href: '/ar/dammam-airport-to-bahrain-taxi', label: 'من مطار الدمام إلى البحرين' },
        { href: `/ar/${dammamAirportPath}`, label: 'كل المدن من مطار الدمام' },
      ],
    },
  });
}

const fromDammamAirport = (list: DammamAirportTrip[]) =>
  list.map((t) => ({ href: `/ar/${dammamAirportPath}/${t.slug}`, name: `من مطار الدمام إلى ${t.name.ar}`, detail: `${t.sar ? `من ${num(t.sar)} ${t.sar >= 1000 ? 'ريال' : 'ريالاً'}، ` : ''}نحو ${num(t.km)} كم، ${tripTime(t.minutes, 'ar')}` }));
directory(dammamAirportPath, 'تاكسي مطار الدمام (DMM) إلى مدن السعودية والبحرين', 'سيارة خاصة من مطار الدمام (DMM) إلى الخبر والجبيل والأحساء والرياض والبحرين وبقية مدن السعودية. اعرف المسافة ووقت القيادة واحجز عبر واتساب.', {
  title: 'تاكسي من مطار الدمام إلى جميع مدن السعودية',
  intro: 'يستقبلك السائق في صالة الوصول بمطار الملك فهد الدولي (DMM) ويوصلك إلى باب وجهتك. الأسعار للسيارة كاملة، ذهاب فقط. اختر المدينة لترى الطريق ووقت القيادة.',
  note: 'هذه أسعار تبدأ منها الرحلة وتعتمد على السيارة وعدد الركاب والعطلات الرسمية. المسافات بالطريق من صالة المطار وتقريبية. مدينتك غير موجودة؟ راسلنا على واتساب.',
  groups: [
    { heading: 'المنطقة الشرقية', items: fromDammamAirport(dammamAirportTrips.filter((t) => t.region === 'Eastern Province')) },
    { heading: 'البحرين', items: [
      { href: '/ar/dammam-airport-to-bahrain-taxi', name: 'من مطار الدمام إلى البحرين', detail: `من ${getFare('dammam-airport')} ديناراً (${getFare('dammam-airport')! * 10} ريالاً) للسيارة، عبر جسر الملك فهد` },
      { href: '/ar/bahrain-to-dammam-airport-taxi', name: 'من البحرين إلى مطار الدمام', detail: `من ${getFare('dammam-airport')} ديناراً (${getFare('dammam-airport')! * 10} ريالاً) للسيارة` },
    ] },
    { heading: 'الرياض والقصيم', items: fromDammamAirport(dammamAirportTrips.filter((t) => /Riyadh|Qassim/.test(t.region))) },
    { heading: 'رحلات طويلة', items: fromDammamAirport(dammamAirportTrips.filter((t) => t.region !== 'Eastern Province' && !/Riyadh|Qassim/.test(t.region))) },
  ],
});

/* ---------- Gulf cities ---------- */

const gulf = [
  { slug: 'doha', name: 'الدوحة', airport: 'مطار حمد الدولي (DOH)', country: 'قطر', back: true, hub: true },
  { slug: 'dubai', name: 'دبي', airport: 'مطار دبي الدولي (DXB)', country: 'الإمارات', back: true, hub: true },
  { slug: 'abu-dhabi', name: 'أبوظبي', airport: 'مطار زايد الدولي (AUH)', country: 'الإمارات', back: true, hub: true },
  { slug: 'kuwait', name: 'الكويت', airport: 'مطار الكويت الدولي (KWI)', country: 'الكويت', back: true, hub: false },
];

/** Gulf cities we also drive to. Prices come from lib/fares. */
const gulfByRoad: Record<string, { fareId: string; km: number; time: string; border: string; route: string; back: string; areas: string; stop: Link }> = {
  kuwait: {
    fareId: 'kuwait', km: 480, time: 'نحو 5 إلى 5.5 ساعات', border: 'الخفجي والنويصيب',
    route: 'تعبر السيارة جسر الملك فهد، ثم تمر بالدمام والجبيل وتتجه شمالاً على طريق الخليج إلى منفذ الخفجي. ومن هناك إلى مدينة الكويت أكثر من ساعة بقليل.',
    back: 'تغادر السيارة الكويت من منفذ النويصيب، وتتجه جنوباً على طريق الخليج مروراً بالجبيل والدمام، ثم تدخل البحرين عبر جسر الملك فهد.',
    areas: 'مدينة الكويت والسالمية وحولي والفروانية والفحيحيل وأي عنوان آخر في الكويت',
    stop: { href: '/ar/saudi-city-transfer/khafji', label: 'من البحرين إلى الخفجي' },
  },
  doha: {
    fareId: 'qatar', km: 370, time: 'نحو 4 إلى 4.5 ساعات', border: 'سلوى وأبو سمرة',
    route: 'تعبر السيارة جسر الملك فهد، ثم تمر بالأحساء وتكمل إلى منفذ سلوى. ومن أبو سمرة في الجانب القطري إلى الدوحة نحو ساعة.',
    back: 'تغادر السيارة قطر من منفذ أبو سمرة، وتعبر شرق السعودية مروراً بالأحساء، ثم تدخل البحرين عبر جسر الملك فهد.',
    areas: 'الخليج الغربي واللؤلؤة ولوسيل والسد وأي عنوان آخر في قطر',
    stop: { href: '/ar/saudi-city-transfer/al-ahsa', label: 'من البحرين إلى الأحساء' },
  },
};

for (const c of gulf) {
  const r = gulfByRoad[c.slug];
  if (!r) continue;
  const fare = getFare(r.fareId)!;
  const other = gulf.find((g) => g !== c && gulfByRoad[g.slug])!;
  const crumbs = [{ label: 'مدن الخليج', href: '/ar/gcc-city-transfer' }];
  for (const out of [true, false]) {
    const trip = out ? `من البحرين إلى ${c.name}` : `من ${c.name} إلى البحرين`;
    const target = out ? c.country : 'البحرين';
    transfer(
      out ? `bahrain-to-${c.slug}-taxi` : `${c.slug}-to-bahrain-taxi`,
      out ? `تاكسي ${trip} براً | من ${fare} ديناراً` : `تاكسي ${trip} براً | من ${fare} ديناراً`,
      out
        ? `سيارة خاصة ${trip} بالطريق البري من ${fare} ديناراً للسيارة، ذهاب فقط. نحو ${r.km} كم عبر السعودية، على مدار الساعة. احجز عبر واتساب.`
        : `سيارة خاصة ${trip} بالطريق البري من ${fare} ديناراً للسيارة، ذهاب فقط. نحو ${r.km} كم عبر السعودية، من عنوانك إلى المنامة أو مطار البحرين. احجز عبر واتساب.`,
      {
        breadcrumbs: [...crumbs, { label: trip }],
        title: `تاكسي ${trip} بالطريق البري`,
        intro: out
          ? `يبدأ سعر السيارة الخاصة ${trip} من ${fare} ديناراً للسيارة كاملة، ذهاب فقط. نستقبلك من فندقك أو منزلك أو مطار البحرين ونوصلك إلى عنوانك في ${c.country}.`
          : `سيارة خاصة من عنوانك في ${c.country} إلى المنامة أو أي فندق في البحرين أو مطار البحرين. يبدأ السعر من ${fare} ديناراً للسيارة كاملة، ذهاب فقط.`,
        ...(out ? { defaultDropoff: c.name } : { defaultPickup: c.name }),
        facts: [
          { label: 'السعر، ذهاب فقط', value: `من ${fare} ديناراً للسيارة` },
          { label: 'المسافة', value: `نحو ${r.km} كم` },
          { label: 'وقت القيادة', value: `${r.time}، بالإضافة إلى الحدود` },
          { label: 'موعد الحجز', value: 'قبل 24 إلى 48 ساعة' },
        ],
        sections: [
          { heading: 'الطريق', text: `يمر الطريق بين البحرين و${c.country} عبر السعودية. ${out ? r.route : r.back} ونتوقف للوقود أو الطعام أو الصلاة عندما تطلب.`, link: causewayLink },
          { heading: 'التأشيرات والمستندات', text: `تمر الرحلة بالسعودية، لذلك يجب أن يكون مسموحاً لك بدخول السعودية و${target}. يسافر مواطنو دول مجلس التعاون عادة بالهوية الوطنية. ويحتاج غيرهم غالباً إلى تأشيرة سعودية تسمح بالسفر براً، مع تأشيرة أو إقامة في ${target}. راجع الشروط الخاصة بجنسيتك قبل الحجز، فلا يمكن للسائق استخراج التأشيرة عند الحدود.` },
          { heading: out ? 'أين نوصلك؟' : 'من أين نستقبلك؟', text: `${out ? 'نوصلك إلى' : 'نستقبلك من'} ${r.areas}. أرسل العنوان وعدد الركاب والحقائب مع الحجز.` },
          { heading: 'بالسيارة أم بالطائرة؟', text: `الطائرة أسرع لشخص أو شخصين مع حقائب خفيفة. والسيارة أنسب للعائلات والمجموعات والأمتعة الكثيرة. وإذا فضلت الطيران، نرتب لك السيارة إلى المطار وسيارة تستقبلك عند الوصول، في مطار البحرين و${c.airport}.`, link: airportLink },
        ],
        faqs: [
          priceFaq(trip, false, fare),
          faq(`هل يمكن السفر ${trip} براً؟`, `نعم. يمر الطريق عبر السعودية ويبلغ نحو ${r.km} كم. تعبر جسر الملك فهد ثم منفذ ${r.border}، أو بالعكس في رحلة العودة.`),
          faq('كم تستغرق الرحلة؟', `${r.time} من القيادة. وتضيف الجوازات والجمارك في المنفذين وقتاً إضافياً، ويزداد الانتظار في نهاية الأسبوع والعطلات.`),
          faq('هل أحتاج إلى تأشيرة سعودية؟', 'يحتاج إليها معظم المسافرين من غير مواطني دول مجلس التعاون، حتى عند المرور فقط. راجع شروط جنسيتك في موقع التأشيرات السعودي الرسمي قبل الحجز.'),
        ],
        related: {
          heading: 'رحلات ذات صلة',
          links: [
            out ? { href: `/ar/${c.slug}-to-bahrain-taxi`, label: `من ${c.name} إلى البحرين (العودة)` } : { href: `/ar/bahrain-to-${c.slug}-taxi`, label: `من البحرين إلى ${c.name}` },
            out ? { href: `/ar/bahrain-to-${other.slug}-taxi`, label: `من البحرين إلى ${other.name}` } : { href: `/ar/${other.slug}-to-bahrain-taxi`, label: `من ${other.name} إلى البحرين` },
            r.stop,
            { href: '/ar/fare-calculator', label: 'كل الأسعار من البحرين' },
          ],
        },
      },
    );
  }
}

for (const c of gulf.filter((g) => !gulfByRoad[g.slug])) {
  const others = gulf.filter((g) => g !== c);
  const crumbs = [{ label: 'مدن الخليج', href: '/ar/gcc-city-transfer' }];
  const facts = [{ label: 'الدولة', value: c.country }, { label: 'المطار', value: c.airport }, { label: 'الرحلة', value: 'سيارة ثم طائرة ثم سيارة' }, { label: 'موعد الحجز', value: 'قبل يوم على الأقل' }];
  const noRoadFaq = faq(`هل يمكن السفر بالتاكسي مباشرة بين البحرين و${c.name}؟`, 'لا نعرض رحلة برية مباشرة. تسافر جواً، ونرتب لك السيارة إلى المطار في البداية والسيارة من المطار في النهاية.');
  const ticketFaq = faq('هل تحجزون تذاكر الطيران؟', 'لا. احجز التذكرة من شركة الطيران ثم أرسل لنا رقم الرحلة لنرتب السيارات حول موعدها.');
  transfer(`bahrain-to-${c.slug}-taxi`, `من البحرين إلى ${c.name}: توصيل واستقبال`, `توصيل إلى مطار البحرين لرحلتك إلى ${c.name}، واستقبال عند الوصول في ${c.airport}. نرتب السيارتين معاً في حجز واحد.`, {
    breadcrumbs: [...crumbs, { label: c.name }],
    title: `من البحرين إلى ${c.name}`,
    intro: `نوصلك إلى مطار البحرين في موعد رحلتك، ونرتب لك سيارة تستقبلك في ${c.airport}. حجز واحد للطرفين.`,
    defaultDropoff: 'مطار البحرين الدولي',
    crossBorder: false,
    facts,
    sections: [
      { heading: 'من بابك إلى مطار البحرين', text: 'نحدد موعد الانطلاق حسب وقت الإقلاع، ويساعدك السائق في الحقائب حتى صالة المغادرة.', link: airportLink },
      { heading: `عند الوصول إلى ${c.name}`, text: `أرسل رقم الرحلة وعنوان الفندق أو المكتب. تتابع السيارة موعد الوصول وتنتظرك في ${c.airport}.`, ...(c.hub && { link: { href: '/ar/gcc-city-transfer', label: 'الفنادق ومناطق الأعمال التي نوصل إليها' } }) },
      { heading: 'رحلات العمل', text: 'إذا كانت لديك اجتماعات متعددة فاطلب سيارة مع سائق بالساعة أو لليوم كاملاً، ونؤكد لك التوفر والسعر قبل السفر.' },
    ],
    faqs: [noRoadFaq, priceFaq(`لرحلة ${c.name}`), ticketFaq],
    related: { heading: 'رحلات ذات صلة', links: [...(c.back ? [{ href: `/ar/${c.slug}-to-bahrain-taxi`, label: `من ${c.name} إلى البحرين` }] : []), ...others.map((o) => ({ href: `/ar/bahrain-to-${o.slug}-taxi`, label: `من البحرين إلى ${o.name}` })), airportLink] },
  });
  if (c.back) {
    transfer(`${c.slug}-to-bahrain-taxi`, `من ${c.name} إلى البحرين: استقبال من المطار`, `قادم من ${c.name} إلى البحرين؟ نرتب سيارة إلى ${c.airport}، ويستقبلك سائق في مطار البحرين بلوحة باسمك وسعر ثابت.`, {
      breadcrumbs: [...crumbs, { label: `${c.name} إلى البحرين` }],
      title: `من ${c.name} إلى البحرين`,
      intro: `نرتب لك سيارة إلى ${c.airport}، ثم يستقبلك سائقنا في مطار البحرين ويوصلك إلى فندقك أو منزلك.`,
      defaultPickup: 'مطار البحرين الدولي',
      crossBorder: false,
      facts,
      sections: [
        { heading: 'الاستقبال في مطار البحرين', text: 'ينتظرك السائق في صالة الوصول ومعه لوحة باسمك. الانتظار مجاني لمدة 45 دقيقة من هبوط الطائرة، ونتابع التأخير دون رسوم إضافية.', link: airportLink },
        { heading: `من عنوانك في ${c.name} إلى المطار`, text: 'أرسل العنوان وموعد الرحلة، ونؤكد لك السيارة والسعر قبل السفر.' },
        { heading: 'إلى الفندق أو إلى السعودية', text: 'نوصلك من مطار البحرين إلى أي فندق في البحرين، أو نكمل بك إلى الخبر والدمام عبر الجسر إذا كانت وجهتك السعودية.', link: { href: '/ar/bahrain-hotel-transfer', label: 'فنادق البحرين' } },
      ],
      faqs: [noRoadFaq, priceFaq('من مطار البحرين إلى وجهتي'), ticketFaq],
      related: { heading: 'رحلات ذات صلة', links: [{ href: `/ar/bahrain-to-${c.slug}-taxi`, label: `من البحرين إلى ${c.name}` }, ...others.filter((o) => o.back).map((o) => ({ href: `/ar/${o.slug}-to-bahrain-taxi`, label: `من ${o.name} إلى البحرين` })), { href: '/ar/gcc-city-transfer', label: 'مدن الخليج' }] },
    });
  }
}

const gulfSlug: Record<string, string> = { Doha: 'doha', Dubai: 'dubai', 'Abu Dhabi': 'abu-dhabi' };
directory('gcc-city-transfer', 'توصيل المطار في الدوحة ودبي وأبوظبي', 'سيارات من وإلى المطار لفنادق الدوحة ودبي وأبوظبي ومناطق الأعمال فيها، مع توصيل مطار البحرين في الحجز نفسه.', {
  title: 'الدوحة ودبي وأبوظبي من البحرين',
  intro: 'تسافر جواً بين البحرين ومدن الخليج؟ نرتب السيارة إلى مطار البحرين والسيارة التي تستقبلك عند الوصول.',
  note: 'لا نعرض رحلات برية مباشرة إلى دبي وأبوظبي، وتشمل الخدمة هناك السيارة في طرفي رحلتك الجوية. أما الدوحة والكويت فيمكنك السفر إليهما معنا براً أيضاً.',
  groups: [
    ...groupBy(gccCityLocations, (l) => ar(l.city)).map(([heading, items]) => ({ heading, items: items.map((l) => ({ href: `/ar/gcc-city-transfer/${l.slug}`, name: place(l.slug)[0], detail: ar(l.category) })) })),
    { heading: 'بين البحرين ومدن الخليج', items: gulf.flatMap((c) => [{ href: `/ar/bahrain-to-${c.slug}-taxi`, name: `من البحرين إلى ${c.name}` }, ...(c.back ? [{ href: `/ar/${c.slug}-to-bahrain-taxi`, name: `من ${c.name} إلى البحرين` }] : [])]) },
  ],
});
for (const l of gccCityLocations) {
  const [name, about] = place(l.slug);
  const city = ar(l.city);
  const g = gulf.find((x) => x.slug === gulfSlug[l.city])!;
  transfer(`gcc-city-transfer/${l.slug}`, `توصيل المطار إلى ${name}، ${city}`, `${about} سيارة من ${g.airport} إلى ${name}، مع توصيل مطار البحرين في الحجز نفسه إذا أردت.`, {
    breadcrumbs: [{ label: 'مدن الخليج', href: '/ar/gcc-city-transfer' }, { label: name }],
    title: `توصيل المطار إلى ${name}`,
    intro: `${about} نرتب لك سيارة من ${g.airport} وإليه، وسيارة إلى مطار البحرين قبل رحلتك.`,
    defaultPickup: 'مطار البحرين الدولي',
    crossBorder: false,
    facts: [{ label: 'المدينة', value: `${city}، ${ar(l.country)}` }, { label: 'النوع', value: ar(l.category) }, { label: 'المطار', value: g.airport }, { label: 'موعد الحجز', value: 'قبل يوم على الأقل' }],
    sections: [
      { heading: 'عند الوصول', text: `أرسل رقم الرحلة وعدد الركاب والحقائب. تستقبلك السيارة في ${g.airport} وتوصلك إلى المدخل الرئيسي.`, link: { href: `/ar/bahrain-to-${g.slug}-taxi`, label: `كيف تعمل رحلة ${city}` } },
      { heading: 'قبل السفر من البحرين', text: 'نوصلك من منزلك أو فندقك إلى مطار البحرين في موعد رحلتك.', link: airportLink },
      { heading: 'العودة', text: 'أرسل موعد رحلة العودة في الحجز نفسه، ونرتب السيارة إلى المطار وسيارة تستقبلك في البحرين.', link: { href: `/ar/${g.slug}-to-bahrain-taxi`, label: `من ${city} إلى البحرين` } },
    ],
    faqs: [priceFaq(`من المطار إلى ${name}`), faq('هل يمكن حجز سيارة ليوم كامل؟', 'نعم، حسب التوفر. أخبرنا بالمواعيد والعناوين ونؤكد لك السعر قبل السفر.'), faq('ماذا لو تأخرت رحلتي؟', 'أرسل رقم الرحلة عند الحجز ونعدل موعد الاستقبال وفقاً لوقت الوصول.')],
    related: { heading: 'وجهات أخرى في الخليج', links: [...neighbours(gccCityLocations, l).map((n) => ({ href: `/ar/gcc-city-transfer/${n.slug}`, label: place(n.slug)[0] })), { href: '/ar/gcc-city-transfer', label: 'كل الوجهات' }] },
  });
}

/* ---------- Chauffeur services and fleet ---------- */

directory('chauffeur-services', 'خدمات السائق الخاص في البحرين', 'سائق خاص في البحرين للأعمال والعائلات والمناسبات، بالساعة أو اليوم أو الشهر، بسعر متفق عليه قبل الحجز.', {
  title: 'خدمات السائق الخاص في البحرين',
  intro: 'اختر الخدمة التي تناسبك، من ساعات قليلة إلى عقد شهري. أخبرنا بما تحتاجه ونعطيك سعراً واحداً واضحاً.',
  note: 'لا تعرف أي خدمة تناسبك؟ اشرح لنا يومك على واتساب ونقترح الأنسب.',
  groups: groupBy(chauffeurClusters, (c) => c.category).map(([category, items]) => ({
    heading: clusterCategoriesAr[category as keyof typeof clusterCategoriesAr],
    items: items.map((c) => ({ href: `/ar/chauffeur-services/${c.slug}`, name: clustersAr[c.slug].name, detail: clustersAr[c.slug].tagline })),
  })),
});
for (const c of chauffeurClusters) {
  const t = clustersAr[c.slug];
  transfer(`chauffeur-services/${c.slug}`, t.search?.title ?? `${t.name} في البحرين`, t.search?.description ?? t.intro, {
    breadcrumbs: [{ label: 'خدمات السائق الخاص', href: '/ar/chauffeur-services' }, { label: t.name }],
    title: t.search?.title ?? `${t.name} في البحرين`,
    intro: t.tagline,
    crossBorder: false,
    facts: [{ label: 'الفئة', value: clusterCategoriesAr[c.category] }, { label: 'الخدمة', value: 'على مدار 24 ساعة' }, { label: 'السعر', value: 'متفق عليه قبل الحجز' }, { label: 'الدفع', value: 'نقداً أو بالبطاقة' }],
    sections: [
      { heading: 'عن الخدمة', text: t.intro, ...(t.link && { link: { href: t.link[0], label: t.link[1] } }) },
      ...(t.sections ?? []),
      ...t.features.map(([heading, text]) => ({ heading, text })),
    ],
    faqs: t.faqs.map(([q, a]) => faq(q, a)),
    related: { heading: 'خدمات أخرى', links: [...neighbours(chauffeurClusters, c).map((n) => ({ href: `/ar/chauffeur-services/${n.slug}`, label: clustersAr[n.slug].name })), { href: '/ar/chauffeur-services', label: 'كل خدمات السائق الخاص' }] },
  });
}

const vehicleClass = { Standard: 'عادية', Van: 'عائلية', Luxury: 'فاخرة' };
for (const v of fleetVehicles) {
  const t = fleetAr[v.slug];
  transfer(`fleet/${v.slug}`, `${t.name} مع سائق في البحرين`, `احجز ${t.name} مع سائق في البحرين. ${v.passengers} ركاب و${v.luggage} حقائب كبيرة. ${t.tagline}. سعر ثابت على مدار الساعة.`, {
    breadcrumbs: [{ label: 'الأسطول', href: '/ar/fleet' }, { label: t.name }],
    title: `${t.name} مع سائق في البحرين`,
    intro: t.tagline,
    crossBorder: false,
    facts: [{ label: 'الفئة', value: vehicleClass[v.category] }, { label: 'الركاب', value: `حتى ${v.passengers}` }, { label: 'الحقائب الكبيرة', value: `حتى ${v.luggage}` }, { label: 'السعر', value: 'ثابت قبل الانطلاق' }],
    sections: [
      { heading: `عن ${t.name}`, text: t.intro },
      { heading: 'لمن تناسب؟', text: t.bestFor, link: { href: '/ar/fleet', label: 'قارن كل السيارات' } },
      { heading: 'المطار والمدينة والسعودية', text: 'تتوفر السيارة لتوصيل المطار والرحلات داخل البحرين والسفر إلى السعودية عبر جسر الملك فهد. اذكر اسم السيارة عند الحجز ونؤكد لك التوفر.', link: airportLink },
    ],
    faqs: t.faqs,
    related: { heading: 'سيارات أخرى', links: [...neighbours(fleetVehicles, v).map((n) => ({ href: `/ar/fleet/${n.slug}`, label: fleetAr[n.slug].name })), { href: '/ar/chauffeur-service', label: 'خدمة السائق الخاص' }] },
  });
}

const byPath = new Map(pages.map((p) => [p.path, p]));
if (byPath.size !== pages.length) throw new Error('Two Arabic pages share the same path');

export const arabicDataPaths = Array.from(byPath.keys());
export const getArabicPage = (path: string) => byPath.get(path);
