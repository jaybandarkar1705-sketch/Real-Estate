export type EstateCategory =
  | 'All'
  | 'Coastal Villa'
  | 'Sky Penthouse'
  | 'Heritage Estate'
  | 'Ridge Sanctuary';

export interface EstateGalleryItem {
  label: string;
  src: string;
}

export interface Estate {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: Exclude<EstateCategory, 'All'>;
  location: string;
  region: string;
  priceInrCr: number;
  priceUsdM: number;
  bedrooms: number;
  bathrooms: number;
  builtUpSqFt: number;
  plotSqFt: number;
  status: 'Private Release' | 'Available' | 'By Invitation';
  architect: string;
  year: string;
  orientation: string;
  image: string;
  gallery: EstateGalleryItem[];
  description: string;
  highlights: string[];
  materials: string[];
  rooms: Array<{ label: string; dimension: string }>;
}

export const ESTATES: Estate[] = [
  {
    id: 'estora-01',
    slug: 'villa-aurelia',
    name: 'Villa Aurelia',
    tagline: 'Oceanfront cliffside estate with private infinity terrace',
    category: 'Coastal Villa',
    location: 'Mandwa Ridge, Alibaug',
    region: 'Maharashtra Coast',
    priceInrCr: 68,
    priceUsdM: 8.1,
    bedrooms: 6,
    bathrooms: 8,
    builtUpSqFt: 12400,
    plotSqFt: 42000,
    status: 'Private Release',
    architect: 'Studio Kōen Partners',
    year: '2026',
    orientation: 'West-Southwest Arabian Sea',
    image: '/images/prop-ocean-estate.jpg',
    gallery: [
      { label: 'Living Salon', src: '/images/villa-living-interior.jpg' },
      { label: 'Arrival Court', src: '/images/villa-entrance.jpg' },
      { label: 'Sunset Pavilion', src: '/images/signature-pavilion.jpg' },
      { label: 'Stone Colonnade', src: '/images/about-architecture.jpg' },
    ],
    description:
      'Set above the Arabian Sea on a terraced coastal headland, Villa Aurelia unites expansive travertine verandas, shaded timber pavilions, and an 18-meter ocean-facing infinity pool.',
    highlights: [
      'Private jetty transfer · 18 min from Gateway of India',
      '18m saltwater infinity pool with seafront pavilion',
      'Climate-controlled subterranean 6-car garage',
      'Private wellness suite with steam and cold plunge',
    ],
    materials: ['Roman Travertine', 'Burma Teak', 'Volcanic Basalt', 'Brushed Bronze'],
    rooms: [
      { label: 'Double-Height Salon', dimension: '48 × 26 ft' },
      { label: 'Primary Sea Suite', dimension: '1,950 sq ft' },
      { label: 'Wine & Tasting Cellar', dimension: '1,400 bottles' },
      { label: 'Guest Pavilion', dimension: '2 En-suite Suites' },
    ],
  },
  {
    id: 'estora-02',
    slug: 'horizon-triplex-worli',
    name: 'The Horizon Triplex',
    tagline: 'Skyline penthouse terrace crowning Worli Sea Face',
    category: 'Sky Penthouse',
    location: 'Worli Sea Face, South Mumbai',
    region: 'Mumbai Waterfront',
    priceInrCr: 112,
    priceUsdM: 13.4,
    bedrooms: 5,
    bathrooms: 7,
    builtUpSqFt: 11200,
    plotSqFt: 11200,
    status: 'By Invitation',
    architect: 'Atelier Vespera',
    year: '2026',
    orientation: '270° Sea & Bandra-Worli Sealink',
    image: '/images/prop-grand-penthouse.jpg',
    gallery: [
      { label: 'Sky Living Room', src: '/images/prop-skyline-residence.jpg' },
      { label: 'Atrium Salon', src: '/images/villa-living-interior.jpg' },
      { label: 'Private Pavilion', src: '/images/signature-pavilion.jpg' },
      { label: 'Architectural Court', src: '/images/about-architecture.jpg' },
    ],
    description:
      'Occupying the upper three levels of a boutique architectural tower, The Horizon Triplex features private lift access, soaring sunlit salons, and an infinity-edge terrace overlooking Mumbai’s coastal curve.',
    highlights: [
      'Private high-speed elevator vestibule per floor',
      'Triple-glazed acoustic curtain facade',
      'Chef-grade show kitchen and separate service pantry',
      'Dedicated staff quarters & private cellar storage',
    ],
    materials: ['Calacatta Marble', 'Smoked European Oak', 'Brushed Brass', 'Acoustic Glass'],
    rooms: [
      { label: 'Sky Drawing Room', dimension: '54 × 24 ft' },
      { label: 'Private Pool Terrace', dimension: '2,300 sq ft' },
      { label: 'Collector Study', dimension: '680 sq ft' },
      { label: 'Private Spa Suite', dimension: '740 sq ft' },
    ],
  },
  {
    id: 'estora-03',
    slug: 'casa-silencio-assagao',
    name: 'Casa Silencio',
    tagline: 'Limestone & Burma teak courtyard villa with tranquil pool',
    category: 'Heritage Estate',
    location: 'Assagao, North Goa',
    region: 'Goa Heritage Belt',
    priceInrCr: 44,
    priceUsdM: 5.2,
    bedrooms: 5,
    bathrooms: 6,
    builtUpSqFt: 8900,
    plotSqFt: 31500,
    status: 'Available',
    architect: 'Studio Terra & Lime',
    year: '2025',
    orientation: 'South-facing Palm Courtyard',
    image: '/images/prop-azure-villa.jpg',
    gallery: [
      { label: 'Entry Water Court', src: '/images/villa-entrance.jpg' },
      { label: 'Double-Height Salon', src: '/images/villa-living-interior.jpg' },
      { label: 'Twilight Courtyard', src: '/images/prop-royal-duplex.jpg' },
      { label: 'Stone Gallery', src: '/images/about-architecture.jpg' },
    ],
    description:
      'Framed by tropical palms and warm stone facades, Casa Silencio wraps an L-shaped teak-louvered residence around a serene turquoise pool courtyard and landscaped garden.',
    highlights: [
      'Articulated Burma teak louvers & hand-dressed limestone',
      'Central turquoise courtyard pool with sun deck',
      'Detached guest wing & shaded verandah dining',
      'Solar power reserve & rainwater harvesting',
    ],
    materials: ['Dressed Limestone', 'Burma Teak', 'Lime Plaster', 'Travertine Deck'],
    rooms: [
      { label: 'Central Verandah', dimension: '62 × 14 ft' },
      { label: 'Garden Dining Salon', dimension: '920 sq ft' },
      { label: 'Primary Courtyard Suite', dimension: '1,320 sq ft' },
      { label: 'Guest Wing', dimension: '880 sq ft' },
    ],
  },
  {
    id: 'estora-04',
    slug: 'cloudcrest-estate-nilgiris',
    name: 'Cloudcrest Sanctuary',
    tagline: 'Basalt & cedar ridge sanctuary overlooking misty hills',
    category: 'Ridge Sanctuary',
    location: 'Coonoor Ridge, Nilgiris',
    region: 'Western Ghats',
    priceInrCr: 36,
    priceUsdM: 4.3,
    bedrooms: 4,
    bathrooms: 5,
    builtUpSqFt: 7600,
    plotSqFt: 108900,
    status: 'Available',
    architect: 'Sovereign Timber Works',
    year: '2025',
    orientation: 'East Dawn Ridge Exposure',
    image: '/images/prop-hillside-retreat.jpg',
    gallery: [
      { label: 'Dusk Courtyard', src: '/images/prop-royal-duplex.jpg' },
      { label: 'Great Room', src: '/images/villa-living-interior.jpg' },
      { label: 'Arrival Terrace', src: '/images/villa-entrance.jpg' },
      { label: 'Stone Colonnade', src: '/images/about-architecture.jpg' },
    ],
    description:
      'Perched above emerald valley slopes at 1,920 meters, Cloudcrest Sanctuary pairs hand-laid volcanic basalt walls with warm cedar soffits and a cantilevered infinity pool.',
    highlights: [
      '2.5 acres of terraced highland & valley privacy',
      'Cantilevered plunge pool overlooking mountain mist',
      'Wrap-around glass balcony on upper primary level',
      'Private helipad access within 12 minutes',
    ],
    materials: ['Volcanic Basalt', 'Kiln-Dried Cedar', 'Seasoned Hardwood', 'Architectural Glass'],
    rooms: [
      { label: 'Hearth Great Room', dimension: '42 × 24 ft' },
      { label: 'Sun Conservatory', dimension: '780 sq ft' },
      { label: 'Ridge Primary Wing', dimension: '1,400 sq ft' },
      { label: 'Library Loft', dimension: '640 sq ft' },
    ],
  },
  {
    id: 'estora-05',
    slug: 'atelier-meridian-juhu',
    name: 'Atelier Meridian',
    tagline: 'Double-height travertine estate with black reflecting pool',
    category: 'Coastal Villa',
    location: 'Juhu Tara, Mumbai',
    region: 'Mumbai Waterfront',
    priceInrCr: 145,
    priceUsdM: 17.3,
    bedrooms: 7,
    bathrooms: 9,
    builtUpSqFt: 16200,
    plotSqFt: 24000,
    status: 'By Invitation',
    architect: 'Nautilus Architecture',
    year: '2026',
    orientation: 'Private Gated Seafront Lane',
    image: '/images/prop-royal-duplex.jpg',
    gallery: [
      { label: 'Atrium & Stair', src: '/images/villa-living-interior.jpg' },
      { label: 'Waterfront Entry', src: '/images/villa-entrance.jpg' },
      { label: 'Ocean Terrace', src: '/images/prop-ocean-estate.jpg' },
      { label: 'Sunset Pavilion', src: '/images/signature-pavilion.jpg' },
    ],
    description:
      'One of fewer than twelve private estates along Juhu’s quiet coastal enclave, Atelier Meridian combines monumental travertine volumes, cedar soffits, and a serene black-stone reflecting pool.',
    highlights: [
      'Private gated frontage steps from Juhu Beach',
      '14-seat acoustic home cinema & lounge',
      'Double-height glass art gallery atrium',
      '24/7 discrete biometric security perimeter',
    ],
    materials: ['Roman Travertine', 'Laminated Glass', 'Pietra Marble', 'Smoked Teak'],
    rooms: [
      { label: 'Gallery Atrium', dimension: '50 × 28 ft' },
      { label: 'Garden & Pool Lawn', dimension: '6,800 sq ft' },
      { label: 'Screening Room', dimension: '14 Guests' },
      { label: 'Upper Lounge', dimension: '2,600 sq ft' },
    ],
  },
  {
    id: 'estora-06',
    slug: 'solstice-penthouse-bandra',
    name: 'Solstice Sky Manor',
    tagline: 'High-floor twilight skyline apartment in Bandra West',
    category: 'Sky Penthouse',
    location: 'Pali Hill, Bandra West',
    region: 'Mumbai Suburbs',
    priceInrCr: 74,
    priceUsdM: 8.8,
    bedrooms: 4,
    bathrooms: 5,
    builtUpSqFt: 7400,
    plotSqFt: 7400,
    status: 'Available',
    architect: 'Studio Kōen',
    year: '2026',
    orientation: 'West Sea & Skyline Horizon',
    image: '/images/prop-skyline-residence.jpg',
    gallery: [
      { label: 'Seafront Terrace', src: '/images/prop-grand-penthouse.jpg' },
      { label: 'Double-Height Lounge', src: '/images/villa-living-interior.jpg' },
      { label: 'Evening Pavilion', src: '/images/signature-pavilion.jpg' },
      { label: 'Travertine Gallery', src: '/images/about-architecture.jpg' },
    ],
    description:
      'Elevated high above Pali Hill’s canopy, Solstice Sky Manor offers sweeping corner windows, honed travertine floors, bespoke warm lighting, and uninterrupted twilight vistas.',
    highlights: [
      'Wrap-around floor-to-ceiling skyline windows',
      'Bespoke travertine dining salon & wine bar',
      'Automated lighting & zoned climate control',
      '4 private EV-ready underground bays',
    ],
    materials: ['Honed Travertine', 'Charred Ash', 'Brushed Bronze Trim', 'Woven Linen'],
    rooms: [
      { label: 'Living & Dining Salon', dimension: '44 × 22 ft' },
      { label: 'Skyline Balcony', dimension: '1,100 sq ft' },
      { label: 'Primary Sanctuary', dimension: '1,240 sq ft' },
      { label: 'Private Study', dimension: '420 sq ft' },
    ],
  },
];
