import { SavedPage, savedMetadata } from '@/components/tools/tool-pages';

export const metadata = savedMetadata('ar');

export default function Page() {
  return <SavedPage locale="ar" />;
}
