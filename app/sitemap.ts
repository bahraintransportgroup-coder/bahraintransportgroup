import { MetadataRoute } from 'next';
import { getAllSlugs } from '@/lib/locations';
import { getAllAirportSlugs } from '@/lib/airports';
import { getAllDammamHotelSlugs, getAllBahrainHotelSlugs, getAllKhobarHotelSlugs } from '@/lib/hotels';
import { getAllBusinessLocationSlugs } from '@/lib/business-locations';
import { getAllLandmarkSlugs } from '@/lib/landmarks';
import { getAllEntertainmentVenueSlugs } from '@/lib/entertainment';
import { getAllServiceLocationSlugs } from '@/lib/services';
import { getAllResidentialLeisureLocationSlugs } from '@/lib/residential-leisure';
import { getAllDiplomaticIndustrialLocationSlugs } from '@/lib/diplomatic-industrial';
import { getAllHeritageVenueSlugs } from '@/lib/heritage-venues';
import { getAllSchoolSlugs } from '@/lib/schools';
import { getAllGoldenTriangleLocationSlugs } from '@/lib/saudi-golden-triangle';
import { getAllSaudiCitySlugs } from '@/lib/saudi-cities';
import { getAllFleetVehicleSlugs } from '@/lib/fleet';
import { getAllClusterSlugs } from '@/lib/chauffeur-clusters';
import { getAllGccCityLocationSlugs } from '@/lib/gcc-cities';
import { dammamAirportTrips } from '@/lib/dammam-airport';
import { arabicDataPaths } from '@/lib/ar/pages';
import { gulfRouteSlugs } from '@/lib/gulf-routes';
import { tourPlans } from '@/lib/tour-plans';

// Date of the last site-wide content change (schema, booking terms and guides).
const LAST_MODIFIED = '2026-12-31';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://bahraintransportgroup.com';

    const staticPages = [
        '',
        '/about',
        '/airport-transfer',
        '/city-taxi',
        '/contact',
        '/fleet',
        '/locations',
        '/saudi-causeway',
        '/things-to-do',
        '/blog',
        '/blog/bahrain-taxi-prices',
        '/blog/uber-vs-taxi-bahrain',
        '/blog/bahrain-airport-transfers-guide',
        '/blog/top-5-best-taxi-companies-bahrain',
        '/blog/best-taxi-bahrain-2026',
        '/blog/best-bahrain-to-riyadh-taxi-2026',
        '/blog/uber-vs-careem-vs-btg-bahrain',
        '/blog/saudi-visa-king-fahad-causeway',
        '/blog/bahrain-to-riyadh-flight-vs-taxi',
        '/blog/king-fahd-causeway-toll-price-2026',
        '/blog/bahrain-airport-taxi-pickup-guide',
        '/chauffeur-services',
        '/help-center',
        '/bahrain-to-dammam-taxi',
        '/dammam-to-bahrain-taxi',
        '/bahrain-to-khobar-taxi',
        '/manama-to-riyadh-taxi',
        '/riyadh-to-bahrain-taxi',
        '/bahrain-to-dammam-airport-taxi',
        '/dammam-airport-to-bahrain-taxi',
        '/dammam-airport-taxi',
        ...dammamAirportTrips.map(({ slug }) => `/dammam-airport-taxi/${slug}`),
        '/fare-calculator',
        '/corporate-travel',
        '/student-transport',
        '/pet-transport',
        '/hotel-pickup',
        '/chauffeur-service',
        '/city-tour',
        '/wedding-transport',
        '/privacy-policy',
        '/terms-and-conditions',
        '/airports',
        '/saudi-arabia-airports',
        '/bahrain-to-riyadh-airport-taxi',
        '/bahrain-to-qassim-airport-taxi',
        '/bahrain-to-hail-airport-taxi',
        '/bahrain-to-jeddah-airport-taxi',
        '/bahrain-to-jeddah-port-taxi',
        '/bahrain-to-medina-airport-taxi',
        '/bahrain-to-taif-airport-taxi',
        '/bahrain-to-yanbu-airport-taxi',
        '/bahrain-to-abha-airport-taxi',
        '/bahrain-to-tabuk-airport-taxi',
        '/bahrain-to-jizan-airport-taxi',
        '/bahrain-to-albaha-airport-taxi',
        '/bahrain-to-aljawf-airport-taxi',
        '/bahrain-to-alula-airport-taxi',
        '/bahrain-to-kuwait-taxi',
        '/kuwait-to-bahrain-taxi',
        '/bahrain-to-doha-taxi',
        '/doha-to-bahrain-taxi',
        '/bahrain-to-dubai-taxi',
        '/dubai-to-bahrain-taxi',
        '/bahrain-to-abu-dhabi-taxi',
        '/abu-dhabi-to-bahrain-taxi',
        '/gcc-city-transfer',
        '/bahrain-to-makkah-umrah-taxi',
        '/makkah-to-bahrain-taxi',
        '/khobar-to-bahrain-taxi',
        '/qassim-airport-to-bahrain-taxi',
        '/hail-airport-to-bahrain-taxi',
        '/jeddah-airport-to-bahrain-taxi',
        '/medina-airport-to-bahrain-taxi',
        '/taif-airport-to-bahrain-taxi',
        '/yanbu-airport-to-bahrain-taxi',
        '/abha-airport-to-bahrain-taxi',
        '/tabuk-airport-to-bahrain-taxi',
        '/jizan-airport-to-bahrain-taxi',
        '/albaha-airport-to-bahrain-taxi',
        '/aljawf-airport-to-bahrain-taxi',
        '/alula-airport-to-bahrain-taxi',
        '/dammam-hotel-transfer',
        '/khobar-hotel-transfer',
        '/saudi-city-transfer',
        '/saudi-to-bahrain-taxi',
        '/riyadh-airport-to-bahrain-taxi',
        '/jeddah-port-to-bahrain-taxi',
        ...getAllSaudiCitySlugs().map((slug) => `/saudi-to-bahrain-taxi/${slug}`),
        '/dammam-train-station-to-bahrain-taxi',
        '/saudi-golden-triangle-transfer',
        '/bahrain-hotel-transfer',
        '/bahrain-business-transfer',
        '/bahrain-landmark-transfer',
        '/bahrain-venue-transfer',
        '/bahrain-service-transfer',
        '/bahrain-residential-transfer',
        '/bahrain-embassy-transfer',
        '/bahrain-heritage-transfer',
        '/school-transfer',
        ...getAllFleetVehicleSlugs().map((slug) => `/fleet/${slug}`),
        ...getAllClusterSlugs().map((slug) => `/chauffeur-services/${slug}`),
    ].map((route) => ({
        url: `${baseUrl}${route}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: route === '' ? 1.0 : 0.8,
    }));

    const arPages = [
        '/ar',
        '/ar/about',
        '/ar/airport-transfer',
        '/ar/city-taxi',
        '/ar/contact',
        '/ar/fleet',
        '/ar/saudi-causeway',
        '/ar/things-to-do',
        '/ar/blog',
        '/ar/blog/bahrain-taxi-prices',
        '/ar/blog/uber-vs-taxi-bahrain',
        '/ar/blog/bahrain-airport-transfers-guide',
        '/ar/blog/top-5-best-taxi-companies-bahrain',
        '/ar/blog/best-taxi-bahrain-2026',
        '/ar/blog/best-bahrain-to-riyadh-taxi-2026',
        '/ar/blog/uber-vs-careem-vs-btg-bahrain',
        '/ar/blog/saudi-visa-king-fahad-causeway',
        '/ar/blog/bahrain-to-riyadh-flight-vs-taxi',
        '/ar/help-center',
        '/ar/bahrain-to-dammam-taxi',
        '/ar/dammam-to-bahrain-taxi',
        '/ar/bahrain-to-khobar-taxi',
        '/ar/manama-to-riyadh-taxi',
        '/ar/riyadh-to-bahrain-taxi',
        '/ar/bahrain-to-dammam-airport-taxi',
        '/ar/dammam-airport-to-bahrain-taxi',
        '/ar/fare-calculator',
        '/ar/corporate-travel',
        '/ar/student-transport',
        '/ar/pet-transport',
        '/ar/hotel-pickup',
        '/ar/chauffeur-service',
        '/ar/city-tour',
        '/ar/wedding-transport',
        '/ar/privacy-policy',
        '/ar/terms-and-conditions',
        '/ar/blog/king-fahd-causeway-toll-price-2026',
        '/ar/blog/bahrain-airport-taxi-pickup-guide',
        ...arabicDataPaths.map((path) => `/ar/${path}`),
    ].map((route) => ({
        url: `${baseUrl}${route}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: route === '/ar' ? 0.9 : 0.7,
    }));

    const locationPages = getAllSlugs().map((slug) => ({
        url: `${baseUrl}/locations/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }));

    const airportPages = getAllAirportSlugs().map((slug) => ({
        url: `${baseUrl}/airports/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }));

    const dammamHotelPages = getAllDammamHotelSlugs().map((slug) => ({
        url: `${baseUrl}/dammam-hotel-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const khobarHotelPages = getAllKhobarHotelSlugs().map((slug) => ({
        url: `${baseUrl}/khobar-hotel-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const saudiCityPages = getAllSaudiCitySlugs().map((slug) => ({
        url: `${baseUrl}/saudi-city-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const bahrainHotelPages = getAllBahrainHotelSlugs().map((slug) => ({
        url: `${baseUrl}/bahrain-hotel-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const businessLocationPages = getAllBusinessLocationSlugs().map((slug) => ({
        url: `${baseUrl}/bahrain-business-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const landmarkPages = getAllLandmarkSlugs().map((slug) => ({
        url: `${baseUrl}/bahrain-landmark-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const venuePages = getAllEntertainmentVenueSlugs().map((slug) => ({
        url: `${baseUrl}/bahrain-venue-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const serviceLocationPages = getAllServiceLocationSlugs().map((slug) => ({
        url: `${baseUrl}/bahrain-service-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const residentialLeisurePages = getAllResidentialLeisureLocationSlugs().map((slug) => ({
        url: `${baseUrl}/bahrain-residential-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const diplomaticIndustrialPages = getAllDiplomaticIndustrialLocationSlugs().map((slug) => ({
        url: `${baseUrl}/bahrain-embassy-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const heritageVenuePages = getAllHeritageVenueSlugs().map((slug) => ({
        url: `${baseUrl}/bahrain-heritage-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const gccCityPages = getAllGccCityLocationSlugs().map((slug) => ({
        url: `${baseUrl}/gcc-city-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const schoolPages = getAllSchoolSlugs().map((slug) => ({
        url: `${baseUrl}/school-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    const goldenTrianglePages = getAllGoldenTriangleLocationSlugs().map((slug) => ({
        url: `${baseUrl}/saudi-golden-triangle-transfer/${slug}/`,
        lastModified: LAST_MODIFIED,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    // Routes affected by the conflict. Bump the date when components/travel-status.tsx is updated
    const conflictRoutes = ['/gulf-road-trips', '/dubai-to-riyadh-taxi', '/abu-dhabi-to-riyadh-taxi', ...gulfRouteSlugs.map((slug) => `/${slug}`)]
        .flatMap((route) => [route, `/ar${route}`])
        .map((route) => ({ url: `${baseUrl}${route}/`, lastModified: '2027-01-02', changeFrequency: 'weekly' as const, priority: 0.8 }));
    const toolPages = ['/trip-planner', '/tour-plans', '/compare-cars', ...tourPlans.map(({ slug }) => `/tour-plans/${slug}`)]
        .flatMap((route) => [route, `/ar${route}`])
        .map((route) => ({ url: `${baseUrl}${route}/`, lastModified: '2027-01-01', changeFrequency: 'monthly' as const, priority: 0.7 }));

    return [
        ...staticPages, ...conflictRoutes, ...toolPages, ...arPages, ...locationPages, ...airportPages,
        ...dammamHotelPages, ...khobarHotelPages, ...saudiCityPages, ...bahrainHotelPages, ...businessLocationPages,
        ...landmarkPages, ...venuePages, ...serviceLocationPages,
        ...residentialLeisurePages, ...diplomaticIndustrialPages,
        ...goldenTrianglePages, ...gccCityPages,
        ...heritageVenuePages, ...schoolPages,
    ];
}
