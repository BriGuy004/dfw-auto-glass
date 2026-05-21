export interface CityConfig {
  slug: string;
  name: string;
  fullName: string;
  zipCodes: string[];
  population: string;
  excerpt: string;
  lat: number;
  lng: number;
  placeholder?: boolean;
}

export const siteConfig = {
  domain: 'https://windshieldprosdallas.com',
  brandName: 'Dallas Windshield and Auto Glass Pros',
  brandShort: 'Dallas Auto Glass Pros',
  tagline: 'Same-day windshield replacement & repair across Dallas-Fort Worth',
  description: 'Cracked windshield in Dallas? Get same-day windshield replacement and repair across DFW. Mobile service, ADAS calibration, no insurance required. Free quotes.',

  // Formspree
  formspree: {
    formId: 'xvzlnjpd',
  },

  // Phone (Quo-verified business line)
  phone: {
    display: '(972) 833-8883',
    tel: '+19728338883',
  },

  // Clone-readiness: these change per market
  email: 'info@windshieldprosdallas.com',
  legalEntity: 'Jumpstart',

  // Clone-readiness: metro center for schema.geo
  coordinates: { lat: 32.7767, lng: -96.7970 },

  // Service area
  cities: [
    {
      slug: 'dallas',
      name: 'Dallas',
      fullName: 'Dallas, TX',
      zipCodes: ['75201', '75202', '75204', '75205', '75206', '75214', '75218', '75230', '75231', '75240', '75243'],
      population: '1.3M',
      excerpt: 'Mobile auto glass service across all Dallas neighborhoods — Uptown, Lakewood, Oak Cliff, North Dallas.',
      lat: 32.7767,
      lng: -96.7970,
      placeholder: false,
    },
    {
      slug: 'plano',
      name: 'Plano',
      fullName: 'Plano, TX',
      zipCodes: ['75023', '75024', '75025', '75026', '75074', '75075', '75093', '75094'],
      population: '290K',
      excerpt: 'Auto glass service across Plano — Willow Bend, Russwood Acres, Legacy area, all major subdivisions.',
      lat: 33.0198,
      lng: -96.6989,
      placeholder: false,
    },
    {
      slug: 'garland',
      name: 'Garland',
      fullName: 'Garland, TX',
      zipCodes: ['75040', '75041', '75042', '75043', '75044', '75048'],
      population: '245K',
      excerpt: 'Mobile auto glass across Garland and Rowlett — same-day service, no insurance required.',
      lat: 32.9126,
      lng: -96.6389,
      placeholder: false,
    },
    {
      slug: 'mesquite',
      name: 'Mesquite',
      fullName: 'Mesquite, TX',
      zipCodes: ['75149', '75150', '75180', '75181', '75182'],
      population: '150K',
      excerpt: 'Auto glass service for Mesquite drivers — windshield repair, replacement, side and rear glass.',
      lat: 32.7668,
      lng: -96.5992,
      placeholder: false,
    },
    {
      slug: 'richardson',
      name: 'Richardson',
      fullName: 'Richardson, TX',
      zipCodes: ['75080', '75081', '75082', '75083'],
      population: '120K',
      excerpt: 'Mobile auto glass across Richardson — Telecom Corridor, all UTD-area neighborhoods.',
      lat: 32.9483,
      lng: -96.7299,
      placeholder: false,
    },
    {
      slug: 'carrollton',
      name: 'Carrollton',
      fullName: 'Carrollton, TX',
      zipCodes: ['75006', '75007', '75010'],
      population: '135K',
      excerpt: 'Same-day windshield service in Carrollton, Farmers Branch, and Addison area.',
      lat: 32.9756,
      lng: -96.8898,
      placeholder: false,
    },
    {
      slug: 'irving',
      name: 'Irving',
      fullName: 'Irving, TX',
      zipCodes: ['75038', '75039', '75060', '75061', '75062', '75063'],
      population: '255K',
      excerpt: 'Mobile auto glass for Irving and Las Colinas — DFW Airport area, corporate campuses.',
      lat: 32.8140,
      lng: -96.9489,
      placeholder: false,
    },
    {
      slug: 'lewisville',
      name: 'Lewisville',
      fullName: 'Lewisville, TX',
      zipCodes: ['75056', '75057', '75067', '75077'],
      population: '115K',
      excerpt: 'Auto glass across Lewisville, Flower Mound, and Castle Hills — same-day service available.',
      lat: 33.0462,
      lng: -96.9942,
      placeholder: false,
    },
    {
      slug: 'frisco',
      name: 'Frisco',
      fullName: 'Frisco, TX',
      zipCodes: ['75033', '75034', '75035', '75036', '75068'],
      population: '220K',
      excerpt: 'Mobile auto glass for Frisco — newer vehicles, ADAS calibration done right.',
      lat: 33.1507,
      lng: -96.8236,
      placeholder: false,
    },
    {
      slug: 'mckinney',
      name: 'McKinney',
      fullName: 'McKinney, TX',
      zipCodes: ['75069', '75070', '75071', '75072'],
      population: '220K',
      excerpt: 'Auto glass service across McKinney — historic downtown to new developments.',
      lat: 33.1972,
      lng: -96.6398,
      placeholder: false,
    },
  ] satisfies CityConfig[],

  // Schema.org defaults
  business: {
    type: 'AutoRepair',
    priceRange: '$$',
    openingHours: 'Mo-Sa 07:00-21:00, Su 09:00-19:00',
  },

  // Default OG image (we'll add real images later)
  ogImage: '/og-default.png',

  // Locale
  locale: 'en_US',
} as const;

export type SiteConfig = typeof siteConfig;
