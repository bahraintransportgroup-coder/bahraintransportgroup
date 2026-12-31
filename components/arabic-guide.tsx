import { HeroCta } from '@/components/hero-cta';
import Link from 'next/link';
import { GradientButton } from './gradient-button';
import { CTASection } from './cta-section';
import { FaqGrid } from './faq-grid';
import { BlogStructuredData } from './blog-structured-data';
import { PagePhoto } from './photo';
import { whatsappHref } from '@/lib/contact';

export interface GuideSection {
  heading: string;
  text?: string;
  list?: [label: string, text: string][];
  table?: { head: string[]; rows: string[][] };
  links?: { href: string; label: string }[];
}

interface Props {
  /** Site path without the language prefix; picks the page photo */
  path: string;
  title: string;
  description: string;
  url: string;
  datePublished: string;
  category: string;
  answer: string;
  sections: GuideSection[];
  faqs: [question: string, answer: string][];
  note: string;
  whatsapp: { label: string; message: string };
}

/** Headed text, lists, tables and links in Arabic, with optional FAQs. Used by the guides and service pages. */
export function GuideSections({ sections, faqs }: { sections: GuideSection[]; faqs?: [question: string, answer: string][] }) {
  return (
    <div className="space-y-14 text-lg leading-relaxed text-slate-700">
      {sections.map((s) => (
        <section key={s.heading}>
          <h2 className="font-display text-2xl text-ink lg:text-3xl">{s.heading}</h2>
          {s.text && <p className="mt-4">{s.text}</p>}
          {s.list && (
            <dl className="mt-5 border-t border-slate-200">
              {s.list.map(([label, text]) => (
                <div key={label} className="grid gap-1 border-b border-slate-200 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-semibold text-ink">{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          )}
          {s.table && (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-t border-slate-200 text-base">
                <thead>
                  <tr className="border-b border-slate-200 text-sm text-slate-600">
                    {s.table.head.map((h) => <th key={h} scope="col" className="py-3 pe-4 text-start font-semibold">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map(([first, ...rest]) => (
                    <tr key={first} className="border-b border-slate-200 align-top">
                      <th scope="row" className="py-3 pe-4 text-start font-semibold text-ink">{first}</th>
                      {rest.map((cell) => <td key={cell} className="py-3 pe-4">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.links && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {s.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">{l.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {faqs && <section>
        <h2 className="mb-5 font-display text-2xl text-ink lg:text-3xl">الأسئلة الشائعة</h2>
        <FaqGrid className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {faqs.map(([question, text]) => (
            <div key={question}>
              <h3 className="font-semibold text-ink">{question}</h3>
              <p className="mt-2 text-base">{text}</p>
            </div>
          ))}
        </FaqGrid>
      </section>}
    </div>
  );
}

/** Layout for Arabic travel guides that are plain text, lists and tables. */
export function ArabicGuide({ path, title, description, url, datePublished, category, answer, sections, faqs, note, whatsapp }: Props) {
  return (
    <div className="bg-white">
      <BlogStructuredData title={title} description={description} url={url} datePublished={datePublished} />
      <article className="mx-auto max-w-4xl px-4 pb-20 pt-[72px] text-lg leading-relaxed text-slate-700 sm:px-6 lg:px-8">
        <header className="page-band mb-12">
          <p className="mb-4 text-sm font-semibold text-gold">{category}</p>
          <h1 className="max-w-3xl font-display text-4xl leading-[1.3] text-white [text-wrap:balance] lg:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-slate-200">{description}</p>
          <HeroCta locale="ar" />
        </header>
        <PagePhoto path={path} locale="ar" />
        <p className="rounded-lg bg-sand p-6 text-ink">{answer}</p>

        <div className="mt-14 space-y-14">
          <GuideSections sections={sections} faqs={faqs} />
          <GradientButton href={whatsappHref(whatsapp.message)} variant="whatsapp" external>{whatsapp.label}</GradientButton>
          <p className="text-base text-slate-600">{note}</p>
        </div>
      </article>
      <CTASection locale="ar" />
    </div>
  );
}
