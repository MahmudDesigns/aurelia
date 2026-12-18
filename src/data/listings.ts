/**
 * ============================================================
 *  AURELIA ESTATES — SINGLE SOURCE OF EDITABLE CONTENT
 *  Every residence, agent, quote and figure lives here.
 *  Prices are stored in USD (`price`) for filtering/sorting;
 *  `priceLabel` is what the catalogue prints.
 * ============================================================
 */

export type PropertyType =
  | "Waterfront Villa"
  | "Estate"
  | "Penthouse"
  | "Villa"
  | "Chalet";

export type Region = "Europe" | "Middle East" | "Asia" | "Americas" | "Africa";

export type Amenity =
  | "Pool"
  | "Waterfront"
  | "Private Beach"
  | "Wine Cellar"
  | "Cinema"
  | "Helipad"
  | "Spa"
  | "Gym"
  | "Staff Quarters"
  | "Garden"
  | "Smart Home"
  | "Concierge"
  | "Doorman";

export const AMENITIES: Amenity[] = [
  "Pool",
  "Waterfront",
  "Private Beach",
  "Wine Cellar",
  "Cinema",
  "Helipad",
  "Spa",
  "Gym",
  "Staff Quarters",
  "Garden",
  "Smart Home",
  "Concierge",
  "Doorman",
];

export interface GalleryFrame {
  /** object-position crop so one plate reads as several rooms */
  pos: string;
  caption: string;
  image?: string;
}

export interface Listing {
  id: string;
  lot: string;
  ref: string;
  title: string;
  location: string;
  country: string;
  region: Region;
  type: PropertyType;
  price: number;
  priceLabel: string;
  currencyNote?: string;
  beds: number;
  baths: number;
  sqft: number;
  sqm: number;
  built: number;
  tenure: string;
  image: string;
  blurb: string;
  description: string;
  features: string[];
  amenities: Amenity[];
  agentId: string;
  /** position on the Aurelia Atlas, in a 1000 × 500 viewBox */
  map: { x: number; y: number };
  gallery: GalleryFrame[];
}

export const listings: Listing[] = [
  {
    id: "casa-lumare",
    lot: "Lot 01",
    ref: "AE-0417",
    title: "Casa Lumare",
    location: "Porto Cervo, Sardinia",
    country: "Italy",
    region: "Europe",
    type: "Waterfront Villa",
    price: 13_900_000,
    priceLabel: "$13,900,000",
    beds: 6,
    baths: 7,
    sqft: 8830,
    sqm: 820,
    built: 2019,
    tenure: "Freehold",
    image: "/images/lot-01.jpg",
    blurb:
      "A cantilevered stone villa above the Costa Smeralda with 46 metres of private shoreline.",
    description:
      "Set on a granite headland ten minutes from the marina, Casa Lumare was built as three stacked terraces of local stone so that every principal room faces west over the water. The 18-metre infinity pool appears to spill straight into the Strait of Bonifacio; below it, a private stair descends to a sheltered swimming cove. Interiors are lime plaster, brushed oak and Calacatta Viola, and the household runs from a self-contained staff wing off the service courtyard.",
    features: [
      "46 m private shoreline with swimming cove",
      "18 m infinity pool, heated year-round",
      "Rooftop helipad pad",
      "Two-bedroom staff wing",
      "Six-car covered parking",
      "Full smart-home and security envelope",
    ],
    amenities: [
      "Pool",
      "Waterfront",
      "Helipad",
      "Spa",
      "Gym",
      "Staff Quarters",
      "Smart Home",
      "Garden",
    ],
    agentId: "elena",
    map: { x: 548, y: 148 },
    gallery: [
      { image: "/images/lot-01-a.jpg", pos: "50% 55%", caption: "West terrace & 18 m pool deck" },
      { image: "/images/lot-01-b.jpg", pos: "22% 40%", caption: "Principal living, lime plaster walls" },
      { image: "/images/lot-01-c.jpg", pos: "78% 45%", caption: "Upper guest pavilion" },
      { image: "/images/lot-01-d.jpg", pos: "50% 88%", caption: "Descent to the swimming cove" },
    ],
  },
  {
    id: "saint-cassien",
    lot: "Lot 02",
    ref: "AE-0092",
    title: "Villa Saint-Cassien",
    location: "Saint-Jean-Cap-Ferrat",
    country: "France",
    region: "Europe",
    type: "Estate",
    price: 27_500_000,
    priceLabel: "$27,500,000",
    beds: 8,
    baths: 9,
    sqft: 12_270,
    sqm: 1140,
    built: 1904,
    tenure: "Freehold",
    image: "/images/lot-02.jpg",
    blurb:
      "A Belle Époque waterfront estate on 1.4 hectares of terraced pine, with its own stone jetty.",
    description:
      "Commissioned by a Genoese shipping family and restored over four years to its original proportions, Saint-Cassien is the largest privately held parcel on the peninsula's eastern shore. The house reads in three movements: a colonnaded sea terrace, a piano nobile of six reception rooms, and a garden level that opens onto lawns running down to a stone jetty and two moorings. Cypress allées, a citrus house and a 20-metre pool sit within the walls.",
    features: [
      "1.4 hectares of terraced parkland",
      "Private stone jetty with two moorings",
      "Original 1904 piano nobile, restored 2021",
      "Guest palazzina with four suites",
      "20 m pool and citrus house",
      "Staff cottage and garaging for six",
    ],
    amenities: [
      "Waterfront",
      "Private Beach",
      "Pool",
      "Wine Cellar",
      "Cinema",
      "Staff Quarters",
      "Garden",
      "Concierge",
      "Gym",
    ],
    agentId: "elena",
    map: { x: 512, y: 138 },
    gallery: [
      { image: "/images/lot-02-a.jpg", pos: "50% 50%", caption: "Sea elevation at golden hour" },
      { image: "/images/lot-02-b.jpg", pos: "30% 62%", caption: "Colonnaded terrace" },
      { image: "/images/lot-02-c.jpg", pos: "72% 38%", caption: "West wing & citrus house" },
      { image: "/images/lot-02-d.jpg", pos: "50% 90%", caption: "Jetty and moorings" },
    ],
  },
  {
    id: "belgrave-penthouse",
    lot: "Lot 03",
    ref: "AE-0733",
    title: "The Belgrave Penthouse",
    location: "Knightsbridge, London",
    country: "United Kingdom",
    region: "Europe",
    type: "Penthouse",
    price: 11_400_000,
    priceLabel: "$11,400,000",
    beds: 4,
    baths: 4,
    sqft: 4410,
    sqm: 410,
    built: 2016,
    tenure: "Share of freehold",
    image: "/images/lot-03.jpg",
    blurb:
      "A lateral penthouse over two floors with a 300 m² terrace facing the private garden square.",
    description:
      "Occupying the top two floors of a restored stucco mansion block, the Belgrave is arranged laterally — a 14-metre reception running the full width of the plan, with sliding bronze-framed glass onto a terrace planted with boxwood and multi-stem birch. The building offers a manned entrance, a residents' gym and lift access directly into the hall. Two secure parking spaces and a full-time porter are included in the sale.",
    features: [
      "300 m² wraparound terrace, south and west facing",
      "14 m principal reception with sliding bronze glazing",
      "Direct lift access into the private hall",
      "Two secure underground parking spaces",
      "Full-time porter and residents' gym",
      "Underfloor heating throughout",
    ],
    amenities: ["Doorman", "Gym", "Smart Home", "Concierge", "Garden", "Wine Cellar"],
    agentId: "thomas",
    map: { x: 472, y: 96 },
    gallery: [
      { image: "/images/lot-03-a.jpg", pos: "50% 45%", caption: "Terrace at dusk, facing the square" },
      { image: "/images/lot-03-b.jpg", pos: "25% 55%", caption: "Principal reception, 14 m lateral" },
      { image: "/images/lot-03-c.jpg", pos: "75% 50%", caption: "Bronze-framed glazing detail" },
      { image: "/images/lot-03-d.jpg", pos: "50% 85%", caption: "Planting on the upper deck" },
    ],
  },
  {
    id: "marsa-house",
    lot: "Lot 04",
    ref: "AE-0588",
    title: "Marsa House",
    location: "Palm Jumeirah, Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    type: "Waterfront Villa",
    price: 18_600_000,
    priceLabel: "$18,600,000",
    beds: 6,
    baths: 7,
    sqft: 9600,
    sqm: 892,
    built: 2022,
    tenure: "Freehold",
    image: "/images/lot-04.jpg",
    blurb:
      "A shallow-water beachfront residence on the frond's quiet tip, with a 25 m lap pool.",
    description:
      "Marsa House sits at the closed end of the frond, where the beach widens and there is no through traffic. The plan is a single deep bar under a nine-metre cantilever: living, dining and kitchen open the full width to the pool terrace, while six bedrooms are held back on the shaded side. Sand-toned travertine runs inside and out so the threshold disappears, and every service plant is concealed in a basement plant room.",
    features: [
      "70 m of private beachfront",
      "25 m lap pool with shallow shelf",
      "Nine-metre cantilevered shade structure",
      "Basement media room and wine wall",
      "Staff quarters for three",
      "Concierge and beach club membership",
    ],
    amenities: [
      "Pool",
      "Waterfront",
      "Private Beach",
      "Spa",
      "Gym",
      "Cinema",
      "Smart Home",
      "Staff Quarters",
      "Concierge",
      "Helipad",
    ],
    agentId: "aisha",
    map: { x: 632, y: 178 },
    gallery: [
      { image: "/images/lot-04-a.jpg", pos: "50% 55%", caption: "Pool terrace and cantilever" },
      { image: "/images/lot-04-b.jpg", pos: "20% 45%", caption: "Shaded side elevation" },
      { image: "/images/lot-04-c.jpg", pos: "80% 40%", caption: "Palm allée to the beach gate" },
      { image: "/images/lot-04-d.jpg", pos: "50% 92%", caption: "Shallow shelf at the water line" },
    ],
  },
  {
    id: "villa-serenita",
    lot: "Lot 05",
    ref: "AE-0210",
    title: "Villa Serenità",
    location: "Bellagio, Lake Como",
    country: "Italy",
    region: "Europe",
    type: "Estate",
    price: 21_200_000,
    priceLabel: "$21,200,000",
    beds: 7,
    baths: 8,
    sqft: 10_500,
    sqm: 975,
    built: 1887,
    tenure: "Freehold",
    image: "/images/lot-05.jpg",
    blurb:
      "A 19th-century lakeside villa with a boathouse, guest palazzina and 60 metres of water frontage.",
    description:
      "Serenità occupies the quieter eastern shore, where the mountains come close to the water. The main house keeps its 1887 bones — frescoed stair, encaustic floors, a ballroom that now serves as the library — while a 2018 restoration quietly added underfloor heating, a glass-walled kitchen and a lift. Below, a stone boathouse with a hydraulic platform sits behind two private moorings; above, six hectares of terraced garden rise to a gazebo with the whole bay in view.",
    features: [
      "60 m of water frontage with two moorings",
      "Historic boathouse with hydraulic lift",
      "Six hectares of terraced garden",
      "Restored ballroom, now the library",
      "Four-bedroom guest palazzina",
      "Gazebo overlook with 180° bay views",
    ],
    amenities: [
      "Waterfront",
      "Pool",
      "Garden",
      "Wine Cellar",
      "Cinema",
      "Staff Quarters",
      "Spa",
      "Concierge",
    ],
    agentId: "elena",
    map: { x: 532, y: 116 },
    gallery: [
      { image: "/images/lot-05-a.jpg", pos: "50% 50%", caption: "Lake elevation from the jetty" },
      { image: "/images/lot-05-b.jpg", pos: "28% 45%", caption: "Loggia and piano nobile" },
      { image: "/images/lot-05-c.jpg", pos: "74% 58%", caption: "Boathouse arch" },
      { image: "/images/lot-05-d.jpg", pos: "50% 88%", caption: "Terraced garden stair" },
    ],
  },
  {
    id: "casa-tramuntana",
    lot: "Lot 06",
    ref: "AE-0641",
    title: "Casa Tramuntana",
    location: "Es Vedrà, Ibiza",
    country: "Spain",
    region: "Europe",
    type: "Villa",
    price: 9_800_000,
    priceLabel: "$9,800,000",
    beds: 5,
    baths: 6,
    sqft: 6100,
    sqm: 567,
    built: 2020,
    tenure: "Freehold",
    image: "/images/lot-06.jpg",
    blurb:
      "A chalk-white cliff house facing the Es Vedrà reserve, built around two shaded courtyards.",
    description:
      "Tramuntana is arranged around two courtyards — one for arrival and shade, one for water — so that the house is cross-ventilated in July and never needs blinds. Walls are hand-troweled lime over insulated block; openings are deep-set to keep the sun out until five in the evening. The cliff edge carries a 12-metre pool and an outdoor kitchen, and the reserve beyond is protected: nothing will be built in front of it.",
    features: [
      "Uninterrupted view of the Es Vedrà reserve",
      "Two courtyards for cross-ventilation",
      "12 m cliff-edge pool",
      "Outdoor kitchen and shaded dining",
      "Solar array and rainwater recovery",
      "Gated arrival with staff studio",
    ],
    amenities: [
      "Pool",
      "Waterfront",
      "Garden",
      "Smart Home",
      "Spa",
      "Gym",
      "Staff Quarters",
      "Wine Cellar",
    ],
    agentId: "julian",
    map: { x: 492, y: 155 },
    gallery: [
      { image: "/images/lot-06-a.jpg", pos: "50% 50%", caption: "Cliff edge and pool at sunset" },
      { image: "/images/lot-06-b.jpg", pos: "24% 48%", caption: "Arrival courtyard" },
      { image: "/images/lot-06-c.jpg", pos: "76% 42%", caption: "West elevation, deep-set openings" },
      { image: "/images/lot-06-d.jpg", pos: "50% 90%", caption: "Path to the reserve" },
    ],
  },
  {
    id: "larkspur-ridge",
    lot: "Lot 07",
    ref: "AE-0355",
    title: "Larkspur Ridge",
    location: "Aspen, Colorado",
    country: "United States",
    region: "Americas",
    type: "Chalet",
    price: 16_300_000,
    priceLabel: "$16,300,000",
    beds: 6,
    baths: 7,
    sqft: 7900,
    sqm: 734,
    built: 2017,
    tenure: "Freehold",
    image: "/images/lot-07.jpg",
    blurb:
      "A ski-in larch-and-stone chalet on 2.5 acres, twelve minutes from Ajax Basin.",
    description:
      "Built from reclaimed larch and locally quarried granite, Larkspur Ridge sits on a south-facing bench with views down the valley and direct access to the maintenance-groomed trail. Inside, a five-metre stone hearth anchors the great room; the lower level holds a ski room with heated boot racks, a wine wall cut into the rock, and a spa with cold plunge. Twelve minutes to Ajax, forty to the private aviation terminal.",
    features: [
      "Ski-in access to a groomed trail",
      "Five-metre stone hearth",
      "Ski room with heated boot racks",
      "Spa with sauna and cold plunge",
      "Two and a half acres, south-facing",
      "Heated driveway and three-car garage",
    ],
    amenities: ["Pool", "Spa", "Gym", "Cinema", "Wine Cellar", "Smart Home", "Staff Quarters"],
    agentId: "julian",
    map: { x: 205, y: 150 },
    gallery: [
      { image: "/images/lot-07-a.jpg", pos: "50% 50%", caption: "Approach at blue hour" },
      { image: "/images/lot-07-b.jpg", pos: "26% 46%", caption: "Great room and stone hearth" },
      { image: "/images/lot-07-c.jpg", pos: "74% 44%", caption: "Snow terrace" },
      { image: "/images/lot-07-d.jpg", pos: "50% 88%", caption: "Larch colonnade" },
    ],
  },
  {
    id: "canopy-orchard",
    lot: "Lot 08",
    ref: "AE-0806",
    title: "Canopy @ Orchard",
    location: "Orchard Road, Singapore",
    country: "Singapore",
    region: "Asia",
    type: "Penthouse",
    price: 15_100_000,
    priceLabel: "$15,100,000",
    beds: 5,
    baths: 5,
    sqft: 5700,
    sqm: 530,
    built: 2021,
    tenure: "99-year leasehold",
    image: "/images/lot-08.jpg",
    blurb:
      "A double-storey sky garden penthouse with a private lap pool thirty-six floors above the city.",
    description:
      "The upper half of the tower's crown, reached by a private lift opening onto a planted deck. A double-height living volume faces east over the botanic canopy; five bedrooms are arranged behind, each with its own balcony. The 14-metre lap pool sits on the private roof, screened by frangipani and travertine screens, and the development provides 24-hour concierge, a 50-metre residents' pool and three basement parking bays.",
    features: [
      "Private lift with planted arrival deck",
      "Double-height living volume, 7.2 m",
      "14 m private roof lap pool",
      "Five en-suite bedrooms, each with balcony",
      "24-hour concierge and security",
      "Three allocated basement parking bays",
    ],
    amenities: ["Pool", "Gym", "Spa", "Concierge", "Doorman", "Smart Home", "Garden"],
    agentId: "aisha",
    map: { x: 762, y: 250 },
    gallery: [
      { image: "/images/lot-08-a.jpg", pos: "50% 48%", caption: "Roof lap pool at golden hour" },
      { image: "/images/lot-08-b.jpg", pos: "22% 52%", caption: "Planted arrival deck" },
      { image: "/images/lot-08-c.jpg", pos: "78% 44%", caption: "Eastern outlook over the canopy" },
      { image: "/images/lot-08-d.jpg", pos: "50% 90%", caption: "Travertine screen detail" },
    ],
  },
  {
    id: "dar-nour",
    lot: "Lot 09",
    ref: "AE-0129",
    title: "Dar Nour",
    location: "Palmeraie, Marrakech",
    country: "Morocco",
    region: "Africa",
    type: "Estate",
    price: 6_700_000,
    priceLabel: "$6,700,000",
    currencyNote: "Furnished household included",
    beds: 7,
    baths: 7,
    sqft: 8100,
    sqm: 752,
    built: 2015,
    tenure: "Freehold",
    image: "/images/lot-09.jpg",
    blurb:
      "A walled palm-grove estate of rammed earth, with a 30 m pool and a full-time household.",
    description:
      "Four hectares inside a single rammed-earth wall, twenty minutes from the medina. The estate is read as a sequence of courts: an entry court of olive trees, a water court that cools the guest wing, and the long pool court that runs east–west to catch the last light. Seven bedrooms are split between the main dar and two poolside suites; a full-time household of six is in place and transfers with the property by agreement.",
    features: [
      "Four hectares inside rammed-earth walls",
      "30 m pool court, east–west axis",
      "Main dar plus two poolside suites",
      "Full-time household of six available",
      "Olive grove and kitchen garden",
      "Forty minutes from Marrakech airport",
    ],
    amenities: ["Pool", "Garden", "Spa", "Staff Quarters", "Cinema", "Concierge", "Gym"],
    agentId: "thomas",
    map: { x: 478, y: 192 },
    gallery: [
      { image: "/images/lot-09-a.jpg", pos: "50% 50%", caption: "The water court" },
      { image: "/images/lot-09-b.jpg", pos: "25% 45%", caption: "Entry court, olive allée" },
      { image: "/images/lot-09-c.jpg", pos: "75% 50%", caption: "East arcade at last light" },
      { image: "/images/lot-09-d.jpg", pos: "50% 88%", caption: "Pool court, 30 m" },
    ],
  },
];

/* ---------------- Agents ---------------- */
export interface Agent {
  id: string;
  name: string;
  role: string;
  base: string;
  languages: string;
  deals: string;
  bio: string;
  initials: string;
  email: string;
}

export const agents: Agent[] = [
  {
    id: "elena",
    name: "Elena Marchetti",
    role: "Principal · Mediterranean",
    base: "Monaco",
    languages: "IT · FR · EN · ES",
    deals: "$1.4B lifetime",
    bio: "Twenty-two years across the Ligurian and Tyrrhenian coasts; represents three family estates that have not changed hands since the 1960s.",
    initials: "EM",
    email: "elena@aurelia-estates.com",
  },
  {
    id: "julian",
    name: "Julian Reyes",
    role: "Director · Americas",
    base: "New York",
    languages: "EN · ES · PT",
    deals: "$980M lifetime",
    bio: "Formerly a real-asset analyst in London. Handles alpine and coastal acquisitions for family offices taking position in the Americas.",
    initials: "JR",
    email: "julian@aurelia-estates.com",
  },
  {
    id: "aisha",
    name: "Aisha Al-Rashid",
    role: "Director · Middle East & Asia",
    base: "Dubai",
    languages: "AR · EN · FR",
    deals: "$1.1B lifetime",
    bio: "Advises on freehold waterfront across the Gulf and South-East Asia, with a standing brief from six sovereign-linked buyers.",
    initials: "AR",
    email: "aisha@aurelia-estates.com",
  },
  {
    id: "thomas",
    name: "Thomas Bergmann",
    role: "Partner · Northern Europe",
    base: "Zürich",
    languages: "DE · FR · EN",
    deals: "$760M lifetime",
    bio: "Handles prime central London and the Swiss-Austrian corridor. Known for closing share-of-freehold deals other desks will not touch.",
    initials: "TB",
    email: "thomas@aurelia-estates.com",
  },
];

/* ---------------- Press ---------------- */
export const press = [
  "Architectural Digest",
  "Robb Report",
  "Financial Times · How To Spend It",
  "Monocle",
  "Condé Nast Traveller",
  "Vogue Living",
  "The Wall Street Journal",
  "Elle Decor",
  "Departures",
];

/* ---------------- Testimonials ---------------- */
export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "We were shown four houses over two days and bought the second. Nobody had photographed it, nobody had listed it — that was entirely the point.",
    name: "H. van der Meer",
    detail: "Acquired Villa Serenità · Amsterdam",
  },
  {
    quote:
      "The dossier arrived before the viewing: survey, title history, the neighbour's planning consent. I have bought forty properties and never seen anything like it.",
    name: "Dr. R. Okonkwo",
    detail: "Acquired Marsa House · Lagos",
  },
  {
    quote:
      "They talked us out of the more expensive house. That is the last time I take a recommendation from anyone without reading the small print.",
    name: "M. Castellane",
    detail: "Acquired Casa Tramuntana · Geneva",
  },
  {
    quote:
      "Discretion is easy to promise. Aurelia actually did it — no signboards, no viewings while we were in residence, a completion that took nine days.",
    name: "The Lindqvist Family",
    detail: "Acquired Villa Saint-Cassien · Stockholm",
  },
  {
    quote:
      "Our brief was impossible: water frontage, a jetty, and a school run under twenty minutes. They produced three. We took two.",
    name: "S. & A. Haddad",
    detail: "Acquired Casa Lumare · Dubai",
  },
];

/* ---------------- Neighborhood guide ---------------- */
export interface GuideItem {
  name: string;
  detail: string;
  dist: string;
}
export interface GuideTab {
  id: string;
  label: string;
  intro: string;
  items: GuideItem[];
}

export const neighborhoodGuide: GuideTab[] = [
  {
    id: "lifestyle",
    label: "Lifestyle",
    intro:
      "The peninsula keeps an unhurried rhythm: mornings at the sailing club, long lunches under the pines, and a harbour that empties entirely by October. Nothing here is louder than it needs to be.",
    items: [
      { name: "Yacht Club de Monaco", detail: "Winter berthing and race programme", dist: "6 min" },
      { name: "Les Cinq Domaines beach", detail: "Three private coves, members only", dist: "9 min" },
      { name: "Marché de la Condamine", detail: "Daily market, Thursdays until 13:00", dist: "11 min" },
      { name: "Thermes Marins spa", detail: "Sea-water circuit and clinic", dist: "12 min" },
      { name: "Villa Eppen casino & gardens", detail: "Summer pavilion concerts", dist: "14 min" },
    ],
  },
  {
    id: "schools",
    label: "Schools",
    intro:
      "Families we represent tend to triangulate between the French lycée, the international school on the Italian side, and a small private primary in the old town. All three run door-to-door coaches.",
    items: [
      { name: "Lycée de Monaco", detail: "French curriculum, nursery to lycée", dist: "8 min" },
      { name: "International School of Monaco", detail: "IB PYP through DP", dist: "10 min" },
      { name: "ASMI Ventimiglia", detail: "Bilingual primary, 14 pupils a class", dist: "18 min" },
      { name: "Institut Le Rosey (senior)", detail: "Weekly boarding, term shuttle", dist: "55 min" },
      { name: "Marbella International", detail: "Full IB, coach from Menton station", dist: "48 min" },
    ],
  },
  {
    id: "dining",
    label: "Dining",
    intro:
      "Twenty-eight restaurants within fifteen minutes, of which four take reservations more than a fortnight out. The kitchen we send people to most often is nine seats and does not have a phone number.",
    items: [
      { name: "Le Vague", detail: "Seafood, terrace over the port · €€€€", dist: "5 min" },
      { name: "Casa Miara", detail: "Nine seats, no menu, booking by referral", dist: "7 min" },
      { name: "Rive Sud", detail: "Provençal, cellar of 1,400 labels", dist: "9 min" },
      { name: "Osteria del Molo", detail: "Ligurian, closed Mondays", dist: "11 min" },
      { name: "La Palme d'Or", detail: "Two stars, terrace service May–Oct", dist: "12 min" },
    ],
  },
  {
    id: "transport",
    label: "Transport",
    intro:
      "Arrival is rarely the problem. Private aviation, a mainline station inside ten minutes and a heliport on the water mean most owners are door-to-door in under three hours from northern Europe.",
    items: [
      { name: "Nice Côte d'Azur (NCE)", detail: "FBO terminal, 24h handling", dist: "22 min" },
      { name: "Monaco Heliport", detail: "Scheduled flights to Nice, 7 min", dist: "9 min" },
      { name: "Gare de Monaco-Monte-Carlo", detail: "TGV to Paris, three hours", dist: "10 min" },
      { name: "Ventimiglia station", detail: "Italian rail, hourly to Genoa", dist: "20 min" },
      { name: "A8 autoroute", detail: "Junction 5, direct to the border", dist: "4 min" },
    ],
  },
];

/* ---------------- FAQ ---------------- */
export const faqs = [
  {
    q: "How are off-market residences actually found?",
    a: "Roughly six in ten of the homes we sell were never advertised. They come from twenty-two years of owners calling before they have decided to sell, from notaries, and from the simple fact that we do not publish an address until a buyer is qualified. If a house appears on this plate, the owner has already agreed to be seen.",
  },
  {
    q: "What does a private viewing involve?",
    a: "We arrange a full day rather than an hour: the house at two different times of light, the neighbouring plots, the school run, and a standing lunch with the local notary or estate manager. Flights and accommodation are arranged at our cost for qualified buyers travelling more than three hours.",
  },
  {
    q: "Do you represent buyers as well as sellers?",
    a: "Yes, and we prefer it. On a buy-side mandate we are paid a flat advisory fee by the purchaser, which means no incentive to steer you toward a house we happen to hold. We will tell you plainly when a property is mispriced, including one of our own.",
  },
  {
    q: "Can you advise on the numbers before I commit?",
    a: "Every dossier includes a five-year hold model: acquisition costs by jurisdiction, realistic running costs, comparable achieved prices and a sensitivity table at three interest rates. Our in-house analyst will run it again on your own financing terms, usually within a working day.",
  },
  {
    q: "Which jurisdictions do you cover?",
    a: "Italy, France, Monaco, Spain, the United Kingdom, Switzerland, the United Arab Emirates, Singapore, the United States and Morocco. Where we lack a licence — currently Norway and Singapore land titles — we act alongside a local counsel named in your engagement letter.",
  },
  {
    q: "How is my enquiry kept private?",
    a: "No address is released without a signed non-disclosure agreement and proof of funds. We do not use your name in any marketing, we do not share your record with partners without written consent, and our data is held in the EU with a seven-year retention limit.",
  },
];
