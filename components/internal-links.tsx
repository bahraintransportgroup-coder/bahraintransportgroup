'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';


const groups = [
    {
        heading: 'Services',
        links: [
            { href: '/airport-transfer', label: 'Bahrain Airport transfers' },
            { href: '/city-taxi', label: 'City taxi' },
            { href: '/corporate-travel', label: 'Corporate travel' },
            { href: '/pet-transport', label: 'Pet-friendly rides' },
            { href: '/', label: 'Bahrain Transport Group home' },
        ],
    },
    {
        heading: 'Saudi Arabia',
        links: [
            { href: '/saudi-causeway', label: 'Saudi Causeway taxi' },
            { href: '/saudi-city-transfer', label: 'Bahrain to Saudi cities' },
            { href: '/saudi-to-bahrain-taxi', label: 'Saudi cities to Bahrain' },
            { href: '/saudi-arabia-airports', label: 'Saudi airports' },
            { href: '/khobar-hotel-transfer', label: 'Khobar hotels to Bahrain' },
        ],
    },
    {
        heading: 'Areas in Bahrain',
        links: [
            { href: '/locations/manama', label: 'Taxi in Manama' },
            { href: '/locations/muharraq', label: 'Taxi in Muharraq' },
            { href: '/locations/riffa', label: 'Taxi in Riffa' },
            { href: '/locations/juffair', label: 'Taxi in Juffair' },
            { href: '/locations', label: 'All service areas' },
        ],
    },
];

const groupsAr = [
    {
        heading: 'الخدمات',
        links: [
            { href: '/ar/airport-transfer', label: 'توصيل مطار البحرين' },
            { href: '/ar/city-taxi', label: 'تاكسي داخل المدينة' },
            { href: '/ar/corporate-travel', label: 'نقل الشركات' },
            { href: '/ar/pet-transport', label: 'نقل الحيوانات الأليفة' },
            { href: '/ar', label: 'الصفحة الرئيسية' },
        ],
    },
    {
        heading: 'السعودية',
        links: [
            { href: '/ar/saudi-causeway', label: 'تاكسي جسر الملك فهد' },
            { href: '/ar/saudi-city-transfer', label: 'من البحرين إلى مدن السعودية' },
            { href: '/ar/saudi-to-bahrain-taxi', label: 'من مدن السعودية إلى البحرين' },
            { href: '/ar/saudi-arabia-airports', label: 'مطارات السعودية' },
            { href: '/ar/khobar-hotel-transfer', label: 'من فنادق الخبر إلى البحرين' },
        ],
    },
    {
        heading: 'مناطق البحرين',
        links: [
            { href: '/ar/locations/manama', label: 'تاكسي في المنامة' },
            { href: '/ar/locations/muharraq', label: 'تاكسي في المحرق' },
            { href: '/ar/locations/riffa', label: 'تاكسي في الرفاع' },
            { href: '/ar/locations/juffair', label: 'تاكسي في الجفير' },
            { href: '/ar/locations', label: 'كل مناطق الخدمة' },
        ],
    },
];

export function InternalLinks({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
    // Compare without the /ar prefix or the trailing slash, so both languages follow the same rule
    const pathname = usePathname()?.replace(/^\/ar(?=\/|$)/, '').replace(/\/$/, '');

    if (!pathname) return null;

    const isService = ['/airport-transfer', '/saudi-causeway', '/city-taxi', '/student-transport', '/pet-transport', '/corporate-travel', '/fare-calculator'].includes(pathname);
    const isLocation = pathname.includes('/locations/');
    const isRoute = pathname.includes('/routes/') || pathname.includes('-to-');
    const isTransferSilo = pathname.includes('-transfer');
    const isFleet = pathname.includes('/fleet/');
    const isChauffeurCluster = pathname.includes('/chauffeur-services');

    // Only display the block on services, routes, location, transfer-silo, fleet, and chauffeur-cluster pages (SILO structure)
    if (!isService && !isLocation && !isRoute && !isTransferSilo && !isFleet && !isChauffeurCluster) return null;

    return (
        <section className="bg-sand py-14">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
                {(locale === 'ar' ? groupsAr : groups).map((g) => (
                    <div key={g.heading}>
                        <h3 className="font-display text-xl text-ink">{g.heading}</h3>
                        <ul className="mt-4 space-y-3">
                            {g.links.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="text-slate-700 underline-offset-4 hover:text-gold-dark hover:underline">{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
