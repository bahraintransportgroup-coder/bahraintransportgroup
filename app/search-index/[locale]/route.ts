import { buildSearchIndex } from '@/lib/search-index';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

/** Page list for the search box. Only downloaded when a visitor opens the search. */
export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return Response.json(buildSearchIndex(locale === 'ar' ? 'ar' : 'en'), { headers: { 'X-Robots-Tag': 'noindex' } });
}
