'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Heart } from 'lucide-react';
import { isSaved, SAVED_EVENT, toggleSaved } from '@/lib/saved';

/** Heart that keeps the current page in the visitor's own browser. */
export function SaveButton({ locale = 'en', className = '' }: { locale?: 'en' | 'ar'; className?: string }) {
  const pathname = usePathname();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(isSaved(pathname));
    sync();
    window.addEventListener(SAVED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(SAVED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [pathname]);

  if (/\/saved\/?$/.test(pathname)) return null;

  const label = locale === 'ar' ? (saved ? 'محفوظ' : 'حفظ') : saved ? 'Saved' : 'Save';
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => toggleSaved({ href: pathname, title: document.querySelector('h1')?.innerText.replace(/\s+/g, ' ').trim() || document.title })}
      className={`inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold ${className}`}
    >
      <Heart className={`h-4 w-4 ${saved ? 'fill-red-600 text-red-600' : ''}`} aria-hidden="true" />
      {label}
    </button>
  );
}
