'use client';

import { useEffect, useState } from 'react';

type Locale = 'en' | 'ar';
type Route = 'uae' | 'bahrain' | 'qatar' | 'kuwait' | 'oman';

/**
 * News about flights and borders goes out of date fast. Update `checked` whenever the facts below are checked again:
 * the dated facts hide themselves `days` after it, and only the advice and official links stay.
 */
const checked = '2027-01-02';
const days = 7;

const ukAdvice = (country: string) => `https://www.gov.uk/foreign-travel-advice/${country}`;

const copy = {
  en: {
    heading: 'Before you travel: check the situation',
    intro: 'The conflict in the region can close airports, airspace and borders at short notice. Check these on the day, before you set off.',
    dated: 'What we found on 2 January 2027',
    facts: {
      shared: [
        'The UK government advises against all but essential travel to Saudi Arabia, the UAE, Bahrain, Qatar and Kuwait.',
        'Riyadh Airport (RUH) is open with fewer flights. The UK government says it remains at risk of attack and that cancellations are very likely.',
      ],
      uae: ['After new strikes on Iran, part of the UAE airspace closed for a time. Emirates paused check-in for flights leaving Dubai and asked passengers not to go to the airport until further notice.', 'Abu Dhabi Airport (AUH) was open, with some flights delayed or cancelled.', 'We found no official notice that the Ghuwaifat and Batha border is closed. This can change within hours.'],
      bahrain: ['We found no official notice that the King Fahd Causeway is closed. It was closed for short periods in April 2026, once at the same time as the airspace.'],
      qatar: ['We found no official notice that the Abu Samra and Salwa border is closed. This can change within hours.'],
      kuwait: ['We found no official notice that the Nuwaiseeb and Khafji border is closed. This can change within hours.', 'Kuwait Airport uses Terminals 4 and 5 only, with fewer flights. Terminal 1 is closed.'],
      oman: ['We could not confirm today’s status of the Empty Quarter crossing from an official source. Ask before you choose that road.'],
    },
    checks: 'Check on the day',
    links: {
      uae: [['UK travel advice: Saudi land routes', ukAdvice('saudi-arabia/regional-risks')], ['UK travel advice: UAE', ukAdvice('united-arab-emirates')], ['UAE Ministry of Foreign Affairs', 'https://www.mofa.gov.ae/en']],
      bahrain: [['UK travel advice: Saudi land routes', ukAdvice('saudi-arabia/regional-risks')], ['UK travel advice: Bahrain', ukAdvice('bahrain')], ['King Fahd Causeway Authority', 'https://www.kfca.sa']],
      qatar: [['UK travel advice: Saudi land routes', ukAdvice('saudi-arabia/regional-risks')], ['UK travel advice: Qatar', ukAdvice('qatar')]],
      kuwait: [['UK travel advice: Saudi land routes', ukAdvice('saudi-arabia/regional-risks')], ['UK travel advice: Kuwait', ukAdvice('kuwait')]],
      oman: [['UK travel advice: Saudi land routes', ukAdvice('saudi-arabia/regional-risks')], ['UK travel advice: Oman', ukAdvice('oman')]],
    },
    end: 'Follow your own government’s advice and the local authorities. Going by road avoids a cancelled flight, but it is not free of risk. Carry water, chargers, any medicine you need and your original documents.',
  },
  ar: {
    heading: 'قبل السفر: تحقق من الوضع',
    intro: 'قد يؤدي الصراع في المنطقة إلى إغلاق المطارات والأجواء والمنافذ في وقت قصير. تحقق مما يلي في يوم السفر قبل الانطلاق.',
    dated: 'ما وجدناه في 2 يناير 2027',
    facts: {
      shared: [
        'تنصح الحكومة البريطانية بعدم السفر إلى السعودية والإمارات والبحرين وقطر والكويت إلا للضرورة.',
        'مطار الرياض (RUH) مفتوح برحلات أقل. وتقول الحكومة البريطانية إنه ما زال معرضاً للهجمات وإن إلغاء الرحلات مرجح جداً.',
      ],
      uae: ['بعد ضربات جديدة على إيران أُغلق جزء من أجواء الإمارات لفترة. وأوقفت طيران الإمارات تسجيل المغادرين من دبي وطلبت عدم التوجه إلى المطار حتى إشعار آخر.', 'كان مطار أبوظبي (AUH) مفتوحاً مع تأخير أو إلغاء بعض الرحلات.', 'لم نجد إعلاناً رسمياً بإغلاق منفذ الغويفات والبطحاء. وقد يتغير ذلك خلال ساعات.'],
      bahrain: ['لم نجد إعلاناً رسمياً بإغلاق جسر الملك فهد. وقد أُغلق لفترات قصيرة في أبريل 2026، وتزامن ذلك مرة مع إغلاق الأجواء.'],
      qatar: ['لم نجد إعلاناً رسمياً بإغلاق منفذ أبو سمرة وسلوى. وقد يتغير ذلك خلال ساعات.'],
      kuwait: ['لم نجد إعلاناً رسمياً بإغلاق منفذ النويصيب والخفجي. وقد يتغير ذلك خلال ساعات.', 'يعمل مطار الكويت من المبنيين 4 و5 فقط وبرحلات أقل، والمبنى 1 مغلق.'],
      oman: ['لم نتمكن من تأكيد حالة منفذ الربع الخالي اليوم من مصدر رسمي. اسأل قبل اختيار هذا الطريق.'],
    },
    checks: 'تحقق في يوم السفر',
    links: {
      uae: [['نصائح السفر البريطانية: الطرق البرية في السعودية', ukAdvice('saudi-arabia/regional-risks')], ['نصائح السفر البريطانية: الإمارات', ukAdvice('united-arab-emirates')], ['وزارة الخارجية الإماراتية', 'https://www.mofa.gov.ae/']],
      bahrain: [['نصائح السفر البريطانية: الطرق البرية في السعودية', ukAdvice('saudi-arabia/regional-risks')], ['نصائح السفر البريطانية: البحرين', ukAdvice('bahrain')], ['المؤسسة العامة لجسر الملك فهد', 'https://www.kfca.sa']],
      qatar: [['نصائح السفر البريطانية: الطرق البرية في السعودية', ukAdvice('saudi-arabia/regional-risks')], ['نصائح السفر البريطانية: قطر', ukAdvice('qatar')]],
      kuwait: [['نصائح السفر البريطانية: الطرق البرية في السعودية', ukAdvice('saudi-arabia/regional-risks')], ['نصائح السفر البريطانية: الكويت', ukAdvice('kuwait')]],
      oman: [['نصائح السفر البريطانية: الطرق البرية في السعودية', ukAdvice('saudi-arabia/regional-risks')], ['نصائح السفر البريطانية: عُمان', ukAdvice('oman')]],
    },
    end: 'اتبع نصائح حكومة بلدك والجهات المحلية. السفر براً يجنبك إلغاء الرحلات الجوية، لكنه لا يخلو من المخاطر. احمل معك الماء والشواحن وأدويتك ووثائقك الأصلية.',
  },
};

/** Dated travel news plus official links, for routes affected by the conflict. */
export function TravelStatus({ route, locale = 'en' }: { route: Route | Route[]; locale?: Locale }) {
  const t = copy[locale];
  const routes = Array.isArray(route) ? route : [route];
  const facts = [...routes.flatMap((r) => t.facts[r]), ...t.facts.shared];
  // Every country lists the Saudi advice first, so keep one copy of it
  const links = Array.from(new Map(routes.flatMap((r) => t.links[r]).map((link) => [link[1], link])).values());
  const [fresh, setFresh] = useState(true);

  useEffect(() => setFresh(Date.now() < Date.parse(`${checked}T00:00:00+03:00`) + days * 86_400_000), []);

  return (
    <section aria-labelledby="travel-status" className="mb-14 rounded-lg border border-slate-300 bg-sand p-5 text-start sm:p-7">
      <h2 id="travel-status" className="font-display text-2xl text-ink lg:text-3xl">{t.heading}</h2>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-700">{t.intro}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {fresh && (
          <div>
            <h3 className="font-semibold text-ink">{t.dated}</h3>
            <ul className="mt-2 list-disc space-y-2 ps-5 leading-relaxed text-slate-700 marker:text-gold-dark">
              {facts.map((fact) => <li key={fact}>{fact}</li>)}
            </ul>
          </div>
        )}
        <div>
          <h3 className="font-semibold text-ink">{t.checks}</h3>
          <ul className="mt-1">
            {links.map(([name, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">{name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-6 max-w-3xl leading-relaxed text-slate-700">{t.end}</p>
    </section>
  );
}
