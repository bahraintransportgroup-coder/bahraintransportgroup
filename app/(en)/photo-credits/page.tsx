import { Metadata } from 'next';
import Image from 'next/image';
import { generateSEO } from '@/lib/seo';
import { photos, type Photo } from '@/lib/photo-data';

export const metadata: Metadata = {
  ...generateSEO({
    title: 'Photo Credits',
    description: 'Photographers and licences for the photos of Bahrain, Saudi Arabia and the Gulf used on the Bahrain Transport Group website.',
    canonicalUrl: 'https://bahraintransportgroup.com/photo-credits',
  }),
  robots: { index: false, follow: true },
};

const credited = Object.values(photos as Record<string, Photo>).filter((p) => p.source);

export default function PhotoCreditsPage() {
  return (
    <div className="bg-white">
      <main className="mx-auto max-w-5xl px-4 pb-20 pt-[72px] sm:px-6 lg:px-8">
        <header className="page-band mb-12">
          <h1 className="max-w-3xl font-display text-4xl leading-[1.12] text-white lg:text-5xl">Photo credits</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-200">
            Thank you to the photographers who share their work. Photos are cropped and resized. Vehicle photos show the model; colour and trim may differ on the day.
          </p>
        </header>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {credited.map((p) => (
            <li key={p.src} className="flex gap-4 border-b border-slate-200 py-4">
              <Image src={p.src} alt="" width={128} height={72} className="h-[72px] w-32 shrink-0 rounded object-cover" />
              <div className="min-w-0 text-sm text-slate-600">
                <p className="font-semibold text-ink">{p.alt.en}</p>
                <p className="break-words">{p.artist}</p>
                <a href={p.source} rel="nofollow noopener noreferrer" target="_blank" className="text-gold-dark underline underline-offset-2 hover:text-ink">
                  {p.licence}, original photo
                </a>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
