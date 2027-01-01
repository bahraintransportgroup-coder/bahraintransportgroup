'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';
import { CONSENT_EVENT, CONSENT_KEY } from '@/lib/analytics';


const copy = {
    en: { short: 'We use cookies.', before: 'We use cookies to improve your experience and understand how our site is used. See our', link: 'Privacy Policy', after: 'for details.', decline: 'Decline', accept: 'Accept' },
    ar: { short: 'نستخدم ملفات تعريف الارتباط.', before: 'نستخدم ملفات تعريف الارتباط لتحسين تجربتك ومعرفة كيفية استخدام الموقع. اقرأ', link: 'سياسة الخصوصية', after: 'للتفاصيل.', decline: 'رفض', accept: 'موافق' },
};

export function CookieConsent({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
    const t = copy[locale];
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem(CONSENT_KEY);
        if (!consent) {
            setVisible(true);
        }
    }, []);

    function accept() {
        localStorage.setItem(CONSENT_KEY, 'accepted');
        window.dispatchEvent(new Event(CONSENT_EVENT));
        setVisible(false);
    }

    function decline() {
        localStorage.setItem(CONSENT_KEY, 'declined');
        setVisible(false);
    }

    if (!visible) return null;

    return (
        <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-[45] border-t border-ink-line bg-ink-light text-white lg:bottom-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 sm:py-3 flex items-center gap-2 sm:gap-4">
                <Cookie className="w-8 h-8 text-gold flex-shrink-0 hidden sm:block" />
                <p className="text-sm text-slate-300 flex-1 text-start leading-snug">
                    <span className="sm:hidden">{t.short}</span>
                    <span className="hidden sm:inline">{t.before}</span>{' '}
                    <Link href={locale === 'ar' ? '/ar/privacy-policy' : '/privacy-policy'} className="text-gold-light underline">
                        {t.link}
                    </Link>
                    <span className="hidden sm:inline"> {t.after}</span>
                </p>
                <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
                    <button
                        onClick={decline}
                        className="min-h-[44px] px-3 sm:px-4 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                    >
                        {t.decline}
                    </button>
                    <button
                        onClick={accept}
                        className="min-h-[44px] px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold bg-gold hover:bg-gold-light text-ink transition-colors"
                    >
                        {t.accept}
                    </button>
                </div>
            </div>
        </div>
    );
}
