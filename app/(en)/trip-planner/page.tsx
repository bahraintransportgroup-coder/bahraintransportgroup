import { PlannerPage, plannerMetadata } from '@/components/tools/tool-pages';

export const metadata = plannerMetadata('en');

export default function Page() {
  return <PlannerPage locale="en" />;
}
