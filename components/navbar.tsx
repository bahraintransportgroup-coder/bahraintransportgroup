'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Languages } from 'lucide-react';
import { LogoSVG } from './logo-svg';
import { hasArabicPage } from '@/lib/arabic-pages';
import { PHONE_DISPLAY, TEL_HREF } from '@/lib/contact';

const navLinks = [
  { name: 'Airport Transfer', href: '/airport-transfer' },
  { name: 'City Taxi', href: '/city-taxi' },
  { name: 'Saudi Causeway', href: '/saudi-causeway' },
  { name: 'Fleet', href: '/fleet' },
  { name: 'Fares', href: '/fare-calculator' },
  { name: 'Guides', href: '/blog' },
];

const navLinksAr = [
  { name: 'توصيل المطار', href: '/ar/airport-transfer' },
  { name: 'تاكسي المدينة', href: '/ar/city-taxi' },
  { name: 'جسر الملك فهد', href: '/ar/saudi-causeway' },
  { name: 'الأسطول', href: '/ar/fleet' },
  { name: 'حاسبة الأجرة', href: '/ar/fare-calculator' },
  { name: 'أدلة السفر', href: '/ar/blog' },
];

interface NavbarProps {
  locale?: 'en' | 'ar';
}

export function Navbar({ locale = 'en' }: NavbarProps) {
  const isArabic = locale === 'ar';
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = isArabic ? navLinksAr : navLinks;
  const contactHref = isArabic ? '/ar/contact' : '/contact';
  const switchHref = isArabic
    ? pathname.replace(/^\/ar/, '') || '/'
    : pathname !== '/' && hasArabicPage(pathname) ? `/ar${pathname}` : '/ar';
  const isCurrent = (href: string) => pathname.replace(/\/$/, '') === href;
  const close = () => setIsOpen(false);

  return (
    <nav aria-label={isArabic ? 'القائمة الرئيسية' : 'Main'} className="fixed inset-x-0 top-0 z-50 border-b border-ink-line bg-ink text-white">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href={isArabic ? '/ar' : '/'} onClick={close} className="flex shrink-0 items-center gap-3">
          <LogoSVG className="h-10 w-10 rounded-full" />
          <span className={`whitespace-nowrap text-lg leading-none ${isArabic ? 'font-bold' : 'font-display'}`}>
            {isArabic ? 'بحرين ترانسبورت' : 'Bahrain Transport'}
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? 'page' : undefined}
              className={`whitespace-nowrap rounded-md px-2 py-2 text-sm xl:px-3 xl:text-[15px] transition-colors hover:text-gold-light ${isCurrent(link.href) ? 'text-gold-light' : 'text-slate-200'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <Link href={switchHref} className="text-sm text-slate-200 transition-colors hover:text-gold-light">
            {isArabic ? 'English' : 'العربية'}
          </Link>
          <a href={TEL_HREF} dir="ltr" className="hidden items-center gap-2 whitespace-nowrap text-sm text-slate-200 transition-colors hover:text-gold-light xl:flex">
            <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
            {PHONE_DISPLAY}
          </a>
          <Link href={contactHref} className="whitespace-nowrap rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-light">
            {isArabic ? 'احجز الآن' : 'Book a ride'}
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isArabic ? (isOpen ? 'إغلاق القائمة' : 'فتح القائمة') : isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="-me-2 flex h-11 w-11 items-center justify-center rounded-md lg:hidden"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-72px-56px)] overflow-y-auto border-t border-ink-line px-4 pb-6 pt-2 lg:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={close} className="block border-b border-ink-line py-4 text-lg text-slate-100">
              {link.name}
            </Link>
          ))}
          <Link href={switchHref} onClick={close} className="flex items-center gap-2 py-4 text-lg text-slate-100">
            <Languages className="h-5 w-5 text-gold" aria-hidden="true" />
            {isArabic ? 'English' : 'العربية'}
          </Link>
          <Link href={contactHref} onClick={close} className="mt-2 block rounded-md bg-gold py-3.5 text-center font-semibold text-ink">
            {isArabic ? 'احجز الآن' : 'Book a ride'}
          </Link>
        </div>
      )}
    </nav>
  );
}
