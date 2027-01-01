'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, Check, Link2, Plus, X } from 'lucide-react';
import { bordersBetween, formatDrive, placeById, plannerGroups, roadBetween, roundKm, startingPrice } from '@/lib/planner';
import { whatsappHref } from '@/lib/contact';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import type { Car } from '@/lib/cars';
import { Stepper } from './stepper';

const MAX_STOPS = 7;
/** Longer than this at the wheel in one day needs a night on the way */
const LONG_DAY = 9 * 60;

const copy = {
  en: {
    from: 'From', to: 'To', stop: (n: number) => `Stop ${n}`, choose: 'Choose a city or airport',
    add: 'Add a stop', remove: 'Remove', swap: 'Swap', back: 'Drive back to the start at the end',
    people: 'People', bags: 'Large bags', less: 'Fewer', more: 'More',
    examples: 'Or try one of these', summary: 'Your trip', about: 'about', km: 'km', drive: 'driving',
    border: 'Border', ask: 'Price on WhatsApp', total: 'Total', prompt: 'Choose two places to see the distance, the driving time, the border and the car that fits.',
    same: 'Two stops in a row are the same place. Change one of them.',
    car: 'Cars that fit', two: 'This group needs two cars. We include both in one price.',
    overnight: 'One of these drives is longer than 9 hours. Plan a night on the way, or leave very early.',
    fly: 'For one or two people, flying may be quicker on a road this long. The car makes sense with family or a lot of bags.',
    borderNote: 'Driving time does not include the border. The Causeway usually takes 30 minutes or more, and up to 4 hours at holiday peaks.',
    note: 'Distances and times are planning figures for normal traffic.',
    send: 'Get a fixed price on WhatsApp', share: 'Copy link', shared: 'Link copied',
    message: 'Hello, I would like a price for this trip:', mPeople: 'People', mBags: 'Large bags', mDate: 'Date and time:', sep: ' to ',
  },
  ar: {
    from: 'من', to: 'إلى', stop: (n: number) => `المحطة ${n}`, choose: 'اختر مدينة أو مطاراً',
    add: 'أضف محطة', remove: 'إزالة', swap: 'عكس الاتجاه', back: 'العودة إلى نقطة البداية في النهاية',
    people: 'الأشخاص', bags: 'الحقائب الكبيرة', less: 'أقل', more: 'أكثر',
    examples: 'أو جرّب إحدى هذه الرحلات', summary: 'رحلتك', about: 'حوالي', km: 'كم', drive: 'قيادة',
    border: 'المنفذ', ask: 'السعر عبر واتساب', total: 'المجموع', prompt: 'اختر مكانين لترى المسافة ووقت القيادة والمنفذ الحدودي والسيارة المناسبة.',
    same: 'هناك محطتان متتاليتان في المكان نفسه. غيّر إحداهما.',
    car: 'السيارات المناسبة', two: 'تحتاج هذه المجموعة إلى سيارتين، ونجمعهما في سعر واحد.',
    overnight: 'إحدى هذه المسافات تزيد على 9 ساعات من القيادة. خطط للمبيت في الطريق أو انطلق باكراً جداً.',
    fly: 'لشخص أو شخصين قد تكون الطائرة أسرع في طريق بهذا الطول. السيارة أنسب للعائلة أو مع حقائب كثيرة.',
    borderNote: 'وقت القيادة لا يشمل المنفذ الحدودي. يستغرق الجسر عادة 30 دقيقة أو أكثر، وقد يصل إلى 4 ساعات في ذروة العطلات.',
    note: 'المسافات والأوقات تقديرية في الحركة العادية.',
    send: 'احصل على سعر ثابت عبر واتساب', share: 'نسخ الرابط', shared: 'تم نسخ الرابط',
    message: 'مرحباً، أريد سعر هذه الرحلة:', mPeople: 'الأشخاص', mBags: 'الحقائب الكبيرة', mDate: 'التاريخ والوقت:', sep: ' إلى ',
  },
};

const examples = [['manama', 'khobar'], ['bah', 'riyadh'], ['dmm', 'jubail'], ['manama', 'riyadh', 'makkah', 'madinah'], ['manama', 'al-ahsa', 'doha']];

const select = 'h-12 w-full min-w-0 rounded-md border border-slate-300 bg-white px-3 text-base text-ink focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold';

export function TripPlanner({ cars, locale = 'en' }: { cars: Car[]; locale?: 'en' | 'ar' }) {
  const t = copy[locale];
  const groups = useMemo(() => plannerGroups(locale), [locale]);
  const [stops, setStops] = useState<string[]>(['', '']);
  const [people, setPeople] = useState(2);
  const [bags, setBags] = useState(2);
  const [back, setBack] = useState(false);
  const [copied, setCopied] = useState(false);

  // A shared link or a tour plan can arrive with the trip filled in
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const given = (q.get('stops') ?? '').split(',').filter((id) => placeById(id)).slice(0, MAX_STOPS);
    const number = (name: string, min: number, max: number, set: (n: number) => void) => {
      const n = Number(q.get(name));
      if (q.has(name) && Number.isInteger(n) && n >= min && n <= max) set(n);
    };
    if (given.length > 1) setStops(given);
    number('people', 1, 14, setPeople);
    number('bags', 0, 14, setBags);
    if (q.get('back') === '1') setBack(true);
  }, []);

  const comma = locale === 'ar' ? '،' : ',';
  const name = (id: string) => placeById(id)?.[locale] ?? '';
  const ready = stops.every(Boolean);
  const route = ready && back ? [...stops, stops[0]] : stops;
  const same = ready && route.some((id, i) => i > 0 && id === route[i - 1]);
  const legs = ready && !same
    ? route.slice(1).map((to, i) => {
        const from = route[i];
        const road = roadBetween(from, to);
        return { from, to, road, borders: bordersBetween(placeById(from)!.country, placeById(to)!.country, locale), price: startingPrice(from, to, locale) };
      })
    : [];
  const km = legs.reduce((n, l) => n + (l.road?.km ?? 0), 0);
  const min = legs.reduce((n, l) => n + (l.road?.min ?? 0), 0);
  const fits = cars.filter((c) => c.seats >= people && c.bags >= bags);

  const edit = (i: number, id: string) => setStops(stops.map((s, n) => (n === i ? id : s)));
  const message = [
    t.message,
    ...legs.map((l, i) => `${i + 1}. ${name(l.from)}${t.sep}${name(l.to)}`),
    `${t.mPeople}: ${people}`, `${t.mBags}: ${bags}`, t.mDate,
  ].join('\n');

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}?stops=${stops.join(',')}&people=${people}&bags=${bags}${back ? '&back=1' : ''}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt(t.share, url);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
      <div className="h-fit rounded-lg border border-slate-200 bg-sand p-4 sm:p-6">
        <ol className="space-y-4">
          {stops.map((id, i) => (
            <li key={i} className="flex items-end gap-2">
              <div className="min-w-0 flex-1">
                <label htmlFor={`stop-${i}`} className="mb-1.5 block text-sm font-medium text-slate-700">
                  {i === 0 ? t.from : i === stops.length - 1 ? t.to : t.stop(i)}
                </label>
                <select id={`stop-${i}`} value={id} onChange={(e) => edit(i, e.target.value)} className={select}>
                  <option value="">{t.choose}</option>
                  {groups.map((g) => (
                    <optgroup key={g.label} label={g.label}>
                      {g.places.map((p) => <option key={p.id} value={p.id}>{p[locale]}</option>)}
                    </optgroup>
                  ))}
                </select>
              </div>
              {stops.length > 2 && (
                <button type="button" onClick={() => setStops(stops.filter((_, n) => n !== i))} aria-label={`${t.remove}: ${name(id) || i + 1}`} className="flex h-12 w-11 shrink-0 items-center justify-center rounded-md text-slate-600 hover:text-ink">
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-3 flex flex-wrap gap-x-5">
          {stops.length < MAX_STOPS && (
            <button type="button" onClick={() => setStops([...stops, ''])} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-ink hover:text-gold-dark">
              <Plus className="h-4 w-4" aria-hidden="true" />{t.add}
            </button>
          )}
          <button type="button" onClick={() => setStops([...stops].reverse())} className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-ink hover:text-gold-dark">
            <ArrowUpDown className="h-4 w-4" aria-hidden="true" />{t.swap}
          </button>
        </div>

        <label className="mt-2 flex min-h-[44px] cursor-pointer items-center gap-2.5 text-[15px] text-ink">
          <input type="checkbox" checked={back} onChange={(e) => setBack(e.target.checked)} className="h-5 w-5 accent-[#0c1526]" />
          {t.back}
        </label>

        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-200 pt-5">
          <Stepper label={t.people} value={people} min={1} max={14} onChange={setPeople} less={t.less} more={t.more} />
          <Stepper label={t.bags} value={bags} min={0} max={14} onChange={setBags} less={t.less} more={t.more} />
        </div>
      </div>

      <section aria-labelledby="trip-summary" aria-live="polite">
        <h2 id="trip-summary" className="font-display text-2xl text-ink lg:text-3xl">{t.summary}</h2>
        {legs.length === 0 ? (
          <>
            <p className={`mt-3 text-lg leading-relaxed ${same ? 'font-semibold text-red-700' : 'text-slate-700'}`}>{same ? t.same : t.prompt}</p>
            <p className="mt-8 text-sm font-semibold text-slate-600">{t.examples}</p>
            <ul className="mt-2 border-t border-slate-200">
              {examples.map((ids) => (
                <li key={ids.join()} className="border-b border-slate-200">
                  <button type="button" onClick={() => setStops(ids)} className="min-h-[48px] w-full py-3 text-start font-semibold text-ink hover:text-gold-dark">
                    {ids.map(name).join(locale === 'ar' ? ' ← ' : ' → ')}
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <ol className="mt-4 border-t border-slate-200">
              {legs.map((l, i) => (
                <li key={i} className="border-b border-slate-200 py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="text-lg font-semibold text-ink">{name(l.from)} {locale === 'ar' ? '←' : '→'} {name(l.to)}</p>
                    <p className={l.price ? 'font-semibold text-ink' : 'text-sm text-slate-600'}>{l.price ?? t.ask}</p>
                  </div>
                  {l.road && <p className="mt-1 text-slate-700">{t.about} {roundKm(l.road.km).toLocaleString('en')} {t.km}{comma} {formatDrive(l.road.min, locale)} {t.drive}</p>}
                  {l.borders.length > 0 && <p className="mt-1 text-sm text-slate-600">{t.border}: {l.borders.join(locale === 'ar' ? '، ' : ', ')}</p>}
                </li>
              ))}
            </ol>
            {legs.length > 1 && (
              <p className="flex justify-between gap-4 py-4 font-semibold text-ink">
                <span>{t.total}</span>
                <span>{t.about} {roundKm(km).toLocaleString('en')} {t.km}{comma} {formatDrive(min, locale)}</span>
              </p>
            )}

            <h3 className="mt-5 font-semibold text-ink">{t.car}</h3>
            <p className="mt-1 text-slate-700">{fits.length ? fits.map((c) => c.name).join(locale === 'ar' ? '، ' : ', ') : t.two}</p>

            <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-slate-700">
              {legs.some((l) => (l.road?.min ?? 0) > LONG_DAY) && <li>{t.overnight}</li>}
              {people <= 2 && legs.some((l) => (l.road?.km ?? 0) > 900) && <li>{t.fly}</li>}
              {legs.some((l) => l.borders.length > 0) && <li>{t.borderNote}</li>}
              <li>{t.note}</li>
            </ul>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row" data-wa="trip_planner">
              <a href={whatsappHref(message)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-md bg-[#0f7a43] px-6 font-semibold text-white hover:bg-[#0b6135]">
                <WhatsAppIcon />{t.send}
              </a>
              <button type="button" onClick={share} className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border border-slate-300 px-5 font-semibold text-ink hover:border-gold-dark">
                {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
                {copied ? t.shared : t.share}
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
