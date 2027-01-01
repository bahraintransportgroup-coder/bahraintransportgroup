type Text = { en: string; ar: string };

export interface TourPlan {
  slug: string;
  /** Photo page path, see lib/photos */
  photo: string;
  days: number;
  title: Text;
  /** Search result title */
  seoTitle: Text;
  summary: Text;
  /** Places in driving order, ids from lib/planner. The last one is where the plan ends */
  stops: string[];
  program: { title: Text; text: Text }[];
  know: Text[];
}

export const tourPlans: TourPlan[] = [
  {
    slug: 'khobar-and-dammam-weekend',
    photo: 'saudi-city-transfer/dhahran',
    days: 2,
    title: { en: 'Khobar and Dammam weekend', ar: 'عطلة نهاية الأسبوع في الخبر والدمام' },
    seoTitle: { en: 'Khobar and Dammam Weekend from Bahrain: 2-Day Plan', ar: 'عطلة الخبر والدمام من البحرين: برنامج ليومين' },
    summary: { en: 'Two easy days across the Causeway, with Ithra, the Khobar Corniche and Dammam. No drive is longer than about an hour and a quarter.', ar: 'يومان مريحان بعد عبور الجسر، مع إثراء وكورنيش الخبر والدمام. لا تزيد أي مسافة على ساعة وربع تقريباً من القيادة.' },
    stops: ['manama', 'dhahran', 'khobar', 'dammam', 'manama'],
    program: [
      { title: { en: 'Bahrain to Dhahran and Khobar', ar: 'من البحرين إلى الظهران والخبر' }, text: { en: 'Cross the Causeway in the morning and start at Ithra, the cultural centre in Dhahran. Have lunch in Khobar and walk the Corniche in the evening. You sleep in Khobar.', ar: 'اعبر الجسر صباحاً وابدأ بمركز إثراء الثقافي في الظهران. تناول الغداء في الخبر وتمشَّ على الكورنيش مساءً. المبيت في الخبر.' } },
      { title: { en: 'Dammam and home', ar: 'الدمام ثم العودة' }, text: { en: 'Spend the morning in Dammam, at the Corniche or the malls. Drive back to Bahrain after lunch, before the evening queue at the Causeway builds up.', ar: 'اقضِ الصباح في الدمام على الكورنيش أو في المجمعات. عد إلى البحرين بعد الغداء، قبل أن يزدحم الجسر مساءً.' } },
    ],
    know: [
      { en: 'Ithra closes on some days and exhibitions need tickets. Check its website before you choose your date.', ar: 'يغلق إثراء في بعض الأيام وتحتاج المعارض إلى تذاكر. راجع موقعه قبل اختيار التاريخ.' },
      { en: 'Thursday evening towards Saudi Arabia and Saturday evening towards Bahrain are often the slowest times on the Causeway.', ar: 'مساء الخميس باتجاه السعودية ومساء السبت باتجاه البحرين من أبطأ الأوقات على الجسر غالباً.' },
    ],
  },
  {
    slug: 'al-ahsa-oasis',
    photo: 'saudi-city-transfer/al-ahsa',
    days: 2,
    title: { en: 'Al Ahsa oasis', ar: 'واحة الأحساء' },
    seoTitle: { en: 'Al Ahsa Oasis from Bahrain: 2-Day Plan by Car', ar: 'واحة الأحساء من البحرين: برنامج ليومين بالسيارة' },
    summary: { en: 'Palm groves, cool caves and an old souq, about two and a half hours from Bahrain. Al Ahsa is a UNESCO World Heritage Site.', ar: 'بساتين نخيل وكهوف باردة وسوق قديم، على بعد ساعتين ونصف تقريباً من البحرين. الأحساء موقع في قائمة اليونسكو للتراث العالمي.' },
    stops: ['manama', 'al-ahsa', 'manama'],
    program: [
      { title: { en: 'Bahrain to Hofuf', ar: 'من البحرين إلى الهفوف' }, text: { en: 'Leave after breakfast and reach Hofuf by early afternoon. See Ibrahim Palace and then Al Qaisariya Souq, which is livelier after the afternoon prayer. You sleep in Hofuf.', ar: 'انطلق بعد الإفطار لتصل إلى الهفوف بعد الظهر. زر قصر إبراهيم ثم سوق القيصرية الذي يزداد نشاطاً بعد صلاة العصر. المبيت في الهفوف.' } },
      { title: { en: 'Al Qarah Mountain and home', ar: 'جبل القارة ثم العودة' }, text: { en: 'Go early to the caves of Al Qarah Mountain, which stay cool even in summer. Drive through the palm groves and stop for Hasawi food before the road back to Bahrain.', ar: 'اذهب باكراً إلى كهوف جبل القارة التي تبقى باردة حتى في الصيف. مر بين بساتين النخيل وتوقف لتناول طعام حساوي قبل طريق العودة إلى البحرين.' } },
    ],
    know: [
      { en: 'The fresh date harvest is in summer, which is also the hottest time. November to March is easier for walking.', ar: 'موسم الرطب في الصيف، وهو أيضاً أشد الأوقات حراً. والفترة من نوفمبر إلى مارس أنسب للمشي.' },
      { en: 'You can add Al Ahsa to a trip to Doha or Riyadh, as it is on the way to both.', ar: 'يمكنك إضافة الأحساء إلى رحلة الدوحة أو الرياض، فهي على الطريق إلى كل منهما.' },
    ],
  },
  {
    slug: 'riyadh-and-diriyah',
    photo: 'manama-to-riyadh-taxi',
    days: 3,
    title: { en: 'Riyadh and Diriyah', ar: 'الرياض والدرعية' },
    seoTitle: { en: 'Riyadh and Diriyah from Bahrain: 3-Day Plan by Car', ar: 'الرياض والدرعية من البحرين: برنامج 3 أيام بالسيارة' },
    summary: { en: 'Two nights in the Saudi capital, with the old city of Diriyah and the National Museum, and one car for the drive both ways.', ar: 'ليلتان في العاصمة السعودية مع الدرعية التاريخية والمتحف الوطني، وسيارة واحدة للطريق ذهاباً وإياباً.' },
    stops: ['manama', 'riyadh', 'manama'],
    program: [
      { title: { en: 'Bahrain to Riyadh', ar: 'من البحرين إلى الرياض' }, text: { en: 'Leave early, as the drive is about five hours plus the Causeway. We stop for coffee, lunch and prayer on the way. Keep the evening free to rest or have dinner near your hotel.', ar: 'انطلق باكراً، فالطريق حوالي خمس ساعات إضافة إلى الجسر. نتوقف للقهوة والغداء والصلاة. اترك المساء للراحة أو العشاء قرب الفندق.' } },
      { title: { en: 'A full day in Riyadh', ar: 'يوم كامل في الرياض' }, text: { en: 'Visit the National Museum and Al Masmak Palace in the morning. Go to At-Turaif in Diriyah, a UNESCO World Heritage Site, in the late afternoon when it is cooler and the walls are lit.', ar: 'زر المتحف الوطني وقصر المصمك صباحاً. ثم اذهب إلى حي الطريف في الدرعية، وهو موقع في قائمة اليونسكو، آخر العصر حين يعتدل الجو وتضاء الجدران.' } },
      { title: { en: 'Riyadh to Bahrain', ar: 'من الرياض إلى البحرين' }, text: { en: 'Start after breakfast to reach the Causeway before the evening. If you have time, stop in Khobar for a late lunch by the sea.', ar: 'انطلق بعد الإفطار لتصل إلى الجسر قبل المساء. وإذا سمح الوقت، فتوقف في الخبر لغداء متأخر على البحر.' } },
    ],
    know: [
      { en: 'At-Turaif and some museums need a ticket for a set time. Book it before you travel.', ar: 'يحتاج حي الطريف وبعض المتاحف إلى تذكرة بوقت محدد. احجزها قبل السفر.' },
      { en: 'Tell us if you also need the car for the sights in Riyadh, so we can include it in the price.', ar: 'أخبرنا إذا كنت تحتاج إلى السيارة للتنقل داخل الرياض أيضاً، لنضيفها إلى السعر.' },
    ],
  },
  {
    slug: 'doha-long-weekend',
    photo: 'bahrain-to-doha-taxi',
    days: 3,
    title: { en: 'Doha long weekend by road', ar: 'عطلة طويلة في الدوحة بالطريق البري' },
    seoTitle: { en: 'Doha by Road from Bahrain: 3-Day Plan', ar: 'الدوحة براً من البحرين: برنامج 3 أيام' },
    summary: { en: 'Two nights in Doha without airports. The road crosses Saudi Arabia, so check your visas first.', ar: 'ليلتان في الدوحة دون مطارات. يمر الطريق بالسعودية، لذلك تحقق من التأشيرات أولاً.' },
    stops: ['manama', 'doha', 'manama'],
    program: [
      { title: { en: 'Bahrain to Doha', ar: 'من البحرين إلى الدوحة' }, text: { en: 'The drive is a little over four hours, plus two borders. Leave early and you can be in Souq Waqif for dinner without hurrying.', ar: 'الطريق يزيد قليلاً على أربع ساعات، إضافة إلى منفذين. انطلق باكراً لتصل إلى سوق واقف وقت العشاء دون استعجال.' } },
      { title: { en: 'A full day in Doha', ar: 'يوم كامل في الدوحة' }, text: { en: 'Start with the Museum of Islamic Art or the National Museum of Qatar. Walk the Corniche when it cools down, then see Katara or The Pearl in the evening.', ar: 'ابدأ بمتحف الفن الإسلامي أو متحف قطر الوطني. تمشَّ على الكورنيش حين يعتدل الجو، ثم زر كتارا أو اللؤلؤة مساءً.' } },
      { title: { en: 'Doha to Bahrain', ar: 'من الدوحة إلى البحرين' }, text: { en: 'Return the same way. You can break the drive in Al Ahsa for lunch and a walk in the old souq.', ar: 'العودة من الطريق نفسه. ويمكنك التوقف في الأحساء للغداء وجولة في السوق القديم.' } },
    ],
    know: [
      { en: 'You need permission to enter both Saudi Arabia and Qatar. Most travelers who are not GCC citizens need a Saudi visa even to pass through.', ar: 'يجب أن يُسمح لك بدخول السعودية وقطر. ويحتاج معظم المسافرين من غير مواطني دول المجلس إلى تأشيرة سعودية حتى للعبور.' },
      { en: 'Book 24 to 48 hours ahead, so we can prepare the car papers for both borders.', ar: 'احجز قبل 24 إلى 48 ساعة، لنجهز أوراق السيارة للمنفذين.' },
    ],
  },
  {
    slug: 'umrah-by-road',
    photo: 'bahrain-to-makkah-umrah-taxi',
    days: 6,
    title: { en: 'Umrah by road from Bahrain', ar: 'العمرة براً من البحرين' },
    seoTitle: { en: 'Umrah by Road from Bahrain: 6-Day Plan', ar: 'العمرة براً من البحرين: برنامج 6 أيام' },
    summary: { en: 'A calm Umrah trip for families and groups, with rest in Riyadh each way, a miqat stop near Taif and two nights in Makkah.', ar: 'رحلة عمرة هادئة للعائلات والمجموعات، مع استراحة في الرياض ذهاباً وإياباً وتوقف في الميقات قرب الطائف وليلتين في مكة المكرمة.' },
    stops: ['manama', 'riyadh', 'makkah', 'riyadh', 'manama'],
    program: [
      { title: { en: 'Bahrain to Riyadh', ar: 'من البحرين إلى الرياض' }, text: { en: 'Cross the Causeway and drive about five hours to Riyadh. Rest well, because the next day is the long one.', ar: 'اعبر الجسر ثم حوالي خمس ساعات إلى الرياض. خذ قسطاً كافياً من الراحة، فاليوم التالي هو الأطول.' } },
      { title: { en: 'Riyadh to Makkah through the miqat', ar: 'من الرياض إلى مكة عبر الميقات' }, text: { en: 'Leave after Fajr. The drive is between nine and ten hours with stops for food and prayer. Near Taif we stop at the miqat of Al Sayl Al Kabir, where you enter ihram, and then go on to your hotel in Makkah.', ar: 'الانطلاق بعد صلاة الفجر. الطريق بين تسع وعشر ساعات، مع توقف للطعام والصلاة. قرب الطائف نتوقف في ميقات السيل الكبير حيث تُحرم، ثم نكمل إلى فندقك في مكة المكرمة.' } },
      { title: { en: 'Umrah', ar: 'أداء العمرة' }, text: { en: 'The day is yours for Umrah and prayer in the Haram. No car is needed if your hotel is close by.', ar: 'اليوم لك لأداء العمرة والصلاة في الحرم. ولا حاجة إلى سيارة إذا كان فندقك قريباً.' } },
      { title: { en: 'Makkah to Riyadh', ar: 'من مكة إلى الرياض' }, text: { en: 'Set out early for the same long road back, and sleep in Riyadh.', ar: 'انطلق باكراً في الطريق الطويل نفسه، والمبيت في الرياض.' } },
      { title: { en: 'A rest day in Riyadh', ar: 'يوم راحة في الرياض' }, text: { en: 'Stay a day in Riyadh to rest, which helps with children and elderly parents. If you would rather be home sooner, skip this day.', ar: 'ابقَ يوماً في الرياض للراحة، وهو مفيد مع الأطفال وكبار السن. وإذا أردت العودة أسرع، فاحذف هذا اليوم.' } },
      { title: { en: 'Riyadh to Bahrain', ar: 'من الرياض إلى البحرين' }, text: { en: 'About five hours to the Causeway and home.', ar: 'حوالي خمس ساعات إلى الجسر ثم إلى المنزل.' } },
    ],
    know: [
      { en: 'Book your Umrah permit in the official Nusuk app before you travel. We do not issue permits or visas.', ar: 'احجز تصريح العمرة في تطبيق نسك الرسمي قبل السفر. نحن لا نصدر التصاريح أو التأشيرات.' },
      { en: 'Only Muslims may enter Makkah.', ar: 'دخول مكة المكرمة للمسلمين فقط.' },
      { en: 'For one or two people it is often easier to fly to Jeddah. We can arrange the car from there.', ar: 'لشخص أو شخصين يكون السفر جواً إلى جدة أسهل غالباً. ويمكننا ترتيب السيارة من هناك.' },
    ],
  },
  {
    slug: 'makkah-and-madinah-by-road',
    photo: 'saudi-city-transfer/madinah',
    days: 8,
    title: { en: 'Makkah and Madinah by road', ar: 'مكة المكرمة والمدينة المنورة براً' },
    seoTitle: { en: 'Makkah and Madinah by Road from Bahrain: 8-Day Plan', ar: 'مكة والمدينة براً من البحرين: برنامج 8 أيام' },
    summary: { en: 'Eight days for both holy cities. You visit Madinah first and enter ihram at Dhul Hulaifah on the way to Makkah.', ar: 'ثمانية أيام للمدينتين المقدستين. تزور المدينة المنورة أولاً ثم تُحرم من ذي الحليفة في الطريق إلى مكة المكرمة.' },
    stops: ['manama', 'buraidah', 'madinah', 'makkah', 'riyadh', 'manama'],
    program: [
      { title: { en: 'Bahrain to Buraidah', ar: 'من البحرين إلى بريدة' }, text: { en: 'A full day on the road, about eight and a half hours through Riyadh. You sleep in Buraidah.', ar: 'يوم كامل على الطريق، حوالي ثماني ساعات ونصف عبر الرياض. المبيت في بريدة.' } },
      { title: { en: 'Buraidah to Madinah', ar: 'من بريدة إلى المدينة المنورة' }, text: { en: 'About five hours, so you arrive in the afternoon and can pray in the Prophet’s Mosque the same day.', ar: 'حوالي خمس ساعات، فتصل بعد الظهر ويمكنك الصلاة في المسجد النبوي في اليوم نفسه.' } },
      { title: { en: 'A full day in Madinah', ar: 'يوم كامل في المدينة المنورة' }, text: { en: 'Prayer in the mosque, and visits to Quba Mosque and Mount Uhud if you wish.', ar: 'الصلاة في المسجد النبوي، وزيارة مسجد قباء وجبل أحد إن رغبت.' } },
      { title: { en: 'Madinah to Makkah', ar: 'من المدينة إلى مكة' }, text: { en: 'We stop at the miqat of Dhul Hulaifah, just outside Madinah, so you can enter ihram. The drive is between four and a half and five hours.', ar: 'نتوقف في ميقات ذي الحليفة خارج المدينة لتُحرم. الطريق بين أربع ساعات ونصف وخمس ساعات.' } },
      { title: { en: 'Umrah', ar: 'أداء العمرة' }, text: { en: 'The day is yours for Umrah and prayer in the Haram.', ar: 'اليوم لك لأداء العمرة والصلاة في الحرم.' } },
      { title: { en: 'A second day in Makkah', ar: 'يوم ثانٍ في مكة المكرمة' }, text: { en: 'More time for prayer and rest before the road home.', ar: 'وقت إضافي للصلاة والراحة قبل طريق العودة.' } },
      { title: { en: 'Makkah to Riyadh', ar: 'من مكة إلى الرياض' }, text: { en: 'The longest drive of the plan, between nine and ten hours. We leave early and stop often.', ar: 'أطول مسافة في البرنامج، بين تسع وعشر ساعات. ننطلق باكراً ونتوقف كثيراً.' } },
      { title: { en: 'Riyadh to Bahrain', ar: 'من الرياض إلى البحرين' }, text: { en: 'About five hours to the Causeway and home.', ar: 'حوالي خمس ساعات إلى الجسر ثم إلى المنزل.' } },
    ],
    know: [
      { en: 'Book Umrah and visits to the Rawdah in the official Nusuk app. We do not issue permits or visas.', ar: 'احجز العمرة وزيارة الروضة في تطبيق نسك الرسمي. نحن لا نصدر التصاريح أو التأشيرات.' },
      { en: 'Only Muslims may enter Makkah and the central part of Madinah.', ar: 'دخول مكة المكرمة والمنطقة المركزية في المدينة المنورة للمسلمين فقط.' },
      { en: 'Ramadan and school holidays fill up early. Book the car and hotels weeks ahead.', ar: 'تمتلئ الحجوزات باكراً في رمضان والعطلات المدرسية. احجز السيارة والفنادق قبل أسابيع.' },
    ],
  },
];

export const getTourPlan = (slug: string) => tourPlans.find((p) => p.slug === slug);
