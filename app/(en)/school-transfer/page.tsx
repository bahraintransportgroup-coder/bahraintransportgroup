import { HeroCta } from '@/components/hero-cta';
import { PagePhoto } from '@/components/photo';
import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';
import { GraduationCap, MapPin, School as SchoolIcon, Landmark } from 'lucide-react';
import { CTASection } from '@/components/cta-section';
import { bahrainSchools, School } from '@/lib/schools';

export const metadata: Metadata = generateSEO({
    title: 'Bahrain School & University Taxi Transfer | Every Campus',
    description: 'Fixed-rate taxi transfers for every major international school and university in Bahrain. Vetted drivers, fixed monthly rates, and real-time pickup updates for daily student commutes.',
    keywords: 'bahrain school taxi, bahrain university taxi, international school transport bahrain, student taxi bahrain, school run bahrain',
    canonicalUrl: 'https://bahraintransportgroup.com/school-transfer',
});

const typeOrder: School['type'][] = ['International School', 'University', 'College'];

const typeLabels: Record<School['type'], string> = {
    'International School': 'International Schools',
    'University': 'Universities',
    'College': 'Colleges',
};

const typeIcons: Record<School['type'], typeof SchoolIcon> = {
    'International School': SchoolIcon,
    'University': Landmark,
    'College': Landmark,
};

export default function SchoolTransferHubPage() {
    return (
        <div className="bg-white min-h-screen pt-[72px]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="page-band mb-12">
                    
                    <h1 className="max-w-3xl text-4xl leading-[1.12] [text-wrap:balance] lg:text-5xl text-white mb-6 font-display">
                        Bahrain School & University <span className="text-gold">Taxi Transfers</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-slate-200 leading-relaxed">
                        Fixed-rate, vetted-driver taxi transfers for daily commutes to Bahrain's leading international schools, universities, and colleges — from Hamala to Sitra, Riffa to Busaiteen.
                    </p>
                    <HeroCta />
                </div>
                <PagePhoto path="school-transfer" />

                {typeOrder.map((type) => {
                    const items = bahrainSchools.filter((s) => s.type === type);
                    if (items.length === 0) return null;
                    const Icon = typeIcons[type];

                    return (
                        <div key={type} className="mb-14">
                            <h2 className="text-2xl text-ink mb-6 flex items-center gap-2 font-display">
                                <Icon className="w-6 h-6 text-gold-dark" /> {typeLabels[type]}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((school) => (
                                    <Link
                                        key={school.slug}
                                        href={`/school-transfer/${school.slug}`}
                                        className="flex items-center justify-between p-5 bg-sand border border-slate-200 rounded-lg hover:border-gold hover:bg-sand transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-ink group-hover:text-gold-dark transition-colors">{school.name}</p>
                                            <p className="text-xs text-slate-600 mt-1">{school.area}, Bahrain</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-gold-dark flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-600 text-sm mt-8">
                    Don't see your school or university listed? Message us on WhatsApp with the campus name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
