export interface NavLink { name: string; href: string }
export interface NavItem { name: string; href?: string; links?: NavLink[] }

const en: NavItem[] = [
  {
    name: 'Services',
    links: [
      { name: 'Airport transfer', href: '/airport-transfer' },
      { name: 'City taxi', href: '/city-taxi' },
      { name: 'Hire by the hour', href: '/city-tour' },
      { name: 'Hotel pickup', href: '/hotel-pickup' },
      { name: 'Chauffeur service', href: '/chauffeur-service' },
      { name: 'Corporate travel', href: '/corporate-travel' },
      { name: 'Weddings and events', href: '/wedding-transport' },
      { name: 'Student transport', href: '/student-transport' },
      { name: 'Pet transport', href: '/pet-transport' },
      { name: 'Compare cars', href: '/compare-cars' },
    ],
  },
  {
    name: 'Routes',
    links: [
      { name: 'Trip planner', href: '/trip-planner' },
      { name: 'Tour plans', href: '/tour-plans' },
      { name: 'Saudi Causeway crossing', href: '/saudi-causeway' },
      { name: 'Bahrain to Khobar', href: '/bahrain-to-khobar-taxi' },
      { name: 'Bahrain to Dammam', href: '/bahrain-to-dammam-taxi' },
      { name: 'Bahrain to Dammam Airport', href: '/bahrain-to-dammam-airport-taxi' },
      { name: 'Bahrain to Riyadh', href: '/manama-to-riyadh-taxi' },
      { name: 'Bahrain to Makkah', href: '/bahrain-to-makkah-umrah-taxi' },
      { name: 'Bahrain to Doha', href: '/bahrain-to-doha-taxi' },
      { name: 'Bahrain to Kuwait', href: '/bahrain-to-kuwait-taxi' },
      { name: 'Doha to Riyadh', href: '/doha-to-riyadh-taxi' },
      { name: 'Dubai to Riyadh', href: '/dubai-to-riyadh-taxi' },
      { name: 'Abu Dhabi to Riyadh', href: '/abu-dhabi-to-riyadh-taxi' },
      { name: 'All Gulf road routes', href: '/gulf-road-trips' },
      { name: 'Saudi Arabia to Bahrain', href: '/saudi-to-bahrain-taxi' },
    ],
  },
  {
    name: 'Locations',
    links: [
      { name: 'Areas in Bahrain', href: '/locations' },
      { name: 'Bahrain hotels', href: '/bahrain-hotel-transfer' },
      { name: 'Bahrain airports', href: '/airports' },
      { name: 'Saudi cities', href: '/saudi-city-transfer' },
      { name: 'Saudi airports', href: '/saudi-arabia-airports' },
      { name: 'Dammam Airport taxi', href: '/dammam-airport-taxi' },
      { name: 'Doha, Dubai and Abu Dhabi', href: '/gcc-city-transfer' },
      { name: 'Things to do in Bahrain', href: '/things-to-do' },
    ],
  },
  { name: 'Fleet', href: '/fleet' },
  { name: 'Fares', href: '/fare-calculator' },
  {
    name: 'Company',
    links: [
      { name: 'About us', href: '/about' },
      { name: 'Travel guides', href: '/blog' },
      { name: 'Help center', href: '/help-center' },
      { name: 'Contact', href: '/contact' },
      { name: 'Saved trips', href: '/saved' },
    ],
  },
];

const ar: NavItem[] = [
  {
    name: 'الخدمات',
    links: [
      { name: 'توصيل المطار', href: '/ar/airport-transfer' },
      { name: 'تاكسي المدينة', href: '/ar/city-taxi' },
      { name: 'الاستئجار بالساعة', href: '/ar/city-tour' },
      { name: 'التوصيل من الفندق', href: '/ar/hotel-pickup' },
      { name: 'خدمة السائق الخاص', href: '/ar/chauffeur-service' },
      { name: 'نقل الشركات', href: '/ar/corporate-travel' },
      { name: 'الأعراس والمناسبات', href: '/ar/wedding-transport' },
      { name: 'نقل الطلاب', href: '/ar/student-transport' },
      { name: 'نقل الحيوانات الأليفة', href: '/ar/pet-transport' },
      { name: 'مقارنة السيارات', href: '/ar/compare-cars' },
    ],
  },
  {
    name: 'الرحلات',
    links: [
      { name: 'مخطط الرحلة', href: '/ar/trip-planner' },
      { name: 'برامج الرحلات', href: '/ar/tour-plans' },
      { name: 'عبور جسر الملك فهد', href: '/ar/saudi-causeway' },
      { name: 'البحرين إلى الخبر', href: '/ar/bahrain-to-khobar-taxi' },
      { name: 'البحرين إلى الدمام', href: '/ar/bahrain-to-dammam-taxi' },
      { name: 'البحرين إلى مطار الدمام', href: '/ar/bahrain-to-dammam-airport-taxi' },
      { name: 'البحرين إلى الرياض', href: '/ar/manama-to-riyadh-taxi' },
      { name: 'البحرين إلى مكة المكرمة', href: '/ar/bahrain-to-makkah-umrah-taxi' },
      { name: 'البحرين إلى الدوحة', href: '/ar/bahrain-to-doha-taxi' },
      { name: 'البحرين إلى الكويت', href: '/ar/bahrain-to-kuwait-taxi' },
      { name: 'الدوحة إلى الرياض', href: '/ar/doha-to-riyadh-taxi' },
      { name: 'دبي إلى الرياض', href: '/ar/dubai-to-riyadh-taxi' },
      { name: 'أبوظبي إلى الرياض', href: '/ar/abu-dhabi-to-riyadh-taxi' },
      { name: 'كل الطرق البرية في الخليج', href: '/ar/gulf-road-trips' },
      { name: 'من السعودية إلى البحرين', href: '/ar/saudi-to-bahrain-taxi' },
    ],
  },
  {
    name: 'المناطق',
    links: [
      { name: 'مناطق البحرين', href: '/ar/locations' },
      { name: 'فنادق البحرين', href: '/ar/bahrain-hotel-transfer' },
      { name: 'مطارات البحرين', href: '/ar/airports' },
      { name: 'مدن السعودية', href: '/ar/saudi-city-transfer' },
      { name: 'مطارات السعودية', href: '/ar/saudi-arabia-airports' },
      { name: 'تاكسي مطار الدمام', href: '/ar/dammam-airport-taxi' },
      { name: 'الدوحة ودبي وأبوظبي', href: '/ar/gcc-city-transfer' },
      { name: 'أماكن تزورها في البحرين', href: '/ar/things-to-do' },
    ],
  },
  { name: 'الأسطول', href: '/ar/fleet' },
  { name: 'الأسعار', href: '/ar/fare-calculator' },
  {
    name: 'الشركة',
    links: [
      { name: 'من نحن', href: '/ar/about' },
      { name: 'أدلة السفر', href: '/ar/blog' },
      { name: 'مركز المساعدة', href: '/ar/help-center' },
      { name: 'اتصل بنا', href: '/ar/contact' },
      { name: 'المحفوظات', href: '/ar/saved' },
    ],
  },
];

export const navigation = { en, ar };
