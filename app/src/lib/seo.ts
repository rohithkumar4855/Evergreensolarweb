export const nelloreSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Ever Green Solar Systems",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "23-1-740, Fathekhanpeta, opp Ravendra Bharathi Junior College, Nellore, Andhra Pradesh",
    "addressLocality": "Nellore",
    "addressRegion": "AP",
    "postalCode": "524003", 
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "14.4491",
    "longitude": "79.9811"
  },
  "telephone": "+91-9110712220",
  "url": "https://evergreensolarsystems.com",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  ],
  "areaServed": ["Nellore", "Kavali", "Gudur", "Sullurpeta", "Naidupeta"]
};

export const PRIMARY_SOLAR_KEYWORDS = [
  'Ever Green Solar Systems',
  'Best solar company in Nellore',
  'Solar panel installation Nellore Andhra Pradesh',
  'Government subsidy solar Nellore',
  'Solar panel installation in Fathekhanpeta Nellore',
  'PM Surya Ghar Muft Bijli Yojana Nellore',
  'Ever Green Solar Nellore',
  'Rooftop solar installers in Nellore',
  'Solar EPC services Andhra Pradesh',
  'Solar panels in Andhra Pradesh',
  'Residential solar Nellore',
  'Commercial solar solutions Nellore'
];

export const NELLORE_LOCATIONS = [
  'Nellore', 'Nellore district', 'Kovur', 'Allur', 'Atmakur Nellore',
  'Buchireddypalem', 'Gudur Nellore', 'Kavali Nellore', 'Naidupeta',
  'Rapur', 'Sangam Nellore', 'Venkatagiri', 'Indukurpet', 'Podalakur',
  'Jaladanki', 'Kaligiri', 'Udayagiri', 'Varikuntapadu', 'Marripadu',
  'Seetharamapuram', 'Sullurpeta', 'Tada', 'Vakadu', 'Pellakur',
  'Ozili', 'Balayapalli', 'Chillakur', 'Kota Nellore', 'Vidavalur',
  'Dagadarthi', 'Manubolu', 'Muthukur', 'Thotapalligudur'
] as const;

export const SOLAR_SEARCH_TERMS = [
  'solar panels',
  'solar panel installation',
  'rooftop solar',
  'solar EPC',
  'commercial solar',
  'solar maintenance',
  'best solar company',
  'solar installers'
] as const;

function buildLocationKeywords(baseTerms: readonly string[], locations: readonly string[]) {
  const keywords = new Set<string>();
  for (const term of baseTerms) {
    for (const location of locations) {
      keywords.add(`${term} in ${location}`);
      keywords.add(`${term} ${location}`);
    }
  }
  return Array.from(keywords);
}

export const SERVICE_AREAS = [...NELLORE_LOCATIONS];

export const DEFAULT_SEO_KEYWORDS = [
  ...PRIMARY_SOLAR_KEYWORDS,
  ...buildLocationKeywords(SOLAR_SEARCH_TERMS, NELLORE_LOCATIONS)
];