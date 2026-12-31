import { HeroCta } from '@/components/hero-cta';
import Link from 'next/link';
import { HomeContact } from './home/contact';
import { HeroPhoto } from './photo';

interface DirectoryPageProps {
  /** Site path without the language prefix; picks the header photo */
  path: string;
  title: string;
  intro: string;
  groups: { heading: string; items: { href: string; name: string; detail?: string }[] }[];
  note: string;
  locale?: 'en' | 'ar';
}

/** Shared layout for hub pages that list many destinations. */
export function DirectoryPage({ path, title, intro, groups, note, locale = 'en' }: DirectoryPageProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-[72px] text-white">
        <HeroPhoto path={path} locale={locale} />
        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-20">
          <h1 className="max-w-3xl font-display text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl rtl:leading-[1.3]">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">{intro}</p>
          <HeroCta locale={locale} />
        </div>
      </section>
      <div className="mx-auto max-w-7xl space-y-14 bg-white px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {groups.filter((g) => g.items.length > 0).map((g) => (
          <section key={g.heading}>
            <h2 className="font-display text-2xl text-ink lg:text-3xl">{g.heading}</h2>
            <ul className="mt-5 grid border-t border-slate-200 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
              {g.items.map((i) => (
                <li key={i.href} className="border-b border-slate-200">
                  <Link href={i.href} className="group block py-4">
                    <span className="block font-semibold text-ink group-hover:text-gold-dark">{i.name}</span>
                    {i.detail && <span className="mt-0.5 block text-sm text-slate-600">{i.detail}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="text-lg text-slate-700">{note}</p>
      </div>
      <HomeContact locale={locale} />
    </>
  );
}
