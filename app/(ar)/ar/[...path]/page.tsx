import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateSEO } from '@/lib/seo';
import { arabicDataPaths, getArabicPage } from '@/lib/ar/pages';
import { TransferPage } from '@/components/transfer-page';
import { DirectoryPage } from '@/components/directory-page';

interface Props {
  params: Promise<{ path: string[] }>;
}

export function generateStaticParams() {
  return arabicDataPaths.map((path) => ({ path: path.split('/') }));
}

const find = async (params: Props['params']) => getArabicPage((await params).path.join('/'));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await find(params);
  if (!page) return {};
  return generateSEO({
    title: page.seoTitle,
    description: page.description,
    keywords: `${page.seoTitle}, تاكسي البحرين, توصيل مطار البحرين`,
    canonicalUrl: `https://bahraintransportgroup.com/ar/${page.path}`,
  });
}

/** Arabic versions of the data-driven English pages. Content lives in lib/ar/pages.ts. */
export default async function ArabicDataPage({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();
  return page.kind === 'transfer' ? <TransferPage {...page.props} path={page.path} locale="ar" /> : <DirectoryPage {...page.props} path={page.path} locale="ar" />;
}
