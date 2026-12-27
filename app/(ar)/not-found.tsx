import { Metadata } from 'next';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { GradientButton } from '@/components/gradient-button';

export const metadata: Metadata = {
    title: 'الصفحة غير موجودة | بحرين ترانسبورت جروب',
    description: 'الصفحة التي تبحث عنها غير موجودة.',
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <div className="flex min-h-[80vh] items-center justify-center bg-white pt-20">
            <div className="mx-auto max-w-xl px-4 text-center">
                <MapPin className="mx-auto mb-6 h-12 w-12 text-gold-dark" aria-hidden="true" />
                <h1 className="mb-4 font-display text-4xl text-ink">الصفحة غير موجودة</h1>
                <p className="mb-10 text-lg text-slate-600">ربما تغير عنوان الصفحة. ارجع إلى الرئيسية أو تصفح المناطق التي نخدمها.</p>
                <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
                    <GradientButton href="/ar" variant="primary">العودة إلى الرئيسية</GradientButton>
                    <Link href="/ar/locations" className="font-semibold text-gold-dark underline underline-offset-4 hover:text-ink">مناطق الخدمة</Link>
                </div>
            </div>
        </div>
    );
}
