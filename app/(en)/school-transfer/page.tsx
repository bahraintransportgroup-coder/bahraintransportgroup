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
        <div className="bg-white min-h-screen pt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center justify-center p-3 bg-amber-100 rounded-full mb-6">
                        <GraduationCap className="w-8 h-8 text-amber-700" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                        Bahrain School & University <span className="text-amber-600">Taxi Transfers</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed">
                        Fixed-rate, vetted-driver taxi transfers for daily commutes to Bahrain's leading international schools, universities, and colleges — from Hamala to Sitra, Riffa to Busaiteen.
                    </p>
                </div>

                {typeOrder.map((type) => {
                    const items = bahrainSchools.filter((s) => s.type === type);
                    if (items.length === 0) return null;
                    const Icon = typeIcons[type];

                    return (
                        <div key={type} className="mb-14">
                            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Icon className="w-6 h-6 text-amber-600" /> {typeLabels[type]}
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {items.map((school) => (
                                    <Link
                                        key={school.slug}
                                        href={`/school-transfer/${school.slug}`}
                                        className="flex items-center justify-between p-5 bg-slate-50 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group"
                                    >
                                        <div>
                                            <p className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">{school.name}</p>
                                            <p className="text-xs text-slate-500 mt-1">{school.area}, Bahrain</p>
                                        </div>
                                        <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    );
                })}

                <p className="text-center text-slate-500 text-sm mt-8">
                    Don't see your school or university listed? Message us on WhatsApp with the campus name and we'll confirm a fixed quote.
                </p>
            </div>

            <CTASection />
        </div>
    );
}
