import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { LogoSVG } from './logo-svg';
import { PHONE_DISPLAY, TEL_HREF } from '@/lib/contact';
import { bookingHref } from '@/lib/offers';
import { WhatsAppIcon } from './whatsapp-icon';

const companyLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Service Areas', href: '/locations' },
  { name: 'Travel Guides', href: '/blog' },
  { name: 'Help Center', href: '/help-center' },
  { name: 'Book a Taxi', href: '/contact' },
  { name: 'Our Fleet', href: '/fleet' },
  { name: 'Compare Cars', href: '/compare-cars' },
  { name: 'Trip Planner', href: '/trip-planner' },
  { name: 'Tour Plans', href: '/tour-plans' },
];
const serviceLinks = [
  { name: 'Airport Transfers', href: '/airport-transfer' },
  { name: 'City Taxi', href: '/city-taxi' },
  { name: 'Corporate Travel', href: '/corporate-travel' },
  { name: 'Hotel Pickup', href: '/hotel-pickup' },
  { name: 'Chauffeur Service', href: '/chauffeur-service' },
  { name: 'Executive Car with Driver', href: '/chauffeur-services/executive-chauffeur' },
  { name: 'Hire-by-Hour / City Tours', href: '/city-tour' },
  { name: 'Wedding & Event Transport', href: '/wedding-transport' },
  { name: 'Saudi Causeway', href: '/saudi-causeway' },
  { name: 'Student Transport', href: '/student-transport' },
  { name: 'Pet-Friendly Rides', href: '/pet-transport' },
];
const routeLinks = [
  { name: 'Bahrain to Dammam', href: '/bahrain-to-dammam-taxi' },
  { name: 'Dammam to Bahrain', href: '/dammam-to-bahrain-taxi' },
  { name: 'Bahrain to Dammam Airport (DMM)', href: '/bahrain-to-dammam-airport-taxi' },
  { name: 'Dammam Airport (DMM) to Bahrain', href: '/dammam-airport-to-bahrain-taxi' },
  { name: 'Bahrain to Riyadh', href: '/manama-to-riyadh-taxi' },
  { name: 'Riyadh to Bahrain', href: '/riyadh-to-bahrain-taxi' },
  { name: 'Doha to Riyadh', href: '/doha-to-riyadh-taxi' },
  { name: 'Dubai to Riyadh', href: '/dubai-to-riyadh-taxi' },
  { name: 'Abu Dhabi to Riyadh', href: '/abu-dhabi-to-riyadh-taxi' },
  { name: 'Bahrain to Khobar', href: '/bahrain-to-khobar-taxi' },
  { name: 'Khobar to Bahrain', href: '/khobar-to-bahrain-taxi' },
  { name: 'Bahrain to Makkah (Umrah)', href: '/bahrain-to-makkah-umrah-taxi' },
  { name: 'Makkah to Bahrain (Return)', href: '/makkah-to-bahrain-taxi' },
  { name: 'Bahrain to Kuwait', href: '/bahrain-to-kuwait-taxi' },
  { name: 'Kuwait to Bahrain', href: '/kuwait-to-bahrain-taxi' },
  { name: 'Bahrain to Doha (Qatar)', href: '/bahrain-to-doha-taxi' },
  { name: 'Bahrain to Dubai', href: '/bahrain-to-dubai-taxi' },
  { name: 'Bahrain to Abu Dhabi', href: '/bahrain-to-abu-dhabi-taxi' },
];
const directoryLinks = [
  { name: 'All Saudi Arabia Airports', href: '/saudi-arabia-airports' },
  { name: 'Dammam Airport to Saudi Cities', href: '/dammam-airport-taxi' },
  { name: 'All Doha, Dubai & Abu Dhabi', href: '/gcc-city-transfer' },
  { name: 'Bahrain to Saudi Cities', href: '/saudi-city-transfer' },
  { name: 'Saudi Cities to Bahrain', href: '/saudi-to-bahrain-taxi' },
  { name: 'All Dammam Hotels', href: '/dammam-hotel-transfer' },
  { name: 'All Khobar Hotels', href: '/khobar-hotel-transfer' },
  { name: 'Dammam Train Station', href: '/dammam-train-station-to-bahrain-taxi' },
  { name: 'Dammam, Khobar & Dhahran Directory', href: '/saudi-golden-triangle-transfer' },
  { name: 'All Bahrain Hotels', href: '/bahrain-hotel-transfer' },
  { name: 'All Bahrain Business Districts', href: '/bahrain-business-transfer' },
  { name: 'All Bahrain Landmarks', href: '/bahrain-landmark-transfer' },
  { name: 'All Malls & Entertainment', href: '/bahrain-venue-transfer' },
  { name: 'All Hospitals & Govt Centres', href: '/bahrain-service-transfer' },
  { name: 'All Residential & Clubs', href: '/bahrain-residential-transfer' },
  { name: 'All Embassies & Free Zones', href: '/bahrain-embassy-transfer' },
  { name: 'All Souqs & Heritage Sites', href: '/bahrain-heritage-transfer' },
  { name: 'All Schools & Universities', href: '/school-transfer' },
];
const companyLinksAr = [
  { name: 'الرئيسية', href: '/ar' },
  { name: 'من نحن', href: '/ar/about' },
  { name: 'مناطق الخدمة', href: '/ar/locations' },
  { name: 'أدلة السفر', href: '/ar/blog' },
  { name: 'مركز المساعدة', href: '/ar/help-center' },
  { name: 'احجز تاكسي', href: '/ar/contact' },
  { name: 'الأسطول', href: '/ar/fleet' },
  { name: 'حاسبة الأجرة', href: '/ar/fare-calculator' },
  { name: 'مقارنة السيارات', href: '/ar/compare-cars' },
  { name: 'مخطط الرحلة', href: '/ar/trip-planner' },
  { name: 'برامج الرحلات', href: '/ar/tour-plans' },
];
const serviceLinksAr = [
  { name: 'توصيل المطار', href: '/ar/airport-transfer' },
  { name: 'تاكسي داخل المدينة', href: '/ar/city-taxi' },
  { name: 'نقل الشركات', href: '/ar/corporate-travel' },
  { name: 'الاستقبال من الفنادق', href: '/ar/hotel-pickup' },
  { name: 'السائق الخاص', href: '/ar/chauffeur-service' },
  { name: 'سيارة تنفيذية مع سائق', href: '/ar/chauffeur-services/executive-chauffeur' },
  { name: 'كل خدمات السائق', href: '/ar/chauffeur-services' },
  { name: 'بالساعة وجولات المدينة', href: '/ar/city-tour' },
  { name: 'الأعراس والمناسبات', href: '/ar/wedding-transport' },
  { name: 'جسر الملك فهد', href: '/ar/saudi-causeway' },
  { name: 'نقل الطلاب', href: '/ar/student-transport' },
  { name: 'نقل الحيوانات الأليفة', href: '/ar/pet-transport' },
];
const routeLinksAr = [
  { name: 'البحرين إلى الدمام', href: '/ar/bahrain-to-dammam-taxi' },
  { name: 'الدمام إلى البحرين', href: '/ar/dammam-to-bahrain-taxi' },
  { name: 'البحرين إلى مطار الدمام', href: '/ar/bahrain-to-dammam-airport-taxi' },
  { name: 'مطار الدمام إلى البحرين', href: '/ar/dammam-airport-to-bahrain-taxi' },
  { name: 'البحرين إلى الرياض', href: '/ar/manama-to-riyadh-taxi' },
  { name: 'الرياض إلى البحرين', href: '/ar/riyadh-to-bahrain-taxi' },
  { name: 'الدوحة إلى الرياض', href: '/ar/doha-to-riyadh-taxi' },
  { name: 'دبي إلى الرياض', href: '/ar/dubai-to-riyadh-taxi' },
  { name: 'أبوظبي إلى الرياض', href: '/ar/abu-dhabi-to-riyadh-taxi' },
  { name: 'البحرين إلى الخبر', href: '/ar/bahrain-to-khobar-taxi' },
  { name: 'الخبر إلى البحرين', href: '/ar/khobar-to-bahrain-taxi' },
  { name: 'البحرين إلى مكة (عمرة)', href: '/ar/bahrain-to-makkah-umrah-taxi' },
  { name: 'مكة إلى البحرين', href: '/ar/makkah-to-bahrain-taxi' },
  { name: 'البحرين إلى الكويت', href: '/ar/bahrain-to-kuwait-taxi' },
  { name: 'الكويت إلى البحرين', href: '/ar/kuwait-to-bahrain-taxi' },
  { name: 'البحرين إلى الدوحة', href: '/ar/bahrain-to-doha-taxi' },
  { name: 'البحرين إلى دبي', href: '/ar/bahrain-to-dubai-taxi' },
  { name: 'البحرين إلى أبوظبي', href: '/ar/bahrain-to-abu-dhabi-taxi' },
];
const directoryLinksAr = [
  { name: 'مطارات السعودية', href: '/ar/saudi-arabia-airports' },
  { name: 'مطار الدمام إلى مدن السعودية', href: '/ar/dammam-airport-taxi' },
  { name: 'مطارات البحرين', href: '/ar/airports' },
  { name: 'الدوحة ودبي وأبوظبي', href: '/ar/gcc-city-transfer' },
  { name: 'البحرين إلى مدن السعودية', href: '/ar/saudi-city-transfer' },
  { name: 'مدن السعودية إلى البحرين', href: '/ar/saudi-to-bahrain-taxi' },
  { name: 'فنادق الدمام', href: '/ar/dammam-hotel-transfer' },
  { name: 'فنادق الخبر', href: '/ar/khobar-hotel-transfer' },
  { name: 'محطة قطار الدمام', href: '/ar/dammam-train-station-to-bahrain-taxi' },
  { name: 'وجهات الدمام والخبر والظهران', href: '/ar/saudi-golden-triangle-transfer' },
  { name: 'فنادق البحرين', href: '/ar/bahrain-hotel-transfer' },
  { name: 'مناطق الأعمال', href: '/ar/bahrain-business-transfer' },
  { name: 'المعالم', href: '/ar/bahrain-landmark-transfer' },
  { name: 'المجمعات والترفيه', href: '/ar/bahrain-venue-transfer' },
  { name: 'المستشفيات والمراكز الحكومية', href: '/ar/bahrain-service-transfer' },
  { name: 'المجمعات السكنية والأندية', href: '/ar/bahrain-residential-transfer' },
  { name: 'السفارات والمناطق الصناعية', href: '/ar/bahrain-embassy-transfer' },
  { name: 'الأسواق والتراث', href: '/ar/bahrain-heritage-transfer' },
  { name: 'المدارس والجامعات', href: '/ar/school-transfer' },
];
const socialLinks = [
  { name: 'Facebook', href: 'https://facebook.com/bahraintransportgroup', Icon: Facebook },
  { name: 'Instagram', href: 'https://instagram.com/bahraintransportgroup', Icon: Instagram },
  { name: 'Twitter', href: 'https://twitter.com/bahraintransport', Icon: Twitter },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/bahraintransportgroup', Icon: Linkedin },
];

interface FooterProps {
  locale?: 'en' | 'ar';
}

export function Footer({ locale = 'en' }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const isArabic = locale === 'ar';

  const prefix = isArabic ? '/ar' : '';
  const columns = isArabic
    ? [
        { title: 'الشركة', links: companyLinksAr },
        { title: 'الخدمات', links: serviceLinksAr },
        { title: 'الرحلات', links: routeLinksAr },
        { title: 'الأدلة', links: directoryLinksAr },
      ]
    : [
        { title: 'Company', links: companyLinks },
        { title: 'Services', links: serviceLinks },
        { title: 'Routes', links: routeLinks },
        { title: 'Directories', links: directoryLinks },
      ];

  return (
    <footer className="border-t border-ink-line bg-ink pb-16 text-slate-300 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-ink-line pb-12 lg:grid-cols-[1.2fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoSVG className="h-12 w-12 shrink-0 rounded-full" />
              <p className="font-display text-xl text-white">{isArabic ? 'بحرين ترانسبورت جروب' : 'Bahrain Transport Group'}</p>
            </div>
            <p className="mt-4 max-w-sm leading-relaxed">
              {isArabic
                ? 'سيارات خاصة مع سائق في البحرين والسعودية والخليج، على مدار 24 ساعة.'
                : 'Private taxis and chauffeur cars across Bahrain, Saudi Arabia and the Gulf, 24 hours a day.'}
            </p>
            <div className="mt-5 flex gap-2">
              {socialLinks.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={`Bahrain Transport Group ${name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-md border border-ink-line transition-colors hover:border-gold hover:text-gold-light"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <address className="space-y-4 not-italic">
            <div>
              <a href={bookingHref(isArabic ? 'ar' : 'en')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-lg text-white hover:text-gold-light lg:hidden">
                <WhatsAppIcon className="h-5 w-5 shrink-0 text-gold" />
                {isArabic ? 'راسلنا على واتساب' : 'Message on WhatsApp'}
              </a>
              <a href={TEL_HREF} className="hidden items-center gap-3 text-lg text-white hover:text-gold-light lg:flex" itemProp="telephone">
                <Phone className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </div>
            <a href="mailto:info@bahraintransportgroup.com" className="flex items-center gap-3 break-all hover:text-gold-light" itemProp="email">
              <Mail className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              info@bahraintransportgroup.com
            </a>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span>
                <span itemProp="streetAddress">{isArabic ? 'مبنى 1131، طريق 2113' : 'Building 1131, Road 2113'}</span>
                <br />
                <span itemProp="addressLocality">{isArabic ? 'مجمع 321، المنامة' : 'Block 321, Manama'}</span>{isArabic ? '، ' : ', '}
                <span itemProp="addressCountry">{isArabic ? 'البحرين' : 'Bahrain'}</span>
              </span>
            </p>
          </address>

          <iframe
            title={isArabic ? 'خريطة المنامة، البحرين' : 'Map of Manama, Bahrain'}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114510.82583856236!2d50.45719369931792!3d26.242781442008888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49a5826fdb2bb1%3A0xe9f79b1adfb4f3c0!2sManama%2C%20Bahrain!5e0!3m2!1sen!2sus!4v1714420000000!5m2!1sen!2sus"
            className="h-44 w-full rounded-lg border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="font-semibold text-white">{column.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-gold-light">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-ink-line pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {isArabic ? 'بحرين ترانسبورت جروب™. جميع الحقوق محفوظة.' : 'Bahrain Transport Group™. All rights reserved.'}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a href="https://trustpilot.com/review/bahraintransportgroup.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Trustpilot</a>
            <a href="https://tripadvisor.com/Profile/bahraintransport" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">TripAdvisor</a>
            <Link href="/sitemap.xml" className="hover:text-gold-light">{isArabic ? 'خريطة الموقع' : 'Sitemap'}</Link>
            <Link href={`${prefix}/privacy-policy`} className="hover:text-gold-light">{isArabic ? 'سياسة الخصوصية' : 'Privacy'}</Link>
            <Link href={`${prefix}/terms-and-conditions`} className="hover:text-gold-light">{isArabic ? 'الشروط والأحكام' : 'Terms'}</Link>
            <Link href="/photo-credits" className="hover:text-gold-light">{isArabic ? 'مصادر الصور' : 'Photo credits'}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
