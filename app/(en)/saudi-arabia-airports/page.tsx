import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { Plane, Ship, MapPin } from 'lucide-react';
import { CTASection } from '@/components/cta-section';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain to Saudi Arabia Airports | Full Taxi & Charter Directory',
    description: 'Directory of taxi and long-distance charter transfers from Bahrain to every major Saudi Arabia airport: Dammam, Riyadh, Jeddah, Medina, Abha, Tabuk, and more.',
    keywords: 'bahrain to saudi arabia airport taxi, bahrain saudi airport transfer directory, taxi bahrain saudi arabia airports',
    canonicalUrl: 'https://bahraintransportgroup.com/saudi-arabia-airports',
});

const directRoutes = [
    { name: 'Dammam (King Fahd) International Airport', code: 'DMM', distance: '~130km', href: '/bahrain-to-dammam-airport-taxi' },
    { name: 'Riyadh (King Khalid) International Airport', code: 'RUH', distance: '~480km', href: '/bahrain-to-riyadh-airport-taxi' },
    { name: 'Al-Qassim (Prince Nayef bin Abdulaziz) Airport', code: 'ELQ', distance: '~800km', href: '/bahrain-to-qassim-airport-taxi' },
    { name: 'Hail International Airport', code: 'HAS', distance: '~950km', href: '/bahrain-to-hail-airport-taxi' },
];

const charterRoutes = [
    { name: 'Jeddah (King Abdul Aziz) International Airport', code: 'JED', distance: '~1,415km', href: '/bahrain-to-jeddah-airport-taxi' },
    { name: 'Jeddah Islamic Port', code: '', distance: '~1,415km', href: '/bahrain-to-jeddah-port-taxi' },
    { name: 'Medina International Airport', code: 'MED', distance: '~1,280km', href: '/bahrain-to-medina-airport-taxi' },
    { name: 'Taif Regional Airport', code: 'TIF', distance: '~1,250km', href: '/bahrain-to-taif-airport-taxi' },
    { name: 'Yanbu Airport', code: 'YNB', distance: '~1,515km', href: '/bahrain-to-yanbu-airport-taxi' },
    { name: 'Al-Jawf Domestic Airport', code: 'AJF', distance: '~1,270km', href: '/bahrain-to-aljawf-airport-taxi' },
    { name: 'Al-Baha Domestic Airport', code: 'ABT', distance: '~1,375km', href: '/bahrain-to-albaha-airport-taxi' },
    { name: 'Al Ula International Airport', code: 'ULH', distance: '~1,600km', href: '/bahrain-to-alula-airport-taxi' },
    { name: 'Abha International Airport', code: 'AHB', distance: '~1,410km', href: '/bahrain-to-abha-airport-taxi' },
    { name: 'Tabuk Regional Airport', code: 'TUU', distance: '~1,750km', href: '/bahrain-to-tabuk-airport-taxi' },
    { name: 'Jizan Regional Airport', code: 'GIZ', distance: '~1,605km', href: '/bahrain-to-jizan-airport-taxi' },
];

const returnRoutes = [
    { name: 'Dammam (King Fahd) Airport to Bahrain', href: '/dammam-airport-to-bahrain-taxi' },
    { name: 'Riyadh (King Khalid) Airport to Bahrain', href: '/riyadh-airport-to-bahrain-taxi' },
    { name: 'Al-Qassim Airport to Bahrain', href: '/qassim-airport-to-bahrain-taxi' },
    { name: 'Hail Airport to Bahrain', href: '/hail-airport-to-bahrain-taxi' },
    { name: 'Jeddah Airport to Bahrain', href: '/jeddah-airport-to-bahrain-taxi' },
    { name: 'Jeddah Islamic Port to Bahrain', href: '/jeddah-port-to-bahrain-taxi' },
    { name: 'Medina Airport to Bahrain', href: '/medina-airport-to-bahrain-taxi' },
    { name: 'Taif Airport to Bahrain', href: '/taif-airport-to-bahrain-taxi' },
    { name: 'Yanbu Airport to Bahrain', href: '/yanbu-airport-to-bahrain-taxi' },
    { name: 'Al-Jawf Airport to Bahrain', href: '/aljawf-airport-to-bahrain-taxi' },
    { name: 'Al-Baha Airport to Bahrain', href: '/albaha-airport-to-bahrain-taxi' },
    { name: 'Al Ula Airport to Bahrain', href: '/alula-airport-to-bahrain-taxi' },
    { name: 'Abha Airport to Bahrain', href: '/abha-airport-to-bahrain-taxi' },
    { name: 'Tabuk Airport to Bahrain', href: '/tabuk-airport-to-bahrain-taxi' },
    { name: 'Jizan Airport to Bahrain', href: '/jizan-airport-to-bahrain-taxi' },
];

export default function SaudiArabiaAirportsPage() {
    return (
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain to <span className="text-gold">Saudi Arabia Airports</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Every major Saudi Arabia airport, reachable by road via the King Fahad Causeway. Nearby airports get a direct, fixed-rate transfer; further ones are offered as a long-distance charter or, more commonly, a flight plus local pickup.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="saudi-arabia-airports" />

                <div className="mb-16">
                    <h2 className="text-2xl text-ink mb-2 flex items-center gap-2 font-display">
                        <Plane className="w-6 h-6 text-gold-dark" /> Direct Fixed-Rate Transfers
                    </h2>
                    <p className="text-slate-600 mb-6 text-sm">Same-day road transfer, no flight needed.</p>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {directRoutes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                            >
                                <div>
                                    <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{route.name}</p>
                                    <p className="text-xs text-slate-600 mt-1">{route.code && `${route.code} • `}{route.distance} from Bahrain</p>
                                </div>
                                <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl text-ink mb-2 flex items-center gap-2 font-display">
                        <Ship className="w-6 h-6 text-gold-dark" /> Long-Distance Charter (Custom Quote)
                    </h2>
                    <p className="text-slate-600 mb-6 text-sm">1,100km+ from Bahrain — road charter available, or ask about flight + local pickup at your arrival airport.</p>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {charterRoutes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                            >
                                <div>
                                    <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{route.name}</p>
                                    <p className="text-xs text-slate-600 mt-1">{route.code && `${route.code} • `}{route.distance} from Bahrain</p>
                                </div>
                                <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="mt-16">
                    <h2 className="text-2xl text-ink mb-2 flex items-center gap-2 font-display">
                        <MapPin className="w-6 h-6 text-gold-dark" /> Return Journey (Saudi Arabia to Bahrain)
                    </h2>
                    <p className="text-slate-600 mb-6 text-sm">Flying or driving back into Bahrain? Every airport above also has a dedicated return-leg pickup page.</p>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {returnRoutes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                            >
                                <p className="font-bold text-ink group-hover:text-gold-dark transition-colors text-sm">{route.name}</p>
                                <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <CTASection />
        </div>
    );
}
