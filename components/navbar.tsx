'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, Phone, Languages } from 'lucide-react';
import { LogoSVG } from './logo-svg';
import { SiteSearch } from './tools/site-search';
import { hasArabicPage } from '@/lib/arabic-pages';
import { navigation } from '@/lib/nav';
import { PHONE_DISPLAY, TEL_HREF } from '@/lib/contact';

interface NavbarProps {
  locale?: 'en' | 'ar';
}

export function Navbar({ locale = 'en' }: NavbarProps) {
  const isArabic = locale === 'ar';
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const items = navigation[locale];
  const contactHref = isArabic ? '/ar/contact' : '/contact';
  const switchHref = isArabic
    ? pathname.replace(/^\/ar/, '') || '/'
    : pathname !== '/' && hasArabicPage(pathname) ? `/ar${pathname}` : '/ar';
  const isCurrent = (href: string) => pathname.replace(/\/$/, '') === href;
  const close = () => {
    setIsOpen(false);
    setOpenMenu(null);
  };

  return (
    <nav aria-label={isArabic ? 'القائمة الرئيسية' : 'Main'} className="fixed inset-x-0 top-0 z-50 border-b border-ink-line bg-ink text-white">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href={isArabic ? '/ar' : '/'} onClick={close} className="flex shrink-0 items-center gap-3">
          <LogoSVG className="h-10 w-10 rounded-full" />
          <span className={`whitespace-nowrap text-lg leading-none ${isArabic ? 'font-bold' : 'font-display'}`}>
            {isArabic ? 'بحرين ترانسبورت' : 'Bahrain Transport'}
          </span>
        </Link>

        <ul className="hidden items-center lg:flex" onKeyDown={(e) => e.key === 'Escape' && setOpenMenu(null)}>
          {items.map((item) => {
            const active = item.href ? isCurrent(item.href) : item.links!.some((l) => isCurrent(l.href));
            const style = `flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-2 text-sm xl:px-3.5 xl:text-[15px] transition-colors hover:text-gold-light ${active ? 'text-gold-light' : 'text-slate-200'}`;
            if (item.href) {
              return (
                <li key={item.name}>
                  <Link href={item.href} aria-current={active ? 'page' : undefined} className={style}>{item.name}</Link>
                </li>
              );
            }
            const open = openMenu === item.name;
            return (
              <li
                key={item.name}
                className="relative"
                onPointerEnter={(e) => e.pointerType === 'mouse' && setOpenMenu(item.name)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && setOpenMenu(null)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  // A mouse has already opened the menu by hovering, so only touch and keyboard toggle it
                  onClick={(e) => setOpenMenu(open && (e.nativeEvent as PointerEvent).pointerType !== 'mouse' ? null : item.name)}
                  className={style}
                >
                  {item.name}
                  <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>
                {/* Always in the page so search engines can follow the links */}
                <ul className={`absolute start-0 top-full w-64 rounded-lg border border-slate-200 bg-white p-2 text-ink shadow-xl ${open ? '' : 'hidden'}`}>
                  {item.links!.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={close}
                        aria-current={isCurrent(link.href) ? 'page' : undefined}
                        className="block rounded-md px-3 py-2.5 text-[15px] hover:bg-sand hover:text-gold-dark aria-[current=page]:font-semibold"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1 lg:gap-4">
        <SiteSearch locale={locale} />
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
      </div>

      {isOpen && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-72px-64px)] overflow-y-auto border-t border-ink-line px-4 pb-6 pt-2 lg:hidden">
          {items.map((item) => item.href ? (
            <Link key={item.name} href={item.href} onClick={close} className="block border-b border-ink-line py-4 text-lg text-slate-100">
              {item.name}
            </Link>
          ) : (
            <details key={item.name} className="group border-b border-ink-line">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg text-slate-100 [&::-webkit-details-marker]:hidden">
                {item.name}
                <ChevronDown className="h-5 w-5 text-gold transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="pb-3 ps-4">
                {item.links!.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={close} className="block py-2.5 text-slate-200">{link.name}</Link>
                  </li>
                ))}
              </ul>
            </details>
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
