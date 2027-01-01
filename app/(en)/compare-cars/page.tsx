import { ComparePage, compareMetadata } from '@/components/tools/tool-pages';

export const metadata = compareMetadata('en');

export default function Page() {
  return <ComparePage locale="en" />;
}
