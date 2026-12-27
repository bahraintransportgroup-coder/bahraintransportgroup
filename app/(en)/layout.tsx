import { SiteShell } from '@/components/site-shell';
import { siteMetadata } from '@/lib/site-metadata';

export const metadata = siteMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
