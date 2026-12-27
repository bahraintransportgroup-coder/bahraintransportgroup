import { MessageCircle, Star, ShieldCheck } from 'lucide-react';

export function CommunityConsensus() {
    const pillars = [
        {
            title: 'Fixed-Rate, Always',
            description: "No app, no surge pricing, no surprises. You get your exact fare via WhatsApp before you book — the same price whether it's rush hour, a Grand Prix weekend, or 3 AM.",
            impact: 'Price Guarantee',
            type: 'Reddit'
        },
        {
            title: 'No-Switch Causeway Crossing',
            description: "Cross into Saudi Arabia in the same GCC-registered vehicle — no swapping cars at the border. Drivers who know the King Fahd Causeway checkpoints inside out.",
            impact: 'Causeway Specialists',
            type: 'TripAdvisor'
        },
        {
            title: 'Meet & Greet Included',
            description: "Airport arrivals get a driver waiting at the terminal with a name board — no circling the pickup zone or hunting for your ride.",
            impact: 'Airport Service',
            type: 'Google'
        }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <div className="max-w-3xl">
                        <span className="text-xs font-semibold text-gold-dark tracking-[0.3em] mb-4 block">Why Travelers Choose Us</span>
                        <h2 className="text-4xl md:text-5xl text-ink leading-tight font-display">
                            What Makes Us <br />Different
                        </h2>
                        <p className="text-slate-600 mt-6 text-lg leading-relaxed font-medium">
                            Trust is earned through consistency. Here's exactly what you can expect every time you book with Bahrain Transport Group.
                        </p>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {pillars.map((item, idx) => (
                        <div key={idx} className="flex flex-col bg-sand rounded-lg border border-slate-200 p-10 hover:border-gold transition-all group">
                            <div className="flex items-center gap-3 mb-8">
                                <div className={`p-3 rounded-lg ${item.type === 'Reddit' ? 'bg-white' : item.type === 'TripAdvisor' ? 'bg-white' : 'bg-white'}`}>
                                    {item.type === 'Reddit' ? <MessageCircle className="w-5 h-5 text-gold-dark" /> :
                                        item.type === 'TripAdvisor' ? <Star className="w-5 h-5 text-gold-dark" /> :
                                            <ShieldCheck className="w-5 h-5 text-gold-dark" />}
                                </div>
                                <span className="font-semibold text-ink text-xs">{item.impact}</span>
                            </div>

                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-ink mb-3">{item.title}</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
