import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { LogoSVG } from './logo-svg';
import { PHONE_DISPLAY, TEL_HREF } from '@/lib/contact';

const companyLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Service Areas', href: '/locations' },
  { name: 'Travel Guides', href: '/blog' },
  { name: 'Help Center', href: '/help-center' },
  { name: 'Book a Taxi', href: '/contact' },
  { name: 'Our Fleet', href: '/fleet' },
];
const serviceLinks = [
  { name: 'Airport Transfers', href: '/airport-transfer' },
  { name: 'City Taxi', href: '/city-taxi' },
  { name: 'Corporate Travel', href: '/corporate-travel' },
  { name: 'Hotel Pickup', href: '/hotel-pickup' },
  { name: 'Chauffeur Service', href: '/chauffeur-service' },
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
  { name: 'Bahrain to Khobar', href: '/bahrain-to-khobar-taxi' },
  { name: 'Khobar to Bahrain', href: '/khobar-to-bahrain-taxi' },
  { name: 'Bahrain to Makkah (Umrah)', href: '/bahrain-to-makkah-umrah-taxi' },
  { name: 'Makkah to Bahrain (Return)', href: '/makkah-to-bahrain-taxi' },
  { name: 'Bahrain to Kuwait', href: '/bahrain-to-kuwait-taxi' },
  { name: 'Bahrain to Doha (Qatar)', href: '/bahrain-to-doha-taxi' },
  { name: 'Bahrain to Dubai', href: '/bahrain-to-dubai-taxi' },
  { name: 'Bahrain to Abu Dhabi', href: '/bahrain-to-abu-dhabi-taxi' },
];
const directoryLinks = [
  { name: 'All Saudi Arabia Airports', href: '/saudi-arabia-airports' },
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

  if (isArabic) {
    return (
      <footer className="bg-ink border-t border-ink-line pb-14 lg:pb-0" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <LogoSVG className="w-12 h-12 rounded-full shrink-0" />
                <h3 className="text-xl font-bold text-white">
                  بحرين ترانسبورت جروب
                </h3>
              </div>
              <p className="text-slate-300 text-sm mb-4">
                أفضل خدمة تاكسي فاخرة في البحرين. متوفرون على مدار 24 ساعة لتوصيل المطار والتنقل داخل المدينة في جميع المحافظات.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 mb-6">
                <li><Link href="/ar" className="text-slate-300 hover:text-gold-light transition-colors text-sm">الرئيسية</Link></li>
                <li><Link href="/ar/about" className="text-slate-300 hover:text-gold-light transition-colors text-sm">من نحن</Link></li>
                <li><Link href="/ar/fleet" className="text-slate-300 hover:text-gold-light transition-colors text-sm">الأسطول</Link></li>
                <li><Link href="/ar/help-center" className="text-gold font-bold hover:text-gold-light transition-colors text-sm">مركز المساعدة</Link></li>
                <li><Link href="/ar/contact" className="text-slate-300 hover:text-gold-light transition-colors text-sm">احجز تاكسي</Link></li>
              </ul>

              <h4 className="text-white font-semibold mb-4 text-xs uppercase tracking-widest text-slate-400">خدماتنا</h4>
              <ul className="space-y-2">
                <li><Link href="/ar/airport-transfer" className="text-slate-300 hover:text-gold-light transition-colors text-sm">توصيل المطار</Link></li>
                <li><Link href="/ar/city-taxi" className="text-slate-300 hover:text-gold-light transition-colors text-sm">تاكسي داخل المدينة</Link></li>
                <li><Link href="/ar/corporate-travel" className="text-slate-300 hover:text-gold-light transition-colors text-sm">نقل الشركات</Link></li>
                <li><Link href="/ar/hotel-pickup" className="text-slate-300 hover:text-gold-light transition-colors text-sm">استقبال من الفندق</Link></li>
                <li><Link href="/ar/chauffeur-service" className="text-slate-300 hover:text-gold-light transition-colors text-sm">خدمة السائق الخاص</Link></li>
                <li><Link href="/ar/city-tour" className="text-slate-300 hover:text-gold-light transition-colors text-sm">استئجار بالساعة</Link></li>
                <li><Link href="/ar/wedding-transport" className="text-slate-300 hover:text-gold-light transition-colors text-sm">نقل الأعراس</Link></li>
                <li><Link href="/ar/student-transport" className="text-slate-300 hover:text-gold-light transition-colors text-sm">نقل الطلاب</Link></li>
                <li><Link href="/ar/pet-transport" className="text-slate-300 hover:text-gold-light transition-colors text-sm">نقل الحيوانات الأليفة</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">المسارات الحدودية</h4>
              <ul className="space-y-2 mb-6">
                <li><Link href="/ar/bahrain-to-dammam-taxi" className="text-slate-300 hover:text-gold-light transition-colors text-sm">البحرين إلى الدمام</Link></li>
                <li><Link href="/ar/dammam-to-bahrain-taxi" className="text-slate-300 hover:text-gold-light transition-colors text-sm">الدمام إلى البحرين</Link></li>
                <li><Link href="/ar/manama-to-riyadh-taxi" className="text-slate-300 hover:text-gold-light transition-colors text-sm">البحرين إلى الرياض</Link></li>
                <li><Link href="/ar/riyadh-to-bahrain-taxi" className="text-slate-300 hover:text-gold-light transition-colors text-sm">الرياض إلى البحرين</Link></li>
                <li><Link href="/ar/bahrain-to-khobar-taxi" className="text-slate-300 hover:text-gold-light transition-colors text-sm">البحرين إلى الخبر</Link></li>
                <li><Link href="/ar/saudi-causeway" className="text-slate-300 hover:text-gold-light transition-colors text-sm">جسر الملك فهد</Link></li>
              </ul>

              <h4 className="text-white font-semibold mb-4">الأسعار</h4>
              <ul className="space-y-2 mb-6">
                <li><Link href="/ar/fare-calculator" className="text-slate-300 hover:text-gold-light transition-colors text-sm">حاسبة الأجرة</Link></li>
              </ul>

              <h4 className="text-white font-semibold mb-4">السمعة الموثقة</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://trustpilot.com/review/bahraintransportgroup.com" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-gold-light transition-colors text-sm flex items-center gap-2">
                    Trustpilot
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">معلومات التواصل</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-slate-400 text-xs uppercase tracking-tighter">الهاتف / واتساب (24/7)</p>
                    <a href="https://wa.me/97335319157" className="text-white font-bold hover:text-gold-light transition-colors text-sm" dir="ltr">
                      +973 3531 9157
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-slate-400 text-xs">الدعم المباشر</p>
                    <a href="mailto:info@bahraintransportgroup.com" className="text-white hover:text-gold-light transition-colors text-sm break-all" dir="ltr">
                      info@bahraintransportgroup.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-white text-sm font-bold">المكتب الرئيسي</p>
                    <p className="text-slate-300 text-sm">مبنى 1131، طريق 2113، مجمع 321، المنامة، البحرين</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-ink-line pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-slate-400 text-sm">
                © {currentYear} بحرين ترانسبورت جروب™. جميع الحقوق محفوظة.
              </p>
              <div className="flex items-center gap-6">
                <Link href="/privacy-policy" className="text-slate-400 hover:text-gold-light text-sm transition-colors">سياسة الخصوصية</Link>
                <Link href="/terms-and-conditions" className="text-slate-400 hover:text-gold-light text-sm transition-colors">الشروط والأحكام</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  const columns = [
    { title: 'Company', links: companyLinks },
    { title: 'Services', links: serviceLinks },
    { title: 'Routes', links: routeLinks },
    { title: 'Directories', links: directoryLinks },
  ];

  return (
    <footer className="border-t border-ink-line bg-ink pb-14 text-slate-300 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-ink-line pb-12 lg:grid-cols-[1.2fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoSVG className="h-12 w-12 shrink-0 rounded-full" />
              <p className="font-display text-xl text-white">Bahrain Transport Group</p>
            </div>
            <p className="mt-4 max-w-sm leading-relaxed">
              Private taxis and chauffeur cars across Bahrain, Saudi Arabia and the Gulf, 24 hours a day.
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
            <a href={TEL_HREF} className="flex items-center gap-3 text-lg text-white hover:text-gold-light" itemProp="telephone">
              <Phone className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
            <a href="mailto:info@bahraintransportgroup.com" className="flex items-center gap-3 break-all hover:text-gold-light" itemProp="email">
              <Mail className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              info@bahraintransportgroup.com
            </a>
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <span>
                <span itemProp="streetAddress">Building 1131, Road 2113</span>
                <br />
                <span itemProp="addressLocality">Block 321, Manama</span>, <span itemProp="addressCountry">Bahrain</span>
              </span>
            </p>
          </address>

          <iframe
            title="Map of Manama, Bahrain"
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
          <p>© {currentYear} Bahrain Transport Group™. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a href="https://trustpilot.com/review/bahraintransportgroup.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Trustpilot</a>
            <a href="https://tripadvisor.com/Profile/bahraintransport" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">TripAdvisor</a>
            <Link href="/sitemap.xml" className="hover:text-gold-light">Sitemap</Link>
            <Link href="/privacy-policy" className="hover:text-gold-light">Privacy</Link>
            <Link href="/terms-and-conditions" className="hover:text-gold-light">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
