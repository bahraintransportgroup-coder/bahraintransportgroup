import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { Breadcrumbs, type BreadcrumbItem } from './breadcrumbs';
import { HomeContact } from './home/contact';
import { TripInfo } from './trip-info';
import { QuickBooking } from './home/quick-booking';
import { PagePhoto } from './photo';
import { HeroCta } from './hero-cta';

interface TransferPageProps {
  /** Site path without the language prefix; picks the page photo */
  path: string;
  breadcrumbs: BreadcrumbItem[];
  title: string;
  intro: string;
  defaultPickup?: string;
  defaultDropoff?: string;
  facts: { label: string; value: string }[];
  /** Extra block between the photo and the details */
  notice?: React.ReactNode;
  sections: { heading: string; text: string; link?: { href: string; label: string } }[];
  faqs: { question: string; answer: string }[];
  related: { heading: string; links: { href: string; label: string }[] };
  /** Trips that cross the Causeway also show toll, border and document terms */
  crossBorder?: boolean;
  locale?: 'en' | 'ar';
}

/** Shared layout for single-destination pages: booking box first, then facts, details and FAQs. */
export function TransferPage({ path, breadcrumbs, title, intro, defaultPickup, defaultDropoff, facts, notice, sections, faqs, related, crossBorder = true, locale = 'en' }: TransferPageProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="bg-white pt-[72px]">
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:pt-8 lg:px-8">
          <Breadcrumbs items={breadcrumbs} locale={locale} />
        </div>
      </div>

      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-16">
          <div>
            <h1 className="font-display text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl rtl:leading-[1.3]">{title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200">{intro}</p>
            <HeroCta locale={locale} />
            <dl className="mt-8 border-t border-ink-line">
              {facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-6 border-b border-ink-line py-3">
                  <dt className="text-slate-300">{f.label}</dt>
                  <dd className="text-end font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <QuickBooking defaultPickup={defaultPickup} defaultDropoff={defaultDropoff} locale={locale} />
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PagePhoto path={path} locale={locale} wide />
          {notice}
        </div>
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="space-y-9">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="font-display text-2xl text-ink lg:text-3xl">{s.heading}</h2>
                <p className="mt-3 text-lg leading-relaxed text-slate-700">{s.text}</p>
                {s.link && (
                  <Link href={s.link.href} className="mt-3 inline-block font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">
                    {s.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink lg:text-3xl">{locale === 'ar' ? 'أسئلة شائعة' : 'Common questions'}</h2>
            <div className="mt-5 border-t border-slate-200">
              {faqs.map((f) => (
                <details key={f.question} className="group border-b border-slate-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {f.question}
                    <Plus className="h-5 w-5 shrink-0 text-gold-dark transition-transform group-open:rotate-45" aria-hidden="true" />
                  </summary>
                  <p className="pb-6 leading-relaxed text-slate-700">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <TripInfo crossBorder={crossBorder} locale={locale} />
          <h2 className="font-display text-2xl text-ink lg:text-3xl">{related.heading}</h2>
          <ul className="mt-5 grid border-t border-slate-200 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
            {related.links.map((l) => (
              <li key={l.href} className="border-b border-slate-200">
                <Link href={l.href} className="group flex items-center justify-between gap-4 py-4 text-ink hover:text-gold-dark">
                  {l.label}
                  <ArrowRight className="h-5 w-5 shrink-0 text-gold-dark rtl:rotate-180" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HomeContact locale={locale} />
    </>
  );
}
