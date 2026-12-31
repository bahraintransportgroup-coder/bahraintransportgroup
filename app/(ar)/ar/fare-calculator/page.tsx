'use client';

import { PagePhoto } from '@/components/photo';
import { FareTable } from '@/components/fare-table';
import { GuideSections } from '@/components/arabic-guide';
import { TripInfo } from '@/components/trip-info';
import { useState } from 'react';
import { Calculator, MapPin, Navigation, Car, Shield, Info, CheckCircle } from 'lucide-react';
import { GradientButton } from '@/components/gradient-button';
import { FloatingCard } from '@/components/floating-card';
import { CTASection } from '@/components/cta-section';

const locations = [
    { name: 'مركز مدينة المنامة', base: 5 },
    { name: 'مطار البحرين الدولي', base: 10 },
    { name: 'ضاحية السيف', base: 8 },
    { name: 'الجفير', base: 6 },
    { name: 'جزر أمواج', base: 12 },
    { name: 'المحرق', base: 9 },
    { name: 'الرفاع', base: 15 },
    { name: 'مدينة عيسى', base: 11 },
    { name: 'الزلاق (سوفيتيل)', base: 25 },
    { name: 'جسر الملك فهد (الحدود السعودية)', base: 22 },
];

const vehicles = [
    { name: 'سيدان اقتصادية', multiplier: 1.0 },
    { name: 'سيارة VIP فاخرة (BMW/مرسيدس)', multiplier: 1.5 },
    { name: 'دفع رباعي فاخر (GMC يوكن)', multiplier: 1.8 },
    { name: 'فان عائلي (كيا كارنفال 7 مقاعد)', multiplier: 2.2 },
];

export default function ArabicFareCalculatorPage() {
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [vehicle, setVehicle] = useState(vehicles[0].name);
    const [estimatedFare, setEstimatedFare] = useState<number | null>(null);

    const calculateFare = () => {
        if (!pickup || !dropoff) return;
        const pickupLoc = locations.find(l => l.name === pickup);
        const dropoffLoc = locations.find(l => l.name === dropoff);
        const vehicleType = vehicles.find(v => v.name === vehicle);

        if (pickupLoc && dropoffLoc && vehicleType) {
            let distanceBase = Math.abs(pickupLoc.base - dropoffLoc.base) + 5;
            if (pickup === dropoff) distanceBase = 5;
            const finalPrice = Math.round(distanceBase * vehicleType.multiplier);
            setEstimatedFare(finalPrice);
        }
    };

    return (
        <div className="bg-sand min-h-screen pt-[72px]" dir="rtl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        حاسبة أجرة <span className="text-gold">تاكسي البحرين</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed mb-4">
                        تعبت من أسعار تطبيقات النقل المتغيرة؟ احصل على تقدير سريع لرحلتك ثم أكّد السعر الثابت عبر واتساب.
                    </p>
                </div>
                <PagePhoto path="fare-calculator" locale="ar" wide />

                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-7">
                        <FloatingCard className="border-slate-200 bg-white p-8">
                            <h2 className="text-2xl text-ink mb-8 flex items-center font-display">
                                <Navigation className="w-6 h-6 ml-3 text-gold-dark" />
                                خطط لرحلتك
                            </h2>
                            <div className="space-y-6">
                                <div>
                                    <label htmlFor="pickup" className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                                        <MapPin className="w-4 h-4 ml-2 text-gold-dark" /> موقع الانطلاق
                                    </label>
                                    <select
                                        id="pickup"
                                        value={pickup}
                                        onChange={(e) => setPickup(e.target.value)}
                                        className="w-full p-4 rounded-lg border border-slate-300 bg-sand focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all"
                                    >
                                        <option value="" disabled>اختر نقطة الانطلاق...</option>
                                        {locations.map(loc => <option key={`p-${loc.name}`} value={loc.name}>{loc.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="dropoff" className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                                        <MapPin className="w-4 h-4 ml-2 text-red-600" /> موقع الوصول
                                    </label>
                                    <select
                                        id="dropoff"
                                        value={dropoff}
                                        onChange={(e) => setDropoff(e.target.value)}
                                        className="w-full p-4 rounded-lg border border-slate-300 bg-sand focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all"
                                    >
                                        <option value="" disabled>اختر الوجهة...</option>
                                        {locations.map(loc => <option key={`d-${loc.name}`} value={loc.name}>{loc.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="vehicle" className="block text-sm font-bold text-slate-700 mb-2 flex items-center">
                                        <Car className="w-4 h-4 ml-2 text-gold-dark" /> فئة المركبة
                                    </label>
                                    <select
                                        id="vehicle"
                                        value={vehicle}
                                        onChange={(e) => setVehicle(e.target.value)}
                                        className="w-full p-4 rounded-lg border border-slate-300 bg-sand focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all"
                                    >
                                        {vehicles.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
                                    </select>
                                </div>
                                <button
                                    onClick={calculateFare}
                                    className="w-full py-4 mt-4 bg-ink text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                                >
                                    <Calculator className="w-5 h-5" /> احسب السعر التقديري
                                </button>
                            </div>
                        </FloatingCard>
                    </div>

                    <div className="lg:col-span-5 space-y-8">
                        {estimatedFare !== null ? (
                            <FloatingCard className="bg-ink text-white border-0 p-8">
                                <h3 className="text-xl font-bold mb-2 opacity-90">السعر التقديري</h3>
                                <div className="text-6xl font-semibold mb-6 flex items-baseline gap-2">
                                    <span className="text-3xl opacity-80">دينار</span> {estimatedFare}
                                </div>
                                <div className="space-y-3 mb-8 text-sm opacity-90">
                                    <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> بدون رسوم مخفية</p>
                                    <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> رسوم الركن والمطار مشمولة</p>
                                    <p className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> بدون تسعير مفاجئ</p>
                                </div>
                                <GradientButton
                                    href={`https://wa.me/97335319157?text=${encodeURIComponent(`مرحباً! استخدمت حاسبة الأجرة لديكم. أحتاج رحلة من ${pickup} إلى ${dropoff} بسيارة ${vehicle}. السعر التقديري كان ${estimatedFare} دينار.`)}`}
                                    variant="whatsapp"
                                    className="w-full py-4 font-bold bg-white text-gold-dark hover:bg-sand"
                                    external
                                >
                                    احصل على السعر الثابت
                                </GradientButton>
                            </FloatingCard>
                        ) : (
                            <FloatingCard className="bg-white border-gold/40 text-ink p-8 h-full flex flex-col justify-center items-center text-center">
                                <Info className="w-12 h-12 mb-4 text-gold-dark opacity-50" />
                                <h3 className="text-2xl font-bold mb-2">بانتظار التفاصيل</h3>
                                <p className="opacity-80">أدخل موقع الانطلاق والوصول لمعرفة السعر التقديري.</p>
                            </FloatingCard>
                        )}

                        <div className="bg-white p-6 rounded-lg border border-slate-200">
                            <h3 className="text-lg font-bold text-ink mb-3 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-gold-dark" />
                                كيف يتحدد السعر النهائي؟
                            </h3>
                            <p className="text-slate-600 text-sm leading-relaxed">
                                تعطيك هذه الأداة سعراً استرشادياً حسب المنطقة ونوع السيارة. نؤكد السعر النهائي عبر واتساب قبل الانطلاق، ولا يتغير مع الزحام أو وقت الرحلة.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
<FareTable locale="ar" />
<TripInfo locale="ar" />
<GuideSections
  sections={[]}
  faqs={[
    ['كم سعر التاكسي من مطار البحرين إلى المنامة؟', 'يتراوح سعر السيارة الخاصة إلى وسط المنامة عادة بين 12 و15 ديناراً ويشمل مواقف المطار. السيارات الأكبر أعلى سعراً.'],
    ['هل يرتفع السعر ليلاً أو في الزحام؟', 'لا. السعر الذي نؤكده على واتساب هو ما تدفعه في أي وقت.'],
    ['كم سعر التاكسي من البحرين إلى السعودية؟', 'تبدأ الأسعار، ذهاب فقط للسيارة، من 30 ديناراً إلى الخبر و35 ديناراً إلى الدمام و120 ديناراً إلى الرياض، ورسوم الجسر مشمولة. أرسل مسارك على واتساب لتعرف سعرك بالضبط.'],
    ['هل السعر لكل شخص؟', 'لا، السعر للسيارة كاملة حتى عدد مقاعدها.'],
  ]}
/>
</div>
<CTASection locale="ar" />
        </div>
    );
}
