import Link from 'next/link';
import { FaqGrid } from '@/components/faq-grid';
import { PagePhoto } from '@/components/photo';

type Locale = 'en' | 'ar';

const copy = {
    en: {
        updated: 'Updated December 2026',
        title: 'King Fahd Causeway: visa, documents and toll guide 2026',
        answer: 'To cross the King Fahd Causeway you need an original passport or GCC national ID, a valid visa or residence permit if your nationality needs one, and a paid toll of SAR 35 (about BHD 3.500) per car each way. Allow at least 30 minutes for the border, and up to 4 hours at weekend and holiday peaks.',
        docsHeading: 'What documents do you need?',
        docsHead: ['Traveler', 'Going to Saudi Arabia', 'Going to Bahrain'],
        docs: [
            ['GCC citizens', 'Passport or national ID', 'Passport or national ID'],
            ['Residents of Bahrain (expats)', 'Passport, valid Bahrain residence, and a Saudi visa such as the tourist eVisa', 'Passport and valid Bahrain residence'],
            ['Residents of Saudi Arabia (expats)', 'Passport and valid iqama', 'Passport, valid iqama, a Saudi exit/re-entry visa, and a Bahrain visa if your nationality needs one'],
            ['Visitors', 'Passport and a Saudi visa', 'Passport and a Bahrain visa. Your Saudi visa must be multiple-entry if you plan to go back'],
        ],
        docsNote: 'Apply for visas before you travel. We found no official rule that promises Saudi residents a Bahrain visa on arrival at the causeway. Rules change and depend on nationality, so check the official sites below.',
        tollHeading: 'How much is the causeway toll?',
        tollText: 'These rates have applied since 18 February 2026. Discount packages are sold in the Jesr app. Students, people with disabilities and frequent daily travelers are exempt from the increase.',
        tollHead: ['Vehicle', 'Toll each way'],
        tolls: [['Car or motorcycle', 'SAR 35 (about BHD 3.500)'], ['Minibus', 'SAR 55'], ['Large bus', 'SAR 70'], ['Truck', 'SAR 7 per ton']],
        stepsHeading: 'What happens at the border?',
        steps: ['Pay the toll at the gate, or use the Jesr lane with a prepaid ticket.', 'Drive to the island in the middle of the causeway, where both countries have their border posts.', 'Show passports or IDs for exit from one country and entry to the other. Everyone in the car needs their own document.', 'Pass customs. Alcohol may not be taken into Saudi Arabia.', 'Private cars also need valid insurance for the country they are entering.'],
        timeHeading: 'When is the best time to cross?',
        time: 'Weekday mornings are usually the quietest. Thursday evening to Saturday night, public holidays and school breaks are the busiest. For a flight or a meeting, leave a wide margin on those days.',
        taxiHeading: 'Crossing by private car with a driver',
        taxi: 'With Bahrain Transport Group you stay in the same car from door to door. The toll and the car insurance are included in your fixed price. You only need your own passport, ID and visa.',
        links: [['/bahrain-to-dammam-taxi', 'Bahrain to Dammam taxi'], ['/bahrain-to-khobar-taxi', 'Bahrain to Khobar taxi'], ['/manama-to-riyadh-taxi', 'Manama to Riyadh taxi'], ['/blog/king-fahd-causeway-toll-price-2026', 'Toll prices and Jesr packages']],
        faqHeading: 'Frequently Asked Questions',
        faqs: [
            ['Can I cross the causeway by taxi without changing cars?', 'Yes. With a pre-booked cross-border car you stay in the same vehicle from pickup to drop-off.'],
            ['Is the toll included in the taxi price?', 'Yes. Our fixed price includes the causeway toll and car insurance.'],
            ['Can expats living in Bahrain visit Saudi Arabia by road?', 'Yes, with a valid Saudi visa. Many GCC residents can apply for the Saudi tourist eVisa online before they travel.'],
            ['Do children need their own passport?', 'Yes. Bring an original passport or GCC ID for every traveler, including babies.'],
        ],
        officialHeading: 'Official sources',
        related: 'Related pages',
    },
    ar: {
        updated: 'آخر تحديث: ديسمبر 2026',
        title: 'جسر الملك فهد: دليل التأشيرة والمستندات والرسوم 2026',
        answer: 'لعبور جسر الملك فهد تحتاج إلى جواز سفر أصلي أو هوية خليجية، وتأشيرة أو إقامة سارية إذا كانت جنسيتك تتطلب ذلك، ورسوم 35 ريالاً سعودياً (حوالي 3.500 دينار) للسيارة لكل اتجاه. خصص 30 دقيقة على الأقل للحدود، وحتى 4 ساعات في ذروة نهاية الأسبوع والعطلات.',
        docsHeading: 'ما المستندات المطلوبة؟',
        docsHead: ['المسافر', 'إلى السعودية', 'إلى البحرين'],
        docs: [
            ['مواطنو دول الخليج', 'جواز السفر أو الهوية الوطنية', 'جواز السفر أو الهوية الوطنية'],
            ['المقيمون في البحرين', 'جواز السفر وإقامة بحرينية سارية وتأشيرة سعودية مثل التأشيرة السياحية الإلكترونية', 'جواز السفر وإقامة بحرينية سارية'],
            ['المقيمون في السعودية', 'جواز السفر وإقامة سارية', 'جواز السفر وإقامة سارية وتأشيرة خروج وعودة، وتأشيرة بحرينية إذا كانت جنسيتك تتطلبها'],
            ['الزوار', 'جواز السفر وتأشيرة سعودية', 'جواز السفر وتأشيرة بحرينية. يجب أن تكون تأشيرتك السعودية متعددة الدخول إذا كنت ستعود'],
        ],
        docsNote: 'قدّم على التأشيرة قبل السفر. لم نجد قاعدة رسمية تضمن للمقيمين في السعودية تأشيرة بحرينية عند الوصول إلى الجسر. تتغير القواعد وتختلف حسب الجنسية، لذا راجع المواقع الرسمية أدناه.',
        tollHeading: 'كم رسوم عبور الجسر؟',
        tollText: 'هذه الرسوم سارية منذ 18 فبراير 2026. تتوفر باقات مخفضة في تطبيق جسر. يُستثنى من الزيادة الطلاب وذوو الإعاقة والمسافرون يومياً.',
        tollHead: ['المركبة', 'الرسوم لكل اتجاه'],
        tolls: [['سيارة أو دراجة نارية', '35 ريالاً (حوالي 3.500 دينار)'], ['حافلة صغيرة', '55 ريالاً'], ['حافلة كبيرة', '70 ريالاً'], ['شاحنة', '7 ريالات للطن']],
        stepsHeading: 'ماذا يحدث عند الحدود؟',
        steps: ['ادفع الرسوم عند البوابة أو استخدم مسار جسر بتذكرة مدفوعة مسبقاً.', 'توجه إلى الجزيرة في منتصف الجسر حيث توجد نقاط الحدود للبلدين.', 'قدّم الجوازات أو الهويات للخروج من بلد والدخول إلى الآخر. يحتاج كل راكب إلى مستنده الخاص.', 'مرّ بالجمارك. لا يُسمح بإدخال الكحول إلى السعودية.', 'تحتاج السيارات الخاصة أيضاً إلى تأمين ساري في بلد الدخول.'],
        timeHeading: 'ما أفضل وقت للعبور؟',
        time: 'صباح أيام الأسبوع هو الأهدأ عادة. أما من مساء الخميس إلى ليلة السبت والعطلات الرسمية والإجازات المدرسية فهي الأكثر ازدحاماً. اترك وقتاً كافياً إذا كانت لديك رحلة طيران أو اجتماع.',
        taxiHeading: 'العبور بسيارة خاصة مع سائق',
        taxi: 'مع بحرين ترانسبورت جروب تبقى في السيارة نفسها من الباب إلى الباب. رسوم الجسر وتأمين السيارة مشمولة في السعر الثابت. تحتاج فقط إلى جوازك أو هويتك وتأشيرتك.',
        links: [['/ar/bahrain-to-dammam-taxi', 'تاكسي البحرين إلى الدمام'], ['/ar/bahrain-to-khobar-taxi', 'تاكسي البحرين إلى الخبر'], ['/ar/manama-to-riyadh-taxi', 'تاكسي المنامة إلى الرياض'], ['/ar/blog/king-fahd-causeway-toll-price-2026', 'رسوم الجسر وباقات تطبيق جسر']],
        faqHeading: 'الأسئلة الشائعة',
        faqs: [
            ['هل يمكنني عبور الجسر بالتاكسي دون تغيير السيارة؟', 'نعم. مع السيارة المحجوزة مسبقاً تبقى في المركبة نفسها من الانطلاق حتى الوصول.'],
            ['هل رسوم الجسر مشمولة في سعر التاكسي؟', 'نعم. يشمل سعرنا الثابت رسوم الجسر وتأمين السيارة.'],
            ['هل يمكن للمقيمين في البحرين زيارة السعودية براً؟', 'نعم، بتأشيرة سعودية سارية. يمكن لكثير من المقيمين في دول الخليج التقديم على التأشيرة السياحية الإلكترونية قبل السفر.'],
            ['هل يحتاج الأطفال إلى جواز سفر خاص؟', 'نعم. أحضر جواز سفر أصلياً أو هوية خليجية لكل مسافر، بما في ذلك الرضّع.'],
        ],
        officialHeading: 'المصادر الرسمية',
        related: 'صفحات ذات صلة',
    },
};

const official = [
    ['https://www.kfca.sa/', 'King Fahd Causeway Authority (Jesr)', 'المؤسسة العامة لجسر الملك فهد'],
    ['https://www.evisa.gov.bh/', 'Bahrain eVisa', 'التأشيرة الإلكترونية البحرينية'],
    ['https://visa.visitsaudi.com/', 'Saudi tourist eVisa', 'التأشيرة السياحية السعودية'],
];

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
    return (
        <div className="mt-5 overflow-x-auto">
            <table className="w-full border-t border-slate-200 text-start">
                <thead>
                    <tr className="border-b border-slate-200 text-sm text-slate-600">
                        {head.map((h) => <th key={h} scope="col" className="py-3 pe-4 text-start font-semibold">{h}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {rows.map(([first, ...rest]) => (
                        <tr key={first} className="border-b border-slate-200 align-top">
                            <th scope="row" className="min-w-32 py-3 pe-4 text-start font-semibold text-ink">{first}</th>
                            {rest.map((cell, i) => <td key={i} className="min-w-40 py-3 pe-4 text-slate-700">{cell}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/** The border guide, shared by the English and Arabic versions of the page. */
export function CausewayGuide({ locale }: { locale: Locale }) {
    const t = copy[locale];
    const h2 = 'font-display text-2xl text-ink lg:text-3xl';
    const link = 'font-semibold text-gold-dark underline underline-offset-4 hover:text-ink';

    return (
        <article className="mx-auto max-w-4xl px-4 pb-20 pt-32 text-lg leading-relaxed text-slate-700 sm:px-6 lg:px-8">
            <h1 className="font-display text-4xl leading-tight text-ink [text-wrap:balance] lg:text-5xl">{t.title}</h1>
            <p className="mt-3 text-sm text-slate-600">{t.updated}</p>
            <div className="-mb-4 mt-8"><PagePhoto path="saudi-causeway" locale={locale} /></div>
            <p className="rounded-lg bg-sand p-6 text-ink">{t.answer}</p>

            <div className="mt-14 space-y-14">
                <section>
                    <h2 className={h2}>{t.docsHeading}</h2>
                    <Table head={t.docsHead} rows={t.docs} />
                    <p className="mt-4 text-base">{t.docsNote}</p>
                </section>
                <section>
                    <h2 className={h2}>{t.tollHeading}</h2>
                    <Table head={t.tollHead} rows={t.tolls} />
                    <p className="mt-4 text-base">{t.tollText}</p>
                </section>
                <section>
                    <h2 className={h2}>{t.stepsHeading}</h2>
                    <ol className="mt-5 list-decimal space-y-3 ps-6">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                </section>
                <section>
                    <h2 className={h2}>{t.timeHeading}</h2>
                    <p className="mt-4">{t.time}</p>
                </section>
                <section>
                    <h2 className={h2}>{t.taxiHeading}</h2>
                    <p className="mt-4">{t.taxi}</p>
                    <ul aria-label={t.related} className="mt-5 grid gap-3 sm:grid-cols-2">
                        {t.links.map(([href, label]) => <li key={href}><Link href={href} className={link}>{label}</Link></li>)}
                    </ul>
                </section>
                <section>
                    <h2 className={`${h2} mb-5`}>{t.faqHeading}</h2>
                    <FaqGrid className="grid gap-x-10 gap-y-8 md:grid-cols-2">
                        {t.faqs.map(([q, a]) => (
                            <div key={q}>
                                <h3 className="font-semibold text-ink">{q}</h3>
                                <p className="mt-2 text-base">{a}</p>
                            </div>
                        ))}
                    </FaqGrid>
                </section>
                <section>
                    <h2 className={h2}>{t.officialHeading}</h2>
                    <ul className="mt-5 space-y-2">
                        {official.map(([href, en, ar]) => (
                            <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className={link}>{locale === 'ar' ? ar : en}</a></li>
                        ))}
                    </ul>
                </section>
            </div>
        </article>
    );
}
