'use client';

import { useState } from 'react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { WhatsAppIcon } from './whatsapp-icon';
import { whatsappHref } from '@/lib/contact';
import { trackWhatsApp } from '@/lib/analytics';

interface BookingFormProps {
  locale?: 'en' | 'ar';
}

const t = {
  en: {
    fullName: 'Full Name', namePh: 'John Doe',
    email: 'Email', emailPh: 'john@example.com',
    phone: 'Phone Number',
    serviceType: 'Service Type', selectService: 'Select service',
    services: {
      airport_transfer: 'Airport Transfer', city_taxi: 'City Taxi', corporate_taxi: 'Corporate Taxi',
      hotel_pickup: 'Hotel Pickup', chauffeur: 'Chauffeur Service', family_van: 'Family Van',
      vip_car: 'VIP Car', saudi_causeway: 'Saudi Causeway Transfer', student_transport: 'Student Transport',
      pet_transport: 'Pet Transport', city_tour: 'Hire-by-Hour / City Tour', wedding_event: 'Wedding / Event Transport',
    },
    pickupLocation: 'Pickup Location', pickupPh: 'e.g., Manama City Centre',
    dropoffLocation: 'Drop-off Location', dropoffPh: 'e.g., Bahrain Airport',
    pickupDate: 'Pickup Date', pickupTime: 'Pickup Time',
    passengers: 'Number of Passengers', passenger: 'Passenger', passengersWord: 'Passengers',
    promoCode: 'Promo Code', optional: '(optional)', promoPh: 'e.g. WELCOME10',
    notes: 'Additional Notes', notesPh: 'Any special requirements or additional information...',
    submit: 'Send booking on WhatsApp',
    sentTitle: 'Press Send in WhatsApp to finish',
    sentText: 'Your trip details are ready in WhatsApp. We receive your booking once you press Send there. If WhatsApp did not open, use this button.',
    openButton: 'Open WhatsApp',
    messageIntro: 'Hello Bahrain Transport Group, I would like to book this ride:',
  },
  ar: {
    fullName: 'الاسم الكامل', namePh: 'أحمد محمد',
    email: 'البريد الإلكتروني', emailPh: 'ahmed@example.com',
    phone: 'رقم الهاتف',
    serviceType: 'نوع الخدمة', selectService: 'اختر الخدمة',
    services: {
      airport_transfer: 'توصيل المطار', city_taxi: 'تاكسي داخل المدينة', corporate_taxi: 'تاكسي الشركات',
      hotel_pickup: 'استقبال من الفندق', chauffeur: 'خدمة السائق الخاص', family_van: 'فان عائلي',
      vip_car: 'سيارة VIP', saudi_causeway: 'جسر الملك فهد', student_transport: 'نقل الطلاب',
      pet_transport: 'نقل الحيوانات الأليفة', city_tour: 'استئجار بالساعة / جولة المدينة', wedding_event: 'نقل الأعراس / المناسبات',
    },
    pickupLocation: 'موقع الانطلاق', pickupPh: 'مثال: مركز مدينة المنامة',
    dropoffLocation: 'موقع الوصول', dropoffPh: 'مثال: مطار البحرين',
    pickupDate: 'تاريخ الانطلاق', pickupTime: 'وقت الانطلاق',
    passengers: 'عدد الركاب', passenger: 'راكب', passengersWord: 'ركاب',
    promoCode: 'كود الخصم', optional: '(اختياري)', promoPh: 'مثال: WELCOME10',
    notes: 'ملاحظات إضافية', notesPh: 'أي متطلبات خاصة أو معلومات إضافية...',
    submit: 'إرسال الحجز عبر واتساب',
    sentTitle: 'اضغط إرسال في واتساب لإتمام الحجز',
    sentText: 'تفاصيل رحلتك جاهزة في واتساب. يصلنا حجزك بعد أن تضغط إرسال هناك. إذا لم يفتح واتساب، استخدم هذا الزر.',
    openButton: 'فتح واتساب',
    messageIntro: 'مرحباً بحرين ترانسبورت جروب، أرغب في حجز هذه الرحلة:',
  },
};

export function BookingForm({ locale = 'en' }: BookingFormProps) {
  const tr = t[locale];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    pickup_location: '',
    dropoff_location: '',
    service_type: '',
    pickup_date: '',
    pickup_time: '',
    passengers: '1',
    message: '',
    promo_code: '',
  });
  const [opened, setOpened] = useState(false);

  const bookingMessage = [
    tr.messageIntro,
    `${tr.fullName}: ${formData.name}`,
    `${tr.phone}: ${formData.phone}`,
    `${tr.email}: ${formData.email}`,
    `${tr.serviceType}: ${tr.services[formData.service_type as keyof typeof tr.services] ?? formData.service_type}`,
    `${tr.pickupLocation}: ${formData.pickup_location}`,
    `${tr.dropoffLocation}: ${formData.dropoff_location}`,
    `${tr.pickupDate}: ${formData.pickup_date}`,
    `${tr.pickupTime}: ${formData.pickup_time}`,
    `${tr.passengers}: ${formData.passengers}`,
    formData.promo_code.trim() && `${tr.promoCode}: ${formData.promo_code.trim()}`,
    formData.message.trim() && `${tr.notes}: ${formData.message.trim()}`,
  ].filter(Boolean).join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackWhatsApp('booking_form');
    window.open(whatsappHref(bookingMessage), '_blank', 'noopener,noreferrer');
    // Browsers can block the new tab, so the link stays on the page as well
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">{tr.fullName}</label>
          <Input
            required
            placeholder={tr.namePh}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="bg-white border-slate-200 text-ink placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">{tr.email}</label>
          <Input
            type="email"
            required
            placeholder={tr.emailPh}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="bg-white border-slate-200 text-ink placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">{tr.phone}</label>
          <Input
            type="tel"
            required
            placeholder="+973 3531 9157"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="bg-white border-slate-200 text-ink placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">{tr.serviceType}</label>
          <Select dir={locale === 'ar' ? 'rtl' : 'ltr'}
            required
            value={formData.service_type}
            onValueChange={(value) => setFormData({ ...formData, service_type: value })}
          >
            <SelectTrigger className="bg-white border-slate-200 text-ink">
              <SelectValue placeholder={tr.selectService} />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(tr.services).map(([value, label]) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">{tr.pickupLocation}</label>
          <Input
            required
            placeholder={tr.pickupPh}
            value={formData.pickup_location}
            onChange={(e) => setFormData({ ...formData, pickup_location: e.target.value })}
            className="bg-white border-slate-200 text-ink placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">{tr.dropoffLocation}</label>
          <Input
            required
            placeholder={tr.dropoffPh}
            value={formData.dropoff_location}
            onChange={(e) => setFormData({ ...formData, dropoff_location: e.target.value })}
            className="bg-white border-slate-200 text-ink placeholder:text-slate-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">{tr.pickupDate}</label>
          <Input
            type="date"
            required
            value={formData.pickup_date}
            onChange={(e) => setFormData({ ...formData, pickup_date: e.target.value })}
            className="bg-white border-slate-200 text-ink"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">{tr.pickupTime}</label>
          <Input
            type="time"
            required
            value={formData.pickup_time}
            onChange={(e) => setFormData({ ...formData, pickup_time: e.target.value })}
            className="bg-white border-slate-200 text-ink"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">{tr.passengers}</label>
          <Select dir={locale === 'ar' ? 'rtl' : 'ltr'}
            value={formData.passengers}
            onValueChange={(value) => setFormData({ ...formData, passengers: value })}
          >
            <SelectTrigger className="bg-white border-slate-200 text-ink">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? tr.passenger : tr.passengersWord}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-ink">
            {tr.promoCode} <span className="text-slate-600 font-normal">{tr.optional}</span>
          </label>
          <Input
            placeholder={tr.promoPh}
            value={formData.promo_code}
            onChange={(e) => setFormData({ ...formData, promo_code: e.target.value.toUpperCase() })}
            className="bg-white border-slate-200 text-ink placeholder:text-slate-400"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2 text-ink">{tr.notes}</label>
        <Textarea
          placeholder={tr.notesPh}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="bg-white border-slate-200 text-ink placeholder:text-slate-400 min-h-24"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-md font-semibold transition-colors bg-[#0f7a43] text-white w-full hover:bg-[#0b6135]"
      >
        <WhatsAppIcon />
        {tr.submit}
      </button>

      {opened && (
        <div role="status" className="rounded-lg border border-gold bg-sand p-5">
          <p className="font-semibold text-ink">{tr.sentTitle}</p>
          <p className="mt-1 text-slate-700">{tr.sentText}</p>
          <a
            href={whatsappHref(bookingMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2.5 rounded-md bg-[#0f7a43] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-[#0b6135]"
          >
            <WhatsAppIcon />
            {tr.openButton}
          </a>
        </div>
      )}
    </form>
  );
}
