import Link from 'next/link';
import { fleetVehicles } from '@/lib/fleet';
import { fleetAr } from '@/lib/ar/fleet';

const copy = {
    en: {
        heading: 'What your fare includes',
        carsHeading: 'Which car fits your group?',
        car: 'Car', seats: 'Passengers', bags: 'Large bags',
        carsNote: 'Not sure? Tell us your passenger and bag count on WhatsApp and we will suggest the right car.',
        terms: [
            ['Price', 'Fixed before pickup, per car and not per person.'],
            ['Airport waiting', '45 minutes free from the time your flight lands. We track delays at no extra cost.'],
            ['Other pickups', '15 minutes free waiting at hotels, homes and offices.'],
            ['Cancellation', 'Free up to 2 hours before pickup.'],
            ['Child seats', 'ISOFIX seats at no extra cost. Tell us the child\'s age when you book.'],
            ['Payment', 'Cash or card to the driver. Ask for card payment when you book.'],
        ],
        border: [
            ['Causeway toll', 'Included. The car toll has been SAR 35 (about BHD 3.500) each way since 18 February 2026.'],
            ['Border time', 'Usually 30 minutes or more, and up to 4 hours at weekend and holiday peaks.'],
            ['Documents', 'Original passport or GCC ID, plus a valid visa or residence permit where your nationality needs one.'],
        ],
        guide: 'Read the King Fahd Causeway crossing guide',
    },
    ar: {
        heading: 'ماذا يشمل السعر؟',
        carsHeading: 'أي سيارة تناسب مجموعتك؟',
        car: 'السيارة', seats: 'الركاب', bags: 'حقائب كبيرة',
        carsNote: 'لست متأكداً؟ أخبرنا بعدد الركاب والحقائب عبر واتساب وسنقترح السيارة المناسبة.',
        terms: [
            ['السعر', 'ثابت قبل الانطلاق، للسيارة كاملة وليس للشخص.'],
            ['الانتظار في المطار', '45 دقيقة مجاناً من وقت هبوط الطائرة، ونتابع التأخير دون رسوم إضافية.'],
            ['المواقع الأخرى', '15 دقيقة انتظار مجانية عند الفنادق والمنازل والمكاتب.'],
            ['الإلغاء', 'مجاني حتى ساعتين قبل موعد الرحلة.'],
            ['مقاعد الأطفال', 'مقاعد ISOFIX دون رسوم إضافية. أخبرنا بعمر الطفل عند الحجز.'],
            ['الدفع', 'نقداً أو بالبطاقة للسائق. اطلب الدفع بالبطاقة عند الحجز.'],
        ],
        border: [
            ['رسوم الجسر', 'مشمولة. رسوم السيارة 35 ريالاً سعودياً (حوالي 3.500 دينار) لكل اتجاه منذ 18 فبراير 2026.'],
            ['وقت الحدود', '30 دقيقة أو أكثر عادة، وقد يصل إلى 4 ساعات في ذروة نهاية الأسبوع والعطلات.'],
            ['المستندات', 'جواز السفر الأصلي أو الهوية الخليجية، مع تأشيرة أو إقامة سارية إذا كانت جنسيتك تتطلب ذلك.'],
        ],
        guide: 'اقرأ دليل عبور جسر الملك فهد',
    },
};

/** Booking terms (from the Terms page) and car sizes (from lib/fleet), shown on every booking page. */
export function TripInfo({ crossBorder = false, locale = 'en' }: { crossBorder?: boolean; locale?: 'en' | 'ar' }) {
    const t = copy[locale];
    const prefix = locale === 'ar' ? '/ar' : '';
    const rows = crossBorder ? [...t.terms.slice(0, 1), ...t.border, ...t.terms.slice(1)] : t.terms;

    return (
        <section className="mb-20 grid gap-12 text-start lg:grid-cols-2">
            <div>
                <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">{t.heading}</h2>
                <dl className="border-t border-slate-200">
                    {rows.map(([label, value]) => (
                        <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-slate-200 py-3">
                            <dt className="font-semibold text-ink">{label}</dt>
                            <dd className="text-slate-700">{value}</dd>
                        </div>
                    ))}
                </dl>
                {crossBorder && (
                    <Link href={`${prefix}/blog/saudi-visa-king-fahad-causeway`} className="mt-4 inline-block font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">
                        {t.guide}
                    </Link>
                )}
            </div>
            <div>
                <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">{t.carsHeading}</h2>
                <table className="w-full border-t border-slate-200 text-start">
                    <thead>
                        <tr className="border-b border-slate-200 text-sm text-slate-600">
                            <th scope="col" className="py-3 text-start font-semibold">{t.car}</th>
                            <th scope="col" className="px-2 py-3 text-center font-semibold">{t.seats}</th>
                            <th scope="col" className="px-2 py-3 text-center font-semibold">{t.bags}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {fleetVehicles.map((v) => (
                            <tr key={v.slug} className="border-b border-slate-200">
                                <th scope="row" className="py-3 text-start font-semibold text-ink">
                                    <Link href={`${prefix}/fleet/${v.slug}`} className="underline-offset-4 hover:text-gold-dark hover:underline">{locale === 'ar' ? fleetAr[v.slug].name : v.name}</Link>
                                </th>
                                <td className="px-2 py-3 text-center text-slate-700">{v.passengers}</td>
                                <td className="px-2 py-3 text-center text-slate-700">{v.luggage}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="mt-4 text-sm text-slate-600">{t.carsNote}</p>
            </div>
        </section>
    );
}
