import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTourPlan, tourPlans } from '@/lib/tour-plans';
import { TourPage, tourMetadata } from '@/components/tools/tour-pages';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return tourPlans.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const plan = getTourPlan((await params).slug);
  return plan ? tourMetadata(plan, 'ar') : {};
}

export default async function Page({ params }: Props) {
  const plan = getTourPlan((await params).slug);
  if (!plan) notFound();
  return <TourPage plan={plan} locale="ar" />;
}
