import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/breadcrumbs';
import { getPageSchema, type FAQ } from '@/lib/seo';

interface ToolPageProps {
  url: string;
  breadcrumbs: BreadcrumbItem[];
  title: string;
  intro: string;
  /** Extra header content under the intro */
  header?: ReactNode;
  children: ReactNode;
  faqs?: FAQ[];
  locale?: 'en' | 'ar';
}

/** Page frame shared by the trip planner, car comparison, tour plans and saved list. */
export function ToolPage({ url, breadcrumbs, title, intro, header, children, faqs, locale = 'en' }: ToolPageProps) {
  return (
    <div className="bg-white">
      {faqs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getPageSchema(url, faqs)) }} />}
      <div className="mx-auto max-w-7xl px-4 pt-[92px] sm:px-6 lg:px-8 lg:pt-[104px]">
        <Breadcrumbs items={breadcrumbs} locale={locale} />
      </div>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
          <h1 className="max-w-3xl font-display text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl rtl:leading-[1.3]">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-200">{intro}</p>
          {header}
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">{children}</div>
      {faqs && (
        <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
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
        </section>
      )}
    </div>
  );
}
