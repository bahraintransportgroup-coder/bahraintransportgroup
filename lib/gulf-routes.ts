import type { Metadata } from 'next';
import { generateSEO } from './seo';

/**
 * Road routes between Saudi Arabia and the other Gulf states that do not start or end in Bahrain.
 * Every route has its own road description and advice. Add a route only when there is something real to say about it.
 */
type Locale = 'en' | 'ar';
type Text = Record<Locale, string>;
export type Neighbour = 'qatar' | 'kuwait' | 'uae' | 'oman';

interface City { en: string; ar: string; slug: string; /** Saudi city when missing */ country?: Neighbour; isAirport?: boolean; pickup: Text; airport: Text }

const cities = {
  doha: { en: 'Doha', ar: 'الدوحة', slug: 'doha', country: 'qatar',
    pickup: { en: 'West Bay, The Pearl, Lusail, Al Sadd, Al Wakrah or any other address in Qatar', ar: 'الخليج الغربي واللؤلؤة ولوسيل والسد والوكرة وأي عنوان آخر في قطر' },
    airport: { en: 'Hamad International Airport (DOH)', ar: 'مطار حمد الدولي (DOH)' } },
  kuwait: { en: 'Kuwait', ar: 'الكويت', slug: 'kuwait', country: 'kuwait',
    pickup: { en: 'Kuwait City, Salmiya, Hawally, Farwaniya, Fahaheel or any other address in Kuwait', ar: 'مدينة الكويت والسالمية وحولي والفروانية والفحيحيل وأي عنوان آخر في الكويت' },
    airport: { en: 'Kuwait International Airport (KWI, tell us your terminal)', ar: 'مطار الكويت الدولي (KWI) مع ذكر رقم المبنى' } },
  dubai: { en: 'Dubai', ar: 'دبي', slug: 'dubai', country: 'uae',
    pickup: { en: 'Dubai Marina, Downtown, Deira, Business Bay, Sharjah or any other address nearby', ar: 'دبي مارينا ووسط المدينة وديرة والخليج التجاري والشارقة وأي عنوان آخر قريب' },
    airport: { en: 'Dubai International (DXB) or Al Maktoum (DWC)', ar: 'مطار دبي الدولي (DXB) أو مطار آل مكتوم (DWC)' } },
  abuDhabi: { en: 'Abu Dhabi', ar: 'أبوظبي', slug: 'abu-dhabi', country: 'uae',
    pickup: { en: 'the city, Yas and Saadiyat islands, Mussafah, Ruwais or Al Ain', ar: 'المدينة وجزيرتي ياس والسعديات ومصفح والرويس والعين' },
    airport: { en: 'Zayed International Airport (AUH)', ar: 'مطار زايد الدولي (AUH)' } },
  muscat: { en: 'Muscat', ar: 'مسقط', slug: 'muscat', country: 'oman',
    pickup: { en: 'Muttrah, Ruwi, Al Khuwair, Seeb or any other address in Muscat', ar: 'مطرح وروي والخوير والسيب وأي عنوان آخر في مسقط' },
    airport: { en: 'Muscat International Airport (MCT)', ar: 'مطار مسقط الدولي (MCT)' } },
  riyadh: { en: 'Riyadh', ar: 'الرياض', slug: 'riyadh',
    pickup: { en: 'Olaya, KAFD, the Diplomatic Quarter, Diriyah or any other address in Riyadh', ar: 'العليا والمركز المالي والحي الدبلوماسي والدرعية وأي عنوان آخر في الرياض' },
    airport: { en: 'King Khalid International Airport (RUH), which has limited flights at the moment', ar: 'مطار الملك خالد الدولي (RUH)، ورحلاته محدودة حالياً' } },
  dammam: { en: 'Dammam', ar: 'الدمام', slug: 'dammam',
    pickup: { en: 'Dammam, Al Khobar, Dhahran, Qatif or Jubail', ar: 'الدمام والخبر والظهران والقطيف والجبيل' },
    airport: { en: 'King Fahd International Airport (DMM)', ar: 'مطار الملك فهد الدولي (DMM)' } },
  alAhsa: { en: 'Al Ahsa', ar: 'الأحساء', slug: 'al-ahsa',
    pickup: { en: 'Hofuf, Al Mubarraz, King Faisal University or the villages of the oasis', ar: 'الهفوف والمبرز وجامعة الملك فيصل وقرى الواحة' },
    airport: { en: 'Al Ahsa Airport (HOF)', ar: 'مطار الأحساء (HOF)' } },
  makkah: { en: 'Makkah', ar: 'مكة المكرمة', slug: 'makkah',
    pickup: { en: 'hotels around the Haram, Aziziyah or any other address in Makkah', ar: 'الفنادق المحيطة بالحرم والعزيزية وأي عنوان آخر في مكة المكرمة' },
    airport: { en: 'King Abdulaziz International Airport (JED) in Jeddah, about an hour from Makkah', ar: 'مطار الملك عبدالعزيز الدولي (JED) في جدة، على بعد ساعة تقريباً من مكة' } },
  sharjah: { en: 'Sharjah', ar: 'الشارقة', slug: 'sharjah', country: 'uae',
    pickup: { en: 'Al Majaz, Al Nahda, Muwaileh, Ajman or any other address nearby', ar: 'المجاز والنهدة ومويلح وعجمان وأي عنوان آخر قريب' },
    airport: { en: 'Sharjah International Airport (SHJ)', ar: 'مطار الشارقة الدولي (SHJ)' } },
  alAin: { en: 'Al Ain', ar: 'العين', slug: 'al-ain', country: 'uae',
    pickup: { en: 'Al Jimi, Al Mutarad, Zakher, UAE University or any other address in Al Ain', ar: 'الجيمي والمطرد وزاخر وجامعة الإمارات وأي عنوان آخر في العين' },
    airport: { en: 'Al Ain International Airport (AAN)', ar: 'مطار العين الدولي (AAN)' } },
  jeddah: { en: 'Jeddah', ar: 'جدة', slug: 'jeddah',
    pickup: { en: 'Al Hamra, Al Rawdah, Obhur, the Corniche or any other address in Jeddah', ar: 'الحمراء والروضة وأبحر والكورنيش وأي عنوان آخر في جدة' },
    airport: { en: 'King Abdulaziz International Airport (JED)', ar: 'مطار الملك عبدالعزيز الدولي (JED)' } },
  madinah: { en: 'Madinah', ar: 'المدينة المنورة', slug: 'madinah',
    pickup: { en: 'hotels around the Prophet’s Mosque, Quba or any other address in Madinah', ar: 'الفنادق المحيطة بالمسجد النبوي وقباء وأي عنوان آخر في المدينة المنورة' },
    airport: { en: 'Prince Mohammad bin Abdulaziz Airport (MED)', ar: 'مطار الأمير محمد بن عبدالعزيز (MED)' } },
  jubail: { en: 'Jubail', ar: 'الجبيل', slug: 'jubail',
    pickup: { en: 'the industrial city, the old town or any other address in Jubail', ar: 'المدينة الصناعية والبلدة القديمة وأي عنوان آخر في الجبيل' },
    airport: { en: 'King Fahd International Airport (DMM) near Dammam', ar: 'مطار الملك فهد الدولي (DMM) قرب الدمام' } },
  dxb: { en: 'Dubai Airport', ar: 'مطار دبي', slug: 'dubai-airport', country: 'uae', isAirport: true,
    pickup: { en: 'Dubai International (DXB, all terminals) and Al Maktoum (DWC)', ar: 'مطار دبي الدولي (DXB، كل المباني) ومطار آل مكتوم (DWC)' },
    airport: { en: 'Dubai International (DXB)', ar: 'مطار دبي الدولي (DXB)' } },
  auh: { en: 'Abu Dhabi Airport', ar: 'مطار أبوظبي', slug: 'abu-dhabi-airport', country: 'uae', isAirport: true,
    pickup: { en: 'Zayed International Airport (AUH)', ar: 'مطار زايد الدولي (AUH)' },
    airport: { en: 'Zayed International Airport (AUH)', ar: 'مطار زايد الدولي (AUH)' } },
  ruh: { en: 'Riyadh Airport', ar: 'مطار الرياض', slug: 'riyadh-airport', isAirport: true,
    pickup: { en: 'the open terminals of King Khalid International Airport (RUH)', ar: 'الصالات المفتوحة في مطار الملك خالد الدولي (RUH)' },
    airport: { en: 'King Khalid International Airport (RUH)', ar: 'مطار الملك خالد الدولي (RUH)' } },
  dmm: { en: 'Dammam Airport', ar: 'مطار الدمام', slug: 'dammam-airport', isAirport: true,
    pickup: { en: 'King Fahd International Airport (DMM)', ar: 'مطار الملك فهد الدولي (DMM)' },
    airport: { en: 'King Fahd International Airport (DMM)', ar: 'مطار الملك فهد الدولي (DMM)' } },
} satisfies Record<string, City>;
type CityId = keyof typeof cities;

const countries: Record<Neighbour, { name: Text; photo: string; border: Text; where: Text; entry: Text }> = {
  qatar: {
    name: { en: 'Qatar', ar: 'قطر' }, photo: 'doha',
    border: { en: 'Abu Samra (Qatar) and Salwa (Saudi)', ar: 'أبو سمرة (قطر) وسلوى (السعودية)' },
    where: { en: 'Qatar has one land border: Abu Samra on the Qatari side and Salwa on the Saudi side, about 95 km from Doha.', ar: 'المنفذ البري الوحيد هو أبو سمرة من جهة قطر وسلوى من جهة السعودية، على بعد حوالي 95 كم من الدوحة.' },
    entry: { en: 'To enter Qatar you need your passport and a visa, visa waiver or residence permit that fits your nationality. Qatar lets visitors register before they reach Abu Samra through the Hayya platform, and people who do so can use a separate lane.', ar: 'لدخول قطر تحتاج إلى جواز السفر وتأشيرة أو إعفاء أو إقامة حسب جنسيتك. وتتيح قطر التسجيل المسبق عبر منصة هيا قبل الوصول إلى أبو سمرة، ولمن سجل مسار منفصل.' },
  },
  kuwait: {
    name: { en: 'Kuwait', ar: 'الكويت' }, photo: 'kuwait',
    border: { en: 'Nuwaiseeb (Kuwait) and Khafji (Saudi)', ar: 'النويصيب (الكويت) والخفجي (السعودية)' },
    where: { en: 'The main border is Nuwaiseeb on the Kuwaiti side and Khafji on the Saudi side, a little over 100 km south of Kuwait City. A second one, Salmi and Ruqi, lies to the west.', ar: 'المنفذ الرئيسي هو النويصيب من جهة الكويت والخفجي من جهة السعودية، على بعد أكثر من 100 كم بقليل جنوب مدينة الكويت. ويقع منفذ ثانٍ غرباً هو السالمي والرقعي.' },
    entry: { en: 'To enter Kuwait you need your passport and a visa or a valid residence permit, unless you are a GCC citizen. Arrange the visa before you leave.', ar: 'لدخول الكويت تحتاج إلى جواز السفر وتأشيرة أو إقامة سارية، إلا إذا كنت من مواطني دول المجلس. جهز التأشيرة قبل الانطلاق.' },
  },
  uae: {
    name: { en: 'the UAE', ar: 'الإمارات' }, photo: 'business-bay',
    border: { en: 'Batha (Saudi) and Ghuwaifat (UAE)', ar: 'البطحاء (السعودية) والغويفات (الإمارات)' },
    where: { en: 'The UAE border is at Batha on the Saudi side and Ghuwaifat on the UAE side, about 350 km from Abu Dhabi and 460 km from Dubai.', ar: 'يقع المنفذ في البطحاء من جهة السعودية والغويفات من جهة الإمارات، على بعد حوالي 350 كم من أبوظبي و460 كم من دبي.' },
    entry: { en: 'To enter the UAE you need your passport and a visa, visa waiver or residence permit. People who live in Saudi Arabia usually need a UAE eVisa approved before they reach the border.', ar: 'لدخول الإمارات تحتاج إلى جواز السفر وتأشيرة أو إعفاء أو إقامة. ويحتاج المقيمون في السعودية عادة إلى تأشيرة إماراتية إلكترونية صادرة قبل الوصول إلى المنفذ.' },
  },
  oman: {
    name: { en: 'Oman', ar: 'عُمان' }, photo: 'riyadh-dusk',
    border: { en: 'Empty Quarter crossing, or two borders through the UAE', ar: 'منفذ الربع الخالي، أو منفذان عبر الإمارات' },
    where: { en: 'Oman and Saudi Arabia have one direct crossing, in the Empty Quarter, about 160 km from Ibri. The other road goes through the UAE and has two borders.', ar: 'بين عُمان والسعودية منفذ مباشر واحد في الربع الخالي، على بعد حوالي 160 كم من عبري. أما الطريق الآخر فيمر بالإمارات وفيه منفذان.' },
    entry: { en: 'To enter Oman you need your passport and, depending on your nationality and length of stay, a visa. If the car goes through the UAE you must also be allowed to enter the UAE.', ar: 'لدخول عُمان تحتاج إلى جواز السفر، وإلى تأشيرة حسب جنسيتك ومدة إقامتك. وإذا مرت السيارة بالإمارات فيجب أن يُسمح لك بدخولها أيضاً.' },
  },
};

interface Route {
  from: CityId; to: CityId;
  km: string; hours: Text;
  road: Text;
  plan: { heading: Text; text: Text };
  umrah?: boolean;
}

const t = (en: string, ar: string): Text => ({ en, ar });

export const gulfRoutes: Route[] = [
  { from: 'doha', to: 'riyadh', km: '590', hours: t('About 6.5 hours', 'حوالي 6.5 ساعات'),
    road: t('From Doha the car follows Salwa Road to Abu Samra, about an hour away. On the Saudi side it passes the Al Ahsa oasis, where there are restaurants and fuel, and then joins the Dammam to Riyadh highway for the last part. Most of the drive is open desert motorway.', 'من الدوحة تسلك السيارة طريق سلوى إلى أبو سمرة، على بعد ساعة تقريباً. وفي الجانب السعودي تمر بواحة الأحساء حيث المطاعم والوقود، ثم تدخل طريق الدمام الرياض السريع في الجزء الأخير. معظم الطريق سريع ويمر بالصحراء.'),
    plan: { heading: t('When to leave Doha', 'متى تنطلق من الدوحة؟'), text: t('Leave by 7 am and you can normally be in Riyadh by mid-afternoon, with a lunch stop in Hofuf. For a meeting, travel the day before. Nobody can promise how long the border will take, and the last stretch into Riyadh is slow in the evening rush.', 'إذا انطلقت قبل السابعة صباحاً فستصل إلى الرياض عادة بعد الظهر، مع توقف للغداء في الهفوف. وإذا كان لديك اجتماع فسافر قبله بيوم، فلا أحد يضمن وقت المنفذ، كما أن مدخل الرياض مزدحم مساءً.') } },
  { from: 'riyadh', to: 'doha', km: '590', hours: t('About 6.5 hours', 'حوالي 6.5 ساعات'),
    road: t('The car leaves Riyadh on the Dammam highway, turns south-east towards Al Ahsa and continues to the Salwa border. Once through Abu Samra, Doha is about an hour away on a straight motorway.', 'تخرج السيارة من الرياض على طريق الدمام السريع، ثم تتجه جنوب شرق نحو الأحساء حتى منفذ سلوى. وبعد أبو سمرة تبعد الدوحة حوالي ساعة على طريق سريع مستقيم.'),
    plan: { heading: t('Driving to Doha to catch a flight', 'السفر إلى الدوحة للحاق برحلة جوية'), text: t('While Riyadh Airport has fewer flights, some travelers go by road and fly from Hamad International. Plan to reach Doha the evening before your flight. Confirm the flight with the airline before you leave Riyadh, and check that your passport allows you to enter Qatar and not only to change planes there.', 'مع قلة الرحلات في مطار الرياض يسافر بعض الناس براً ثم جواً من مطار حمد الدولي. خطط للوصول إلى الدوحة في الليلة السابقة للرحلة. أكد رحلتك مع شركة الطيران قبل مغادرة الرياض، وتأكد أن جوازك يسمح لك بدخول قطر وليس بالعبور جواً فقط.') } },
  { from: 'doha', to: 'dammam', km: '330', hours: t('About 4 hours', 'حوالي 4 ساعات'),
    road: t('After Salwa the road turns north along the Saudi coast, past Al Uqair, and reaches Al Khobar first, then Dhahran and Dammam. There are few services on the coastal stretch, so we fill up before the border.', 'بعد سلوى يتجه الطريق شمالاً بمحاذاة الساحل السعودي مروراً بالعقير، ويصل إلى الخبر أولاً ثم الظهران والدمام. الخدمات قليلة على الطريق الساحلي، لذلك نملأ الوقود قبل المنفذ.'),
    plan: { heading: t('Khobar, Dhahran and Jubail', 'الخبر والظهران والجبيل'), text: t('Al Khobar is on the way and takes the same time. For Aramco offices in Dhahran, ask your host for the gate name. Jubail is about an hour further north. You can go there and back in one day, but with the border twice it is a long one.', 'الخبر على الطريق وتستغرق الوقت نفسه. وإذا كانت وجهتك مكاتب أرامكو في الظهران فاسأل مضيفك عن اسم البوابة. والجبيل أبعد بساعة تقريباً شمالاً. يمكن الذهاب والعودة في يوم واحد، لكنه يوم طويل لأنك تعبر المنفذ مرتين.') } },
  { from: 'dammam', to: 'doha', km: '330', hours: t('About 4 hours', 'حوالي 4 ساعات'),
    road: t('From Dammam or Khobar the car drives south near the coast to Salwa, crosses to Abu Samra and follows Salwa Road into Doha. It is the shortest way from the Eastern Province to Qatar.', 'من الدمام أو الخبر تتجه السيارة جنوباً قرب الساحل إلى سلوى، ثم تعبر إلى أبو سمرة وتسلك طريق سلوى إلى الدوحة. وهذا أقصر طريق من المنطقة الشرقية إلى قطر.'),
    plan: { heading: t('Weekend trips to Doha', 'عطلة نهاية الأسبوع في الدوحة'), text: t('For a weekend, leave early on Friday rather than Thursday evening, when more families head for the border. If you book both directions together, tell us the return time as well, so we can plan the car and its border papers once.', 'لعطلة نهاية الأسبوع انطلق باكراً يوم الجمعة بدلاً من مساء الخميس حين تزداد العائلات عند المنفذ. وإذا حجزت الاتجاهين معاً فأخبرنا بموعد العودة أيضاً، لنرتب السيارة وأوراقها مرة واحدة.') } },
  { from: 'doha', to: 'alAhsa', km: '250', hours: t('About 3 hours', 'حوالي 3 ساعات'),
    road: t('Al Ahsa is the closest large Saudi city to Doha. The car crosses at Abu Samra and Salwa, and drives about 160 km north-west to Hofuf through open desert.', 'الأحساء أقرب مدينة سعودية كبيرة إلى الدوحة. تعبر السيارة من أبو سمرة وسلوى، ثم تقطع حوالي 160 كم شمالاً بغرب إلى الهفوف عبر الصحراء.'),
    plan: { heading: t('What to see in Al Ahsa', 'ماذا تزور في الأحساء؟'), text: t('The oasis is a UNESCO World Heritage Site. Most visitors see the caves of Al Qarah Mountain, Al Qaisariya Souq and the palm groves, and one full day is enough for these. It is also a good place to stop for the night on the way to Riyadh.', 'الواحة موقع في قائمة اليونسكو للتراث العالمي. يزور معظم الناس كهوف جبل القارة وسوق القيصرية وبساتين النخيل، ويكفي لذلك يوم كامل. وهي أيضاً مكان مناسب للمبيت في الطريق إلى الرياض.') } },
  { from: 'doha', to: 'makkah', umrah: true, km: '1,450', hours: t('About 16 hours over two days', 'حوالي 16 ساعة على يومين'),
    road: t('The road goes from Doha through Salwa and Al Ahsa to Riyadh, and from there west to Taif. That is about 590 km on the first day and 870 km on the second. Coming from Riyadh, the miqat is Al Sayl Al Kabir near Taif, where we stop so you can enter ihram.', 'يمر الطريق من الدوحة بسلوى والأحساء إلى الرياض، ثم غرباً إلى الطائف. أي حوالي 590 كم في اليوم الأول و870 كم في الثاني. والميقات للقادم من الرياض هو السيل الكبير قرب الطائف، حيث نتوقف لتُحرم.'),
    plan: { heading: t('Plan for five days or more', 'خطط لخمسة أيام أو أكثر'), text: t('Spend the first night in Riyadh, two nights in Makkah and one more in Riyadh on the way back. Going on to Madinah adds about 450 km and at least one night. Book your Umrah permit in the official Nusuk app before you leave. Only Muslims may enter Makkah.', 'اقضِ الليلة الأولى في الرياض، وليلتين في مكة، وليلة في الرياض في طريق العودة. والمرور بالمدينة المنورة يضيف حوالي 450 كم وليلة واحدة على الأقل. احجز تصريح العمرة في تطبيق نسك الرسمي قبل الانطلاق. ودخول مكة للمسلمين فقط.') } },
  { from: 'kuwait', to: 'riyadh', km: '650 to 700', hours: t('About 7 to 7.5 hours', 'من 7 إلى 7.5 ساعات تقريباً'),
    road: t('There are two ways. Most cars cross at Nuwaiseeb and Khafji, drive south near Jubail and turn west to Riyadh. The other road crosses at Salmi and Ruqi and comes down past Hafar Al Batin. The driver picks one on the day, depending on the queues.', 'هناك طريقان. تعبر معظم السيارات من النويصيب والخفجي ثم تتجه جنوباً قرب الجبيل وغرباً إلى الرياض. أما الطريق الآخر فيعبر من السالمي والرقعي ويمر بحفر الباطن. يختار السائق أحدهما في يوم السفر حسب الانتظار.'),
    plan: { heading: t('Which days to avoid', 'أيام يفضل تجنبها'), text: t('Thursday and Friday evenings and the night before a holiday are the slowest at Khafji. Early on a weekday is much easier. In sandstorms the road can become slow or dangerous, so we agree a new time with you if the forecast is bad.', 'مساء الخميس والجمعة وليلة العطلات هي الأبطأ في الخفجي، أما صباح أيام الأسبوع فأسهل بكثير. وفي العواصف الرملية قد يصبح الطريق بطيئاً أو خطراً، لذلك نتفق معك على موعد جديد إذا كانت التوقعات سيئة.') } },
  { from: 'riyadh', to: 'kuwait', km: '650 to 700', hours: t('About 7 to 7.5 hours', 'من 7 إلى 7.5 ساعات تقريباً'),
    road: t('From Riyadh the car either goes north through Hafar Al Batin to the Ruqi border, or east towards the Gulf coast and up to Khafji. Ruqi is quieter but has fewer hotels and shops along the road. Khafji has more services.', 'من الرياض تتجه السيارة إما شمالاً عبر حفر الباطن إلى منفذ الرقعي، أو شرقاً نحو ساحل الخليج ثم إلى الخفجي. منفذ الرقعي أهدأ لكن الفنادق والمتاجر أقل على طريقه، أما الخفجي فخدماته أكثر.'),
    plan: { heading: t('Flying from Kuwait', 'السفر جواً من الكويت'), text: t('Kuwait Airport also runs a reduced schedule at the moment. If you plan to fly from there, confirm the flight and the terminal with your airline before you leave Riyadh, and keep a night in Kuwait between the drive and the flight.', 'يعمل مطار الكويت أيضاً بجدول مخفض حالياً. إذا كنت ستسافر منه فأكد الرحلة والمبنى مع شركة الطيران قبل مغادرة الرياض، واترك ليلة في الكويت بين الطريق والرحلة.') } },
  { from: 'kuwait', to: 'dammam', km: '410', hours: t('About 4.5 hours', 'حوالي 4.5 ساعات'),
    road: t('The car takes the King Fahd motorway in Kuwait to Nuwaiseeb, enters Saudi Arabia at Khafji and follows the coast highway south. Jubail comes first, then Qatif and Dammam.', 'تسلك السيارة طريق الملك فهد في الكويت إلى النويصيب، وتدخل السعودية من الخفجي ثم تتبع الطريق الساحلي جنوباً. تصل إلى الجبيل أولاً ثم القطيف والدمام.'),
    plan: { heading: t('Jubail, Khobar and on to Bahrain', 'الجبيل والخبر ثم البحرين'), text: t('Jubail is about an hour before Dammam, and Al Khobar is 20 minutes after it. If Bahrain is your final stop, book the whole trip to Bahrain instead. It costs from 140 BHD for the car and you do not need to change in Dammam.', 'تقع الجبيل قبل الدمام بساعة تقريباً، والخبر بعدها بعشرين دقيقة. وإذا كانت البحرين وجهتك النهائية فاحجز الرحلة كاملة إلى البحرين، من 140 ديناراً للسيارة ودون تبديل في الدمام.') } },
  { from: 'dammam', to: 'kuwait', km: '410', hours: t('About 4.5 hours', 'حوالي 4.5 ساعات'),
    road: t('From Dammam the highway runs north past Jubail to Khafji, the last Saudi town. After the border at Nuwaiseeb it is a little over 100 km to Kuwait City, passing Ahmadi and Fahaheel on the way.', 'من الدمام يتجه الطريق السريع شمالاً مروراً بالجبيل إلى الخفجي، آخر مدينة سعودية. وبعد منفذ النويصيب يبقى أكثر من 100 كم بقليل إلى مدينة الكويت، مروراً بالأحمدي والفحيحيل.'),
    plan: { heading: t('From Dammam Airport to Kuwait', 'من مطار الدمام إلى الكويت'), text: t('If you land at Dammam Airport (DMM), the driver can meet you in arrivals and go straight to the highway, as the airport is already north-west of the city. Send your flight number, and keep in mind that a late flight can put you at the border at its busiest hour.', 'إذا هبطت في مطار الدمام (DMM) فيمكن للسائق استقبالك في صالة الوصول والانطلاق مباشرة إلى الطريق السريع، فالمطار يقع شمال غرب المدينة. أرسل رقم رحلتك، وتذكر أن تأخرها قد يوصلك إلى المنفذ في وقت الذروة.') } },
  { from: 'kuwait', to: 'makkah', umrah: true, km: '1,400 to 1,550', hours: t('About 16 hours over two days', 'حوالي 16 ساعة على يومين'),
    road: t('From Kuwait the usual way is through Hafar Al Batin and the Qassim region, with a night in Buraidah. From there you choose: straight on to Makkah, or first to Madinah, which is about five hours from Buraidah.', 'الطريق المعتاد من الكويت يمر بحفر الباطن ومنطقة القصيم مع المبيت في بريدة. ومن هناك تختار: مباشرة إلى مكة، أو إلى المدينة المنورة أولاً، وهي على بعد حوالي خمس ساعات من بريدة.'),
    plan: { heading: t('Where you enter ihram', 'من أين تُحرم؟'), text: t('If you visit Madinah first, the miqat is Dhul Hulaifah, just outside the city. If you go straight to Makkah, tell the driver which miqat you will use before you set off, and ask a scholar if you are not sure. Book your Umrah permit in the official Nusuk app. Only Muslims may enter Makkah.', 'إذا زرت المدينة أولاً فالميقات هو ذو الحليفة خارج المدينة. وإذا اتجهت مباشرة إلى مكة فأخبر السائق قبل الانطلاق بالميقات الذي ستُحرم منه، واسأل أهل العلم إذا لم تكن متأكداً. احجز تصريح العمرة في تطبيق نسك الرسمي. ودخول مكة للمسلمين فقط.') } },
  { from: 'riyadh', to: 'dubai', km: '1,000', hours: t('About 10 to 11 hours', 'من 10 إلى 11 ساعة تقريباً'),
    road: t('The shorter road leaves Riyadh through Al Kharj and Haradh to the Batha border, a little over 500 km. After Ghuwaifat it is another 460 km on the E11, past Ruwais and Abu Dhabi, to Dubai.', 'يخرج الطريق الأقصر من الرياض عبر الخرج وحرض إلى منفذ البطحاء، أي أكثر من 500 كم بقليل. وبعد الغويفات تبقى 460 كم على طريق E11 مروراً بالرويس وأبوظبي إلى دبي.'),
    plan: { heading: t('If you have a flight from Dubai', 'إذا كانت لديك رحلة من دبي'), text: t('Do not plan to drive and fly on the same day. Sleep in Abu Dhabi or Dubai, and check the flight again in the morning, because departures from Dubai are being delayed and cancelled. If Abu Dhabi has a flight that suits you, its airport is more than an hour closer.', 'لا تخطط للطريق والطيران في اليوم نفسه. بت في أبوظبي أو دبي وتحقق من الرحلة مرة أخرى صباحاً، فهناك تأخير وإلغاء لرحلات من دبي. وإذا وجدت رحلة مناسبة من أبوظبي فمطارها أقرب بأكثر من ساعة.') } },
  { from: 'riyadh', to: 'abuDhabi', km: '900', hours: t('About 9 to 10 hours', 'من 9 إلى 10 ساعات تقريباً'),
    road: t('The car drives through Al Kharj and Haradh to Batha, crosses to Ghuwaifat and continues east for about 350 km through Al Dhafra. Ruwais is the first large town on the UAE side and a good place for a break.', 'تمر السيارة بالخرج وحرض إلى البطحاء، ثم تعبر إلى الغويفات وتكمل شرقاً حوالي 350 كم عبر الظفرة. الرويس أول مدينة كبيرة في الجانب الإماراتي ومكان مناسب للاستراحة.'),
    plan: { heading: t('Fuel, food and prayer stops', 'الوقود والطعام والصلاة'), text: t('Stations are far apart between Haradh and the border, so we fill up in Al Kharj or Haradh. Bring water and snacks for the children. If your address is in Ruwais, Al Sila or Madinat Zayed, you arrive hours earlier, so mention it when you ask for the price.', 'المحطات متباعدة بين حرض والمنفذ، لذلك نملأ الوقود في الخرج أو حرض. أحضر الماء ووجبات خفيفة للأطفال. وإذا كان عنوانك في الرويس أو السلع أو مدينة زايد فستصل قبل ذلك بساعات، فاذكره عند طلب السعر.') } },
  { from: 'dubai', to: 'dammam', km: '800', hours: t('About 8 to 9 hours', 'من 8 إلى 9 ساعات تقريباً'),
    road: t('After the Ghuwaifat border the car does not turn inland to Riyadh. It follows Highway 95 north past the turning for Qatar at Salwa, and along the coast to Al Khobar and Dammam.', 'بعد منفذ الغويفات لا تتجه السيارة إلى الداخل نحو الرياض، بل تسلك طريق 95 شمالاً مروراً بمفرق قطر عند سلوى، ثم بمحاذاة الساحل إلى الخبر والدمام.'),
    plan: { heading: t('For work in Khobar, Dhahran or Jubail', 'للعمل في الخبر أو الظهران أو الجبيل'), text: t('Many people on this road travel for projects in the Eastern Province. If you carry tools, samples or equipment, tell us what they are, because customs may ask for papers. Jubail is about an hour past Dammam.', 'كثير من المسافرين على هذا الطريق يقصدون مشاريع في المنطقة الشرقية. إذا كنت تحمل أدوات أو عينات أو معدات فأخبرنا بها، فقد تطلب الجمارك أوراقها. والجبيل على بعد ساعة تقريباً بعد الدمام.') } },
  { from: 'dammam', to: 'dubai', km: '800', hours: t('About 8 to 9 hours', 'من 8 إلى 9 ساعات تقريباً'),
    road: t('From Dammam or Khobar the car goes south along the coast, passes Salwa without entering Qatar, and reaches the Batha border after about 350 km. The rest is the E11 through Abu Dhabi to Dubai.', 'من الدمام أو الخبر تتجه السيارة جنوباً بمحاذاة الساحل وتمر بسلوى دون دخول قطر، وتصل إلى منفذ البطحاء بعد حوالي 350 كم. والباقي على طريق E11 عبر أبوظبي إلى دبي.'),
    plan: { heading: t('Would Bahrain be quicker?', 'هل الطريق عبر البحرين أسرع؟'), text: t('Sometimes. Bahrain Airport is only about 75 minutes from Dammam plus the Causeway, and it has flights to the UAE when the schedule allows. Compare the two before you book: the car can go whenever the borders are open, while the flight saves most of a day if it runs.', 'أحياناً. يبعد مطار البحرين حوالي 75 دقيقة فقط عن الدمام إضافة إلى الجسر، ومنه رحلات إلى الإمارات حين يسمح الجدول. قارن بين الخيارين قبل الحجز: السيارة تنطلق ما دامت المنافذ مفتوحة، والطائرة توفر معظم اليوم إذا أقلعت.') } },
  { from: 'abuDhabi', to: 'dammam', km: '700', hours: t('About 7 to 8 hours', 'من 7 إلى 8 ساعات تقريباً'),
    road: t('It is about 350 km from Abu Dhabi to the border and another 350 km from Batha to Dammam, so the crossing falls in the middle of the day. The Saudi half runs north past Salwa and along the coast.', 'تبلغ المسافة حوالي 350 كم من أبوظبي إلى المنفذ و350 كم أخرى من البطحاء إلى الدمام، فيأتي العبور في منتصف الرحلة. ويتجه النصف السعودي شمالاً مروراً بسلوى وبمحاذاة الساحل.'),
    plan: { heading: t('A trip you can finish in one day', 'رحلة تنهيها في يوم واحد'), text: t('Leave Abu Dhabi at about 6 am and you can reach Khobar or Dammam before dinner, even with a slow border. Going the other way for a weekend? Ask for both directions in one message, as one price is easier to plan.', 'انطلق من أبوظبي حوالي السادسة صباحاً لتصل إلى الخبر أو الدمام قبل العشاء حتى لو كان المنفذ بطيئاً. وإذا كنت ستعود بعد أيام فاطلب الاتجاهين في رسالة واحدة، فترتيبهما معاً أسهل.') } },
  { from: 'dammam', to: 'abuDhabi', km: '700', hours: t('About 7 to 8 hours', 'من 7 إلى 8 ساعات تقريباً'),
    road: t('The car passes Khobar, follows the coast south to Salwa and continues to Batha. On the UAE side the E11 takes you past Al Sila and Ruwais to Abu Dhabi.', 'تمر السيارة بالخبر وتتبع الساحل جنوباً إلى سلوى ثم البطحاء. وفي الجانب الإماراتي يأخذك طريق E11 مروراً بالسلع والرويس إلى أبوظبي.'),
    plan: { heading: t('Going on to Al Ain or Dubai', 'المتابعة إلى العين أو دبي'), text: t('Al Ain is about 90 minutes past Abu Dhabi, and Dubai is about the same. Give us the final address at the start. Changing it on the way can change the price and the time you arrive.', 'تبعد العين حوالي 90 دقيقة عن أبوظبي، ودبي مثلها تقريباً. أعطنا العنوان النهائي منذ البداية، فتغييره في الطريق قد يغير السعر ووقت الوصول.') } },
  { from: 'dubai', to: 'makkah', umrah: true, km: '1,900', hours: t('About 19 to 20 hours over two or three days', 'من 19 إلى 20 ساعة على يومين أو ثلاثة'),
    road: t('The first day takes you about 1,000 km from Dubai through Ghuwaifat to Riyadh. The second is about 870 km west to Taif and Makkah. We stop at the miqat of Al Sayl Al Kabir, near Taif, so you can enter ihram.', 'في اليوم الأول تقطع حوالي 1,000 كم من دبي عبر الغويفات إلى الرياض، وفي الثاني حوالي 870 كم غرباً إلى الطائف ومكة. نتوقف في ميقات السيل الكبير قرب الطائف لتُحرم.'),
    plan: { heading: t('Is the road right for you?', 'هل الطريق البري مناسب لك؟'), text: t('This is a hard journey for older relatives and small children. Add a night in Al Ahsa to split the first day, and allow at least a week for the whole trip. If flights to Jeddah or Madinah are running, flying is easier and we can arrange only the car on the Saudi side. Book your Umrah permit in the official Nusuk app. Only Muslims may enter Makkah.', 'هذه رحلة شاقة على كبار السن والأطفال الصغار. أضف ليلة في الأحساء لتقسيم اليوم الأول، وخصص أسبوعاً على الأقل للرحلة كلها. وإذا كانت الرحلات إلى جدة أو المدينة متاحة فالطائرة أسهل، ويمكننا ترتيب السيارة داخل السعودية فقط. احجز تصريح العمرة في تطبيق نسك الرسمي. ودخول مكة للمسلمين فقط.') } },
  { from: 'muscat', to: 'riyadh', km: '1,300 to 1,400', hours: t('About 14 to 15 hours over two days', 'من 14 إلى 15 ساعة على يومين'),
    road: t('One road goes from Muscat to Ibri and straight across the Empty Quarter into Saudi Arabia, with a single border. The other goes north through Abu Dhabi and has two. The desert road is very quiet, and for hundreds of kilometres there are almost no services.', 'يمر أحد الطريقين من مسقط إلى عبري ثم عبر الربع الخالي مباشرة إلى السعودية بمنفذ واحد. أما الآخر فيتجه شمالاً عبر أبوظبي وفيه منفذان. طريق الصحراء هادئ جداً، والخدمات شبه معدومة لمئات الكيلومترات.'),
    plan: { heading: t('Which road should you take?', 'أي الطريقين تختار؟'), text: t('The Empty Quarter road saves you the UAE entry rules and is best driven in daylight with a full tank, water and a spare wheel. Going through the UAE is easier if you want a hotel, food and phone signal all the way. Either way, plan a night on the road.', 'طريق الربع الخالي يعفيك من شروط دخول الإمارات، ويفضل قطعه نهاراً بخزان ممتلئ وماء وإطار احتياطي. والطريق عبر الإمارات أسهل إذا أردت فنادق وطعاماً وتغطية هاتف طوال الطريق. وفي الحالتين خطط للمبيت في الطريق.') } },
  { from: 'riyadh', to: 'muscat', km: '1,300 to 1,400', hours: t('About 14 to 15 hours over two days', 'من 14 إلى 15 ساعة على يومين'),
    road: t('The direct road leaves the Riyadh to Batha highway near Haradh and runs south-east through the Empty Quarter to the Omani border. From there it is about 160 km to Ibri and another 280 km to Muscat. The alternative is through Ghuwaifat and the UAE.', 'يتفرع الطريق المباشر من طريق الرياض البطحاء قرب حرض ويتجه جنوب شرق عبر الربع الخالي إلى المنفذ العُماني. ومن هناك حوالي 160 كم إلى عبري و280 كم أخرى إلى مسقط. والبديل عبر الغويفات والإمارات.'),
    plan: { heading: t('Where to sleep on the way', 'أين تبيت في الطريق؟'), text: t('On the direct road, sleep in Ibri or Nizwa after you have crossed, not in the desert. On the UAE road, Abu Dhabi and Al Ain are in the right place for a night. Tell us which you prefer and we include the driver’s night in the price.', 'على الطريق المباشر بت في عبري أو نزوى بعد العبور وليس في الصحراء. وعلى طريق الإمارات فإن أبوظبي والعين مناسبتان للمبيت. أخبرنا بما تفضله لنشمل مبيت السائق في السعر.') } },
  { from: 'sharjah', to: 'riyadh', km: '1,050', hours: t('About 11 hours', 'حوالي 11 ساعة'),
    road: t('From Sharjah the car first has to get past Dubai. We use the outer roads (E311 or E611) to join the E11 after Jebel Ali, then drive west to Ghuwaifat. The Saudi part runs through Haradh and Al Kharj.', 'من الشارقة تتجاوز السيارة دبي أولاً. نستخدم الطرق الخارجية (E311 أو E611) حتى نصل إلى E11 بعد جبل علي، ثم غرباً إلى الغويفات. ويمر الجزء السعودي بحرض والخرج.'),
    plan: { heading: t('Leave before the Dubai rush', 'انطلق قبل زحام دبي'), text: t('Between 6 and 9 am the roads from Sharjah to Dubai can cost you an extra hour. Leave at 4 or 5 am and you pass Abu Dhabi while the road is still quiet. We also collect from Ajman, Umm Al Quwain and Ras Al Khaimah. Add 30 to 75 minutes for these.', 'بين السادسة والتاسعة صباحاً قد يكلفك الطريق من الشارقة إلى دبي ساعة إضافية. انطلق في الرابعة أو الخامسة صباحاً لتتجاوز أبوظبي والطريق ما زال هادئاً. ونستلم أيضاً من عجمان وأم القيوين ورأس الخيمة، أضف لها من 30 إلى 75 دقيقة.') } },
  { from: 'alAin', to: 'riyadh', km: '1,000', hours: t('About 10 to 10.5 hours', 'من 10 إلى 10.5 ساعات تقريباً'),
    road: t('The car leaves Al Ain on the E22 towards Abu Dhabi, turns west before the city and follows the E11 to the border, about 460 km away. You do not drive into Abu Dhabi, so city traffic is not a problem.', 'تخرج السيارة من العين على طريق E22 باتجاه أبوظبي، ثم تنعطف غرباً قبل المدينة وتتبع E11 إلى المنفذ على بعد حوالي 460 كم. لا تدخل السيارة أبوظبي، لذلك لا يؤثر زحام المدينة.'),
    plan: { heading: t('Coming from Oman?', 'قادم من عُمان؟'), text: t('Al Ain sits next to the Omani town of Al Buraimi. If you are coming from there, cross into the UAE first and we collect you at your address in Al Ain or at a hotel near the border. You need to be allowed to enter both the UAE and Saudi Arabia.', 'تقع العين بجوار مدينة البريمي العُمانية. إذا كنت قادماً منها فاعبر إلى الإمارات أولاً، وسنستلمك من عنوانك في العين أو من فندق قرب الحدود. يجب أن يُسمح لك بدخول الإمارات والسعودية معاً.') } },
  { from: 'dubai', to: 'jeddah', km: '2,000', hours: t('About 20 to 21 hours over two or three days', 'من 20 إلى 21 ساعة على يومين أو ثلاثة'),
    road: t('This is a drive across the whole peninsula. Day one is Dubai to Riyadh through Ghuwaifat, about 1,000 km. Day two is about 950 km west, over the plateau to Taif and down to the Red Sea coast.', 'هذا طريق يعبر الجزيرة العربية كلها. اليوم الأول من دبي إلى الرياض عبر الغويفات، حوالي 1,000 كم. واليوم الثاني حوالي 950 كم غرباً عبر الهضبة إلى الطائف ثم إلى ساحل البحر الأحمر.'),
    plan: { heading: t('When the car makes sense', 'متى تكون السيارة مناسبة؟'), text: t('Most people fly to Jeddah. The car is for families moving house, for travelers with more bags than an airline allows, and for days when flights are cancelled. Ask us about the vans if you carry a lot, and leave one spare day in your plan. Non-Muslims take the bypass that goes around Makkah.', 'يسافر معظم الناس إلى جدة جواً. أما السيارة فتناسب العائلات المنتقلة إلى سكن جديد، ومن لديه حقائب أكثر مما تسمح به شركات الطيران، والأيام التي تُلغى فيها الرحلات. اسأل عن الفانات إذا كانت أغراضك كثيرة، واترك يوماً احتياطياً. ويسلك غير المسلمين الطريق الذي يتجاوز مكة.') } },
  { from: 'dubai', to: 'madinah', km: '1,850', hours: t('About 18 to 19 hours over two days', 'من 18 إلى 19 ساعة على يومين'),
    road: t('After a night in Riyadh the car takes Highway 65 through the Qassim region, past Buraidah, and reaches Madinah from the east. The second day is about 830 km and an easier road than the one to Makkah.', 'بعد المبيت في الرياض تسلك السيارة طريق 65 عبر منطقة القصيم مروراً ببريدة، وتصل إلى المدينة المنورة من الشرق. اليوم الثاني حوالي 830 كم وطريقه أسهل من طريق مكة.'),
    plan: { heading: t('Madinah first, then Makkah', 'المدينة أولاً ثم مكة'), text: t('Many families visit Madinah first and then drive about 450 km to Makkah, entering ihram at Dhul Hulaifah just outside the city. Keep two nights in Madinah so nobody has to travel tired. Visits to the Rawdah are booked in the Nusuk app. Only Muslims may enter the central part of Madinah.', 'تزور عائلات كثيرة المدينة أولاً ثم تقطع حوالي 450 كم إلى مكة، وتُحرم من ذي الحليفة خارج المدينة. خصص ليلتين في المدينة حتى لا يسافر أحد متعباً. تُحجز زيارة الروضة في تطبيق نسك. ودخول المنطقة المركزية في المدينة للمسلمين فقط.') } },
  { from: 'abuDhabi', to: 'makkah', umrah: true, km: '1,800', hours: t('About 18 to 19 hours over two days', 'من 18 إلى 19 ساعة على يومين'),
    road: t('The car crosses at Ghuwaifat in the morning and reaches Riyadh by evening, about 900 km. The next day it is another 870 km to the miqat of Al Sayl Al Kabir near Taif, where you enter ihram, and on to your hotel in Makkah.', 'تعبر السيارة الغويفات صباحاً وتصل إلى الرياض مساءً، حوالي 900 كم. وفي اليوم التالي حوالي 870 كم إلى ميقات السيل الكبير قرب الطائف حيث تُحرم، ثم إلى فندقك في مكة.'),
    plan: { heading: t('Six days is realistic', 'ستة أيام مدة واقعية'), text: t('Two days there, two nights in Makkah and two days back is the shortest plan we would suggest. A group of six or seven in one van shares the cost of the car. Book your Umrah permit in the official Nusuk app. Only Muslims may enter Makkah.', 'يومان للذهاب وليلتان في مكة ويومان للعودة أقصر برنامج ننصح به. والمجموعة من ستة أو سبعة أشخاص في فان واحد تتقاسم تكلفة السيارة. احجز تصريح العمرة في تطبيق نسك الرسمي. ودخول مكة للمسلمين فقط.') } },
  { from: 'dubai', to: 'alAhsa', km: '730', hours: t('About 7 to 7.5 hours', 'من 7 إلى 7.5 ساعات تقريباً'),
    road: t('Al Ahsa is the first large Saudi city you reach on the way from Dubai. It is 460 km to the border and then about 270 km, first along Highway 95 and then inland from Salwa to Hofuf.', 'الأحساء أول مدينة سعودية كبيرة تصل إليها من دبي. تبلغ المسافة 460 كم إلى المنفذ ثم حوالي 270 كم، على طريق 95 أولاً ثم من سلوى إلى الهفوف.'),
    plan: { heading: t('A good place to break a longer trip', 'مكان مناسب لتقسيم رحلة أطول'), text: t('Sleep here if you are going on to Riyadh, which is another 330 km, or to Qassim. Hofuf has hotels at every price, and the old souq and the caves of Al Qarah are a short drive from them.', 'بت هنا إذا كنت متجهاً إلى الرياض، وهي على بعد 330 كم أخرى، أو إلى القصيم. في الهفوف فنادق بكل الأسعار، والسوق القديم وكهوف القارة على مسافة قصيرة منها.') } },
  { from: 'abuDhabi', to: 'alAhsa', km: '630', hours: t('About 6 to 6.5 hours', 'من 6 إلى 6.5 ساعات تقريباً'),
    road: t('This is one of the shortest trips between the two countries. You are at the border after 3 to 3.5 hours, and Hofuf is about three hours further.', 'هذه من أقصر الرحلات بين البلدين. تصل إلى المنفذ بعد 3 إلى 3.5 ساعات، والهفوف أبعد بثلاث ساعات تقريباً.'),
    plan: { heading: t('For family visits and the weekend', 'للزيارات العائلية وعطلة نهاية الأسبوع'), text: t('Many people on this road have relatives on both sides. For a weekend, leave on Friday morning and return on Sunday, when the border is usually calmer than on Saturday night. If the car waits for you in Al Ahsa, tell us when you ask for the price.', 'كثير من المسافرين على هذا الطريق لديهم أقارب في الجانبين. لعطلة نهاية الأسبوع انطلق صباح الجمعة وعد يوم الأحد، فالمنفذ يكون عادة أهدأ من ليلة السبت. وإذا كنت تريد أن تنتظرك السيارة في الأحساء فأخبرنا عند طلب السعر.') } },
  { from: 'dubai', to: 'jubail', km: '870', hours: t('About 9 hours', 'حوالي 9 ساعات'),
    road: t('The car follows the coast after the border: Salwa, the Khobar and Dammam ring road, then Jubail. The industrial city and the old town are about 20 km apart, so send the exact address.', 'تتبع السيارة الساحل بعد المنفذ: سلوى ثم الطريق الدائري للخبر والدمام ثم الجبيل. تبعد المدينة الصناعية عن البلدة القديمة حوالي 20 كم، لذلك أرسل العنوان بدقة.'),
    plan: { heading: t('Travelling for plant work', 'السفر للعمل في المصانع'), text: t('Shutdown and project teams often travel together. Tell us the number of people, the camp or gate name, and how many tool bags you have. For more than seven people we plan two cars. Each person needs a visa that fits the work they will do, which your company arranges.', 'غالباً ما تسافر فرق الصيانة والمشاريع معاً. أخبرنا بعدد الأشخاص واسم السكن أو البوابة وعدد حقائب المعدات. ولأكثر من سبعة أشخاص نرتب سيارتين. ويحتاج كل شخص إلى تأشيرة تناسب عمله، وترتبها شركتك.') } },
  { from: 'riyadh', to: 'sharjah', km: '1,050', hours: t('About 11 hours', 'حوالي 11 ساعة'),
    road: t('The car drives through Al Kharj and Haradh to Batha, then follows the E11 past Abu Dhabi. After Jebel Ali it takes the outer road around Dubai to reach Sharjah.', 'تمر السيارة بالخرج وحرض إلى البطحاء ثم تتبع E11 مروراً بأبوظبي. وبعد جبل علي تسلك الطريق الخارجي حول دبي لتصل إلى الشارقة.'),
    plan: { heading: t('Ajman and Ras Al Khaimah', 'عجمان ورأس الخيمة'), text: t('The same car can take you to Ajman, which is next to Sharjah, or to Ras Al Khaimah, about an hour further. Plan to pass Dubai before 4 pm or after 8 pm. In between, the last 40 km can take as long as the previous 150.', 'يمكن للسيارة نفسها إيصالك إلى عجمان الملاصقة للشارقة، أو إلى رأس الخيمة على بعد ساعة تقريباً. خطط لتجاوز دبي قبل الرابعة عصراً أو بعد الثامنة مساءً، ففي غير ذلك قد تستغرق آخر 40 كم وقت 150 كم قبلها.') } },
  { from: 'riyadh', to: 'alAin', km: '1,000', hours: t('About 10 to 10.5 hours', 'من 10 إلى 10.5 ساعات تقريباً'),
    road: t('After Ghuwaifat the car stays on the E11 until it is close to Abu Dhabi, then turns onto the E22 for the last 110 km to Al Ain.', 'بعد الغويفات تبقى السيارة على E11 حتى تقترب من أبوظبي، ثم تسلك E22 في آخر 110 كم إلى العين.'),
    plan: { heading: t('On the way to Oman', 'في الطريق إلى عُمان'), text: t('Al Ain is a practical stop if you continue to Al Buraimi, Sohar or Nizwa, because the Omani border is at the edge of the city. We drive you to Al Ain. Arrange the Omani side separately, or ask us about the full trip to Muscat.', 'العين محطة عملية إذا كنت ستكمل إلى البريمي أو صحار أو نزوى، فالحدود العُمانية على طرف المدينة. نوصلك إلى العين، ورتب الجانب العُماني وحدك أو اسألنا عن الرحلة كاملة إلى مسقط.') } },
  { from: 'jeddah', to: 'dubai', km: '2,000', hours: t('About 20 to 21 hours over two or three days', 'من 20 إلى 21 ساعة على يومين أو ثلاثة'),
    road: t('From Jeddah the car climbs to Taif and crosses the plateau to Riyadh on Highway 40, about 950 km. The next day it goes on through Batha and Abu Dhabi to Dubai.', 'من جدة تصعد السيارة إلى الطائف وتعبر الهضبة إلى الرياض على طريق 40، حوالي 950 كم. وفي اليوم التالي تكمل عبر البطحاء وأبوظبي إلى دبي.'),
    plan: { heading: t('Moving to the UAE', 'الانتقال إلى الإمارات'), text: t('If you are leaving Jeddah for a job in the UAE, one van takes a family and its suitcases, but not furniture. Carry your job offer or entry permit on paper, and cancel or renew your Saudi exit visa before you go. We can stop in Riyadh for one night or two.', 'إذا كنت تغادر جدة إلى عمل في الإمارات، فإن الفان الواحد يتسع لعائلة وحقائبها لكن ليس للأثاث. احمل عرض العمل أو إذن الدخول مطبوعاً، وأنهِ إجراءات تأشيرة الخروج السعودية قبل السفر. ويمكننا التوقف في الرياض ليلة أو ليلتين.') } },
  { from: 'alAhsa', to: 'dubai', km: '730', hours: t('About 7 to 7.5 hours', 'من 7 إلى 7.5 ساعات تقريباً'),
    road: t('From Hofuf the car drives to Salwa, turns south on Highway 95 and reaches Batha after about 270 km. Then it is the E11 past Abu Dhabi to Dubai.', 'من الهفوف تتجه السيارة إلى سلوى ثم جنوباً على طريق 95 وتصل إلى البطحاء بعد حوالي 270 كم. وبعدها طريق E11 مروراً بأبوظبي إلى دبي.'),
    plan: { heading: t('You can do it in a day', 'يمكن قطعها في يوم واحد'), text: t('Leave after Fajr and you can be at a Dubai hotel for its usual 3 pm check-in, if the border is quiet. Coming from Abqaiq or Dammam? We can pick up a second group in Hofuf on the way, as long as there are free seats in the car.', 'انطلق بعد الفجر لتصل إلى فندقك في دبي قرب موعد الدخول المعتاد في الثالثة عصراً إذا كان المنفذ هادئاً. وإذا كان معك آخرون من بقيق أو الدمام فيمكننا أخذ بقية المجموعة من الهفوف ما دامت المقاعد كافية.') } },
  { from: 'alAhsa', to: 'abuDhabi', km: '630', hours: t('About 6 to 6.5 hours', 'من 6 إلى 6.5 ساعات تقريباً'),
    road: t('It is about three hours from Hofuf to Batha and 3 to 3.5 hours from Ghuwaifat to Abu Dhabi. Ruwais is the natural stop on the UAE side.', 'تستغرق الطريق حوالي ثلاث ساعات من الهفوف إلى البطحاء، ومن 3 إلى 3.5 ساعات من الغويفات إلى أبوظبي. والرويس مكان التوقف الطبيعي في الجانب الإماراتي.'),
    plan: { heading: t('Flying from Abu Dhabi', 'السفر جواً من أبوظبي'), text: t('Zayed International is the nearest large UAE airport for Al Ahsa. If your flight leaves in the evening, start before sunrise. For a morning flight, sleep near the airport. Ask the airline about the flight on the day, because selected routes are delayed or cancelled.', 'مطار زايد الدولي أقرب مطار إماراتي كبير إلى الأحساء. إذا كانت رحلتك مساءً فانطلق قبل شروق الشمس، وإذا كانت صباحاً فبت قرب المطار. واسأل شركة الطيران في يوم السفر، فبعض الرحلات تتأخر أو تُلغى.') } },
  { from: 'dxb', to: 'riyadh', km: '1,050', hours: t('About 10.5 to 11 hours', 'من 10.5 إلى 11 ساعة تقريباً'),
    road: t('From DXB the car takes the E311 around the city and joins the E11 towards Abu Dhabi and Ghuwaifat. From Al Maktoum Airport (DWC) the trip is about 45 minutes shorter, as you are already south of Dubai.', 'من مطار DXB تسلك السيارة طريق E311 حول المدينة ثم E11 نحو أبوظبي والغويفات. ومن مطار آل مكتوم (DWC) تقصر الرحلة بحوالي 45 دقيقة لأنك جنوب دبي أصلاً.'),
    plan: { heading: t('Your Riyadh connection was cancelled?', 'أُلغيت رحلتك إلى الرياض؟'), text: t('First ask the airline about a new flight or a refund, as giving up your seat can cost you that right. To continue by road you must pass UAE immigration, so check that you can enter the UAE and that your Saudi visa allows entry by land. Collect your checked bags before you leave the airport.', 'اسأل شركة الطيران أولاً عن رحلة بديلة أو استرداد المبلغ، فالتخلي عن مقعدك قد يفقدك هذا الحق. ولإكمال الطريق براً يجب أن تعبر الجوازات الإماراتية، فتأكد أنك تستطيع دخول الإمارات وأن تأشيرتك السعودية تسمح بالدخول براً. واستلم حقائبك قبل مغادرة المطار.') } },
  { from: 'auh', to: 'riyadh', km: '930', hours: t('About 9.5 hours', 'حوالي 9.5 ساعات'),
    road: t('Zayed International is on the east side of Abu Dhabi, next to the motorway. The car goes around the city on the E11 and reaches the border in about 3.5 hours.', 'يقع مطار زايد الدولي شرق أبوظبي بجوار الطريق السريع. تدور السيارة حول المدينة على E11 وتصل إلى المنفذ في حوالي 3.5 ساعات.'),
    plan: { heading: t('Landing late at night', 'الوصول في ساعة متأخرة'), text: t('If you land after 10 pm, we suggest sleeping near the airport and leaving at 5 am. Driving through the night means reaching the desert part of the road when you and the driver are most tired. If you land in the morning, you can leave at once and reach Riyadh the same night.', 'إذا هبطت بعد العاشرة مساءً فننصح بالمبيت قرب المطار والانطلاق في الخامسة صباحاً. فالقيادة طوال الليل تعني الوصول إلى الطريق الصحراوي في أكثر الأوقات إرهاقاً لك وللسائق. وإذا هبطت صباحاً فيمكنك الانطلاق فوراً والوصول إلى الرياض في الليلة نفسها.') } },
  { from: 'ruh', to: 'dubai', km: '1,050', hours: t('About 10.5 to 11 hours', 'من 10.5 إلى 11 ساعة تقريباً'),
    road: t('The airport is north of Riyadh, so the car uses the eastern ring road to reach the Al Kharj road without crossing the centre. After that it is Haradh, Batha, Ghuwaifat and the E11 to Dubai.', 'يقع المطار شمال الرياض، لذلك تستخدم السيارة الطريق الدائري الشرقي للوصول إلى طريق الخرج دون دخول وسط المدينة. ثم حرض والبطحاء والغويفات وE11 إلى دبي.'),
    plan: { heading: t('Before you meet the car', 'قبل أن تلتقي بالسيارة'), text: t('Riyadh Airport still works with limits after the attacks of October 2026, and Terminal 3 was damaged. Do not go to the airport only to meet a taxi. If your flight is cancelled while you are still in the city, tell us and we collect you from your hotel, which is safer and quicker.', 'ما زال مطار الرياض يعمل بقيود بعد هجمات أكتوبر 2026، وقد تضررت الصالة 3. لا تذهب إلى المطار فقط للقاء سيارة الأجرة. وإذا أُلغيت رحلتك وأنت في المدينة فأخبرنا لنستلمك من فندقك، فهذا أسلم وأسرع.') } },
  { from: 'ruh', to: 'abuDhabi', km: '950', hours: t('About 9.5 to 10 hours', 'من 9.5 إلى 10 ساعات تقريباً'),
    road: t('The car leaves the airport on the eastern ring road, passes Al Kharj and Haradh and reaches the border after roughly 560 km. Abu Dhabi is about 350 km further.', 'تغادر السيارة المطار على الطريق الدائري الشرقي وتمر بالخرج وحرض وتصل إلى المنفذ بعد حوالي 560 كم. وتبعد أبوظبي 350 كم أخرى تقريباً.'),
    plan: { heading: t('Catching another flight in Abu Dhabi', 'اللحاق برحلة أخرى من أبوظبي'), text: t('Keep at least 20 hours between leaving Riyadh and your new flight. That covers the drive, a slow border and a short sleep. Check that your passport can enter the UAE, as a flight ticket alone does not let you in by land.', 'اترك 20 ساعة على الأقل بين مغادرة الرياض ورحلتك الجديدة. يكفي ذلك للطريق وتأخر المنفذ ونوم قصير. وتأكد أن جوازك يسمح لك بدخول الإمارات، فتذكرة الطيران وحدها لا تكفي للدخول براً.') } },
  { from: 'dmm', to: 'dubai', km: '820', hours: t('About 8.5 to 9 hours', 'من 8.5 إلى 9 ساعات تقريباً'),
    road: t('From King Fahd Airport the car goes around Dammam and Abqaiq, then joins Highway 95 south to Salwa and Batha. The UAE part is 460 km on the E11.', 'من مطار الملك فهد تدور السيارة حول الدمام وبقيق ثم تسلك طريق 95 جنوباً إلى سلوى والبطحاء. والجزء الإماراتي 460 كم على E11.'),
    plan: { heading: t('Why some travelers land in Dammam', 'لماذا يهبط بعض المسافرين في الدمام؟'), text: t('When flights to Dubai are disrupted, landing in Dammam and finishing by road can be one way in. It only works if you hold a Saudi visa and can enter the UAE. Compare it with waiting a day for a new flight, which is often cheaper for one person.', 'عند اضطراب الرحلات إلى دبي قد يكون الهبوط في الدمام وإكمال الطريق براً أحد الحلول. ولا ينجح ذلك إلا إذا كانت لديك تأشيرة سعودية وتستطيع دخول الإمارات. قارنه بانتظار رحلة جديدة ليوم واحد، فهو غالباً أوفر لشخص واحد.') } },
  { from: 'dmm', to: 'abuDhabi', km: '720', hours: t('About 7.5 to 8 hours', 'من 7.5 إلى 8 ساعات تقريباً'),
    road: t('The first half is the Saudi coast road from the airport past Abqaiq to Salwa and Batha. The second half is the E11 through Al Sila and Ruwais to Abu Dhabi.', 'النصف الأول طريق الساحل السعودي من المطار مروراً ببقيق إلى سلوى والبطحاء. والنصف الثاني طريق E11 عبر السلع والرويس إلى أبوظبي.'),
    plan: { heading: t('Oil and gas crews', 'العاملون في النفط والغاز'), text: t('Crews who land in Dammam for work at Ruwais or in Al Dhafra do not need to go as far as Abu Dhabi. Ruwais is about 240 km before the city, so the trip is more than two hours shorter. Give us the site name and the gate.', 'لا تحتاج الفرق التي تهبط في الدمام للعمل في الرويس أو الظفرة إلى الوصول حتى أبوظبي. تقع الرويس قبل المدينة بحوالي 240 كم، فتقصر الرحلة أكثر من ساعتين. أعطنا اسم الموقع والبوابة.') } },
  { from: 'doha', to: 'dubai', km: '700', hours: t('About 7 to 7.5 hours', 'من 7 إلى 7.5 ساعات تقريباً'),
    road: t('Qatar and the UAE have no open land border with each other. The car leaves Qatar at Abu Samra, drives about 150 km through Saudi Arabia from Salwa to Batha, and enters the UAE at Ghuwaifat.', 'لا يوجد منفذ بري مباشر بين قطر والإمارات. تخرج السيارة من قطر عبر أبو سمرة، وتقطع حوالي 150 كم داخل السعودية من سلوى إلى البطحاء، ثم تدخل الإمارات من الغويفات.'),
    plan: { heading: t('Two borders in one day', 'منفذان في يوم واحد'), text: t('You go through four passport checks, so add two to four hours to the driving time. Keep the passports of the whole group together and fill up before Abu Samra. If one person lacks the Saudi visa, the whole car has to turn back, so check every passport the day before.', 'ستمر بأربع نقاط جوازات، لذلك أضف ساعتين إلى أربع ساعات إلى وقت القيادة. اجمع جوازات المجموعة كلها معاً واملأ الوقود قبل أبو سمرة. وإذا لم تكن لدى أحدكم تأشيرة سعودية فستعود السيارة كلها، فراجع كل الجوازات قبل السفر بيوم.') } },
  { from: 'dubai', to: 'doha', km: '700', hours: t('About 7 to 7.5 hours', 'من 7 إلى 7.5 ساعات تقريباً'),
    road: t('The car drives 460 km to Ghuwaifat, then a short 150 km along the Saudi coast to Salwa. From Abu Samra it is about an hour to Doha.', 'تقطع السيارة 460 كم إلى الغويفات، ثم 150 كم قصيرة على الساحل السعودي إلى سلوى. ومن أبو سمرة تبعد الدوحة حوالي ساعة.'),
    plan: { heading: t('Matches, concerts and weekends', 'المباريات والحفلات وعطلة نهاية الأسبوع'), text: t('Before a big match the queue at Abu Samra grows through the afternoon. Arrive the evening before and use Qatar’s online pre-registration if you can. Hotels in Doha fill first, so book the room and then the car.', 'قبل المباريات الكبيرة يطول الانتظار في أبو سمرة خلال فترة بعد الظهر. صل في الليلة السابقة واستخدم التسجيل المسبق في قطر إن أمكن. تمتلئ فنادق الدوحة أولاً، لذلك احجز الغرفة ثم السيارة.') } },
  { from: 'doha', to: 'abuDhabi', km: '600', hours: t('About 6 to 6.5 hours', 'من 6 إلى 6.5 ساعات تقريباً'),
    road: t('It is about 95 km to Abu Samra, 150 km through Saudi Arabia and 350 km from Ghuwaifat to Abu Dhabi. The Saudi part is so short that you are at the second border within two hours of the first.', 'تبلغ المسافة حوالي 95 كم إلى أبو سمرة و150 كم داخل السعودية و350 كم من الغويفات إلى أبوظبي. الجزء السعودي قصير، فتصل إلى المنفذ الثاني خلال ساعتين من الأول.'),
    plan: { heading: t('Good for groups of four or more', 'مناسبة لأربعة أشخاص أو أكثر'), text: t('The flight between the two cities is under an hour when it runs, so one person usually flies. With four or more people and bags, one car price often compares well. Start at 6 am and you can be in Abu Dhabi in the afternoon.', 'الرحلة الجوية بين المدينتين أقل من ساعة عندما تعمل، لذلك يطير الشخص الواحد عادة. أما مع أربعة أشخاص أو أكثر وحقائب فسعر السيارة الواحدة منافس غالباً. انطلق في السادسة صباحاً لتصل إلى أبوظبي بعد الظهر.') } },
  { from: 'abuDhabi', to: 'doha', km: '600', hours: t('About 6 to 6.5 hours', 'من 6 إلى 6.5 ساعات تقريباً'),
    road: t('The car goes west through Al Dhafra to Ghuwaifat, follows the Saudi coast for 150 km and enters Qatar at Salwa and Abu Samra. The last hour is motorway into Doha.', 'تتجه السيارة غرباً عبر الظفرة إلى الغويفات، وتتبع الساحل السعودي 150 كم ثم تدخل قطر من سلوى وأبو سمرة. والساعة الأخيرة طريق سريع إلى الدوحة.'),
    plan: { heading: t('What the Saudi part means for your papers', 'ماذا يعني المرور بالسعودية لوثائقك؟'), text: t('You are in Saudi Arabia for less than two hours, but the rules are the same as for a visit: GCC citizens use their ID, and everyone else needs a Saudi visa that is valid for land entry. Residents of the UAE should have it approved before they book the car.', 'ستبقى في السعودية أقل من ساعتين، لكن الشروط هي نفسها كأي زيارة: يستخدم مواطنو دول المجلس الهوية، ويحتاج غيرهم إلى تأشيرة سعودية صالحة للدخول براً. وعلى المقيمين في الإمارات استخراجها قبل حجز السيارة.') } },
  { from: 'kuwait', to: 'doha', km: '730', hours: t('About 8 hours', 'حوالي 8 ساعات'),
    road: t('The car enters Saudi Arabia at Khafji, drives the whole Gulf coast past Jubail, Dammam and Khobar, and leaves it again at Salwa. About 500 km of the trip is on the Saudi side.', 'تدخل السيارة السعودية من الخفجي وتسير بمحاذاة ساحل الخليج كله مروراً بالجبيل والدمام والخبر، ثم تخرج من سلوى. يقع حوالي 500 كم من الطريق داخل السعودية.'),
    plan: { heading: t('Break the trip in Khobar', 'استرح في الخبر'), text: t('Khobar is a little past halfway, with a long corniche and plenty of family restaurants. One night there turns a tiring day into two easy ones. Leaving Kuwait before 6 am also works if you want to arrive the same evening.', 'تقع الخبر بعد منتصف الطريق بقليل، وفيها كورنيش طويل ومطاعم عائلية كثيرة. ليلة واحدة فيها تحول يوماً متعباً إلى يومين سهلين. ويمكنك أيضاً الوصول في المساء نفسه إذا غادرت الكويت قبل السادسة صباحاً.') } },
  { from: 'doha', to: 'kuwait', km: '730', hours: t('About 8 hours', 'حوالي 8 ساعات'),
    road: t('From Salwa the car drives north along the coast to Khobar, goes around Dammam and Jubail and continues to Khafji. Kuwait City is a little over 100 km from the border.', 'من سلوى تتجه السيارة شمالاً على الساحل إلى الخبر، ثم حول الدمام والجبيل حتى الخفجي. وتبعد مدينة الكويت أكثر من 100 كم بقليل عن المنفذ.'),
    plan: { heading: t('Timing the second border', 'توقيت المنفذ الثاني'), text: t('Abu Samra is usually quick in the early morning, so the risk is Khafji in the evening. Leave Doha at 5 or 6 am to reach it by mid-afternoon, before people coming home from the Eastern Province join the queue.', 'يكون أبو سمرة سريعاً عادة في الصباح الباكر، والمشكلة هي الخفجي مساءً. غادر الدوحة في الخامسة أو السادسة صباحاً لتصل إليه بعد الظهر، قبل أن ينضم العائدون من المنطقة الشرقية إلى الطابور.') } },
  { from: 'kuwait', to: 'dubai', km: '1,200', hours: t('About 12 to 13 hours, best over two days', 'من 12 إلى 13 ساعة، والأفضل على يومين'),
    road: t('This route follows the Gulf from one end to the other: Khafji, Jubail, Dammam and Salwa, then Batha, Ghuwaifat and Abu Dhabi. You do not enter Qatar or Bahrain.', 'يتبع هذا الطريق الخليج من طرف إلى طرف: الخفجي والجبيل والدمام وسلوى ثم البطحاء والغويفات وأبوظبي. ولا تدخل قطر أو البحرين.'),
    plan: { heading: t('Where to stop for the night', 'أين تبيت؟'), text: t('Khobar or Dammam is about 410 km from Kuwait, which leaves some 800 km for the second day. If you would rather have the short day at the end, drive on to Al Ahsa. Both have hotels for families.', 'تبعد الخبر أو الدمام حوالي 410 كم عن الكويت، فيبقى حوالي 800 كم لليوم الثاني. وإذا فضلت أن يكون اليوم الثاني أقصر فأكمل إلى الأحساء. وفي المدينتين فنادق للعائلات.') } },
  { from: 'dubai', to: 'kuwait', km: '1,200', hours: t('About 12 to 13 hours, best over two days', 'من 12 إلى 13 ساعة، والأفضل على يومين'),
    road: t('On the first day the car passes Abu Dhabi, crosses at Ghuwaifat and drives up the Saudi coast to Khobar or Dammam, about 800 km. The second day is a short 410 km to Kuwait through Khafji.', 'في اليوم الأول تمر السيارة بأبوظبي وتعبر الغويفات ثم تصعد الساحل السعودي إلى الخبر أو الدمام، حوالي 800 كم. واليوم الثاني قصير، 410 كم إلى الكويت عبر الخفجي.'),
    plan: { heading: t('When flights to Kuwait are full', 'عندما تمتلئ الرحلات إلى الكويت'), text: t('Kuwait Airport has a reduced schedule, and some airlines have stopped the Dubai route. By road you choose the day yourself. Everyone in the car needs a Saudi visa or GCC ID, and a visa or residence permit for Kuwait.', 'يعمل مطار الكويت بجدول مخفض، وأوقفت بعض الشركات خط دبي. أما براً فأنت تختار اليوم. ويحتاج كل من في السيارة إلى تأشيرة سعودية أو هوية خليجية، وإلى تأشيرة أو إقامة في الكويت.') } },
];

export const routeSlug = (r: Route) => `${cities[r.from].slug}-to-${cities[r.to].slug}-taxi`;
export const gulfRouteSlugs = gulfRoutes.map(routeSlug);
export const getGulfRoute = (slug: string) => gulfRoutes.find((r) => routeSlug(r) === slug)!;

/** "A, B or any other address" becomes "A and B" */
const places = (text: string) => text.replace(/,? or any other.*$/, '').replace(/(, | or )(?!.*(, | or ))/, ' and ');
const city = (id: CityId): City => cities[id];
/** Neighbours at the ends of the route. Two when the car only passes through Saudi Arabia */
export const routeCountries = (r: Route): Neighbour[] => [city(r.from).country, city(r.to).country].filter((c): c is Neighbour => Boolean(c));
export const routeCountry = (r: Route): Neighbour => routeCountries(r)[0];
export const routeName = (r: Route, l: Locale) => (l === 'ar' ? `${city(r.from).ar} إلى ${city(r.to).ar}` : `${city(r.from).en} to ${city(r.to).en}`);

/** Photos follow the destination; Saudi destinations use their own city */
const photos: Partial<Record<CityId, string>> = { riyadh: 'riyadh-dusk', dammam: 'dammam', makkah: 'makkah', doha: 'doha-dhows', kuwait: 'kuwait', dubai: 'dubai', abuDhabi: 'abu-dhabi', sharjah: 'business-bay', alAin: 'abu-dhabi', jeddah: 'jeddah', madinah: 'madinah', jubail: 'jubail', alAhsa: 'al-ahsa' };
export const gulfRoutePhotos: Record<string, string> = Object.fromEntries(gulfRoutes.map((r) => [routeSlug(r), photos[r.to] ?? countries[routeCountry(r)].photo]));

const saudiEntry = t(
  'To enter Saudi Arabia, GCC citizens need their national ID or passport. Everyone else needs a passport and a Saudi visa or residence permit. Check that the visa allows entry by land, because the UK government warns that some Saudi visas only allow entry by air.',
  'لدخول السعودية يحتاج مواطنو دول المجلس إلى الهوية الوطنية أو الجواز، ويحتاج غيرهم إلى جواز سفر وتأشيرة سعودية أو إقامة. تأكد أن التأشيرة تسمح بالدخول براً، فالحكومة البريطانية تنبه إلى أن بعض التأشيرات السعودية تسمح بالدخول جواً فقط.',
);
const saudiExit = t('If you live in Saudi Arabia, you normally also need a valid exit and re-entry visa.', 'وإذا كنت مقيماً في السعودية فتحتاج عادة أيضاً إلى تأشيرة خروج وعودة سارية.');
const noVisaHelp = t('The driver cannot arrange a visa at the border.', 'لا يستطيع السائق ترتيب التأشيرة عند المنفذ.');

/** Everything the page shows for one route. */
export function gulfRoutePage(r: Route, l: Locale) {
  const ar = l === 'ar';
  const prefix = ar ? '/ar' : '';
  const from = city(r.from), to = city(r.to);
  const country = routeCountry(r);
  const c = countries[country];
  const toSaudi = !to.country;
  // Both ends outside Saudi Arabia, which the car crosses on the way
  const far = from.country && to.country ? countries[to.country] : undefined;
  const between = far ? (ar ? `${c.name.ar} و${far.name.ar} عبر السعودية` : `${c.name.en} and ${far.name.en} through Saudi Arabia`) : ar ? `السعودية و${c.name.ar}` : `Saudi Arabia and ${c.name.en}`;
  const name = routeName(r, l);
  const back = gulfRoutes.find((x) => x.from === r.to && x.to === r.from);
  const km = ar ? r.km.replace(' to ', ' إلى ') : r.km;
  const title = ar ? `تاكسي من ${from.ar} إلى ${to.ar}${r.umrah ? ' للعمرة' : ''} براً` : `${name} taxi ${r.umrah ? 'for Umrah ' : ''}by road`;

  const others = gulfRoutes.filter((x) => x !== r && x !== back && (x.from === r.from || x.to === r.to || routeCountry(x) === country))
    // Same start or end first
    .sort((a, b) => Number(b.from === r.from || b.to === r.to) - Number(a.from === r.from || a.to === r.to)).slice(0, 6);
  const handMade = { uae: ['dubai-to-riyadh-taxi', 'abu-dhabi-to-riyadh-taxi'] } as Partial<Record<Neighbour, string[]>>;

  return {
    title,
    crumb: name,
    seoTitle: ar ? `تاكسي من ${from.ar} إلى ${to.ar}${r.umrah ? ' للعمرة' : ''} | سيارة خاصة براً` : r.umrah ? `${name} Taxi for Umrah by Road` : `${name} Taxi by Road | Private Car`,
    description: ar
      ? `سيارة خاصة مع سائق من ${from.ar} إلى ${to.ar} براً: حوالي ${km} كم. الطريق والمنفذ والتأشيرات وأفضل وقت للانطلاق، وسعر واحد للسيارة عبر واتساب.`
      : `Private car with driver from ${from.en} to ${to.en}, about ${km} km by road. Border, visas and the best time to leave, with one price per car on WhatsApp.`,
    keywords: ar ? `تاكسي من ${from.ar} إلى ${to.ar}, ${name} براً, سيارة خاصة ${name}` : `${name} taxi, ${name} by road, ${name} by car, ${name} private car`.toLowerCase(),
    intro: ar
      ? `سيارة خاصة مع سائق من ${from.isAirport ? '' : 'عنوانك في '}${from.ar} إلى عنوانك في ${to.ar}. سعر واحد للسيارة كاملة نتفق عليه قبل الدفع.`
      : `A private car with a driver from ${from.isAirport ? '' : 'your address in '}${from.en} to your address in ${to.en}. One price for the whole car, agreed before you pay.`,
    pickup: from[l], dropoff: to[l],
    facts: [
      { label: ar ? 'المسافة' : 'Distance', value: ar ? `حوالي ${km} كم` : `About ${km} km` },
      { label: ar ? 'وقت القيادة' : 'Driving time', value: r.hours[l] + (far ? (ar ? '، إضافة إلى المنفذين' : ', plus two borders') : ar ? '، إضافة إلى المنفذ' : ', plus the border') },
      { label: ar ? 'المنفذ' : 'Border', value: far ? `${c.border[l]}${ar ? '، ثم ' : ', then '}${far.border[l]}` : c.border[l] },
      { label: ar ? 'السعر' : 'Price', value: ar ? 'عبر واتساب، للسيارة' : 'On WhatsApp, per car' },
    ],
    sections: [
      { heading: ar ? `الطريق من ${from.ar} إلى ${to.ar}` : `The road from ${from.en} to ${to.en}`, text: r.road[l] },
      { heading: r.plan.heading[l], text: r.plan.text[l] },
      { heading: ar ? 'التأشيرات والوثائق' : 'Visas and documents', text: [far ? `${far.entry[l]} ${ar ? 'وتمر السيارة بالسعودية، لذلك تحتاج أيضاً إلى إذن بدخولها.' : 'The car passes through Saudi Arabia, so you must be allowed to enter that country too.'} ${saudiEntry[l]}` : toSaudi ? saudiEntry[l] : `${c.entry[l]} ${saudiExit[l]}`, noVisaHelp[l]].join(' ') },
      { heading: from.isAirport ? (ar ? `الاستقبال في ${from.ar}` : `Meeting you at ${from.en}`) : ar ? 'الانطلاق والوصول والمطارات' : 'Pickup, drop-off and airports',
        text: from.isAirport
          ? ar
            ? `نستقبلك في ${from.pickup.ar}. أرسل رقم الرحلة لنتابع موعد الهبوط، وتشمل الرحلة 45 دقيقة انتظار مجانية بعده. ينتظرك السائق في صالة الوصول ومعه اسمك. ونوصلك إلى أي عنوان في ${to.ar}، ومنها ${to.pickup.ar}.`
            : `We collect from ${from.pickup.en}. Send your flight number so we can follow the landing time. The first 45 minutes of waiting after it are free. The driver meets you in arrivals with your name. We drop you at any address in ${to.en}, including ${places(to.pickup.en)}.`
          : ar
          ? `نستلمك من ${from.pickup.ar}. ونوصلك إلى أي عنوان في ${to.ar}، ومنها ${to.pickup.ar}. ويمكنك اختيار المطار بدلاً من ذلك: ${from.airport.ar}، أو ${to.airport.ar}.`
          : `We collect from ${from.pickup.en}. We drop you at any address in ${to.en}, including ${places(to.pickup.en)}. You can also choose an airport: ${from.airport.en}; or ${to.airport.en}.` },
      { heading: ar ? 'السيارة وتصريح العبور' : 'The car and its border permit',
        text: ar
          ? `تحتاج السيارة التي تنقل ركاباً بأجر بين ${between} إلى تصريح بذلك. قبل أن تدفع نؤكد لك توفر سيارة مصرح لها في تاريخك، وهل تكمل السيارة نفسها الطريق أم تستلمك سيارة ثانية بعد المنفذ. وإذا لم نجد سيارة فسنخبرك بذلك.`
          : `A car that carries paying passengers between ${between} needs permission to do so. Before you pay, we confirm that a permitted car is available on your date, and whether one car takes you all the way or a second car continues from the border. If we cannot find one, we tell you.` },
    ],
    faqs: [
      { question: ar ? `كم سعر التاكسي من ${from.ar} إلى ${to.ar}؟` : `How much is a taxi from ${from.en} to ${to.en}?`,
        answer: ar ? 'يعتمد السعر على السيارة والتصريح ويوم السفر، لذلك لا ننشر رقماً. أرسل العنوان والتاريخ وعدد الركاب والحقائب عبر واتساب لنرد عليك بسعر واحد للسيارة كاملة.' : 'It depends on the car, the border permit and the day, so we do not publish a figure. Send your address, date, passengers and bags on WhatsApp and we reply with one price for the whole car.' },
      { question: ar ? `كم تستغرق الرحلة من ${from.ar} إلى ${to.ar} براً؟` : `How long does it take from ${from.en} to ${to.en} by road?`,
        answer: ar ? `${r.hours.ar}، والمسافة حوالي ${km} كم. أضف وقت التوقف والمنفذ الذي يتغير كل يوم.` : `${r.hours.en}. The distance is about ${km} km. Add time for stops and for the border, which changes from day to day.` },
      far
        ? { question: ar ? `كم منفذاً بين ${from.ar} و${to.ar}؟` : `How many borders are there between ${from.en} and ${to.en}?`, answer: `${ar ? 'منفذان، لأن الطريق يمر بالسعودية.' : 'Two, because the road goes through Saudi Arabia.'} ${c.where[l]} ${far.where[l]}` }
        : { question: ar ? `أين المنفذ بين السعودية و${c.name.ar}؟` : `Where is the border between Saudi Arabia and ${c.name.en}?`, answer: c.where[l] },
      { question: ar ? 'ماذا يحدث إذا أُغلق المنفذ؟' : 'What happens if the border closes?',
        answer: ar ? 'لا يستطيع أحد ضمان بقاء أي منفذ مفتوحاً في الوقت الحالي. تحقق من حالته في يوم السفر، واتفق معنا عبر واتساب قبل الانطلاق على ما يحدث للرحلة والسعر إذا أُغلق.' : 'Nobody can promise that a border stays open at the moment. Check its status on the day, and agree with us on WhatsApp before you leave what happens to the trip and the price if it closes.' },
    ],
    related: {
      heading: ar ? 'رحلات ذات صلة' : 'Related trips',
      links: [
        ...[...(back ? [back] : []), ...others].map((x) => ({ href: `${prefix}/${routeSlug(x)}`, label: routeName(x, l) })),
        ...(handMade[country] ?? []).map((slug) => ({ href: `${prefix}/${slug}`, label: slug.startsWith('dubai') ? (ar ? 'دبي إلى الرياض' : 'Dubai to Riyadh') : ar ? 'أبوظبي إلى الرياض' : 'Abu Dhabi to Riyadh' })),
        { href: `${prefix}/gulf-road-trips`, label: ar ? 'كل الطرق البرية في الخليج' : 'All Gulf road routes' },
      ],
    },
  };
}

export function gulfRouteMetadata(slug: string, l: Locale): Metadata {
  const p = gulfRoutePage(getGulfRoute(slug), l);
  return generateSEO({ title: p.seoTitle, description: p.description, keywords: p.keywords, canonicalUrl: `https://bahraintransportgroup.com${l === 'ar' ? '/ar' : ''}/${slug}` });
}
