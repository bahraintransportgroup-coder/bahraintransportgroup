import { SavedPage, savedMetadata } from '@/components/tools/tool-pages';

export const metadata = savedMetadata('en');

export default function Page() {
  return <SavedPage locale="en" />;
}
