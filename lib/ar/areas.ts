/** Arabic names for the areas, regions and cities used across the data files */
const names: Record<string, string> = {
  Manama: 'المنامة', Seef: 'السيف', 'Bahrain Bay': 'خليج البحرين', 'Financial Harbour': 'مرفأ البحرين المالي', Zallaq: 'الزلاق',
  Adliya: 'العدلية', Juffair: 'الجفير', 'Amwaj Islands': 'جزر أمواج', 'Amwaj Island': 'جزر أمواج', Gudaibiya: 'القضيبية', 'Diplomatic Area': 'المنطقة الدبلوماسية',
  Hamala: 'الهملة', Muharraq: 'المحرق', Karbabad: 'كرباباد', Hoora: 'الحورة', 'Al Hoora': 'الحورة', Sitra: 'سترة', Sakhir: 'الصخير',
  'Bani Jamra': 'بني جمرة', Damistan: 'دمستان', 'Diyar Al Muharraq': 'ديار المحرق', Sanabis: 'السنابس', 'Isa Town': 'مدينة عيسى',
  Riffa: 'الرفاع', 'North Riffa': 'الرفاع الشمالي', 'West Riffa': 'الرفاع الغربي', Sanad: 'سند', Busaiteen: 'البسيتين', 'Al Ekir': 'العكر',
  Zinj: 'الزنج', 'Al Mahooz': 'الماحوز', Hidd: 'الحد', Saar: 'سار', Janabiya: 'الجنبية', Awali: 'عوالي', Salmaniya: 'السلمانية',
  'Hamad Town': 'مدينة حمد', 'Zayed Town': 'مدينة زايد', 'near Manama': 'بالقرب من المنامة', 'Near Sitrah': 'بالقرب من سترة', 'Hawar Island': 'جزر حوار',
  'Capital Governorate': 'محافظة العاصمة', 'Muharraq Governorate': 'محافظة المحرق', 'Northern Governorate': 'المحافظة الشمالية', 'Southern Governorate': 'المحافظة الجنوبية',
  Dammam: 'الدمام', Khobar: 'الخبر', Dhahran: 'الظهران', Riyadh: 'الرياض', Makkah: 'مكة المكرمة', Doha: 'الدوحة', Dubai: 'دبي', 'Abu Dhabi': 'أبوظبي', Qatar: 'قطر', UAE: 'الإمارات',
  'Eastern Province': 'المنطقة الشرقية', 'Riyadh Region': 'منطقة الرياض', 'Al Qassim Region': 'منطقة القصيم', 'Hail Region': 'منطقة حائل',
  'Madinah Region': 'منطقة المدينة المنورة', 'Makkah Region': 'منطقة مكة المكرمة', 'Tabuk Region': 'منطقة تبوك', 'Al Jawf Region': 'منطقة الجوف',
  'Northern Borders Region': 'منطقة الحدود الشمالية', 'Al Baha Region': 'منطقة الباحة', 'Asir Region': 'منطقة عسير', 'Najran Region': 'منطقة نجران', 'Jazan Region': 'منطقة جازان',
  // categories
  '5★ Luxury': 'فندق 5 نجوم', '4★': 'فندق 4 نجوم', '3★': 'فندق 3 نجوم', 'Business Hotel': 'فندق أعمال', Resort: 'منتجع', 'Hotel Apartments': 'شقق فندقية',
  'Serviced Apartments': 'شقق مخدومة', 'Budget Hotel': 'فندق اقتصادي', Hotel: 'فندق', 'Business District': 'منطقة أعمال', 'Shopping Mall': 'مجمع تجاري',
  Hospital: 'مستشفى', University: 'جامعة', College: 'كلية', 'International School': 'مدرسة دولية', 'Residential Compound': 'مجمع سكني', 'Government Centre': 'مركز حكومي',
  Souq: 'سوق', 'Museum & Heritage Site': 'متحف أو موقع تراثي', Marina: 'مرسى', 'Wedding Venue': 'قاعة أفراح', Cinema: 'سينما', 'Amusement Park': 'مدينة ألعاب',
  Embassy: 'سفارة', 'Free Zone / Industrial Area': 'منطقة صناعية أو حرة', 'Golf Club': 'نادي غولف', 'Beach Club': 'شاطئ أو نادٍ',
  'International Airports': 'مطار', 'Military Air Bases': 'قاعدة جوية', 'Helipads & Airfields': 'مهبط مروحيات',
};

/** Translates one name, or a comma-separated list such as "Zinj, Manama". Fails the build when a name is missing. */
export function ar(value: string): string {
  if (names[value]) return names[value];
  return value
    .split(', ')
    .map((part) => {
      if (!names[part]) throw new Error(`Missing Arabic name: ${part}`);
      return names[part];
    })
    .join('، ');
}
