export type ChauffeurCategory = 'business' | 'personal' | 'duration';

export interface ChauffeurClusterFAQ {
    question: string;
    answer: string;
}

export interface ChauffeurClusterEntry {
    slug: string;
    name: string;
    category: ChauffeurCategory;
    tagline: string;
    intro: string;
    features: { title: string; description: string }[];
    faqs: ChauffeurClusterFAQ[];
    relatedServiceHref?: string;
    relatedServiceLabel?: string;
    /** Set on the page that should rank for a wider search than its own name */
    search?: { title: string; description: string; heading: [string, string]; whatsapp: string };
    guide?: {
        answer: { heading: string; text: string };
        options: { heading: string; rows: { need: string; detail: string; href: string; link: string }[] };
        cars: { heading: string; rows: { slug: string; why: string }[] };
        checklist: { heading: string; items: string[] };
    };
}

export const categoryLabels: Record<ChauffeurCategory, string> = {
    business: 'Business Chauffeur Services',
    personal: 'Personal Chauffeur Services',
    duration: 'Chauffeur Hire Duration',
};

export const chauffeurClusters: ChauffeurClusterEntry[] = [
    // ---------------- Business Chauffeur Services ----------------
    {
        slug: 'corporate-chauffeur',
        name: 'Corporate Chauffeur',
        category: 'business',
        tagline: 'Standing accounts for companies, not one-off rides',
        intro: "A corporate chauffeur arrangement is built for companies rather than individuals — a standing account with consolidated monthly invoicing, multiple employees able to book against the same account, and a consistent pool of vetted drivers who understand your office locations and regular routes. It suits HR and admin teams who need to arrange transport for staff, visiting hires, or executives without processing a separate payment for every trip.",
        features: [
            { title: 'Company Accounts & Invoicing', description: 'One consolidated monthly invoice covering every trip booked against your company account, instead of per-trip payments.' },
            { title: 'Multi-Employee Booking', description: 'Any authorized staff member can book a ride against the account, with usage reporting available for admin teams.' },
            { title: 'Familiar Driver Pool', description: 'A small pool of drivers assigned to your account who learn your office locations and regular staff routes.' },
        ],
        faqs: [
            { question: 'Can multiple employees book under one company account?', answer: 'Yes, any staff member you authorize can book against the account, and all trips are itemized on one monthly invoice.' },
            { question: 'Do you offer corporate rates for regular bookings?', answer: 'Yes, companies with regular volume get a fixed corporate rate card rather than per-trip quoting — message us your expected monthly volume.' },
        ],
        relatedServiceHref: '/corporate-travel',
        relatedServiceLabel: 'Full Corporate Travel Service',
    },
    {
        slug: 'executive-chauffeur',
        name: 'Executive Chauffeur',
        category: 'business',
        tagline: 'Discreet, single-passenger service for senior leadership',
        intro: "An executive chauffeur is assigned to one senior individual — a CEO, board member, or visiting principal — rather than a shared company pool, and is trained specifically for the discretion and precision that boardroom-to-boardroom travel requires. This is a different brief from general corporate transport: the driver typically knows the executive's calendar, handles confidential conversations professionally, and adjusts silently to schedule changes without needing instructions relayed through an assistant each time.",
        features: [
            { title: 'Single-Principal Assignment', description: 'One dedicated chauffeur assigned to one executive, not a rotating pool shared across the company.' },
            { title: 'Confidentiality Standards', description: 'Drivers trained to work around confidential calls and conversations without requiring the partition to be raised.' },
            { title: 'Calendar-Aware Scheduling', description: 'Pickup times adjust automatically around back-to-back meetings once we have visibility of the day\'s itinerary.' },
        ],
        faqs: [
            { question: 'Is the same driver assigned for the duration of a visit or engagement?', answer: 'Yes, for executive assignments we keep one driver consistent for the full visit or ongoing arrangement rather than rotating.' },
            { question: 'How much does an executive car with driver cost in Bahrain?', answer: 'It depends on the car, the number of hours and whether you cross into Saudi Arabia. We send one fixed price for the whole car before you book, so it does not change with traffic.' },
            { question: 'Can I book an executive car with driver for only a few hours?', answer: 'Yes. Hourly hire starts from 4 hours, with 8 and 12 hour options. The driver and car stay with you between stops.' },
            { question: 'Can the same car take me from Bahrain to Khobar or Dammam?', answer: 'Yes. You stay in the same car across the King Fahd Causeway, and the toll is included in the price. Every passenger needs a valid passport or GCC ID, plus a visa where required.' },
            { question: 'Can the driver handle a full day of back-to-back meetings without re-briefing?', answer: 'Yes, once we have your itinerary we plan the full day\'s routing in advance, adjusting live for any changes without needing repeated instructions.' },
        ],
        relatedServiceHref: '/corporate-travel',
        relatedServiceLabel: 'Corporate Travel Service',
        search: {
            title: 'Executive Car with Driver in Bahrain | Hourly, Daily & Airport',
            description: 'Hire an executive car with driver in Bahrain by the hour, by the day, for airport pickup or for a Saudi trip. Mercedes, BMW or SUV at a fixed price.',
            heading: ['Executive Car with Driver', 'in Bahrain'],
            whatsapp: 'I want to book an executive car with driver in Bahrain. Please send me a fixed price. Date, hours, passengers and bags: ',
        },
        guide: {
            answer: {
                heading: 'How do I hire an executive car with driver in Bahrain?',
                text: 'Send Bahrain Transport Group your date, pickup point, hours, passengers and bags on WhatsApp or by phone. You choose the car, such as a Mercedes-Benz E-Class, BMW 5 Series or GMC Yukon, and get one fixed price before you book. Hourly hire starts from 4 hours, and the driver waits for you between stops.',
            },
            options: {
                heading: 'Ways to book',
                rows: [
                    { need: 'A few hours', detail: '4, 8 or 12 hours with the car waiting between stops.', href: '/chauffeur-services/hourly-chauffeur', link: 'Hourly hire' },
                    { need: 'A full day', detail: 'One car and one driver for a day of meetings.', href: '/chauffeur-services/daily-chauffeur', link: 'Daily hire' },
                    { need: 'Bahrain Airport', detail: 'Flight tracked, with 45 minutes of free waiting after landing.', href: '/airport-transfer', link: 'Airport transfer' },
                    { need: 'Khobar, Dammam or Riyadh', detail: 'Same car across the King Fahd Causeway, toll included.', href: '/saudi-causeway', link: 'Saudi trips' },
                    { need: 'Weeks or months', detail: 'A regular driver for a project or a long stay.', href: '/chauffeur-services/monthly-chauffeur', link: 'Monthly hire' },
                    { need: 'Several staff', detail: 'One company account with a monthly invoice.', href: '/chauffeur-services/corporate-chauffeur', link: 'Company accounts' },
                ],
            },
            cars: {
                heading: 'Which executive car should you choose?',
                rows: [
                    { slug: 'mercedes-e-class', why: 'Quiet cabin for calls, board meetings and embassy visits.' },
                    { slug: 'bmw-5-series', why: 'Same class and size as the E-Class, with a sportier drive.' },
                    { slug: 'gmc-yukon', why: 'Small delegations with luggage, and Saudi trips.' },
                    { slug: 'ford-expedition', why: 'Teams of up to 7 who want to stay in one car.' },
                ],
            },
            checklist: {
                heading: 'What to confirm before you book',
                items: [
                    'The exact car, not only the class. Ask for the model by name.',
                    'Start time, finish time and every stop, so the price covers the whole day.',
                    'Passengers and large bags. A sedan takes up to 3 large bags.',
                    'For Saudi Arabia: a valid passport or GCC ID for every passenger, and a visa where your nationality needs one.',
                    'Whether you need a company invoice or want to pay by card.',
                ],
            },
        },
    },
    {
        slug: 'business-chauffeur',
        name: 'Business Chauffeur',
        category: 'business',
        tagline: 'For visiting business travelers, without a standing account',
        intro: "A business chauffeur booking is built for the one-off visiting professional — someone flying in for a single roadshow, conference, or client meeting who needs airport-to-meeting-to-airport coverage without setting up a company account first. It is the same standard of vehicle and driver as our corporate service, just booked as a single trip or short visit rather than an ongoing arrangement.",
        features: [
            { title: 'No Account Required', description: 'Book a single visit or short trip directly via WhatsApp, with a fixed quote — no company account setup needed.' },
            { title: 'Airport-to-Meeting Coverage', description: 'Flight-tracked pickup straight into a meeting schedule, then back to the airport or hotel at the end of the day.' },
            { title: 'Same Professional Standard', description: 'The same vetted drivers and business-class vehicles used for our standing corporate accounts.' },
        ],
        faqs: [
            { question: "I'm only in Bahrain for a two-day conference — do I need a company account?", answer: "No, a business chauffeur booking works as a standalone visit. We quote a fixed rate for your dates and there's no account setup required." },
            { question: 'Can you cover a full roadshow itinerary across multiple meetings?', answer: 'Yes, send us your schedule and we\'ll quote one fixed rate covering the whole day or visit, with the driver waiting between meetings.' },
        ],
        relatedServiceHref: '/corporate-travel',
        relatedServiceLabel: 'Corporate Travel Service',
    },
    {
        slug: 'vip-chauffeur',
        name: 'VIP Chauffeur',
        category: 'business',
        tagline: 'Security-conscious transport for high-profile arrivals',
        intro: "VIP chauffeur bookings are built around discretion and security rather than just comfort — used for diplomatic visits, high-profile executives, and clients who need coordination with a security detail or close-protection team. We can arrange lead and follow vehicles, tarmac or private terminal pickup where available, and drivers briefed in advance on the exact protocol required for the visit.",
        features: [
            { title: 'Security Coordination', description: 'Drivers briefed in advance and able to coordinate directly with a client\'s security detail or protocol office.' },
            { title: 'Convoy & Lead-Car Options', description: 'Multi-vehicle convoys with a lead and follow car available for high-profile arrivals and departures.' },
            { title: 'Low-Profile or High-Profile Options', description: 'Vehicles and routing chosen to match the visit\'s requirements, whether that\'s a discreet arrival or a formal reception.' },
        ],
        faqs: [
            { question: 'Can you coordinate with our security or protocol team in advance?', answer: 'Yes, we routinely brief drivers ahead of time and coordinate directly with a visiting delegation\'s security or protocol office.' },
            { question: 'Do you offer multi-vehicle convoys for official visits?', answer: 'Yes, we can arrange a lead vehicle, principal car, and follow car as a coordinated convoy for official or high-profile arrivals.' },
        ],
        relatedServiceHref: '/bahrain-embassy-transfer',
        relatedServiceLabel: 'Embassy & Diplomatic Transfers',
    },

    // ---------------- Personal Chauffeur Services ----------------
    {
        slug: 'private-driver',
        name: 'Private Driver',
        category: 'personal',
        tagline: 'Your own dedicated driver, for families and individuals',
        intro: "A private driver is hired by individuals and families rather than companies — for a parent who wants a familiar, trusted face doing the school run, a senior who prefers not to navigate a ride-hailing app, or anyone who simply wants one consistent driver instead of whoever an app assigns next. It's the personal, everyday equivalent of an executive chauffeur arrangement.",
        features: [
            { title: 'Familiar & Trusted', description: 'The same driver over time, which matters for school runs, elderly parents, or anyone who prefers a known face.' },
            { title: 'No App Required', description: 'Book directly by WhatsApp or phone — no app account, no algorithm assigning a different driver each time.' },
            { title: 'Flexible for Daily Life', description: 'Works for a single school run, a full day of errands, or a standing daily arrangement.' },
        ],
        faqs: [
            { question: 'Can I request the same driver for my children\'s school run each day?', answer: 'Yes, we assign a consistent driver for recurring school runs so the routine and gate procedures stay familiar.' },
            { question: 'Is this different from just booking a taxi app?', answer: "Yes — with a private driver you get one dedicated chauffeur and vehicle you can rely on, rather than a different driver assigned by an app each time." },
        ],
        relatedServiceHref: '/chauffeur-service',
        relatedServiceLabel: 'Full Chauffeur Service',
    },
    {
        slug: 'luxury-chauffeur',
        name: 'Luxury Chauffeur',
        category: 'personal',
        tagline: 'Premium fleet for occasions that call for a statement car',
        intro: "Luxury chauffeur bookings are built around the vehicle as much as the driver — a Mercedes-Benz S-Class, BMW 7 Series, or premium SUV for an anniversary, a milestone birthday, a first-class arrival, or simply an evening in Adliya or Block 338 where the car itself is part of the experience. The driver standard is the same professional level as our executive service, paired with our top-tier fleet.",
        features: [
            { title: 'Premium Fleet Choice', description: 'Mercedes-Benz, BMW, and premium SUVs available, detailed and prepared before every booking.' },
            { title: 'Occasion-Ready Presentation', description: 'Vehicles arrive spotless and presentation-ready for anniversaries, proposals, and milestone events.' },
            { title: 'Photography-Friendly Timing', description: 'Flexible standby time built in if you want the car for photos before or after your event.' },
        ],
        faqs: [
            { question: 'Which luxury vehicles are available?', answer: 'Our premium fleet includes Mercedes-Benz S-Class and E-Class, BMW 7 Series, and luxury SUVs — tell us the occasion and we\'ll recommend the best fit.' },
            { question: 'Can the car be available for photos before the event?', answer: 'Yes, tell us your timing and we can build in standby time for photos before continuing to the venue.' },
        ],
        relatedServiceHref: '/fleet',
        relatedServiceLabel: 'View Our Premium Fleet',
    },
    {
        slug: 'wedding-chauffeur',
        name: 'Wedding Chauffeur',
        category: 'personal',
        tagline: 'Decorated cars and coordinated convoys for your big day',
        intro: "Wedding chauffeur bookings need event-day precision rather than a standard point-to-point trip — a decorated lead car for the couple, coordinated guest shuttles timed to arrive together, and drivers briefed on the exact ceremony and reception schedule so nothing runs late. This sits alongside our full Wedding & Event Transport service, which covers the complete convoy planning for larger weddings.",
        features: [
            { title: 'Decorated Lead Car', description: 'A dedicated, decorated vehicle for the couple, separate from the guest shuttle fleet.' },
            { title: 'Guest Shuttle Coordination', description: 'Scheduled pickups from multiple hotels, timed to arrive together for the ceremony or reception.' },
            { title: 'Event-Day Timing', description: 'Pickup and return times planned around your exact ceremony and reception schedule, including late finishes.' },
        ],
        faqs: [
            { question: 'Can you provide one lead car just for the couple?', answer: 'Yes, we arrange a dedicated VIP vehicle for the couple, separate from the guest shuttle fleet, coordinated for the same event.' },
            { question: 'Do you handle guest transport from multiple hotels?', answer: 'Yes, message us the guest list and hotel locations and we\'ll build a pickup schedule covering multiple addresses, timed to arrive together.' },
        ],
        relatedServiceHref: '/wedding-transport',
        relatedServiceLabel: 'Full Wedding & Event Transport',
    },

    // ---------------- Chauffeur Hire Duration ----------------
    {
        slug: 'hourly-chauffeur',
        name: 'Hourly Chauffeur',
        category: 'duration',
        tagline: 'Book by the hour, from a 4-hour minimum',
        intro: "Hourly chauffeur hire suits a single day with multiple stops — meetings, shopping, or sightseeing — where booking a new ride for each leg would be slower and less predictable than keeping one driver and car on standby. Packages start from a 4-hour minimum, with the vehicle waiting between stops rather than releasing and re-booking.",
        features: [
            { title: '4-Hour Minimum Blocks', description: 'Hire in 4, 8, or 12-hour blocks, with the meter-free fixed rate agreed before you start.' },
            { title: 'Driver Waits Between Stops', description: 'Your vehicle stays with you for the full window rather than being released after each stop.' },
            { title: 'Ideal for Multi-Stop Days', description: 'Meetings, shopping, and errands in one booking instead of several separate rides.' },
        ],
        faqs: [
            { question: 'What is the minimum hourly booking?', answer: 'Our hourly chauffeur packages start from a 4-hour minimum, with 8-hour and 12-hour options also available.' },
            { question: 'Does the driver wait while I\'m in a meeting or shopping?', answer: 'Yes, the vehicle and driver stay with you for your full booked window rather than being released between stops.' },
        ],
        relatedServiceHref: '/chauffeur-service',
        relatedServiceLabel: 'Full Chauffeur Service',
    },
    {
        slug: 'daily-chauffeur',
        name: 'Daily Chauffeur',
        category: 'duration',
        tagline: 'One driver, one car, for a full single day',
        intro: "A daily chauffeur booking covers a full single day — typically 8 to 12 hours — for anything from a business visit with several meetings to a full day of sightseeing across Bahrain. It's the natural step up from hourly hire when your day is long enough that a full-day fixed rate works out simpler than booking hour blocks.",
        features: [
            { title: 'Full-Day Fixed Rate', description: 'One agreed price for the whole day, regardless of how many stops or how the schedule shifts.' },
            { title: 'Better Value Than Hourly for Long Days', description: 'For 8+ hour days, the daily rate typically works out cheaper than stacking hourly blocks.' },
            { title: 'Ideal for Full-Day Visits', description: 'Business visitors, sightseeing days, or a full day of errands and appointments.' },
        ],
        faqs: [
            { question: 'What counts as a full day of hire?', answer: 'Our daily chauffeur bookings typically cover 8 to 12 hours — tell us your expected start and end time and we\'ll confirm the fixed rate.' },
            { question: 'Is a daily rate cheaper than booking hourly for a long day?', answer: 'Usually yes — for full 8+ hour days, the daily fixed rate works out more cost-effective than stacking multiple hourly blocks.' },
        ],
        relatedServiceHref: '/chauffeur-service',
        relatedServiceLabel: 'Full Chauffeur Service',
    },
    {
        slug: 'weekly-chauffeur',
        name: 'Weekly Chauffeur',
        category: 'duration',
        tagline: 'A dedicated driver on a fixed weekly retainer',
        intro: "A weekly chauffeur retainer assigns one dedicated driver for a fixed number of hours across 5 to 7 days, billed as a single weekly rate rather than day by day. It suits short-term visits, project assignments, or as a trial period before committing to a full month — with a vetted backup driver on standby if your regular chauffeur is unavailable.",
        features: [
            { title: 'One Driver, One Week', description: 'A dedicated chauffeur assigned for the full week rather than a different driver each day.' },
            { title: 'Fixed Weekly Rate', description: 'One agreed price for the week, based on your daily hours, with no per-trip billing.' },
            { title: 'Backup Driver Included', description: 'A vetted replacement driver is available if your regular chauffeur is sick or on leave during the week.' },
        ],
        faqs: [
            { question: 'How is a weekly retainer priced?', answer: 'We quote a fixed weekly rate based on your daily hours, agreed before the week starts — no per-trip billing once confirmed.' },
            { question: 'Can I upgrade to a monthly retainer later?', answer: 'Yes, many clients start with a week to trial the driver and schedule, then move to a monthly retainer once confirmed.' },
        ],
    },
    {
        slug: 'monthly-chauffeur',
        name: 'Monthly Chauffeur',
        category: 'duration',
        tagline: 'The same driver, every working day, for a full month',
        intro: "A monthly chauffeur retainer is the most cost-effective option for anyone who needs a driver on a genuinely recurring basis — a daily office commute, school runs, or a standing business schedule — with one fixed monthly rate that typically works out 20-30% cheaper per day than repeated daily hire. The same chauffeur learns your routes and preferences over the month, with a vetted backup on standby.",
        features: [
            { title: 'Lowest Effective Daily Rate', description: 'Monthly retainers typically cost 20-30% less per day than booking daily hire repeatedly.' },
            { title: 'Consistent Driver & Vehicle', description: 'The same chauffeur and, wherever possible, the same vehicle for the full month.' },
            { title: 'Built for Recurring Schedules', description: 'Daily commutes, school runs, or a standing business schedule handled by one dedicated driver.' },
        ],
        faqs: [
            { question: 'How much can I save with a monthly retainer versus daily bookings?', answer: 'Monthly retainers typically work out 20-30% cheaper per day than booking daily hire repeatedly across the same period.' },
            { question: 'What happens if my driver is unavailable one day?', answer: 'We send a vetted backup chauffeur so your monthly schedule is never disrupted.' },
        ],
    },
];

export function getClusterBySlug(slug: string): ChauffeurClusterEntry | undefined {
    return chauffeurClusters.find((c) => c.slug === slug);
}

export function getAllClusterSlugs(): string[] {
    return chauffeurClusters.map((c) => c.slug);
}

export function getClustersByCategory(category: ChauffeurCategory): ChauffeurClusterEntry[] {
    return chauffeurClusters.filter((c) => c.category === category);
}
