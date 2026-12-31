import { Share2, MessageSquare, Clock, Zap, ShieldCheck } from 'lucide-react';

export function DecisionValidation() {
    const validations = [
        {
            platform: '24/7 Dispatch',
            icon: <MessageSquare className="w-5 h-5 text-gold-dark" />,
            status: 'Always On',
            description: 'A real WhatsApp dispatch line, day or night — including 3 AM airport runs when app-based drivers go offline.',
            decisionCode: 'What to Trust'
        },
        {
            platform: 'Causeway Specialists',
            icon: <Clock className="w-5 h-5 text-gold-dark" />,
            status: 'Route Expertise',
            description: "Drivers experienced with King Fahd Causeway border crossings, so you're not the one figuring out the paperwork.",
            decisionCode: 'What to Expect'
        },
        {
            platform: 'Business Travel Ready',
            icon: <Zap className="w-5 h-5 text-gold-dark" />,
            status: 'Dependable',
            description: "Fixed pickup windows and professional vehicles built for executives who can't afford a late arrival.",
            decisionCode: 'Safe Choice'
        }
    ];

    return (
        <section className="py-20 bg-ink overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-xs font-bold text-gold tracking-[0.3em] mb-4 block">Our Commitments</span>
                    <h2 className="text-4xl md:text-5xl text-white mb-6 font-display">
                        The Trust Network
                    </h2>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                        Reliable transport comes down to a few things done consistently. Here's what we commit to on every ride.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {validations.map((item, idx) => (
                        <div key={idx} className="relative group">
                            <div className="absolute -inset-1 bg-gold rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative p-8 bg-ink-light border border-white/5 rounded-lg h-full flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                            {item.icon}
                                        </div>
                                        <div className="flex items-center gap-1 px-3 py-1 bg-gold/10 border border-ink-line rounded-md">
                                            <ShieldCheck className="w-3 h-3 text-gold" />
                                            <span className="text-xs font-semibold text-gold">{item.status}</span>
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{item.platform}</h3>
                                    <p className="text-sm text-slate-300 leading-relaxed mb-6">
                                        {item.description}
                                    </p>
                                </div>
                                <div>
                                    <div className="pt-6 border-t border-white/5">
                                        <p className="text-xs font-bold text-slate-200 mb-1">Our Commitment:</p>
                                        <p className="text-white text-lg font-semibold italic">
                                            "{item.decisionCode}"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8">
                    <a
                        href="https://wa.me/97335319157?text=Hello%2C%20I%20would%20like%20a%20taxi%20price.%0AFrom%3A%0ATo%3A%0ADate%20and%20time%3A%0APassengers%3A"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-md border border-white/10 transition-colors"
                    >
                        <Share2 className="w-4 h-4 text-gold" />
                        <span className="text-sm font-bold text-slate-300">Message Us Directly on WhatsApp</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
