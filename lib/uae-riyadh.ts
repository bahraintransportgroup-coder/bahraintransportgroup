import type { Metadata } from 'next';
import { generateSEO } from './seo';

type Locale = 'en' | 'ar';
export type UaeCity = 'dubai' | 'abu-dhabi';

interface Content {
  seoTitle: string;
  description: string;
  keywords: string;
  crumb: string;
  title: string;
  intro: string;
  pickup: string;
  dropoff: string;
  facts: { label: string; value: string }[];
  sections: { heading: string; text: string; link?: { href: string; label: string } }[];
  faqs: { question: string; answer: string }[];
  related: { heading: string; links: { href: string; label: string }[] };
}

const documents = {
  en: 'GCC citizens cross with their national ID or passport. Everyone else needs a passport and a Saudi visa before reaching the border. UAE residents of any nationality can apply for the Saudi eVisa online. Check that your visa allows entry by land, because the UK government warns that some Saudi visas only allow entry by air. The driver cannot arrange a visa at the border. The UAE also charges most travelers a small land exit fee, about AED 30 to 35.',
  ar: 'يعبر مواطنو دول مجلس التعاون بالهوية الوطنية أو الجواز. ويحتاج غيرهم إلى جواز سفر وتأشيرة سعودية قبل الوصول إلى المنفذ. يمكن للمقيمين في الإمارات من أي جنسية التقديم على التأشيرة السعودية إلكترونياً. تأكد أن تأشيرتك تسمح بالدخول براً، فالحكومة البريطانية تنبه إلى أن بعض التأشيرات السعودية تسمح بالدخول جواً فقط. لا يستطيع السائق ترتيب التأشيرة عند المنفذ. وتفرض الإمارات على معظم المسافرين رسم خروج بري بسيطاً، حوالي 30 إلى 35 درهماً.',
};

const permit = {
  en: 'A car that carries paying passengers between the UAE and Saudi Arabia needs permission to do so. Before you pay, we confirm that a permitted car is available on your date, and whether one car takes you all the way or a second car continues from the border. If we cannot find one, we tell you.',
  ar: 'تحتاج السيارة التي تنقل ركاباً بأجر بين الإمارات والسعودية إلى تصريح بذلك. قبل أن تدفع، نؤكد لك توفر سيارة مصرح لها في تاريخك، وهل تكمل السيارة نفسها الطريق أم تستلمك سيارة ثانية بعد المنفذ. وإذا لم نجد سيارة فسنخبرك بذلك.',
};

const viaBahrain = {
  en: 'If you can get a flight to Bahrain but not to Riyadh, we can meet you at Bahrain Airport and drive you to Riyadh. That is about 480 km over the King Fahd Causeway, from 120 BHD for the whole car. Check first that the flight, Bahrain Airport and the Causeway are all operating.',
  ar: 'إذا وجدت رحلة جوية إلى البحرين ولم تجد رحلة إلى الرياض، فيمكننا استقبالك في مطار البحرين ونقلك إلى الرياض. المسافة حوالي 480 كم عبر جسر الملك فهد، والسعر من 120 ديناراً للسيارة كاملة. تأكد أولاً من أن الرحلة ومطار البحرين والجسر تعمل جميعها.',
};

const closes = {
  en: { question: 'What happens if the border closes?', answer: 'Nobody can promise that a border stays open at the moment. Check its status on the day, and agree with us on WhatsApp before you leave what happens to the trip and the price if it closes.' },
  ar: { question: 'ماذا يحدث إذا أُغلق المنفذ؟', answer: 'لا يستطيع أحد ضمان بقاء أي منفذ مفتوحاً في الوقت الحالي. تحقق من حالته في يوم السفر، واتفق معنا عبر واتساب قبل الانطلاق على ما يحدث للرحلة والسعر إذا أُغلق.' },
};

const price = {
  en: 'We do not publish a price for this route, because it depends on the car, the border permit and the day. Send your pickup address, date, passengers and bags on WhatsApp and we reply with one price for the whole car.',
  ar: 'لا ننشر سعراً لهذا الطريق لأنه يعتمد على السيارة وتصريح العبور ويوم السفر. أرسل عنوان الانطلاق والتاريخ وعدد الركاب والحقائب عبر واتساب، وسنرد عليك بسعر واحد للسيارة كاملة.',
};

export const uaeRiyadh: Record<UaeCity, Record<Locale, Content>> = {
  dubai: {
    en: {
      seoTitle: 'Dubai to Riyadh Taxi by Road | Private Car',
      description: 'Private car with driver from Dubai to Riyadh by road: about 1,000 km through the Ghuwaifat border, 10 to 11 hours. Visa, border and flight status explained.',
      keywords: 'dubai to riyadh taxi, dubai to riyadh by road, dubai to riyadh by car, dubai to riyadh private car, taxi from dubai to saudi arabia',
      crumb: 'Dubai to Riyadh',
      title: 'Dubai to Riyadh taxi by road',
      intro: 'A private car with a driver from your address in Dubai to your address in Riyadh, through the Ghuwaifat border. One price for the whole car, agreed before you pay.',
      pickup: 'Dubai', dropoff: 'Riyadh',
      facts: [
        { label: 'Distance', value: 'About 1,000 km' },
        { label: 'Driving time', value: 'About 10 to 11 hours, plus the border' },
        { label: 'Border', value: 'Ghuwaifat (UAE) and Batha (Saudi)' },
        { label: 'Price', value: 'On WhatsApp, per car' },
      ],
      sections: [
        { heading: 'The route from Dubai', text: 'The car takes the E11 past Abu Dhabi and Ruwais to the Ghuwaifat border, about 460 km and 4 to 4.5 hours from Dubai. After the Saudi checks at Batha, it is a little over 500 km to Riyadh. The last towns before the border are Ruwais and Al Sila, so we stop there for fuel and food.' },
        { heading: 'One long day or two?', text: 'With the border, the trip easily fills 12 hours or more. If you travel with children or older relatives, a night in Al Ahsa (Hofuf) makes it easier. That road is slightly longer and has more hotels and fuel stations. If you want to do it in one day, leave before sunrise.' },
        { heading: 'Visas and documents', text: documents.en },
        { heading: 'The car and its border permit', text: permit.en },
        { heading: 'Another way: fly to Bahrain and drive', text: viaBahrain.en, link: { href: '/manama-to-riyadh-taxi', label: 'Bahrain to Riyadh taxi' } },
      ],
      faqs: [
        { question: 'How much is a taxi from Dubai to Riyadh?', answer: price.en },
        { question: 'How long is the drive from Dubai to Riyadh?', answer: 'About 10 to 11 hours of driving for roughly 1,000 km. Add time for stops and for the border, where waits are not published and can reach several hours on holidays.' },
        { question: 'Can I travel from Dubai to Riyadh by road without a visa?', answer: 'Only if you are a GCC citizen. UAE residents and visitors need a Saudi visa that allows entry by land, approved before they leave.' },
        closes.en,
        { question: 'Do you collect from Sharjah or Dubai Airport?', answer: 'Yes, ask for a pickup in Sharjah or Ajman, or at Dubai International (DXB) or Al Maktoum (DWC). Send your flight number if you are landing.' },
      ],
      related: {
        heading: 'Related trips',
        links: [
          { href: '/abu-dhabi-to-riyadh-taxi', label: 'Abu Dhabi to Riyadh by road' },
          { href: '/riyadh-to-bahrain-taxi', label: 'Riyadh to Bahrain' },
          { href: '/manama-to-riyadh-taxi', label: 'Bahrain to Riyadh' },
          { href: '/riyadh-to-dubai-taxi', label: 'Riyadh to Dubai' },
          { href: '/dubai-airport-to-riyadh-taxi', label: 'Dubai Airport to Riyadh' },
          { href: '/sharjah-to-riyadh-taxi', label: 'Sharjah to Riyadh' },
          { href: '/dubai-to-dammam-taxi', label: 'Dubai to Dammam and Khobar' },
          { href: '/dubai-to-jeddah-taxi', label: 'Dubai to Jeddah' },
          { href: '/gulf-road-trips', label: 'All Gulf road routes' },
        ],
      },
    },
    ar: {
      seoTitle: 'تاكسي من دبي إلى الرياض براً | سيارة خاصة',
      description: 'سيارة خاصة مع سائق من دبي إلى الرياض براً: حوالي 1,000 كم عبر منفذ الغويفات، من 10 إلى 11 ساعة قيادة. التأشيرة والمنفذ وحالة الرحلات الجوية.',
      keywords: 'تاكسي من دبي إلى الرياض, دبي الرياض براً, سيارة خاصة من دبي إلى الرياض, توصيل من دبي للسعودية',
      crumb: 'دبي إلى الرياض',
      title: 'تاكسي من دبي إلى الرياض براً',
      intro: 'سيارة خاصة مع سائق من عنوانك في دبي إلى عنوانك في الرياض عبر منفذ الغويفات. سعر واحد للسيارة كاملة نتفق عليه قبل الدفع.',
      pickup: 'دبي', dropoff: 'الرياض',
      facts: [
        { label: 'المسافة', value: 'حوالي 1,000 كم' },
        { label: 'وقت القيادة', value: 'من 10 إلى 11 ساعة تقريباً، إضافة إلى المنفذ' },
        { label: 'المنفذ', value: 'الغويفات (الإمارات) والبطحاء (السعودية)' },
        { label: 'السعر', value: 'عبر واتساب، للسيارة' },
      ],
      sections: [
        { heading: 'الطريق من دبي', text: 'تسلك السيارة طريق E11 مروراً بأبوظبي والرويس حتى منفذ الغويفات، على بعد حوالي 460 كم و4 إلى 4.5 ساعات من دبي. وبعد الإجراءات السعودية في البطحاء يبقى أكثر من 500 كم بقليل إلى الرياض. آخر المدن قبل المنفذ هي الرويس والسلع، لذلك نتوقف هناك للوقود والطعام.' },
        { heading: 'يوم واحد طويل أم يومان؟', text: 'مع وقت المنفذ قد تستغرق الرحلة 12 ساعة أو أكثر. إذا كان معك أطفال أو كبار في السن، فالمبيت في الأحساء (الهفوف) يجعلها أسهل. هذا الطريق أطول قليلاً وفيه فنادق ومحطات وقود أكثر. وإذا أردت الوصول في يوم واحد، فانطلق قبل شروق الشمس.' },
        { heading: 'التأشيرات والوثائق', text: documents.ar },
        { heading: 'السيارة وتصريح العبور', text: permit.ar },
        { heading: 'طريق آخر: طائرة إلى البحرين ثم سيارة', text: viaBahrain.ar, link: { href: '/ar/manama-to-riyadh-taxi', label: 'تاكسي من البحرين إلى الرياض' } },
      ],
      faqs: [
        { question: 'كم سعر التاكسي من دبي إلى الرياض؟', answer: price.ar },
        { question: 'كم تستغرق القيادة من دبي إلى الرياض؟', answer: 'من 10 إلى 11 ساعة تقريباً لمسافة حوالي 1,000 كم. أضف وقت التوقف والمنفذ، فأوقات الانتظار غير منشورة وقد تصل إلى عدة ساعات في العطلات.' },
        { question: 'هل يمكن السفر من دبي إلى الرياض براً دون تأشيرة؟', answer: 'لمواطني دول مجلس التعاون فقط. أما المقيمون في الإمارات والزوار فيحتاجون إلى تأشيرة سعودية تسمح بالدخول براً، صادرة قبل الانطلاق.' },
        closes.ar,
        { question: 'هل تستقبلون الركاب من الشارقة أو مطار دبي؟', answer: 'نعم، اطلب الانطلاق من الشارقة أو عجمان أو مطار دبي الدولي (DXB) أو مطار آل مكتوم (DWC). وأرسل رقم رحلتك إذا كنت قادماً جواً.' },
      ],
      related: {
        heading: 'رحلات ذات صلة',
        links: [
          { href: '/ar/abu-dhabi-to-riyadh-taxi', label: 'أبوظبي إلى الرياض براً' },
          { href: '/ar/riyadh-to-bahrain-taxi', label: 'الرياض إلى البحرين' },
          { href: '/ar/manama-to-riyadh-taxi', label: 'البحرين إلى الرياض' },
          { href: '/ar/riyadh-to-dubai-taxi', label: 'الرياض إلى دبي' },
          { href: '/ar/dubai-airport-to-riyadh-taxi', label: 'مطار دبي إلى الرياض' },
          { href: '/ar/sharjah-to-riyadh-taxi', label: 'الشارقة إلى الرياض' },
          { href: '/ar/dubai-to-dammam-taxi', label: 'دبي إلى الدمام والخبر' },
          { href: '/ar/dubai-to-jeddah-taxi', label: 'دبي إلى جدة' },
          { href: '/ar/gulf-road-trips', label: 'كل الطرق البرية في الخليج' },
        ],
      },
    },
  },
  'abu-dhabi': {
    en: {
      seoTitle: 'Abu Dhabi to Riyadh Taxi by Road | Private Car',
      description: 'Private car with driver from Abu Dhabi to Riyadh by road: about 900 km through the Ghuwaifat border, 9 to 10 hours. Route, visa rules and border checks.',
      keywords: 'abu dhabi to riyadh taxi, abu dhabi to riyadh by road, abu dhabi to riyadh by car, al ain to riyadh taxi, taxi from abu dhabi to saudi arabia',
      crumb: 'Abu Dhabi to Riyadh',
      title: 'Abu Dhabi to Riyadh taxi by road',
      intro: 'A private car with a driver from Abu Dhabi, Al Ain or Ruwais to any address in Riyadh. It is the shorter of the two main drives from the UAE, and you agree one price for the whole car before you pay.',
      pickup: 'Abu Dhabi', dropoff: 'Riyadh',
      facts: [
        { label: 'Distance', value: 'About 900 km' },
        { label: 'Driving time', value: 'About 9 to 10 hours, plus the border' },
        { label: 'Border', value: 'Ghuwaifat (UAE) and Batha (Saudi)' },
        { label: 'Price', value: 'On WhatsApp, per car' },
      ],
      sections: [
        { heading: 'The route from Abu Dhabi', text: 'The border is about 350 km west of the city on the E11, a drive of 3 to 3.5 hours through Al Dhafra. Once you are in Saudi Arabia, the shorter road goes through Haradh and Al Kharj to the south side of Riyadh. The road through Al Ahsa is a little longer, with more places to stop.' },
        { heading: 'When to leave', text: 'An early start lets you finish in one day. If you leave Abu Dhabi around 5 am, you reach the border in the morning and have daylight for most of the Saudi side, where fuel stations are far apart on the Haradh road. Avoid the days around Eid and long weekends if you can, because queues are longest then.' },
        { heading: 'Pickups in the emirate', text: 'We arrange pickups in the city, on Yas and Saadiyat islands, in Mussafah and at Zayed International Airport (AUH). If you live in Ruwais or Al Sila you are already close to the border, so tell us and the car collects you on the way.' },
        { heading: 'Visas and documents', text: documents.en },
        { heading: 'The car and its border permit', text: permit.en },
      ],
      faqs: [
        { question: 'How much is a taxi from Abu Dhabi to Riyadh?', answer: price.en },
        { question: 'How far is Riyadh from Abu Dhabi by road?', answer: 'About 900 km. Allow 9 to 10 hours of driving, plus stops and the border.' },
        { question: 'Where is the border between Abu Dhabi and Saudi Arabia?', answer: 'At Ghuwaifat, in the far west of Abu Dhabi emirate. The Saudi post on the other side is called Batha. You clear UAE exit first, then Saudi passport control and customs.' },
        closes.en,
        { question: 'Can I get to Riyadh from Abu Dhabi through Bahrain?', answer: viaBahrain.en },
      ],
      related: {
        heading: 'Related trips',
        links: [
          { href: '/dubai-to-riyadh-taxi', label: 'Dubai to Riyadh by road' },
          { href: '/manama-to-riyadh-taxi', label: 'Bahrain to Riyadh' },
          { href: '/riyadh-to-bahrain-taxi', label: 'Riyadh to Bahrain' },
          { href: '/riyadh-to-abu-dhabi-taxi', label: 'Riyadh to Abu Dhabi' },
          { href: '/abu-dhabi-airport-to-riyadh-taxi', label: 'Abu Dhabi Airport to Riyadh' },
          { href: '/al-ain-to-riyadh-taxi', label: 'Al Ain to Riyadh' },
          { href: '/abu-dhabi-to-dammam-taxi', label: 'Abu Dhabi to Dammam and Khobar' },
          { href: '/abu-dhabi-to-al-ahsa-taxi', label: 'Abu Dhabi to Al Ahsa' },
          { href: '/gulf-road-trips', label: 'All Gulf road routes' },
        ],
      },
    },
    ar: {
      seoTitle: 'تاكسي من أبوظبي إلى الرياض براً | سيارة خاصة',
      description: 'سيارة خاصة مع سائق من أبوظبي إلى الرياض براً: حوالي 900 كم عبر منفذ الغويفات، من 9 إلى 10 ساعات قيادة. الطريق وشروط التأشيرة وإجراءات المنفذ.',
      keywords: 'تاكسي من أبوظبي إلى الرياض, أبوظبي الرياض براً, سيارة خاصة من أبوظبي إلى الرياض, توصيل من العين إلى الرياض',
      crumb: 'أبوظبي إلى الرياض',
      title: 'تاكسي من أبوظبي إلى الرياض براً',
      intro: 'سيارة خاصة مع سائق من أبوظبي أو العين أو الرويس إلى أي عنوان في الرياض. الطريق أقصر من طريق دبي، ونتفق على سعر واحد للسيارة كاملة قبل الدفع.',
      pickup: 'أبوظبي', dropoff: 'الرياض',
      facts: [
        { label: 'المسافة', value: 'حوالي 900 كم' },
        { label: 'وقت القيادة', value: 'من 9 إلى 10 ساعات تقريباً، إضافة إلى المنفذ' },
        { label: 'المنفذ', value: 'الغويفات (الإمارات) والبطحاء (السعودية)' },
        { label: 'السعر', value: 'عبر واتساب، للسيارة' },
      ],
      sections: [
        { heading: 'الطريق من أبوظبي', text: 'يقع المنفذ على بعد حوالي 350 كم غرب المدينة على طريق E11، أي 3 إلى 3.5 ساعات عبر منطقة الظفرة. وبعد دخول السعودية يمر الطريق الأقصر بحرض والخرج حتى جنوب الرياض. أما طريق الأحساء فأطول قليلاً وفيه أماكن توقف أكثر.' },
        { heading: 'متى تنطلق؟', text: 'الانطلاق المبكر يتيح لك الوصول في يوم واحد. إذا غادرت أبوظبي حوالي الخامسة صباحاً، فستصل إلى المنفذ صباحاً وتقطع معظم الطريق السعودي نهاراً، فمحطات الوقود متباعدة على طريق حرض. تجنب أيام العيد والعطلات الطويلة إن أمكن، فالانتظار فيها أطول.' },
        { heading: 'الانطلاق من أي مكان في الإمارة', text: 'نرتب الانطلاق من المدينة وجزيرتي ياس والسعديات ومصفح ومطار زايد الدولي (AUH). وإذا كنت تسكن في الرويس أو السلع فأنت قريب من المنفذ، أخبرنا لتأخذك السيارة في طريقها.' },
        { heading: 'التأشيرات والوثائق', text: documents.ar },
        { heading: 'السيارة وتصريح العبور', text: permit.ar },
      ],
      faqs: [
        { question: 'كم سعر التاكسي من أبوظبي إلى الرياض؟', answer: price.ar },
        { question: 'كم تبعد الرياض عن أبوظبي براً؟', answer: 'حوالي 900 كم. خصص من 9 إلى 10 ساعات للقيادة، إضافة إلى التوقف والمنفذ.' },
        { question: 'أين يقع المنفذ بين أبوظبي والسعودية؟', answer: 'في الغويفات أقصى غرب إمارة أبوظبي، ويسمى المنفذ السعودي المقابل البطحاء. تنهي إجراءات الخروج من الإمارات أولاً، ثم الجوازات والجمارك السعودية.' },
        closes.ar,
        { question: 'هل يمكن الوصول من أبوظبي إلى الرياض عبر البحرين؟', answer: viaBahrain.ar },
      ],
      related: {
        heading: 'رحلات ذات صلة',
        links: [
          { href: '/ar/dubai-to-riyadh-taxi', label: 'دبي إلى الرياض براً' },
          { href: '/ar/manama-to-riyadh-taxi', label: 'البحرين إلى الرياض' },
          { href: '/ar/riyadh-to-bahrain-taxi', label: 'الرياض إلى البحرين' },
          { href: '/ar/riyadh-to-abu-dhabi-taxi', label: 'الرياض إلى أبوظبي' },
          { href: '/ar/abu-dhabi-airport-to-riyadh-taxi', label: 'مطار أبوظبي إلى الرياض' },
          { href: '/ar/al-ain-to-riyadh-taxi', label: 'العين إلى الرياض' },
          { href: '/ar/abu-dhabi-to-dammam-taxi', label: 'أبوظبي إلى الدمام والخبر' },
          { href: '/ar/abu-dhabi-to-al-ahsa-taxi', label: 'أبوظبي إلى الأحساء' },
          { href: '/ar/gulf-road-trips', label: 'كل الطرق البرية في الخليج' },
        ],
      },
    },
  },
};

export function uaeRiyadhMetadata(city: UaeCity, locale: Locale): Metadata {
  const c = uaeRiyadh[city][locale];
  return generateSEO({
    title: c.seoTitle,
    description: c.description,
    keywords: c.keywords,
    canonicalUrl: `https://bahraintransportgroup.com${locale === 'ar' ? '/ar' : ''}/${city}-to-riyadh-taxi`,
  });
}
