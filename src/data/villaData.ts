export const CONTACT_INFO = {
  brandName: 'The Misty Villas',
  parentBrand: 'Delight Stays',
  tagline: 'Stay luxurious villas & resorts',
  phoneDisplay: '96890 45216',
  phoneRaw: '9689045216',
  telHref: 'tel:+919689045216',
  whatsappBase: 'https://wa.me/919689045216',
  mapsHref: 'https://maps.app.goo.gl/gA5yXopfAfaDp64q6?g_st=ic',
  logoSrc: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_19.51.30_e4b5d953.jpeg',
  heroPosterSrc: '/assets/aistudio/IMG_9450_452f1fa6.WEBP',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello Delight Stays, I would like to inquire about booking The Misty Villas.';
  return `${CONTACT_INFO.whatsappBase}?text=${encodeURIComponent(customMessage || defaultMsg)}`;
}

export interface VillaConfiguration {
  id: '3bhk' | '5bhk' | '6bhk';
  title: string;
  bedrooms: string;
  livingRooms: string;
  summary: string;
  idealFor: string;
  image: string;
  secondaryImage: string;
  highlights: string[];
}

export const VILLA_CONFIGURATIONS: VillaConfiguration[] = [
  {
    id: '3bhk',
    title: '3 Bedroom Private Villa',
    bedrooms: '3 Luxurious AC Bedrooms',
    livingRooms: '1 Spacious Living Room',
    summary:
      'Tailored for intimate family retreats and close-knit weekend getaways with full private pool access, attached marble baths, and indoor games.',
    idealFor: 'Intimate family getaways & small groups',
    image: '/assets/aistudio/IMG_9444_9e0e69a0.PNG',
    secondaryImage: '/assets/aistudio/IMG_9441_07063336.PNG',
    highlights: [
      '3 Air-conditioned king suites with attached bathrooms',
      '1 Expansive living lounge opening toward greenery',
      'Full private access to swimming pool & poolside gazebo',
      'Smart TV, music speakers, Wi-Fi & 24/7 caretaker',
    ],
  },
  {
    id: '5bhk',
    title: '5 Bedroom Signature Villa',
    bedrooms: '5 Luxurious AC Bedrooms',
    livingRooms: '1 to 2 Spacious Living Rooms',
    summary:
      'Designed for milestone celebrations and multi-family stays, combining private balconies with wicker swing seating, open terrace views, and an indoor game arena.',
    idealFor: 'Multi-family holidays & celebrations',
    image: '/assets/aistudio/IMG_9440_23c2d7a8.PNG',
    secondaryImage: '/assets/aistudio/IMG_9435_bb3cf7ea.PNG',
    highlights: [
      '5 Air-conditioned bedrooms with plush upholstered headboards',
      'Balcony lounges with wicker chairs & hanging swing',
      'Dedicated indoor game zone with table tennis & carrom',
      'Illuminated evening pool deck, gazebo & generator backup',
    ],
  },
  {
    id: '6bhk',
    title: '6 Bedroom Grand Estate',
    bedrooms: '6 Luxurious AC Bedrooms',
    livingRooms: '2 Spacious Living Rooms',
    summary:
      'Complete estate buyout offering maximum privacy, dual living halls for entertaining, panoramic open rooftop terrace, and seamless round-the-clock hospitality.',
    idealFor: 'Large reunions, offsites & grand retreats',
    image: '/assets/aistudio/IMG_9436_cb86cbdc.PNG',
    secondaryImage: '/assets/aistudio/IMG_9446_4b570333.PNG',
    highlights: [
      'All 6 AC bedrooms with window daybeds & ensuite marble baths',
      '2 Spacious living rooms for dining, music & group lounging',
      'Full open rooftop terrace overlooking hills & tree canopies',
      'Table tennis, chess, carrom, cards, board games & 24/7 caretaker',
    ],
  },
];

export interface AmenityCategory {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  items: string[];
}

export const AMENITY_CATEGORIES: AmenityCategory[] = [
  {
    number: '01.',
    title: 'Suites & Living Halls',
    description:
      'Thoughtfully proportioned AC bedrooms with warm cove lighting, upholstered headboards, attached marble bathrooms, and dual lounge areas.',
    image: '/assets/aistudio/IMG_9443_2a44da57.PNG',
    imageAlt: 'Air-conditioned bedroom suite with window daybed at The Misty Villas',
    items: [
      '3, 5 and 6 Luxurious Bedrooms',
      '1 and 2 Spacious Living Rooms',
      'AC Bedrooms',
      'Attached Bathrooms',
    ],
  },
  {
    number: '02.',
    title: 'Poolside & Scenic Views',
    description:
      'Spend golden afternoons on the open terrace overlooking green hills, then unwind by the illuminated private swimming pool and covered gazebo.',
    image: '/assets/aistudio/IMG_9442_7b32c78a.PNG',
    imageAlt: 'Private swimming pool and illuminated poolside gazebo at night',
    items: [
      'Private Swimming Pool',
      'Poolside Gazebo',
      'Open Terrace with Scenic Views',
      'Private Balcony Seating',
    ],
  },
  {
    number: '03.',
    title: 'Indoor Game Zone & Media',
    description:
      'Keep every generation entertained rain or shine with a dedicated recreation hall, smart entertainment, and high-speed connectivity.',
    image: '/assets/aistudio/IMG_9449_11f5c418.PNG',
    imageAlt: 'Indoor game zone featuring table tennis, foosball, and carrom',
    items: [
      'Indoor Game Zone',
      'Table Tennis',
      'Chess & Carrom',
      'Playing Cards & Board Games',
      'Smart TV',
      'Music System & Speakers',
      'Free Wi-Fi',
    ],
  },
  {
    number: '04.',
    title: 'Hospitality & Reliability',
    description:
      'Enjoy a stress-free stay backed by attentive on-site assistance and uninterrupted power throughout your gathering.',
    image: '/assets/aistudio/IMG_9432_ac4b0b3b.PNG',
    imageAlt: 'The Misty Villas entrance gate and Delight Stays signboard',
    items: [
      '24/7 Caretaker',
      'Generator Backup',
      'Gated Private Entrance',
      'Direct Caretaker & Host Support',
    ],
  },
];

export const ALL_SIXTEEN_AMENITIES: string[] = [
  '3, 5 and 6 Luxurious Bedrooms',
  '1 and 2 Spacious Living Rooms',
  'Private Swimming Pool',
  'Open Terrace with Scenic Views',
  'AC Bedrooms',
  'Attached Bathrooms',
  'Smart TV',
  'Music System & Speakers',
  'Free Wi-Fi',
  'Indoor Game Zone',
  'Table Tennis',
  'Chess & Carrom',
  'Playing Cards & Board Games',
  'Poolside Gazebo',
  '24/7 Caretaker',
  'Generator Backup',
];

export type GalleryCategory =
  | 'all'
  | 'exterior-pool'
  | 'bedrooms-living'
  | 'terrace-views'
  | 'games-baths';

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'all'>;
  aspect: 'portrait' | 'landscape';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'facade-branded',
    src: '/assets/aistudio/IMG_9450_452f1fa6.WEBP',
    title: 'The Misty Villas by Delight Stays',
    subtitle: 'Signature front elevation framed by manicured palms',
    category: 'exterior-pool',
    aspect: 'portrait',
  },
  {
    id: 'facade-clean',
    src: '/assets/aistudio/IMG_9431_be4140fd.PNG',
    title: 'Architectural Villa Facade',
    subtitle: 'Private gated driveway & warm terracotta cladding',
    category: 'exterior-pool',
    aspect: 'landscape',
  },
  {
    id: 'pool-blue',
    src: '/assets/aistudio/IMG_9435_bb3cf7ea.PNG',
    title: 'Illuminated Private Swimming Pool',
    subtitle: 'Evening underwater lighting and lounge deck',
    category: 'exterior-pool',
    aspect: 'portrait',
  },
  {
    id: 'pool-gazebo',
    src: '/assets/aistudio/IMG_9442_7b32c78a.PNG',
    title: 'Poolside Gazebo & Reflections',
    subtitle: 'Covered dining and seating pavilion beside the pool',
    category: 'exterior-pool',
    aspect: 'portrait',
  },
  {
    id: 'living-hall',
    src: '/assets/aistudio/IMG_9441_07063336.PNG',
    title: 'Spacious Living Room',
    subtitle: 'Wrap-around lounge sofa with tall garden-facing French doors',
    category: 'bedrooms-living',
    aspect: 'landscape',
  },
  {
    id: 'suite-circular-1',
    src: '/assets/aistudio/IMG_9444_9e0e69a0.PNG',
    title: 'Circular Ceiling Suite',
    subtitle: 'Ambient cove lighting, plush king bed & floor-to-ceiling drapes',
    category: 'bedrooms-living',
    aspect: 'portrait',
  },
  {
    id: 'suite-daybed-wide',
    src: '/assets/aistudio/IMG_9436_cb86cbdc.PNG',
    title: 'Grand AC Bedroom & Window Lounge',
    subtitle: 'Split AC, full-height mirror, and leather window daybed',
    category: 'bedrooms-living',
    aspect: 'landscape',
  },
  {
    id: 'balcony-swing',
    src: '/assets/aistudio/IMG_9440_23c2d7a8.PNG',
    title: 'Balcony Suite with Swing Chair',
    subtitle: 'Private sliding-door deck with wicker table & hanging chair',
    category: 'terrace-views',
    aspect: 'portrait',
  },
  {
    id: 'hill-balcony',
    src: '/assets/aistudio/IMG_9447_57ced7ec.PNG',
    title: 'Hill-View Sit-Out Balcony',
    subtitle: 'Morning coffee terrace overlooking lush rolling hills',
    category: 'terrace-views',
    aspect: 'portrait',
  },
  {
    id: 'open-terrace',
    src: '/assets/aistudio/IMG_9446_4b570333.PNG',
    title: 'Open Rooftop Terrace',
    subtitle: 'Expansive sky deck surrounded by mature green canopies',
    category: 'terrace-views',
    aspect: 'portrait',
  },
  {
    id: 'game-zone',
    src: '/assets/aistudio/IMG_9449_11f5c418.PNG',
    title: 'Indoor Game Zone',
    subtitle: 'Tournament table tennis, foosball, carrom & board games',
    category: 'games-baths',
    aspect: 'portrait',
  },
  {
    id: 'suite-bay-window',
    src: '/assets/aistudio/IMG_9443_2a44da57.PNG',
    title: 'Garden Canopy Bedroom',
    subtitle: 'King bedding with recessed ceiling lights & tree-lined bay view',
    category: 'bedrooms-living',
    aspect: 'portrait',
  },
  {
    id: 'suite-circular-2',
    src: '/assets/aistudio/IMG_9445_a5b1c3af.PNG',
    title: 'Warm Cove-Lit Guest Bedroom',
    subtitle: 'Marble flooring and curated wall art in serene tones',
    category: 'bedrooms-living',
    aspect: 'portrait',
  },
  {
    id: 'entrance-sign',
    src: '/assets/aistudio/IMG_9432_ac4b0b3b.PNG',
    title: 'Gated Villa Entrance',
    subtitle: 'Direct arrival courtyard with Delight Stays hospitality signage',
    category: 'exterior-pool',
    aspect: 'portrait',
  },
  {
    id: 'bath-brown-marble',
    src: '/assets/aistudio/IMG_9448_9540a952.PNG',
    title: 'Emperador Brown Marble Bath',
    subtitle: 'Attached luxury bathroom with circular mirror & vanity',
    category: 'games-baths',
    aspect: 'landscape',
  },
  {
    id: 'bath-white-vanity',
    src: '/assets/aistudio/IMG_9438_9fe811d7.PNG',
    title: 'Carrara White Marble Bath',
    subtitle: 'Modern vessel basin, backlit mirror & attached shower zone',
    category: 'games-baths',
    aspect: 'portrait',
  },
  {
    id: 'bath-rain-shower',
    src: '/assets/aistudio/IMG_9439_55a39867.PNG',
    title: 'Attached Rain Shower Suite',
    subtitle: 'Ceiling-mounted rain shower and louvered privacy ventilation',
    category: 'games-baths',
    aspect: 'portrait',
  },
];
