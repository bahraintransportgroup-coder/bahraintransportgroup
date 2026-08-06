import Link from 'next/link';
import { Car, Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { governorates } from '@/lib/locations';
import { LogoSVG } from './logo-svg';

interface FooterProps {
  locale?: 'en' | 'ar';
}

export function Footer({ locale = 'en' }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const isArabic = locale === 'ar';

  if (isArabic) {
    return (
      <footer className="bg-white border-t border-slate-200" dir="rtl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <LogoSVG className="w-12 h-12 rounded-full shrink-0" />
                <h3 className="text-xl font-bold bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                  بحرين ترانسبورت جروب
                </h3>
              </div>
              <p className="text-slate-600 text-sm mb-4">
                أفضل خدمة تاكسي فاخرة في البحرين. متوفرون على مدار 24 ساعة لتوصيل المطار والتنقل داخل المدينة في جميع المحافظات.
              </p>
            </div>

            <div>
              <h4 className="text-slate-900 font-semibold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 mb-6">
                <li><Link href="/ar" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">الرئيسية</Link></li>
                <li><Link href="/ar/about" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">من نحن</Link></li>
                <li><Link href="/ar/fleet" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">الأسطول</Link></li>
                <li><Link href="/ar/help-center" className="text-amber-600 font-bold hover:text-amber-700 transition-colors text-sm">مركز المساعدة</Link></li>
                <li><Link href="/ar/contact" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">احجز تاكسي</Link></li>
              </ul>

              <h4 className="text-slate-900 font-semibold mb-4 text-xs uppercase tracking-widest text-slate-400">خدماتنا</h4>
              <ul className="space-y-2">
                <li><Link href="/ar/airport-transfer" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">توصيل المطار</Link></li>
                <li><Link href="/ar/city-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">تاكسي داخل المدينة</Link></li>
                <li><Link href="/ar/corporate-travel" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">نقل الشركات</Link></li>
                <li><Link href="/ar/hotel-pickup" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">استقبال من الفندق</Link></li>
                <li><Link href="/ar/chauffeur-service" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">خدمة السائق الخاص</Link></li>
                <li><Link href="/ar/city-tour" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">استئجار بالساعة</Link></li>
                <li><Link href="/ar/wedding-transport" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">نقل الأعراس</Link></li>
                <li><Link href="/ar/student-transport" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">نقل الطلاب</Link></li>
                <li><Link href="/ar/pet-transport" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">نقل الحيوانات الأليفة</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-slate-900 font-semibold mb-4">المسارات الحدودية</h4>
              <ul className="space-y-2 mb-6">
                <li><Link href="/ar/bahrain-to-dammam-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">البحرين إلى الدمام</Link></li>
                <li><Link href="/ar/dammam-to-bahrain-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">الدمام إلى البحرين</Link></li>
                <li><Link href="/ar/manama-to-riyadh-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">البحرين إلى الرياض</Link></li>
                <li><Link href="/ar/riyadh-to-bahrain-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">الرياض إلى البحرين</Link></li>
                <li><Link href="/ar/bahrain-to-khobar-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">البحرين إلى الخبر</Link></li>
                <li><Link href="/ar/saudi-causeway" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">جسر الملك فهد</Link></li>
              </ul>

              <h4 className="text-slate-900 font-semibold mb-4">الأسعار</h4>
              <ul className="space-y-2 mb-6">
                <li><Link href="/ar/fare-calculator" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">حاسبة الأجرة</Link></li>
              </ul>

              <h4 className="text-slate-900 font-semibold mb-4">السمعة الموثقة</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://trustpilot.com/review/bahraintransportgroup.com" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-amber-600 transition-colors text-sm flex items-center gap-2">
                    <span className="text-green-500">★</span> 4.9 على Trustpilot
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-slate-900 font-semibold mb-4">معلومات التواصل</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-tighter">الهاتف / واتساب (24/7)</p>
                    <a href="https://wa.me/97334427708" className="text-slate-900 font-bold hover:text-amber-600 transition-colors text-sm" dir="ltr">
                      +973 3442 7708
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-slate-500 text-xs">الدعم المباشر</p>
                    <a href="mailto:info@bahraintransportgroup.com" className="text-slate-900 hover:text-amber-600 transition-colors text-sm break-all" dir="ltr">
                      info@bahraintransportgroup.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-slate-900 text-sm font-bold">المكتب الرئيسي</p>
                    <p className="text-slate-600 text-sm">مبنى 1131، طريق 2113، مجمع 321، المنامة، البحرين</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-slate-500 text-sm">
                © {currentYear} بحرين ترانسبورت جروب™. جميع الحقوق محفوظة.
              </p>
              <div className="flex items-center gap-6">
                <Link href="/privacy-policy" className="text-slate-400 hover:text-amber-600 text-sm transition-colors">سياسة الخصوصية</Link>
                <Link href="/terms-and-conditions" className="text-slate-400 hover:text-amber-600 text-sm transition-colors">الشروط والأحكام</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <LogoSVG className="w-12 h-12 rounded-full shrink-0" />
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-amber-600 to-orange-700 bg-clip-text text-transparent">
                  Bahrain Transport Group
                </h3>
              </div>
            </div>
            <p className="text-slate-600 text-sm mb-4">
              BEST premium taxi service in Bahrain. Available 24/7 Near Me for airport transfers and city rides across all governorates.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://facebook.com/bahraintransportgroup"
                className="w-10 h-10 rounded-full bg-slate-50 hover:bg-amber-50 flex items-center justify-center transition-colors border border-slate-100"
                aria-label="Bahrain Transport Group Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook className="w-5 h-5 text-slate-600 hover:text-amber-600" />
              </a>
              <a
                href="https://instagram.com/bahraintransportgroup"
                className="w-10 h-10 rounded-full bg-slate-50 hover:bg-amber-50 flex items-center justify-center transition-colors border border-slate-100"
                aria-label="Bahrain Transport Group Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="w-5 h-5 text-slate-600 hover:text-amber-600" />
              </a>
              <a
                href="https://twitter.com/bahraintransport"
                className="w-10 h-10 rounded-full bg-slate-50 hover:bg-amber-50 flex items-center justify-center transition-colors border border-slate-100"
                aria-label="Bahrain Transport Group Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="w-5 h-5 text-slate-600 hover:text-amber-600" />
              </a>
              <a
                href="https://linkedin.com/company/bahraintransportgroup"
                className="w-10 h-10 rounded-full bg-slate-50 hover:bg-amber-50 flex items-center justify-center transition-colors border border-slate-100"
                aria-label="Bahrain Transport Group LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="w-5 h-5 text-slate-600 hover:text-amber-600" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-slate-900 font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 mb-6">
              <li><Link href="/" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Home</Link></li>
              <li><Link href="/about" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">About Us</Link></li>
              <li><Link href="/locations" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Service Areas</Link></li>
              <li><Link href="/blog" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Travel Guides</Link></li>
              <li><Link href="/help-center" className="text-amber-600 font-bold hover:text-amber-700 transition-colors text-sm">AI Help Center</Link></li>
              <li><Link href="/contact" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Book a Taxi</Link></li>
            </ul>

            <h4 className="text-slate-900 font-semibold mb-4 text-xs uppercase tracking-widest text-slate-400">Our Services</h4>
            <ul className="space-y-2">
              <li><Link href="/airport-transfer" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Airport Transfers</Link></li>
              <li><Link href="/city-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">City Taxi</Link></li>
              <li><Link href="/corporate-travel" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Corporate Travel</Link></li>
              <li><Link href="/hotel-pickup" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Hotel Pickup</Link></li>
              <li><Link href="/chauffeur-service" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Chauffeur Service</Link></li>
              <li><Link href="/city-tour" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Hire-by-Hour / City Tours</Link></li>
              <li><Link href="/wedding-transport" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Wedding & Event Transport</Link></li>
              <li><Link href="/saudi-causeway" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Saudi Causeway</Link></li>
              <li><Link href="/student-transport" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Student Transport</Link></li>
              <li><Link href="/pet-transport" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Pet-Friendly Rides</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-semibold mb-4">The Premium Fleet</h4>
            <ul className="space-y-2 mb-6">
              <li><Link href="/fleet" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">VIP Black Car Service</Link></li>
              <li><Link href="/fleet" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Family SUV (7 Seater)</Link></li>
              <li><Link href="/fleet" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Standard Economy Taxi</Link></li>
              <li><Link href="/fleet" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Corporate Chauffeur</Link></li>
            </ul>

            <h4 className="text-slate-900 font-semibold mb-4">Cross-Border Routes</h4>
            <ul className="space-y-2 mb-6">
              <li><Link href="/bahrain-to-dammam-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Bahrain to Dammam</Link></li>
              <li><Link href="/dammam-to-bahrain-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Dammam to Bahrain</Link></li>
              <li><Link href="/bahrain-to-dammam-airport-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Bahrain to Dammam Airport (DMM)</Link></li>
              <li><Link href="/dammam-airport-to-bahrain-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Dammam Airport (DMM) to Bahrain</Link></li>
              <li><Link href="/manama-to-riyadh-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Bahrain to Riyadh</Link></li>
              <li><Link href="/riyadh-to-bahrain-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Riyadh to Bahrain</Link></li>
              <li><Link href="/bahrain-to-khobar-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Bahrain to Khobar</Link></li>
              <li><Link href="/khobar-to-bahrain-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Khobar to Bahrain</Link></li>
              <li><Link href="/saudi-arabia-airports" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Saudi Arabia Airports →</Link></li>
              <li><Link href="/bahrain-to-makkah-umrah-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Bahrain to Makkah (Umrah)</Link></li>
              <li><Link href="/makkah-to-bahrain-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Makkah to Bahrain (Return)</Link></li>
              <li><Link href="/bahrain-to-kuwait-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Bahrain to Kuwait</Link></li>
              <li><Link href="/bahrain-to-doha-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Bahrain to Doha (Qatar)</Link></li>
              <li><Link href="/bahrain-to-dubai-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Bahrain to Dubai</Link></li>
              <li><Link href="/bahrain-to-abu-dhabi-taxi" className="text-slate-600 hover:text-amber-600 transition-colors text-sm">Bahrain to Abu Dhabi</Link></li>
              <li><Link href="/gcc-city-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Doha, Dubai & Abu Dhabi →</Link></li>
              <li><Link href="/dammam-hotel-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Dammam Hotels →</Link></li>
              <li><Link href="/saudi-golden-triangle-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">Dammam, Khobar & Dhahran Directory →</Link></li>
              <li><Link href="/bahrain-hotel-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Bahrain Hotels →</Link></li>
              <li><Link href="/bahrain-business-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Bahrain Business Districts →</Link></li>
              <li><Link href="/bahrain-landmark-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Bahrain Landmarks →</Link></li>
              <li><Link href="/bahrain-venue-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Malls & Entertainment →</Link></li>
              <li><Link href="/bahrain-service-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Hospitals & Govt Centres →</Link></li>
              <li><Link href="/bahrain-residential-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Residential & Clubs →</Link></li>
              <li><Link href="/bahrain-embassy-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Embassies & Free Zones →</Link></li>
              <li><Link href="/bahrain-heritage-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Souqs & Heritage Sites →</Link></li>
              <li><Link href="/school-transfer" className="text-amber-600 font-semibold hover:text-amber-700 transition-colors text-sm">All Schools & Universities →</Link></li>
            </ul>

            <h4 className="text-slate-900 font-semibold mb-4">Verified Reputation</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://trustpilot.com/review/bahraintransportgroup.com" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-amber-600 transition-colors text-sm flex items-center gap-2">
                  <span className="text-green-500">★</span> 4.9 on Trustpilot
                </a>
              </li>
              <li>
                <a href="https://tripadvisor.com/Profile/bahraintransport" target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-amber-600 transition-colors text-sm flex items-center gap-2">
                  <span className="text-green-500">★</span> TripAdvisor Choice
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-semibold mb-4">Contact Info & Safety</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-tighter">Phone / WhatsApp (24/7)</p>
                  <a href="https://wa.me/97334427708" className="text-slate-900 font-bold hover:text-amber-600 transition-colors text-sm" itemProp="telephone">
                    +973 3442 7708
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-500 text-xs">Direct Support</p>
                  <a href="mailto:info@bahraintransportgroup.com" className="text-slate-900 hover:text-amber-600 transition-colors text-sm break-all" itemProp="email">
                    info@bahraintransportgroup.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-900 text-sm font-bold">Main Office</p>
                  <p className="text-slate-600 text-sm" itemProp="streetAddress">Building 1131, Road 2113</p>
                  <p className="text-slate-600 text-sm">
                    <span itemProp="addressLocality">Block 321, Manama</span>, <span itemProp="addressCountry">Bahrain</span>
                  </p>
                  <p className="text-slate-400 text-xs mt-1 border-l-2 border-amber-500 pl-2 italic">Trusted by thousands of travelers and local residents.</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 font-semibold mb-4">Location Map</h4>
            <div className="w-full h-48 rounded-xl overflow-hidden rounded-xl border border-slate-200 shadow-sm relative mb-4">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114510.82583856236!2d50.45719369931792!3d26.242781442008888!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49a5826fdb2bb1%3A0xe9f79b1adfb4f3c0!2sManama%2C%20Bahrain!5e0!3m2!1sen!2sus!4v1714420000000!5m2!1sen!2sus"
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              Looking for a <strong>taxi service near me</strong> or a reliable <strong>local cab service near me</strong>? Save our <strong>taxi booking number</strong>. As a leading <strong>transport bahrain</strong> provider, we offer the fastest <strong>bah taxi</strong> and <strong>city taxi number</strong> dispatch across all areas.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Bahrain Transport Group™. All rights reserved.
              <span className="block mt-1 text-[10px] opacity-50 uppercase tracking-widest font-mono">
                Official Registered Commercial Company.
              </span>
            </p>
            <div className="flex items-center gap-6">
              <Link href="/sitemap.xml" className="text-slate-400 hover:text-amber-600 text-sm transition-colors">Sitemap</Link>
              <Link href="/privacy-policy" className="text-slate-400 hover:text-amber-600 text-sm transition-colors">Privacy</Link>
              <Link href="/terms-and-conditions" className="text-slate-400 hover:text-amber-600 text-sm transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
