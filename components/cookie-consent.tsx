'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';

const CONSENT_KEY = 'btg-cookie-consent';

export function CookieConsent() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem(CONSENT_KEY);
        if (!consent) {
            setVisible(true);
        }
    }, []);

    function accept() {
        localStorage.setItem(CONSENT_KEY, 'accepted');
        setVisible(false);
    }

    function decline() {
        localStorage.setItem(CONSENT_KEY, 'declined');
        setVisible(false);
    }

    if (!visible) return null;

    return (
        <div className="fixed inset-x-0 bottom-14 z-[45] border-t border-ink-line bg-ink-light text-white lg:bottom-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <Cookie className="w-8 h-8 text-gold flex-shrink-0 hidden sm:block" />
                <p className="text-sm text-slate-300 flex-1 text-center sm:text-left">
                    We use cookies to improve your experience and understand how our site is used. See our{' '}
                    <Link href="/privacy-policy" className="text-gold-light underline">
                        Privacy Policy
                    </Link>{' '}
                    for details.
                </p>
                <div className="flex items-center gap-3 flex-shrink-0">
                    <button
                        onClick={decline}
                        className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                    >
                        Decline
                    </button>
                    <button
                        onClick={accept}
                        className="px-5 py-2 rounded-lg text-sm font-semibold bg-gold hover:bg-gold-light text-ink transition-colors"
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
}
