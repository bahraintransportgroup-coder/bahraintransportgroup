import type { Metadata } from 'next';
import { generateSEO } from './seo';

/**
 * Road routes between Saudi Arabia and the other Gulf states that do not start or end in Bahrain.
 * Every route has its own road description and advice. Add a route only when there is something real to say about it.
 */
type Locale = 'en' | 'ar';
type Text = Record<Locale, string>;
export type Neighbour = 'qatar' | 'kuwait' | 'uae' | 'oman';

interface City { en: string; ar: string; slug: string; /** Saudi city when missing */ country?: Neighbour; pickup: Text; airport: Text }

const cities = {
  doha: { en: 'Doha', ar: 'الدوحة', slug: 'doha', country: 'qatar',
    pickup: { en: 'West Bay, The Pearl, Lusail, Al Sadd, Al Wakrah or any other address in Qatar', ar: 'الخليج الغربي واللؤلؤة ولوسيل والسد والوكرة وأي عنوان آخر في قطر' },
    airport: { en: 'Hamad International Airport (DOH)', ar: 'مطار حمد الدولي (DOH)' } },
  kuwait: { en: 'Kuwait', ar: 'الكويت', slug: 'kuwait', country: 'kuwait',
    pickup: { en: 'Kuwait City, Salmiya, Hawally, Farwaniya, Fahaheel or any other address in Kuwait', ar: 'مدينة الكويت والسالمية وحولي والفروانية والفحيحيل وأي عنوان آخر في الكويت' },
    airport: { en: 'Kuwait International Airport (KWI). Tell us your terminal, because airlines have moved between terminals', ar: 'مطار الكويت الدولي (KWI). أخبرنا برقم المبنى، فقد انتقلت شركات طيران بين المباني' } },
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
} satisfies Record<string, City>;
type CityId = keyof typeof cities;

const countries: Record<Neighbour, { name: Text; photo: string; border: Text; where: Text; entry: Text }> = {
  qatar: {
    name: { en: 'Qatar', ar: 'قطر' }, photo: 'doha',
    border: { en: 'Abu Samra (Qatar) and Salwa (Saudi)', ar: 'أبو سمرة (قطر) وسلوى (السعودية)' },
    where: { en: 'The only land border is Abu Samra on the Qatari side and Salwa on the Saudi side, about 95 km from Doha.', ar: 'المنفذ البري الوحيد هو أبو سمرة من جهة قطر وسلوى من جهة السعودية، على بعد حوالي 95 كم من الدوحة.' },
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
    where: { en: 'The border is at Batha on the Saudi side and Ghuwaifat on the UAE side, about 350 km from Abu Dhabi and 460 km from Dubai.', ar: 'يقع المنفذ في البطحاء من جهة السعودية والغويفات من جهة الإمارات، على بعد حوالي 350 كم من أبوظبي و460 كم من دبي.' },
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
];

export const routeSlug = (r: Route) => `${cities[r.from].slug}-to-${cities[r.to].slug}-taxi`;
export const gulfRouteSlugs = gulfRoutes.map(routeSlug);
export const getGulfRoute = (slug: string) => gulfRoutes.find((r) => routeSlug(r) === slug)!;

const city = (id: CityId): City => cities[id];
export const routeCountry = (r: Route): Neighbour => (city(r.from).country ?? city(r.to).country)!;
export const routeName = (r: Route, l: Locale) => (l === 'ar' ? `${city(r.from).ar} إلى ${city(r.to).ar}` : `${city(r.from).en} to ${city(r.to).en}`);

/** Photos follow the destination; Saudi destinations use their own city */
const photos: Partial<Record<CityId, string>> = { riyadh: 'riyadh-dusk', dammam: 'dammam', makkah: 'makkah', doha: 'doha-dhows', kuwait: 'kuwait', dubai: 'dubai', abuDhabi: 'abu-dhabi' };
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
  const name = routeName(r, l);
  const back = gulfRoutes.find((x) => x.from === r.to && x.to === r.from);
  const km = ar ? r.km.replace(' to ', ' إلى ') : r.km;
  const title = ar ? `تاكسي من ${from.ar} إلى ${to.ar}${r.umrah ? ' للعمرة' : ''} براً` : `${name} taxi ${r.umrah ? 'for Umrah ' : ''}by road`;

  const others = gulfRoutes.filter((x) => x !== r && x !== back && (x.from === r.from || x.to === r.to || routeCountry(x) === country)).slice(0, 4);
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
      ? `سيارة خاصة مع سائق من عنوانك في ${from.ar} إلى عنوانك في ${to.ar}. سعر واحد للسيارة كاملة نتفق عليه قبل الدفع.`
      : `A private car with a driver from your address in ${from.en} to your address in ${to.en}. One price for the whole car, agreed before you pay.`,
    pickup: from[l], dropoff: to[l],
    facts: [
      { label: ar ? 'المسافة' : 'Distance', value: ar ? `حوالي ${km} كم` : `About ${km} km` },
      { label: ar ? 'وقت القيادة' : 'Driving time', value: r.hours[l] + (ar ? '، إضافة إلى المنفذ' : ', plus the border') },
      { label: ar ? 'المنفذ' : 'Border', value: c.border[l] },
      { label: ar ? 'السعر' : 'Price', value: ar ? 'عبر واتساب، للسيارة' : 'On WhatsApp, per car' },
    ],
    sections: [
      { heading: ar ? `الطريق من ${from.ar} إلى ${to.ar}` : `The road from ${from.en} to ${to.en}`, text: r.road[l] },
      { heading: r.plan.heading[l], text: r.plan.text[l] },
      { heading: ar ? 'التأشيرات والوثائق' : 'Visas and documents', text: [toSaudi ? saudiEntry[l] : `${c.entry[l]} ${saudiExit[l]}`, noVisaHelp[l]].join(' ') },
      { heading: ar ? 'الانطلاق والوصول والمطارات' : 'Pickup, drop-off and airports',
        text: ar
          ? `نستلمك من ${from.pickup.ar}. ونوصلك إلى أي عنوان في ${to.ar}، ومنها ${to.pickup.ar}. ويمكنك اختيار المطار بدلاً من ذلك: ${from.airport.ar}، أو ${to.airport.ar}.`
          : `We collect from ${from.pickup.en}. We drop you at any address in ${to.en}, including ${to.pickup.en.replace(/ or any other.*$/, '')}. You can also choose an airport: ${from.airport.en}; or ${to.airport.en}.` },
      { heading: ar ? 'السيارة وتصريح العبور' : 'The car and its border permit',
        text: ar
          ? `تحتاج السيارة التي تنقل ركاباً بأجر بين السعودية و${c.name.ar} إلى تصريح بذلك. قبل أن تدفع نؤكد لك توفر سيارة مصرح لها في تاريخك، وهل تكمل السيارة نفسها الطريق أم تستلمك سيارة ثانية بعد المنفذ. وإذا لم نجد سيارة فسنخبرك بذلك.`
          : `A car that carries paying passengers between Saudi Arabia and ${c.name.en} needs permission to do so. Before you pay, we confirm that a permitted car is available on your date, and whether one car takes you all the way or a second car continues from the border. If we cannot find one, we tell you.` },
    ],
    faqs: [
      { question: ar ? `كم سعر التاكسي من ${from.ar} إلى ${to.ar}؟` : `How much is a taxi from ${from.en} to ${to.en}?`,
        answer: ar ? 'يعتمد السعر على السيارة والتصريح ويوم السفر، لذلك لا ننشر رقماً. أرسل العنوان والتاريخ وعدد الركاب والحقائب عبر واتساب لنرد عليك بسعر واحد للسيارة كاملة.' : 'It depends on the car, the border permit and the day, so we do not publish a figure. Send your address, date, passengers and bags on WhatsApp and we reply with one price for the whole car.' },
      { question: ar ? `كم تستغرق الرحلة من ${from.ar} إلى ${to.ar} براً؟` : `How long does it take from ${from.en} to ${to.en} by road?`,
        answer: ar ? `${r.hours.ar} من القيادة لمسافة حوالي ${km} كم. أضف وقت التوقف والمنفذ الذي يتغير كل يوم.` : `${r.hours.en} of driving for about ${km} km. Add time for stops and for the border, which changes from day to day.` },
      { question: ar ? `أين المنفذ بين السعودية و${c.name.ar}؟` : `Where is the border between Saudi Arabia and ${c.name.en}?`, answer: c.where[l] },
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
