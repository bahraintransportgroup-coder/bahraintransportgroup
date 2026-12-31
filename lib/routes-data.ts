export type RouteGroup = 'saudi-airport' | 'saudi-city' | 'gcc-city';

export interface RouteInfo {
    slug: string;
    place: string;
    direction: 'outbound' | 'inbound';
    group: RouteGroup;
    partner?: string;
}

export const routes: RouteInfo[] = [
    // Saudi airports / port
    { slug: 'bahrain-to-abha-airport-taxi', place: 'Abha Airport', direction: 'outbound', group: 'saudi-airport', partner: 'abha-airport-to-bahrain-taxi' },
    { slug: 'abha-airport-to-bahrain-taxi', place: 'Abha Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-abha-airport-taxi' },
    { slug: 'bahrain-to-albaha-airport-taxi', place: 'Al Baha Airport', direction: 'outbound', group: 'saudi-airport', partner: 'albaha-airport-to-bahrain-taxi' },
    { slug: 'albaha-airport-to-bahrain-taxi', place: 'Al Baha Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-albaha-airport-taxi' },
    { slug: 'bahrain-to-aljawf-airport-taxi', place: 'Al Jawf Airport', direction: 'outbound', group: 'saudi-airport', partner: 'aljawf-airport-to-bahrain-taxi' },
    { slug: 'aljawf-airport-to-bahrain-taxi', place: 'Al Jawf Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-aljawf-airport-taxi' },
    { slug: 'bahrain-to-alula-airport-taxi', place: 'AlUla Airport', direction: 'outbound', group: 'saudi-airport', partner: 'alula-airport-to-bahrain-taxi' },
    { slug: 'alula-airport-to-bahrain-taxi', place: 'AlUla Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-alula-airport-taxi' },
    { slug: 'bahrain-to-dammam-airport-taxi', place: 'Dammam Airport', direction: 'outbound', group: 'saudi-airport', partner: 'dammam-airport-to-bahrain-taxi' },
    { slug: 'dammam-airport-to-bahrain-taxi', place: 'Dammam Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-dammam-airport-taxi' },
    { slug: 'bahrain-to-hail-airport-taxi', place: 'Hail Airport', direction: 'outbound', group: 'saudi-airport', partner: 'hail-airport-to-bahrain-taxi' },
    { slug: 'hail-airport-to-bahrain-taxi', place: 'Hail Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-hail-airport-taxi' },
    { slug: 'bahrain-to-jeddah-airport-taxi', place: 'Jeddah Airport', direction: 'outbound', group: 'saudi-airport', partner: 'jeddah-airport-to-bahrain-taxi' },
    { slug: 'jeddah-airport-to-bahrain-taxi', place: 'Jeddah Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-jeddah-airport-taxi' },
    { slug: 'bahrain-to-jeddah-port-taxi', place: 'Jeddah Islamic Port', direction: 'outbound', group: 'saudi-airport', partner: 'jeddah-port-to-bahrain-taxi' },
    { slug: 'jeddah-port-to-bahrain-taxi', place: 'Jeddah Islamic Port', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-jeddah-port-taxi' },
    { slug: 'bahrain-to-jizan-airport-taxi', place: 'Jizan Airport', direction: 'outbound', group: 'saudi-airport', partner: 'jizan-airport-to-bahrain-taxi' },
    { slug: 'jizan-airport-to-bahrain-taxi', place: 'Jizan Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-jizan-airport-taxi' },
    { slug: 'bahrain-to-medina-airport-taxi', place: 'Medina Airport', direction: 'outbound', group: 'saudi-airport', partner: 'medina-airport-to-bahrain-taxi' },
    { slug: 'medina-airport-to-bahrain-taxi', place: 'Medina Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-medina-airport-taxi' },
    { slug: 'bahrain-to-qassim-airport-taxi', place: 'Qassim Airport', direction: 'outbound', group: 'saudi-airport', partner: 'qassim-airport-to-bahrain-taxi' },
    { slug: 'qassim-airport-to-bahrain-taxi', place: 'Qassim Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-qassim-airport-taxi' },
    { slug: 'bahrain-to-riyadh-airport-taxi', place: 'Riyadh Airport', direction: 'outbound', group: 'saudi-airport', partner: 'riyadh-airport-to-bahrain-taxi' },
    { slug: 'riyadh-airport-to-bahrain-taxi', place: 'Riyadh Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-riyadh-airport-taxi' },
    { slug: 'bahrain-to-tabuk-airport-taxi', place: 'Tabuk Airport', direction: 'outbound', group: 'saudi-airport', partner: 'tabuk-airport-to-bahrain-taxi' },
    { slug: 'tabuk-airport-to-bahrain-taxi', place: 'Tabuk Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-tabuk-airport-taxi' },
    { slug: 'bahrain-to-taif-airport-taxi', place: 'Taif Airport', direction: 'outbound', group: 'saudi-airport', partner: 'taif-airport-to-bahrain-taxi' },
    { slug: 'taif-airport-to-bahrain-taxi', place: 'Taif Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-taif-airport-taxi' },
    { slug: 'bahrain-to-yanbu-airport-taxi', place: 'Yanbu Airport', direction: 'outbound', group: 'saudi-airport', partner: 'yanbu-airport-to-bahrain-taxi' },
    { slug: 'yanbu-airport-to-bahrain-taxi', place: 'Yanbu Airport', direction: 'inbound', group: 'saudi-airport', partner: 'bahrain-to-yanbu-airport-taxi' },

    // Saudi cities
    { slug: 'bahrain-to-dammam-taxi', place: 'Dammam', direction: 'outbound', group: 'saudi-city', partner: 'dammam-to-bahrain-taxi' },
    { slug: 'dammam-to-bahrain-taxi', place: 'Dammam', direction: 'inbound', group: 'saudi-city', partner: 'bahrain-to-dammam-taxi' },
    { slug: 'bahrain-to-khobar-taxi', place: 'Khobar', direction: 'outbound', group: 'saudi-city', partner: 'khobar-to-bahrain-taxi' },
    { slug: 'khobar-to-bahrain-taxi', place: 'Khobar', direction: 'inbound', group: 'saudi-city', partner: 'bahrain-to-khobar-taxi' },
    { slug: 'manama-to-riyadh-taxi', place: 'Riyadh', direction: 'outbound', group: 'saudi-city', partner: 'riyadh-to-bahrain-taxi' },
    { slug: 'riyadh-to-bahrain-taxi', place: 'Riyadh', direction: 'inbound', group: 'saudi-city', partner: 'manama-to-riyadh-taxi' },
    { slug: 'bahrain-to-makkah-umrah-taxi', place: 'Makkah', direction: 'outbound', group: 'saudi-city', partner: 'makkah-to-bahrain-taxi' },
    { slug: 'makkah-to-bahrain-taxi', place: 'Makkah', direction: 'inbound', group: 'saudi-city', partner: 'bahrain-to-makkah-umrah-taxi' },

    // GCC cities
    { slug: 'bahrain-to-kuwait-taxi', place: 'Kuwait', direction: 'outbound', group: 'gcc-city', partner: 'kuwait-to-bahrain-taxi' },
    { slug: 'kuwait-to-bahrain-taxi', place: 'Kuwait', direction: 'inbound', group: 'gcc-city', partner: 'bahrain-to-kuwait-taxi' },
    { slug: 'bahrain-to-doha-taxi', place: 'Doha', direction: 'outbound', group: 'gcc-city', partner: 'doha-to-bahrain-taxi' },
    { slug: 'doha-to-bahrain-taxi', place: 'Doha', direction: 'inbound', group: 'gcc-city', partner: 'bahrain-to-doha-taxi' },
    { slug: 'bahrain-to-dubai-taxi', place: 'Dubai', direction: 'outbound', group: 'gcc-city', partner: 'dubai-to-bahrain-taxi' },
    { slug: 'dubai-to-bahrain-taxi', place: 'Dubai', direction: 'inbound', group: 'gcc-city', partner: 'bahrain-to-dubai-taxi' },
    { slug: 'bahrain-to-abu-dhabi-taxi', place: 'Abu Dhabi', direction: 'outbound', group: 'gcc-city', partner: 'abu-dhabi-to-bahrain-taxi' },
    { slug: 'abu-dhabi-to-bahrain-taxi', place: 'Abu Dhabi', direction: 'inbound', group: 'gcc-city', partner: 'bahrain-to-abu-dhabi-taxi' },
];

export function getRouteBySlug(slug: string): RouteInfo | undefined {
    return routes.find((r) => r.slug === slug);
}
