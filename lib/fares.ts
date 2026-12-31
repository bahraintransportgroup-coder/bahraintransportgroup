export interface Fare {
  id: string;
  en: string;
  ar: string;
  /** Starting price in BHD, one way, per car. The same in both directions */
  bhd: number;
  /** Page for this route. The Arabic page has the same path under /ar */
  href?: string;
}

/** Starting prices for trips between Bahrain and its neighbours. Change a price here and every page follows. */
export const fares: Fare[] = [
  { id: 'causeway', en: 'King Fahd Causeway', ar: 'جسر الملك فهد', bhd: 25, href: '/saudi-causeway' },
  { id: 'khobar', en: 'Al Khobar', ar: 'الخبر', bhd: 30, href: '/bahrain-to-khobar-taxi' },
  { id: 'dammam', en: 'Dammam', ar: 'الدمام', bhd: 35, href: '/bahrain-to-dammam-taxi' },
  { id: 'dammam-airport', en: 'Dammam Airport (DMM)', ar: 'مطار الدمام (DMM)', bhd: 45, href: '/bahrain-to-dammam-airport-taxi' },
  { id: 'jubail', en: 'Al Jubail', ar: 'الجبيل', bhd: 60, href: '/saudi-city-transfer/jubail' },
  { id: 'al-ahsa', en: 'Al Ahsa (Hofuf)', ar: 'الأحساء', bhd: 65, href: '/saudi-city-transfer/al-ahsa' },
  { id: 'riyadh', en: 'Riyadh', ar: 'الرياض', bhd: 120, href: '/manama-to-riyadh-taxi' },
  { id: 'kuwait', en: 'Kuwait, by road', ar: 'الكويت، بالطريق البري', bhd: 140, href: '/bahrain-to-kuwait-taxi' },
  { id: 'qatar', en: 'Qatar, by road', ar: 'قطر، بالطريق البري', bhd: 180, href: '/bahrain-to-doha-taxi' },
];

export function getFare(id: string): number | undefined {
  return fares.find((f) => f.id === id)?.bhd;
}
