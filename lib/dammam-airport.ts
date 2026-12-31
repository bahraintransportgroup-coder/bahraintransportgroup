import { saudiCities } from './saudi-cities';
import { saudiCitiesAr } from './ar/saudi';

/** Trips that start at King Fahd International Airport, Dammam (DMM). */
export const dammamAirportPath = 'dammam-airport-taxi';

interface Text { en: string; ar: string }

export interface DammamAirportTrip {
  slug: string;
  name: Text;
  region: string;
  about: Text;
  /** Road distance from the DMM terminal, rounded */
  km: number;
  /** Driving time in minutes, without stops */
  minutes: number;
  road: Text;
  /** Starting price in SAR, one way, per car. Trips without one are priced on request */
  sar?: number;
  /** The destination's own airport, with the road distance from DMM */
  airport?: { code: string; name: Text; km: number };
}

/** Starting prices in SAR. Change a price here and both languages follow. */
const prices: Record<string, number> = {
  qatif: 120, dammam: 130, dhahran: 150, khobar: 160, 'ras-tanura': 180,
  jubail: 250, abqaiq: 300, 'al-ahsa': 450, khafji: 750, riyadh: 1000,
};

type Row = [slug: string, km: number, minutes: number, en: string, ar: string, airport?: [code: string, en: string, ar: string, km: number]];

const rows: Row[] = [
  ['qatif', 35, 35, 'Qatif is the closest city to the airport. The road runs east and reaches the town without passing through central Dammam. Send the neighborhood name, as Saihat, Safwa and Tarout are separate exits.', 'القطيف أقرب مدينة إلى المطار. يتجه الطريق شرقاً ويصل إليها دون المرور بوسط الدمام. أرسل اسم الحي، فلكل من سيهات وصفوى وتاروت مخرج مختلف.'],
  ['dammam', 40, 40, 'The airport is northwest of the city. The motorway leads straight to the business districts, the Corniche and King Abdulaziz Port. Allow extra time on weekday mornings and late afternoons.', 'يقع المطار شمال غرب المدينة. يصل الطريق السريع مباشرة إلى مناطق الأعمال والكورنيش وميناء الملك عبدالعزيز. أضف وقتاً في صباح أيام العمل وآخر النهار.'],
  ['dhahran', 50, 45, 'The car goes south past Dammam to Dhahran. For Aramco or university addresses, meet your host at the gate unless a pass is arranged for the car.', 'تتجه السيارة جنوباً مروراً بالدمام إلى الظهران. لعناوين أرامكو أو الجامعة، قابل مضيفك عند البوابة ما لم يكن للسيارة تصريح.'],
  ['khobar', 55, 50, 'The road passes Dammam and Dhahran before it reaches Khobar and the Corniche hotels. Khobar is also the last city before the King Fahd Causeway, so you can add a stop here on the way to Bahrain.', 'يمر الطريق بالدمام والظهران قبل الوصول إلى الخبر وفنادق الكورنيش. والخبر آخر مدينة قبل جسر الملك فهد، فيمكنك التوقف فيها في طريقك إلى البحرين.'],
  ['ras-tanura', 60, 70, 'The road goes east past Safwa and then north along the coast. If your address is inside a company compound, send the gate name and arrange a pass before you land.', 'يتجه الطريق شرقاً مروراً بصفوى ثم شمالاً على الساحل. إذا كان عنوانك داخل مجمع شركة، فأرسل اسم البوابة ورتب التصريح قبل وصولك.'],
  ['jubail', 80, 60, 'The airport is on the Jubail side of Dammam, so the car joins the northbound motorway without entering the city. It is a common trip for contractors, and several people can share one van.', 'يقع المطار في جهة الجبيل من الدمام، فتدخل السيارة الطريق السريع شمالاً دون المرور بالمدينة. وهي رحلة معتادة لفرق المقاولين، ويمكن لعدة أشخاص مشاركة سيارة عائلية.'],
  ['abqaiq', 100, 75, 'The car goes south past Dhahran and turns inland to Abqaiq. Company housing and plant gates need the exact gate name.', 'تتجه السيارة جنوباً مروراً بالظهران ثم إلى الداخل نحو بقيق. ونحتاج إلى اسم البوابة بالضبط لسكن الشركات والمعامل.'],
  ['al-ahsa', 170, 120, 'The road runs south past Abqaiq to Hofuf and Mubarraz. Al Ahsa has its own airport with few flights, so many visitors land in Dammam and finish the trip by car.', 'يتجه الطريق جنوباً مروراً ببقيق إلى الهفوف والمبرز. في الأحساء مطار رحلاته قليلة، لذلك يصل كثير من الزوار إلى الدمام ويكملون بالسيارة.', ['HOF', 'Al Ahsa Airport', 'مطار الأحساء', 185]],
  ['khafji', 280, 190, 'The motorway follows the Gulf coast north past Jubail. There are long stretches without services, so we stop for fuel and food before leaving the Jubail area.', 'يتبع الطريق السريع ساحل الخليج شمالاً مروراً بالجبيل. فيه مسافات طويلة دون خدمات، لذلك نتوقف للوقود والطعام قبل مغادرة منطقة الجبيل.'],
  ['riyadh', 400, 240, 'The Dammam to Riyadh motorway is direct and has rest areas along the way. Tell us which side of Riyadh you are going to, because crossing the city at rush hour can add an hour.', 'طريق الدمام الرياض السريع مباشر وفيه استراحات على الطريق. أخبرنا في أي جهة من الرياض وجهتك، لأن عبور المدينة وقت الذروة قد يضيف ساعة.', ['RUH', 'King Khalid International Airport', 'مطار الملك خالد الدولي', 395]],
  ['al-kharj', 450, 295, 'The car takes the Riyadh motorway and turns south before the capital, so you do not have to cross Riyadh.', 'تسلك السيارة طريق الرياض السريع ثم تتجه جنوباً قبل العاصمة، فلا تحتاج إلى عبور الرياض.'],
  ['hafar-al-batin', 470, 310, 'The road leaves the coast and crosses open desert to the northwest. Services are far apart, so the driver fills up and stops for food before the desert section.', 'يغادر الطريق الساحل ويعبر الصحراء نحو الشمال الغربي. الخدمات متباعدة، لذلك يتزود السائق بالوقود ونتوقف للطعام قبل الجزء الصحراوي.', ['AQI', 'Al Qaisumah Airport', 'مطار القيصومة', 450]],
  ['buraidah', 730, 420, 'The route goes to Riyadh and then northwest to Al Qassim. A meal stop near Riyadh splits the drive in two.', 'يمر الطريق بالرياض ثم يتجه شمالاً غرباً إلى القصيم. والتوقف لتناول الطعام قرب الرياض يقسم الرحلة نصفين.', ['ELQ', 'Prince Naif International Airport, Qassim', 'مطار الأمير نايف الدولي بالقصيم', 760]],
  ['unaizah', 735, 420, 'The route is the same as for Buraidah, through Riyadh and on to Al Qassim. One booking can cover drop-offs in both towns.', 'الطريق هو نفسه طريق بريدة، عبر الرياض ثم القصيم. ويمكن أن يشمل الحجز الواحد التوصيل إلى المدينتين.', ['ELQ', 'Prince Naif International Airport, Qassim', 'مطار الأمير نايف الدولي بالقصيم', 760]],
  ['hail', 1015, 570, 'The car passes Riyadh and Al Qassim before the last stretch to Hail. It is a full day, so land in the morning or rest overnight on the way.', 'تمر السيارة بالرياض والقصيم قبل الجزء الأخير إلى حائل. الرحلة يوم كامل، فالأفضل الوصول صباحاً أو المبيت في الطريق.', ['HAS', 'Hail International Airport', 'مطار حائل الدولي', 1000]],
  ['arar', 1030, 660, 'The northern highway runs past Hafar Al Batin and Rafha to Arar. It is quiet and long, and we prefer to drive it in daylight.', 'يمر الطريق الشمالي بحفر الباطن ورفحاء حتى عرعر. وهو طويل وهادئ، ونفضل القيادة فيه نهاراً.', ['RAE', 'Arar Airport', 'مطار عرعر', 1015]],
  ['taif', 1180, 730, 'The road goes through Riyadh and west to Taif, which sits above Makkah. An overnight stop in Riyadh is the usual plan.', 'يمر الطريق بالرياض ثم يتجه غرباً إلى الطائف الواقعة أعلى مكة المكرمة. والمعتاد هو المبيت في الرياض.', ['TIF', 'Taif International Airport', 'مطار الطائف الدولي', 1155]],
  ['sakaka', 1185, 775, 'The northern highway leads past Hafar Al Batin and Rafha, then west to Al Jawf. We plan fuel, meals and a hotel stop with you first.', 'يمر الطريق الشمالي بحفر الباطن ورفحاء ثم يتجه غرباً إلى الجوف. ونتفق معك أولاً على محطات الوقود والطعام والمبيت.', ['AJF', 'Al Jouf International Airport', 'مطار الجوف الدولي', 1345]],
  ['madinah', 1215, 680, 'The route passes Riyadh and Al Qassim, then heads west to Madinah. Send your hotel name, since some streets near the Prophet’s Mosque close at prayer times.', 'يمر الطريق بالرياض والقصيم ثم يتجه غرباً إلى المدينة المنورة. أرسل اسم الفندق، فبعض الشوارع القريبة من المسجد النبوي تغلق وقت الصلاة.', ['MED', 'Prince Mohammad bin Abdulaziz International Airport', 'مطار الأمير محمد بن عبدالعزيز الدولي', 1210]],
  ['makkah', 1265, 790, 'The road goes through Riyadh and Taif. Pilgrims can stop at the Miqat at Al Sayl Al Kabir near Taif to enter Ihram, so tell us when you book. Only Muslims may enter Makkah.', 'يمر الطريق بالرياض والطائف. يمكن للمعتمرين التوقف في ميقات السيل الكبير قرب الطائف للإحرام، فأخبرنا عند الحجز. ودخول مكة المكرمة للمسلمين فقط.', ['JED', 'King Abdulaziz International Airport, Jeddah', 'مطار الملك عبدالعزيز الدولي بجدة', 1360]],
  ['al-baha', 1305, 870, 'The last part is mountain road, which is slow in rain or fog. We plan to reach it in daylight after a night on the way.', 'الجزء الأخير طريق جبلي بطيء في المطر أو الضباب. نخطط للوصول إليه نهاراً بعد مبيت في الطريق.', ['ABT', 'King Saud Airport, Al Baha', 'مطار الملك سعود بالباحة', 1235]],
  ['khamis-mushait', 1315, 880, 'The car drives to Riyadh and then southwest across the interior. Khamis Mushait comes just before Abha and both use the same airport.', 'تتجه السيارة إلى الرياض ثم جنوباً غرباً. تأتي خميس مشيط قبل أبها بقليل، وتشترك المدينتان في مطار واحد.', ['AHB', 'Abha International Airport', 'مطار أبها الدولي', 1330]],
  ['abha', 1340, 900, 'After Riyadh the road climbs into the Asir mountains. An SUV is the better choice if you will visit Al Soudah or Rijal Almaa.', 'بعد الرياض يصعد الطريق إلى جبال عسير. وسيارة الدفع الرباعي أنسب إذا كنت ستزور السودة أو رجال ألمع.', ['AHB', 'Abha International Airport', 'مطار أبها الدولي', 1330]],
  ['jeddah', 1345, 840, 'The route crosses the country through Riyadh and Taif to the Red Sea. Two drivers or a hotel night make it comfortable.', 'يعبر الطريق المملكة مروراً بالرياض والطائف حتى البحر الأحمر. ويكون مريحاً مع سائقين أو مبيت في فندق.', ['JED', 'King Abdulaziz International Airport', 'مطار الملك عبدالعزيز الدولي', 1360]],
  ['najran', 1345, 900, 'South of Riyadh the road crosses desert with long gaps between services. Check current travel advice for the border area before you book.', 'جنوب الرياض يعبر الطريق صحراء تتباعد فيها الخدمات. راجع إرشادات السفر الحالية للمنطقة الحدودية قبل الحجز.', ['EAM', 'Najran Airport', 'مطار نجران', 1310]],
  ['alula', 1420, 870, 'The route passes Riyadh, Al Qassim and Hail or Madinah, depending on where you want to rest. Hegra tickets have fixed times, so book them before you set the travel date.', 'يمر الطريق بالرياض والقصيم ثم بحائل أو المدينة المنورة حسب مكان الاستراحة. تذاكر الحِجر بمواعيد محددة، فاحجزها قبل تحديد يوم السفر.', ['ULH', 'AlUla International Airport', 'مطار العلا الدولي', 1430]],
  ['yanbu', 1445, 840, 'The road goes by Madinah and then down to the coast. Say whether you need Yanbu Al Bahr or Yanbu Industrial City.', 'يمر الطريق بالمدينة المنورة ثم ينزل إلى الساحل. حدد هل وجهتك ينبع البحر أم ينبع الصناعية.', ['YNB', 'Yanbu Airport', 'مطار ينبع', 1455]],
  ['jizan', 1535, 1040, 'This is a two-day trip through Riyadh and the south. If you are taking the Farasan ferry, send the sailing time so we can plan back from it.', 'هذه رحلة يومين عبر الرياض والجنوب. إذا كنت ستسافر بعبّارة فرسان، فأرسل موعدها لنخطط الرحلة على أساسه.', ['GIZ', 'King Abdullah bin Abdulaziz Airport, Jizan', 'مطار الملك عبدالله بن عبدالعزيز بجازان', 1535]],
  ['tabuk', 1735, 1050, 'This is the longest trip from Dammam Airport. We split it over two days, usually with a night in Hail or Al Qassim.', 'هذه أطول رحلة من مطار الدمام. نقسمها على يومين، مع مبيت في حائل أو القصيم عادة.', ['TUU', 'Prince Sultan bin Abdulaziz Airport, Tabuk', 'مطار الأمير سلطان بن عبدالعزيز بتبوك', 1735]],
];

/** Cities that are not in lib/saudi-cities because they have their own top-level page */
const ownPage: Record<string, { name: Text; region: string; about: Text }> = {
  dammam: { name: { en: 'Dammam City', ar: 'مدينة الدمام' }, region: 'Eastern Province', about: { en: 'Dammam is the capital of the Eastern Province, with King Abdulaziz Port, a long Corniche and the railway station for trains to Riyadh.', ar: 'الدمام عاصمة المنطقة الشرقية، وفيها ميناء الملك عبدالعزيز وكورنيش طويل ومحطة القطار إلى الرياض.' } },
  khobar: { name: { en: 'Khobar', ar: 'الخبر' }, region: 'Eastern Province', about: { en: 'Khobar is the hotel, shopping and restaurant centre of the Eastern Province, on the Gulf coast next to Dhahran.', ar: 'الخبر مركز الفنادق والتسوق والمطاعم في المنطقة الشرقية، على ساحل الخليج بجوار الظهران.' } },
  riyadh: { name: { en: 'Riyadh', ar: 'الرياض' }, region: 'Riyadh Region', about: { en: 'Riyadh is the capital of Saudi Arabia and its main centre for business and government.', ar: 'الرياض عاصمة المملكة العربية السعودية ومركزها الرئيسي للأعمال والجهات الحكومية.' } },
  makkah: { name: { en: 'Makkah', ar: 'مكة المكرمة' }, region: 'Makkah Region', about: { en: 'Makkah is the holiest city in Islam and the destination for Umrah and Hajj.', ar: 'مكة المكرمة أقدس مدن الإسلام ووجهة العمرة والحج.' } },
};

export const dammamAirportTrips: DammamAirportTrip[] = rows.map(([slug, km, minutes, en, ar, airport]) => {
  const own = ownPage[slug];
  const city = saudiCities.find((c) => c.slug === slug);
  const cityAr = saudiCitiesAr[slug];
  if (!own && !(city && cityAr)) throw new Error(`Unknown city: ${slug}`);
  return {
    slug, km, minutes,
    ...(prices[slug] && { sar: prices[slug] }),
    name: own?.name ?? { en: city!.name, ar: cityAr.name },
    region: own?.region ?? city!.region,
    about: own?.about ?? { en: city!.about, ar: cityAr.about },
    road: { en, ar },
    ...(airport && { airport: { code: airport[0], name: { en: airport[1], ar: airport[2] }, km: airport[3] } }),
  };
});

export function getDammamAirportTrip(slug: string): DammamAirportTrip | undefined {
  return dammamAirportTrips.find((t) => t.slug === slug);
}

/** The four trips closest in distance, for links between pages */
export function nearbyTrips(trip: DammamAirportTrip): DammamAirportTrip[] {
  return dammamAirportTrips
    .filter((t) => t.slug !== trip.slug)
    .sort((a, b) => Math.abs(a.km - trip.km) - Math.abs(b.km - trip.km))
    .slice(0, 4);
}

export function tripTime(minutes: number, locale: 'en' | 'ar'): string {
  if (minutes < 60) return locale === 'ar' ? `نحو ${minutes} دقيقة` : `about ${minutes} minutes`;
  const h = Math.round(minutes / 30) / 2;
  if (locale === 'en') return `about ${h} hour${h === 1 ? '' : 's'}`;
  if (h === 1) return 'نحو ساعة';
  if (h === 2) return 'نحو ساعتين';
  return `نحو ${h} ${h > 10 ? 'ساعة' : 'ساعات'}`;
}
