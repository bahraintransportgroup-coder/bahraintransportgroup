export interface SchoolFAQ {
    question: string;
    answer: string;
}

export interface School {
    slug: string;
    name: string;
    area: string;
    type: 'International School' | 'University' | 'College';
    description: string; // one real, verified, non-generic detail about the school
    pickupParagraph: string; // unique per-school "how does pickup work" copy
    faqs: SchoolFAQ[]; // two unique, school-specific FAQs
}

export const bahrainSchools: School[] = [
    // ── International Schools ──────────────────────────────────────────
    {
        slug: 'british-school-of-bahrain',
        name: 'British School of Bahrain',
        area: 'Hamala',
        type: 'International School',
        description:
            "Founded in 1995, BSB delivers the National Curriculum for England and Wales from Early Years through A-Level on its purpose-built Hamala campus, with students representing more than 90 nationalities.",
        pickupParagraph:
            "Families across Saar, Janabiya, and Budaiya use Bahrain Transport Group for the daily run to BSB's Hamala campus, where Early Years pupils and Sixth Form A-Level students keep very different hours. We coordinate pickup times around each stage's specific school day — from Kindergarten's earlier finish to Sixth Form study periods — so parents don't have to rearrange their own schedules around drop-off.",
        faqs: [
            {
                question: 'Can you handle different pickup times for my children in different year groups at BSB?',
                answer: "Yes. If you have children across Infant, Junior, Senior, and Sixth Form at BSB, we can arrange staggered single pickups or one consolidated run timed to the last child's dismissal — whichever works better for your household.",
            },
            {
                question: 'Do you cover after-school activities and sports fixtures at BSB?',
                answer: "Yes, beyond the standard school-day transfer we offer late pickups for BSB's after-school clubs, sports practice, and inter-school fixtures, billed at the same fixed rate with no last-minute surge pricing.",
            },
        ],
    },
    {
        slug: 'st-christophers-school',
        name: "St Christopher's School",
        area: 'Isa Town',
        type: 'International School',
        description:
            "Established in 1961 from a single villa classroom, St Christopher's has grown into one of the Middle East's top 15 international schools, now teaching over 2,300 students from 70 nations across its Isa Town senior and Saar junior campuses.",
        pickupParagraph:
            "St Christopher's runs its Senior campus in Isa Town separately from the Infant and Junior campuses in Saar, which means many St Chris families juggle two different drop-off points for siblings at different stages. We build routes around both campuses so a single booking can cover a Senior-age child in Isa Town and a younger sibling in Saar without you coordinating two separate cars.",
        faqs: [
            {
                question: "My children attend different St Christopher's campuses — can one driver manage both drop-offs?",
                answer: 'Yes, we regularly run split routes between the Saar (Infant/Junior) and Isa Town (Senior) campuses for St Chris families, timed so both children arrive before their respective bell.',
            },
            {
                question: 'Is the new secondary campus opening in 2026 included in your coverage?',
                answer: "Yes — as St Christopher's expands its secondary provision, we update our route data accordingly and can confirm the current pickup point for the new campus when you book.",
            },
        ],
    },
    {
        slug: 'ibn-khuldoon-national-school',
        name: 'Ibn Khuldoon National School',
        area: 'Isa Town',
        type: 'International School',
        description:
            "IKNS runs a bilingual American curriculum alongside the full IB continuum — PYP, MYP, and Diploma Programme — making it one of the few Bahraini schools offering parallel American and IB diplomas in Grades 11-12.",
        pickupParagraph:
            "IKNS students juggling the IB Diploma Programme alongside the American High School Diploma track often need transport outside standard school hours — for IB internal assessments, study sessions, or exam-period arrivals that don't match the regular bell schedule. We work with IKNS families in Isa Town and across Budaiya and Manama to arrange flexible pickup windows during exam season, not just the standard daily commute.",
        faqs: [
            {
                question: "Can you arrange transport for IKNS exam days that start earlier or later than usual?",
                answer: "Yes, during IB and standard exam periods we adjust pickup times to match IKNS's exam-day schedule rather than the regular school timetable.",
            },
            {
                question: 'Do you offer a fixed monthly rate for the IKNS school run?',
                answer: 'Yes, most IKNS families book a fixed monthly package for the daily commute, which works out cheaper than booking single trips and locks in the rate for the term.',
            },
        ],
    },
    {
        slug: 'riffa-views-international-school',
        name: 'Riffa Views International School',
        area: 'Riffa',
        type: 'International School',
        description:
            "Opened in 2005 inside the gated Riffa Views golf community, RVIS is an IB Diploma-authorized, American-curriculum college-preparatory school serving around 40 nationalities.",
        pickupParagraph:
            "RVIS sits inside the gated Riffa Views golf community, where entry requires visitor clearance at the community gatehouse — an extra step that can slow down an unfamiliar driver. Our chauffeurs know the Riffa Views access procedure and are registered as recurring visitors, so daily pickups don't get held up at the gate the way an ad-hoc taxi booking sometimes does.",
        faqs: [
            {
                question: 'Will the driver be able to get through the Riffa Views community gate without delays?',
                answer: 'Yes, our regular RVIS drivers are set up as recurring visitors with the Riffa Views gatehouse, which avoids the delays an unregistered taxi can face at the checkpoint.',
            },
            {
                question: 'Do you offer transport for RVIS students living outside Riffa, such as in Saar or Amwaj?',
                answer: 'Yes, we run the RVIS school commute from across Bahrain, including Saar, Amwaj, and Janabiya, with a fixed daily or monthly rate regardless of distance within the Kingdom.',
            },
        ],
    },
    {
        slug: 'american-school-of-bahrain',
        name: 'American School of Bahrain',
        area: 'North Riffa',
        type: 'International School',
        description:
            "Part of the Esol Education network and opened in 2020 in North Riffa, ASB pairs a standards-based American curriculum with STEAM learning and an IB Diploma Programme for Grades 11-12.",
        pickupParagraph:
            "As one of Bahrain's newer international schools, ASB in North Riffa has drawn families relocating from other schools mid-year, often before they've settled on a fixed transport routine. We help new ASB families set up a reliable daily run from day one — no long-term contract required — and can adjust the pickup time as your child's STEAM or IB Diploma schedule changes.",
        faqs: [
            {
                question: "We just enrolled at ASB and don't have a regular driver yet — how quickly can we start?",
                answer: "We can typically set up a new ASB pickup route within a day or two of your first booking, and you're not locked into a long-term contract while you settle in.",
            },
            {
                question: "Does ASB's STEAM programme run outside normal school hours, and can you cover that?",
                answer: "Yes, we cover ASB's extended STEAM sessions and IB Diploma classes for Grades 11-12 that run beyond the standard dismissal time.",
            },
        ],
    },
    {
        slug: 'al-hekma-international-school',
        name: 'Al Hekma International School',
        area: 'Sanad',
        type: 'International School',
        description:
            "Based in Sanad, Al Hekma International School blends an American PS-Grade 12 curriculum with IB coursework in Grades 11-12 and is accredited by both MSA and Cognia.",
        pickupParagraph:
            "Al Hekma's Math Plus and STEAM enrichment programmes in Sanad often keep students on campus well past the standard dismissal bell, which can leave working parents scrambling for a second pickup. We offer a separate, pre-booked slot for these after-school sessions so your child isn't waiting outside the gate while you're still at work.",
        faqs: [
            {
                question: "Can I book a separate pickup time for my child's Math Plus or STEAM sessions at Al Hekma?",
                answer: "Yes, we can schedule a distinct late-afternoon pickup for enrichment programmes separate from the main dismissal run, so your child is collected promptly either way.",
            },
            {
                question: 'Is there a discount for booking both the morning and afternoon Al Hekma runs?',
                answer: 'Yes, booking a return (morning drop-off and afternoon pickup) as a fixed daily package works out cheaper per trip than booking each leg separately.',
            },
        ],
    },
    {
        slug: 'bahrain-bayan-school',
        name: 'Bahrain Bayan School',
        area: 'Isa Town',
        type: 'International School',
        description:
            "Founded in 1982 by Dr. May Al Otaibi and Kathleen Acher Kaiksow, Bahrain Bayan School grew from 40 pupils in its first year to roughly 1,000 students on a bilingual American-and-Arabic curriculum with an IB Diploma track.",
        pickupParagraph:
            "Bahrain Bayan School has served Isa Town families since 1982, and many households have multiple children spanning preschool through Grade 12 on campus at once. We coordinate sibling pickups so a driver collects everyone in one run rather than requiring parents to book separate cars for children finishing at different times.",
        faqs: [
            {
                question: 'I have three children at Bahrain Bayan School finishing at different times — how does that work?',
                answer: "We can either time a single pickup to the last child's dismissal, with the driver waiting on-site for younger siblings, or run two shorter staggered pickups — whichever suits your family better.",
            },
            {
                question: 'Do you offer Arabic-speaking drivers for Bahrain Bayan families who prefer it?',
                answer: 'Yes, we can request an Arabic-speaking driver for the Bahrain Bayan run when you book, at no extra cost.',
            },
        ],
    },
    {
        slug: 'sacred-heart-school',
        name: 'Sacred Heart School',
        area: 'Isa Town',
        type: 'International School',
        description:
            "Tracing its roots to the 1940s, Sacred Heart School in Isa Town is one of Bahrain's oldest schools still operating, now delivering an accredited British curriculum.",
        pickupParagraph:
            "Isa Town's morning traffic around the older residential blocks near Sacred Heart School can add unpredictable minutes to a school run if a driver doesn't know the side-street shortcuts. Our Sacred Heart drivers know the area well enough to route around the worst of the morning congestion, so pickup times stay consistent even during peak school-run hours.",
        faqs: [
            {
                question: "How do you handle Isa Town's morning traffic to make sure my child isn't late to Sacred Heart?",
                answer: "Our drivers build in a buffer and use known side-street routes around Isa Town's peak-hour congestion, and we recommend a slightly earlier pickup window during the first weeks of term when traffic is heaviest.",
            },
            {
                question: 'Can grandparents or another family member be the point of contact for Sacred Heart pickups?',
                answer: 'Yes, you can register an alternate contact for pickup confirmation, which is useful for Sacred Heart families where a grandparent or relative sometimes handles school-run logistics.',
            },
        ],
    },
    {
        slug: 'naseem-international-school',
        name: 'Naseem International School',
        area: 'West Riffa',
        type: 'International School',
        description:
            "Naseem International School became Bahrain's first fully authorized IB World School, holding PYP, MYP, and Diploma Programme authorization by 2012, taught through a dual Arabic-English programme running since 1981.",
        pickupParagraph:
            "As Bahrain's first fully authorized IB World School, Naseem runs the complete PYP-MYP-Diploma continuum on one West Riffa campus, meaning pickup times can range from an early Primary Years finish to a much later Diploma Programme day. We ask for your child's specific year group when booking so the pickup time matches their actual dismissal, not a generic 'school finish' estimate.",
        faqs: [
            {
                question: "Does the pickup time differ for Naseem's Primary Years versus Diploma Programme students?",
                answer: 'Yes, PYP students typically finish earlier than MYP and DP students, so we schedule pickups against your child\'s specific year group rather than a single fixed time for the whole school.',
            },
            {
                question: 'Can I set up a recurring weekly schedule instead of booking each day?',
                answer: 'Yes, most Naseem families set a recurring weekly schedule with us and only need to message us to adjust for early finishes, holidays, or one-off changes.',
            },
        ],
    },
    {
        slug: 'modern-knowledge-schools',
        name: 'Modern Knowledge Schools',
        area: 'Juffair',
        type: 'International School',
        description:
            "Founded in 1995 by Parween Kazerooni, Modern Knowledge Schools now spans four separate campuses in Juffair teaching over 2,400 students on an American curriculum with an IB Diploma option.",
        pickupParagraph:
            "Modern Knowledge Schools operates across four separate campuses in Juffair, so \"the MKS run\" can mean different pickup points depending on which of your children attends which building. We confirm the exact MKS campus and building number for each child at booking so drivers go straight to the right gate instead of guessing between sites.",
        faqs: [
            {
                question: 'My children attend different Modern Knowledge Schools campuses in Juffair — can you still do one pickup?',
                answer: 'We can route a single driver between MKS campuses in sequence, or run two simultaneous pickups if timing is tight — let us know both building numbers when you book.',
            },
            {
                question: "Do you provide transport for MKS's IB Diploma students who may finish later than younger grades?",
                answer: 'Yes, we schedule separate later pickups for MKS Grade 11-12 IB Diploma students whose school day runs longer than the younger campuses.',
            },
        ],
    },
    {
        slug: 'al-noor-international-school',
        name: 'Al Noor International School',
        area: 'Sitra',
        type: 'International School',
        description:
            "Established in 1993 on Sitra island, Al Noor International School teaches over 3,000 students across three parallel tracks — British IGCSE/A-Level, Bahraini Ministry, and Indian CBSE curricula.",
        pickupParagraph:
            "Because Al Noor sits on Sitra island, many of its 3,000+ students commute in daily from Isa Town, Sitra's causeway-connected mainland suburbs, and further afield, adding real travel time on top of the school day. We factor the Sitra causeway crossing into pickup timing so students aren't rushed, and can arrange a fixed daily rate regardless of how far across Bahrain your home is.",
        faqs: [
            {
                question: 'Does the Sitra causeway add extra time to the school run, and do you account for that?',
                answer: 'Yes, we build causeway crossing time into the pickup schedule for Al Noor students commuting from off-island, so the quoted pickup time already reflects the real drive.',
            },
            {
                question: 'My child follows the CBSE track at Al Noor — is the school day length different from the British track?',
                answer: 'School day length can vary slightly by curriculum track at Al Noor; tell us which stream your child follows when booking so we schedule against their actual dismissal time.',
            },
        ],
    },
    {
        slug: 'the-indian-school-bahrain',
        name: 'The Indian School, Bahrain',
        area: 'Isa Town',
        type: 'International School',
        description:
            "Founded in 1950 by three Indian women as a small elementary school, The Indian School has grown into one of the Gulf's largest expatriate schools, with over 11,000 students split between its Riffa (LKG-III) and Isa Town (IV-XII) campuses on the CBSE curriculum.",
        pickupParagraph:
            "With over 11,000 students split between The Indian School's Riffa campus (LKG to Grade 3) and its larger Isa Town campus (Grade 4 to 12), gate congestion at dismissal can be significant, and many families have younger children at one site and older siblings at the other. We know both campus gates and their peak dismissal patterns, and can run a coordinated pickup across Riffa and Isa Town for siblings split between the two.",
        faqs: [
            {
                question: 'My younger child is on the Riffa campus and my older child is on the Isa Town campus — can one booking cover both?',
                answer: 'Yes, we can arrange a coordinated pickup route across both Indian School campuses, or two simultaneous pickups if the dismissal times overlap too closely to do in sequence.',
            },
            {
                question: 'How do you handle the dismissal-time crowd at such a large school?',
                answer: "Our drivers know the Indian School's gate layout and peak congestion windows at both campuses and plan arrival timing to avoid the worst of the queue, so pickup stays as prompt as possible.",
            },
        ],
    },
    {
        slug: 'the-palms-school',
        name: 'The Palms School',
        area: 'West Riffa',
        type: 'International School',
        description:
            "Opened in 2004 in West Riffa, The Palms School teaches Grades 1 through 6 on a bilingual curriculum that blends the Cambridge International Curriculum with Bahrain's national Arabic and Islamic Studies syllabus.",
        pickupParagraph:
            "As a small, Grade 1-through-6 primary school in West Riffa, The Palms School has a tighter-knit parent community than Bahrain's larger K-12 campuses, and many families prefer a driver their child already recognizes rather than a different one each day. We assign a consistent, vetted driver to Palms School families wherever possible, so young children are picked up by a familiar face.",
        faqs: [
            {
                question: 'Can my child have the same driver every day rather than a random assignment?',
                answer: 'Yes, for Palms School\'s younger Grade 1-6 students we prioritize assigning a consistent, vetted driver so your child is collected by someone familiar.',
            },
            {
                question: 'Is there a fixed rate for the school term rather than paying per trip?',
                answer: 'Yes, we offer a fixed termly or monthly rate for the Palms School run, agreed upfront so there are no surprises across the school year.',
            },
        ],
    },

    // ── Universities & Colleges ─────────────────────────────────────────
    {
        slug: 'bahrain-polytechnic',
        name: 'Bahrain Polytechnic',
        area: 'Isa Town',
        type: 'College',
        description:
            "Established by Royal Decree in July 2008, Bahrain Polytechnic sits on a shared Isa Town campus with the University of Bahrain's engineering and applied science colleges and runs a problem-based learning model.",
        pickupParagraph:
            "Bahrain Polytechnic's problem-based learning model means lab sessions, group projects, and industry placements don't always follow a fixed daily timetable the way traditional lecture schedules do. We work with Polytechnic students on the shared Isa Town campus who need transport for irregular hours — an evening workshop one day, an early industry visit the next — rather than a single fixed pickup time.",
        faqs: [
            {
                question: 'My schedule at Bahrain Polytechnic changes week to week — can I book on short notice?',
                answer: 'Yes, we take same-day and next-day bookings for Polytechnic students, which suits the variable lab and project schedule better than a fixed recurring plan.',
            },
            {
                question: 'Do you serve students on the shared Isa Town campus who might be attending University of Bahrain classes too?',
                answer: "Yes, since Bahrain Polytechnic and University of Bahrain's engineering and applied science colleges share the Isa Town site, we can pick up or drop off students moving between buildings on the same campus.",
            },
        ],
    },
    {
        slug: 'university-of-bahrain',
        name: 'University of Bahrain',
        area: 'Sakhir',
        type: 'University',
        description:
            "Established by Royal Decree in 1986, the University of Bahrain is the Kingdom's largest public university, operating across three campuses in Sakhir, Isa Town, and Salmaniya.",
        pickupParagraph:
            "The University of Bahrain spreads its colleges across three separate campuses — Sakhir, Isa Town, and Salmaniya — so a student with classes at more than one site in the same day can lose real time simply getting between them. We run inter-campus transfers as well as home-to-campus commutes, so UOB students aren't relying on public transport connections to make a same-day switch between Sakhir and Salmaniya.",
        faqs: [
            {
                question: "Can you take me between UOB's Sakhir and Salmaniya campuses if I have classes at both in one day?",
                answer: "Yes, inter-campus transfers between UOB's Sakhir, Isa Town, and Salmaniya sites are one of our most common university bookings — just tell us your class gap when booking.",
            },
            {
                question: 'Is there a discounted rate for the daily commute to Sakhir from further parts of Bahrain?',
                answer: 'Yes, we offer a fixed monthly rate for the Sakhir commute that works out significantly cheaper per trip than booking single rides, regardless of which part of Bahrain you\'re coming from.',
            },
        ],
    },
    {
        slug: 'american-university-of-bahrain',
        name: 'American University of Bahrain',
        area: 'Riffa',
        type: 'University',
        description:
            "AUBH opened its purpose-built, 75,000-square-metre Riffa campus in September 2019, delivering American-style undergraduate degrees under U.S. accreditation partnerships.",
        pickupParagraph:
            "AUBH's Riffa campus opened relatively recently in 2019, and many students still live in areas like Amwaj, Saar, or Juffair that are a genuine drive away rather than a short hop. We handle both the standard daily commute and later pickups for students staying on campus for evening study sessions or society events, without charging a late-night premium on top of the agreed rate.",
        faqs: [
            {
                question: 'I study late at the AUBH library — can I book a pickup for after 9pm?',
                answer: 'Yes, we cover late evening pickups from AUBH at the same fixed rate as a standard daytime trip, no late-night surcharge.',
            },
            {
                question: 'Do you offer a discounted rate for AUBH students commuting daily from further areas like Amwaj or Saar?',
                answer: "Yes, we can set up a fixed monthly commuter rate for the AUBH run regardless of which part of Bahrain you're travelling from.",
            },
        ],
    },
    {
        slug: 'rcsi-bahrain',
        name: 'RCSI Bahrain',
        area: 'Busaiteen',
        type: 'University',
        description:
            "Established in 2004 as a constituent medical school of Dublin's Royal College of Surgeons in Ireland, RCSI Bahrain trains medicine, nursing, and pharmacy students from its Busaiteen campus.",
        pickupParagraph:
            "RCSI Bahrain's medical, nursing, and pharmacy students often split their week between lectures on the Busaiteen campus and clinical placements at nearby hospitals, with rotation hours that shift throughout the term. We book around clinical placement schedules as well as the standard campus commute, which matters for students who can't predict next month's timetable the way a typical undergraduate can.",
        faqs: [
            {
                question: 'My clinical rotation schedule changes every few weeks — can you accommodate that?',
                answer: 'Yes, we regularly work with RCSI students whose placement hours shift by rotation, and can set up a new pickup schedule each time your rotation changes.',
            },
            {
                question: 'Do you provide transport between the Busaiteen campus and nearby teaching hospitals?',
                answer: 'Yes, we cover transfers between RCSI Bahrain\'s Busaiteen campus and affiliated hospital placements for students who need to be at both in the same day.',
            },
        ],
    },
    {
        slug: 'ahlia-university',
        name: 'Ahlia University',
        area: 'Manama',
        type: 'University',
        description:
            "Founded in 2001, Ahlia University was the first private university licensed by the Government of Bahrain and is based in central Manama.",
        pickupParagraph:
            "Ahlia University in central Manama attracts a mix of school-leavers and working professionals returning for postgraduate study, and the two groups need very different transport patterns — a standard daytime commute versus an evening class after a full workday. We set up whichever pattern fits, including recurring evening pickups timed to Ahlia's later class blocks.",
        faqs: [
            {
                question: 'I work during the day and only attend Ahlia for evening classes — can you set up transport just for that?',
                answer: 'Yes, we arrange recurring evening-only pickups for Ahlia students and working professionals attending later class blocks, without requiring a full daytime commitment.',
            },
            {
                question: "Is Ahlia's central Manama location convenient for pickups from across Bahrain?",
                answer: "Yes, Manama's central location generally means shorter drive times regardless of which part of Bahrain you're coming from, and we offer a fixed rate either way.",
            },
        ],
    },
    {
        slug: 'applied-science-university',
        name: 'Applied Science University',
        area: 'Al Ekir',
        type: 'University',
        description:
            "Licensed by Bahrain's Ministry of Education in 2004 and founded by academic Waheeb Al-Khaja, Applied Science University is based in Al Ekir, south of Manama.",
        pickupParagraph:
            "Applied Science University's Al Ekir campus sits further south than most of Bahrain's other universities, which can mean a longer, less convenient commute for students without their own car. We've found ASU students often split the cost by sharing a fixed-rate booking with a classmate on the same route, and we're happy to coordinate pickup points for two or three students heading to the same campus.",
        faqs: [
            {
                question: 'Can I share a ride to ASU with another student to split the cost?',
                answer: 'Yes, if you and a classmate are on a similar route to Al Ekir, we can coordinate a shared pickup at a fixed rate split between you.',
            },
            {
                question: "Is Al Ekir's distance from central Bahrain reflected in a higher fare?",
                answer: 'We quote a fixed rate upfront based on your specific pickup point, so you know the full cost before booking rather than facing a variable meter for the longer distance to Al Ekir.',
            },
        ],
    },
    {
        slug: 'kingdom-university',
        name: 'Kingdom University',
        area: 'Riffa',
        type: 'University',
        description:
            "Founded in 2001, Kingdom University relocated to its permanent Al-Hajiyat campus in Riffa in July 2013.",
        pickupParagraph:
            "Since relocating to its Al-Hajiyat campus in Riffa in 2013, Kingdom University has drawn students from the surrounding Riffa, Zallaq, and Isa Town communities as well as further north. We notice booking demand spikes around Kingdom University's exam periods, so we recommend booking your exam-week transport a few days ahead to guarantee the same driver and pickup time you're used to.",
        faqs: [
            {
                question: "Should I book earlier during Kingdom University's exam period?",
                answer: "We recommend booking a few days ahead during exam weeks, since demand for the Kingdom University run tends to spike and we want to guarantee your usual pickup time.",
            },
            {
                question: "Do you offer transport for Kingdom University's evening or part-time programme students?",
                answer: 'Yes, we cover Kingdom University\'s evening and part-time class schedules in addition to the standard daytime commute.',
            },
        ],
    },
    {
        slug: 'royal-university-for-women',
        name: 'Royal University for Women',
        area: 'West Riffa',
        type: 'University',
        description:
            "Opened in West Riffa in August 2006, Royal University for Women was Bahrain's first private, purpose-built university dedicated solely to educating women.",
        pickupParagraph:
            "As Bahrain's only university dedicated solely to educating women, RUW families in West Riffa often place extra weight on knowing exactly who is driving their daughter to and from campus. We can assign the same vetted driver for the full term on the RUW run, and share pickup confirmation directly with a parent or guardian if that's preferred over the student handling logistics alone.",
        faqs: [
            {
                question: "Can pickup confirmations for my daughter's RUW commute be sent to me rather than just to her?",
                answer: 'Yes, we can add a parent or guardian as a secondary contact who also receives pickup and drop-off confirmation for the RUW run.',
            },
            {
                question: 'Is it possible to keep the same driver for my daughter throughout the semester?',
                answer: 'Yes, we prioritize assigning one consistent, vetted driver for RUW students who book a termly or monthly package, rather than rotating drivers.',
            },
        ],
    },
];

export function getSchoolBySlug(slug: string): School | undefined {
    return bahrainSchools.find((s) => s.slug === slug);
}

export function getAllSchoolSlugs(): string[] {
    return bahrainSchools.map((s) => s.slug);
}
