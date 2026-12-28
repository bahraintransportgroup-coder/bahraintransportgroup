import Image from 'next/image';
import { photoFor, type Photo } from '@/lib/photos';

type Locale = 'en' | 'ar';

function Credit({ photo, locale, className }: { photo: Photo; locale: Locale; className: string }) {
  if (!photo.source) return null;
  return (
    <a href={photo.source} rel="nofollow noopener noreferrer" target="_blank" className={className}>
      {locale === 'ar' ? 'تصوير: ' : 'Photo: '}
      <bdi>{photo.artist}</bdi>, <bdi>{photo.licence}</bdi>
      {locale === 'ar' ? '، مقصوصة' : ', cropped'}
    </a>
  );
}

/**
 * Photo inside a full-width navy page header: a strip above the text on phones,
 * a fade into the navy beside the text on large screens.
 * The parent section needs `relative overflow-hidden` and the text wrapper `relative`.
 */
export function HeroPhoto({ path, locale = 'en' }: { path: string; locale?: Locale }) {
  const photo = photoFor(path);
  return (
    <div className="relative h-56 sm:h-72 lg:absolute lg:inset-y-0 lg:end-0 lg:h-auto lg:w-[62%]">
      <Image src={photo.src} alt={photo.alt[locale]} fill priority sizes="(min-width: 1024px) 62vw, 100vw" className="object-cover" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent lg:bg-gradient-to-r lg:via-ink/80 lg:via-40% rtl:lg:bg-gradient-to-l"
      />
      <p className="absolute end-3 top-3 z-10 max-w-[90%] rounded bg-ink/75 px-2 py-1 text-xs text-white lg:bottom-3 lg:top-auto">
        {photo.alt[locale]}
        {photo.source && <Credit photo={photo} locale={locale} className="ms-2 text-slate-200 hover:underline" />}
      </p>
    </div>
  );
}

/** Captioned photo directly under a page header. */
export function PagePhoto({ path, locale = 'en', wide = false }: { path: string; locale?: Locale; wide?: boolean }) {
  const photo = photoFor(path);
  return (
    <figure className="mb-12">
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-ink sm:aspect-[21/9]">
        <Image src={photo.src} alt={photo.alt[locale]} fill priority sizes={wide ? '(min-width: 1280px) 1216px, 100vw' : '(min-width: 1024px) 960px, 100vw'} className="object-cover" />
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-slate-600">
        <span>{photo.alt[locale]}</span>
        <Credit photo={photo} locale={locale} className="hover:text-ink hover:underline" />
      </figcaption>
    </figure>
  );
}

/** Decorative-size photo filling a `relative` box, e.g. a vehicle card. */
export function FillPhoto({ path, locale = 'en' }: { path: string; locale?: Locale }) {
  const photo = photoFor(path);
  return <Image src={photo.src} alt={photo.alt[locale]} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />;
}

/** Photo bleeding to the top edges of a FloatingCard (p-8). */
export function CardPhoto({ path, locale = 'en' }: { path: string; locale?: Locale }) {
  const photo = photoFor(path);
  return (
    <div className="relative -mx-8 -mt-8 mb-6 aspect-[16/10] overflow-hidden rounded-t-lg bg-ink">
      <Image src={photo.src} alt={photo.alt[locale]} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}
