export interface DestinationEnclave {
  id: string;
  name: string;
  subtitle: string;
  travelTime: string;
  climate: string;
  inventoryCount: string;
  priceRange: string;
  summary: string;
  highlights: string[];
}

export interface ClientQuote {
  id: string;
  quote: string;
  author: string;
  role: string;
  residence: string;
}

export const DESTINATIONS: DestinationEnclave[] = [
  {
    id: 'alibaug',
    name: 'Mandwa & Alibaug Coast',
    subtitle: 'Private Seafront Cliffs & Acreage',
    travelTime: '18 min speed-craft from Colaba',
    climate: 'Oceanic breeze · 24–31°C year-round',
    inventoryCount: '4 Off-Market Estates',
    priceRange: '₹48 Cr – ₹110 Cr',
    summary:
      'Low-density headland estates overlooking the Mumbai skyline across the bay, offering helipad accessibility, private jetty arrivals, and multi-acre coastal seclusion.',
    highlights: ['Private coastal coves', 'Direct speedboat berths', 'Generational estate zoning'],
  },
  {
    id: 'worli',
    name: 'Worli Sea Face & South Mumbai',
    subtitle: 'Architectural Sky Residences',
    travelTime: '12 min to BKC via Coastal Road',
    climate: 'Promenade seafront exposure',
    inventoryCount: '3 Penthouse Releases',
    priceRange: '₹72 Cr – ₹145 Cr',
    summary:
      'Rare full-floor and triplex sanctuaries crowning boutique towers along Mumbai’s marquee promenade, engineered with museum-grade acoustic glazing.',
    highlights: ['270° Arabian Sea vistas', 'Private lift lobbies', 'Concierge sky-pool amenities'],
  },
  {
    id: 'goa',
    name: 'Assagao & Moira, North Goa',
    subtitle: 'Restored Courtyard & Modernist Villas',
    travelTime: '35 min from Mopa International Airport',
    climate: 'Canopy-shaded tropical courtyard',
    inventoryCount: '5 Curated Villas',
    priceRange: '₹28 Cr – ₹62 Cr',
    summary:
      'Quiet heritage lanes shielded by banyan canopies, uniting restored Indo-Portuguese masonry with serene garden courtyards and private pools.',
    highlights: ['Century-old orchard plots', 'Independent guest cottages', 'Turnkey estate stewardship'],
  },
  {
    id: 'nilgiris',
    name: 'Coonoor & Kotagiri Ridges',
    subtitle: 'High-Altitude Sanctuary Estates',
    travelTime: '55 min from Coimbatore Private FBO',
    climate: 'Crisp mountain mist · 14–22°C',
    inventoryCount: '2 Ridge Estates',
    priceRange: '₹32 Cr – ₹55 Cr',
    summary:
      'Elevated timber-and-granite retreats surrounded by certified organic tea hills, natural springs, and unbroken dawn ridge panoramas.',
    highlights: ['Multi-acre privacy buffers', 'Granite hearth architecture', 'Four-season mountain sanctuary'],
  },
];

export const CLIENT_QUOTES: ClientQuote[] = [
  {
    id: 'q1',
    quote:
      'Estora understood that we were not shopping for square footage—we were searching for morning light off the water and complete acoustic stillness.',
    author: 'Raghav & Meera S.',
    role: 'Private Art Collectors',
    residence: 'Mandwa Ridge Villa Acquisition',
  },
  {
    id: 'q2',
    quote:
      'Reviewing natural light orientation, floorplan proportions, and private twilight previews before stepping onto the Worli promenade compressed months of searching into one afternoon.',
    author: 'Vikramaditya K.',
    role: 'Managing Partner, Family Office',
    residence: 'Horizon Triplex Mandate',
  },
  {
    id: 'q3',
    quote:
      'Rarely does an advisory speak the language of natural stone, structural proportion, and landscape ecology with genuine architectural rigor.',
    author: 'Elena D’Souza',
    role: 'Principal Architect, Studio Collaborator',
    residence: 'Assagao Heritage Commission',
  },
];
