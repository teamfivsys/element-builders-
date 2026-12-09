export type ProjectCategory = 'Completed Homes' | 'Gated Enclaves' | 'Concept Elevations';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: string;
  areaSqFt: number;
  bedrooms: string;
  plotType: string;
  durationMonths: number;
  image: string;
  summary: string;
  materials: string[];
  highlights: string[];
  featured?: boolean;
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverable: string;
}

export interface ServiceCapability {
  number: string;
  title: string;
  description: string;
  specDetail: string;
  spanWide?: boolean;
}

export interface VideoStory {
  id: string;
  index: string;
  title: string;
  community: string;
  category: string;
  durationLabel: string;
  src: string;
  poster: string;
  description: string;
  highlights: string[];
}

export interface FounderProfile {
  name: string;
  role: string;
  company: string;
  image: string;
  imageAlt: string;
  quote: string;
  bio: string;
  credentials: string[];
}

export const BRAND_LOGO = '/assets/aistudio/IMG-20261126-WA0192_2b7fb33d.jpg';
export const CONTACT_PHONE_DISPLAY = '+91 98460 98472';
export const CONTACT_PHONE_HREF = 'tel:+919846098472';
export const CONTACT_WHATSAPP_HREF = 'https://wa.me/919846098472';
export const INSTAGRAM_URL = 'https://www.instagram.com/element_builders01';
export const FACEBOOK_URL = 'https://www.facebook.com/share/14x2EMoTMAj/';
export const STUDIO_PLACE_ID = 'ChIJM_vOzgcNCDsRlJ5g2sQibUM';
export const STUDIO_CID = '4858577285587345044';
export const STUDIO_ADDRESS =
  '1C, CVC, Oppo Airmen Selection Center, Elohim Manor, Vayu Sena Rd, Thrikkakara, Vazhakkala, Kakkanad, Kochi, Keralam 682030, India';
export const OFFICE_SHARE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Element+Builders&query_place_id=ChIJM_vOzgcNCDsRlJ5g2sQibUM';
export const OFFICE_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Element+Builders&destination_place_id=ChIJM_vOzgcNCDsRlJ5g2sQibUM';

export const FOUNDER_PROFILE: FounderProfile = {
  name: 'Hareesh Vigneshwar',
  role: 'Managing Partner',
  company: 'Element Builders',
  image: '/assets/aistudio/file_0000000029a48208989db5dac0273203_c73fb2d6.png',
  imageAlt: 'Portrait of Hareesh Vigneshwar, Managing Partner at Element Builders',
  quote:
    'A home is built once for generations—every stone foundation, material specification, and milestone schedule deserves personal engineering accountability from day one.',
  bio: 'Leading Element Builders across Kakkanad, Infopark, and Aluva for over 15 years, Hareesh Vigneshwar personally oversees structural planning, transparent BOQ documentation, and on-site execution from Bhoomi Pooja through key handover.',
  credentials: ['Element Builders · Kochi', '15+ Years Residential Execution', 'Turnkey Design & Build'],
};

export function getWhatsAppHref(message?: string): string {
  if (!message) return CONTACT_WHATSAPP_HREF;
  return `${CONTACT_WHATSAPP_HREF}?text=${encodeURIComponent(message)}`;
}

export const WALKTHROUGH_VIDEOS: VideoStory[] = [
  {
    id: 'signature-evening-tour',
    index: '01',
    title: 'Dar Al-Salam — Evening Interior & Facade Tour',
    community: 'Element Signature · Dr. Mohammed Nowfal Residence',
    category: 'Completed Home Tour',
    durationLabel: '01:00',
    src: '/assets/aistudio/VID-20261126-WA0189_40907a83.mp4',
    poster: '/assets/video-posters/v02-evening.jpg',
    description:
      'An evening walkthrough with the family through their completed Element Signature residence, showcasing the double-height chandelier stairwell, island kitchen, window seating bays, and lit facade.',
    highlights: [
      'Modular island kitchen with breakfast seating',
      'Indoor green courtyard off the dining bay',
      'Custom built-in window bays & twilight porch lighting',
    ],
  },
  {
    id: 'signature-client-review',
    index: '02',
    title: 'Homeowner Review & Terrace Walkthrough',
    community: 'Element Signature · Kochi',
    category: 'Client Story',
    durationLabel: '00:59',
    src: '/assets/aistudio/VID-20261126-WA0187_6c7229bb.mp4',
    poster: '/assets/video-posters/v03-review.jpg',
    description:
      'Hear directly from a homeowner at Element Signature alongside a tour of their landscaped porch, custom teak entrance, sunlit dining space, granite staircase, and covered upper terrace.',
    highlights: [
      'Gated archway & paved community streetscape',
      'Custom teak double entrance door & living partition',
      'Covered upper terrace utility & granite stairs',
    ],
  },
  {
    id: 'paradise-vibhus-tour',
    index: '03',
    title: 'Vibhu’s Residence — Daytime Villa Walkthrough',
    community: 'Element Paradise · Kochi',
    category: 'Completed Home Tour',
    durationLabel: '00:59',
    src: '/assets/aistudio/VID-20261126-WA0188_caf68e38.mp4',
    poster: '/assets/video-posters/v04-paradise.jpg',
    description:
      'A bright daytime tour of a two-storey Element Paradise home featuring glass balcony railings, recessed exterior sconce lighting, custom prayer cabinetry, and a modern U-shaped kitchen.',
    highlights: [
      'Glass-guarded front balcony & exterior uplights',
      'Illuminated custom prayer wall & fluted joinery',
      'Breakfast counter opening to dining lounge',
    ],
  },
  {
    id: 'housewarming-key-handover',
    index: '04',
    title: 'Housewarming Blessing & Key Handover',
    community: 'Element Builders · Nithin & Neenu’s Home',
    category: 'Key Handover',
    durationLabel: '03:18',
    src: '/assets/aistudio/VID-20261126-WA0190_2e015e92.mp4',
    poster: '/assets/video-posters/v05-handover.jpg',
    description:
      'Celebrating moving-in day with Nithin, Neenu, and their extended family—from the home blessing and traditional milk-boiling ceremony to our team’s ceremonial key handover and framed family portrait.',
    highlights: [
      'Traditional housewarming & family gathering',
      'Official Element Builders key handover',
      'Delivered turn-key ready for immediate occupancy',
    ],
  },
];

export const CLIENT_REELS: VideoStory[] = [
  {
    id: 'reel-signature-nowfal',
    index: '01',
    title: 'Dr. Mohammed Nowfal Family — Inside "Dar Al-Salam"',
    community: 'Element Signature · Kochi',
    category: 'Client Testimonial & Tour',
    durationLabel: '00:43',
    src: '/assets/aistudio/VID-20261127-WA0095_97072d53.mp4',
    poster: '/assets/video-posters/r01-signature.jpg',
    description:
      'The homeowner family shares why they chose Element Signature, walking through their custom staircase, indoor courtyard, island kitchen, and bespoke bedrooms delivered by our engineering team.',
    highlights: [
      'Direct homeowner feedback on studio supervision',
      'Custom island kitchen & interior courtyard bay',
      'Delivered ready-to-live within Element Signature',
    ],
  },
  {
    id: 'reel-paradise-aluva',
    index: '02',
    title: 'Zero-Delay Site Execution at Element Paradise',
    community: 'Element Paradise · Aluva',
    category: 'Homeowner Site Review',
    durationLabel: '00:40',
    src: '/assets/aistudio/VID-20261127-WA0096_38e23815.mp4',
    poster: '/assets/video-posters/r02-paradise.jpg',
    description:
      'Recorded live during exterior plastering and slab works at Aluva—featuring the villa owner on schedule discipline, engineer-guided layout tweaks, and active drum-mixer concrete pouring.',
    highlights: [
      'Steady daily progress without timeline drift',
      'On-site concrete mixing & rebar cage supervision',
      'Collaborative plan refinements before finishing',
    ],
  },
  {
    id: 'reel-nalanda-casting',
    index: '03',
    title: 'Element Nalanda — Plinth Beam & Formwork Casting',
    community: 'Element Nalanda · Active Site',
    category: 'Site Engineering',
    durationLabel: '00:59',
    src: '/assets/aistudio/VID-20261127-WA0103_dda75522.mp4',
    poster: '/assets/video-posters/r04-nalanda.jpg',
    description:
      'On-site structural engineering in motion at Element Nalanda: aligned shuttering boxes, Ultratech batching, drum-mixed concrete pouring, and needle-vibrator compaction across plinth beams.',
    highlights: [
      'Precision steel-cage plinth shuttering checks',
      'Mechanical needle-vibrator compaction throughout',
      'Monitored lintel & structural concrete grades',
    ],
  },
  {
    id: 'reel-kallidal-pooja',
    index: '04',
    title: 'Main Door-Frame Pooja & Structural Milestone',
    community: 'Element Builders · Site Tradition',
    category: 'On-Site Ceremony',
    durationLabel: '01:07',
    src: '/assets/aistudio/VID-20261127-WA0099_9dccaaac.mp4',
    poster: '/assets/video-posters/r05-pooja.jpg',
    description:
      'Before setting the main teak entrance frame and pouring the lintel belt, homeowners gather on site with brass lamps and marigold garlands alongside our masonry crew.',
    highlights: [
      'Traditional seasoned-timber entrance frame setting',
      'Family involvement at major building milestones',
      'Respectful coordination of custom & structural craft',
    ],
  },
];

export const HERO_SHOWCASE = [
  {
    id: 'timber-stone-cantilever',
    label: 'Modern Timber & Stone Villa',
    location: 'Custom 4-BHK Residence · 2,840 sq. ft.',
    image: '/assets/aistudio/IMG-20261127-WA0101_d3b7270f.jpg',
    alt: 'Architectural elevation of a two-storey modern timber and stone cantilever villa by Element Builders',
  },
  {
    id: 'gable-arch-courtyard',
    label: 'Gable & Arch Residence',
    location: 'Custom 4-BHK Residence · 2,920 sq. ft.',
    image: '/assets/aistudio/IMG-20261127-WA0100_9b5c3a89.jpg',
    alt: 'Modern pitched clay-tile roof and double-height arched window residence by Element Builders',
  },
  {
    id: 'monsoon-louver-sage',
    label: 'Monsoon Louver Residence',
    location: 'Tropical Residence · 2,560 sq. ft.',
    image: '/assets/aistudio/IMG-20261127-WA0102_05b4ee40.jpg',
    alt: 'Tropical sage and charcoal villa with curved vertical matte-black balcony louvers by Element Builders',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'timber-stone-cantilever-villa',
    title: 'Modern Timber & Stone Cantilever Villa',
    category: 'Completed Homes',
    status: 'Signature Turnkey Edition',
    areaSqFt: 2840,
    bedrooms: '4 BHK',
    plotType: '8–12 Cent Plot',
    durationMonths: 11,
    image: '/assets/aistudio/IMG-20261127-WA0101_d3b7270f.jpg',
    summary:
      'An expansive twin-bay architectural villa defined by deep crisp-white portal frames, vertical charcoal stone piers, warm horizontal teak cladding, glass balustrades, and a permeable turf-grid forecourt.',
    materials: [
      'Vertical split-face charcoal granite accent pier',
      'Weather-treated horizontal teak & composite facade paneling',
      '12mm frameless toughened glass upper balcony guard',
      'Permeable precast turf-block driveway paving',
    ],
    highlights: [
      'Deep cantilevered double carport sheltered by clean soffit lighting',
      'Generous corner timber casements with acoustic louvers',
      'Integrated lower planter box buffer shielding the sit-out',
    ],
    featured: true,
  },
  {
    id: 'gable-arch-courtyard-villa',
    title: 'Gable & Arch Courtyard Residence',
    category: 'Completed Homes',
    status: 'Bespoke Residence Series',
    areaSqFt: 2920,
    bedrooms: '4 BHK',
    plotType: 'Independent Plot',
    durationMonths: 12,
    image: '/assets/aistudio/IMG-20261127-WA0100_9b5c3a89.jpg',
    summary:
      'Fusing heritage Kerala clay-tiled pitched gables with sculptural double-height arched glazing, natural random-stone feature masonry, backlit recessed foyer niches, and a shaded garden terrace.',
    materials: [
      'Fired Mangalore clay roof tiles over insulated RCC slab',
      'Glazed triangular gable loft window with exposed timber rafters',
      'Hand-dressed irregular stone accent wall & arched niche',
      'Concealed warm LED cove lighting beneath upper sit-out soffit',
    ],
    highlights: [
      'Signature double-height arched bedroom window overlooking garden',
      'Protected covered side carport integrated beneath auxiliary tile slope',
      'Cross-ventilated breeze blocks above entrance foyer',
    ],
  },
  {
    id: 'twilight-sloped-villa',
    title: 'Twilight Sloped-Roof Villa',
    category: 'Concept Elevations',
    status: 'Ready-to-Build Elevation',
    areaSqFt: 2480,
    bedrooms: '4 BHK',
    plotType: '7–10 Cent Plot',
    durationMonths: 10,
    image: '/assets/aistudio/IMG-20261126-WA0195_7c30666e.jpg',
    summary:
      'A balanced hybrid of traditional steep pitched gables and modern flat-slab carport geometry, accented by warm architectural soffit lighting and timber louver screens.',
    materials: [
      'Timber-finish soffit cladding under pitched gable',
      'Clay Mangalore accent sunshade over ground bay window',
      'Brick-clad porch columns with recessed LED downlights',
      'Vertical metal & wood privacy louvers',
    ],
    highlights: [
      'Covered twin-pillar carport integrated cleanly into facade',
      'First-floor cantilevered balcony with pergola overhang',
      'Cross-ventilated bedrooms with corner timber windows',
    ],
  },
  {
    id: 'verandah-terrace-row',
    title: 'Verandah Terrace Row Villas',
    category: 'Gated Enclaves',
    status: 'Custom Enclave Series',
    areaSqFt: 2320,
    bedrooms: '4 BHK',
    plotType: 'Twin / Row Plots',
    durationMonths: 12,
    image: '/assets/aistudio/IMG-20261126-WA0211_3e14ae6a.jpg',
    summary:
      'Designed for urban gated streets, pairing high-pitched dark roof profiles with matte-black steel balcony canopies, laterite-stone gate pillars, and sliding mild-steel entry gates.',
    materials: [
      'Dressed natural laterite stone gate pillars',
      'Matte-black fabricated steel balcony pergola',
      'Fluted vertical timber screen over master bedroom bay',
      'Random-stone planter retaining wall at street edge',
    ],
    highlights: [
      'High-privacy compound walls with integrated planter beds',
      'Dedicated utility side setback and covered parking bay',
      'Acoustic and thermal insulation beneath pitched roof deck',
    ],
  },
  {
    id: 'monsoon-louver-sage-residence',
    title: 'Monsoon Louver & Sage Residence',
    category: 'Concept Elevations',
    status: 'Signature Tropical Elevation',
    areaSqFt: 2560,
    bedrooms: '4 BHK',
    plotType: '6–9 Cent Plot',
    durationMonths: 11,
    image: '/assets/aistudio/IMG-20261127-WA0102_05b4ee40.jpg',
    summary:
      'Engineered for heavy Kerala monsoons—pairing curved vertical matte-black balcony privacy louvers and drooping planter troughs with mineral sage bands, dark textured plaster, and warm teak glazing.',
    materials: [
      'Curved powder-coated mild-steel vertical louver screen',
      'Weather-shield sage & charcoal coarse mineral exterior finish',
      'Hand-selected seasoned teakwood multi-bay casement windows',
      'Anti-skid honed natural granite stone forecourt paving',
    ],
    highlights: [
      'Curved upper verandah screen shielding interiors from driving rain',
      'Recessed warm wall washers & architectural overhang downlights',
      'Integrated living-room & porch planter border buffering street view',
    ],
  },
  {
    id: 'terracotta-jaali-villas',
    title: 'Terracotta Jaali Palm Villas',
    category: 'Gated Enclaves',
    status: 'Custom Enclave Series',
    areaSqFt: 2240,
    bedrooms: '3 & 4 BHK',
    plotType: 'Row Villa Community',
    durationMonths: 11,
    image: '/assets/aistudio/IMG-20261126-WA0210_1__6866719b.jpg',
    summary:
      'Breezy tropical villas featuring perforated terracotta jaali parapets along the terrace and boundary walls, allowing monsoon winds to flow freely while filtering harsh afternoon sun.',
    materials: [
      'Hand-pressed perforated terracotta jaali blocks',
      'Horizontal groove-plastered plaster bands',
      'Toughened glass front balcony with slim black handrail',
      'Slatted hardwood gable ventilation screens',
    ],
    highlights: [
      'Natural stack ventilation via roof-level jaali parapet',
      'Seamless indoor-outdoor sit-out opening to covered porch',
      'Coordinated boundary wall design with integrated planters',
    ],
  },
  {
    id: 'plot-05-urban-box',
    title: 'Plot 05 — Urban Box Residence',
    category: 'Concept Elevations',
    status: 'Plot-Ready Design',
    areaSqFt: 2380,
    bedrooms: '4 BHK',
    plotType: '5–8 Cent Urban Plot',
    durationMonths: 10,
    image: '/assets/aistudio/IMG-20261126-WA0206_bb4e0b4e.jpg',
    summary:
      'A crisp flat-roof contemporary residence organized around a prominent double-height white frame, pairing fluted grey stone wall cladding with warm wood-plank accents.',
    materials: [
      'Split-face charcoal stone exterior cladding',
      'Wood-grain weatherproof HPL facade paneling',
      'Up-down architectural exterior wall sconces',
      'Concealed terrace parapet with MS louver inserts',
    ],
    highlights: [
      'Compact footprint engineered for high space efficiency',
      'Deep recessed balcony deck with frameless glass guard',
      'Full rooftop terrace utility zone shielded by parapet louvers',
    ],
  },
  {
    id: 'plot-04-corner-courtyard',
    title: 'Plot 04 — Corner Courtyard Home',
    category: 'Concept Elevations',
    status: 'Plot-Ready Design',
    areaSqFt: 2540,
    bedrooms: '4 BHK',
    plotType: 'Corner Plot',
    durationMonths: 10,
    image: '/assets/aistudio/IMG-20261126-WA0207_b0725b31.jpg',
    summary:
      'Tailored for two-road corner plots, featuring dual entry porches, wrap-around planter boxes, and a sculptural cantilevered upper balcony overlooking landscaped lawns.',
    materials: [
      'Warm grey mineral exterior plaster & white projection frames',
      'Horizontal cedar-tone composite cladding',
      'Textured concrete entrance piers',
      'Full-height timber-framed casement windows',
    ],
    highlights: [
      'Dual-street elevation massing with zero blind rear walls',
      'Shaded ground-floor verandah wrapped in pocket gardens',
      'Generous natural daylighting across stair and foyer zones',
    ],
  },
];

export const SERVICES: ServiceCapability[] = [
  {
    number: '01.',
    title: 'Architectural Planning & 3D Elevation',
    description:
      'Before a single stone is laid, we map sunlight angles, monsoon wind direction, Vastu principles, and local panchayat/municipal setbacks into detailed floor plans and photorealistic 3D views.',
    specDetail: '2D Working Drawings · Structural Detailing · Photorealistic 3D Views',
    spanWide: true,
  },
  {
    number: '02.',
    title: 'Turnkey Home Construction',
    description:
      'Single-point accountability from soil excavation and random-rubble masonry to RCC roof casting, waterproofing, plumbing, electrical, and final paint handover.',
    specDetail: 'Fixed-Rate BOQ · Stage-Wise Quality Audits · 5-Year Structural Warranty',
  },
  {
    number: '03.',
    title: 'Gated Villa Communities',
    description:
      'Master-planned multi-plot villa developments engineered with unified architectural language, interlocking paved roads, retaining walls, and drainage networks.',
    specDetail: 'Plot Layout · Retaining Infrastructure · Phased Handover',
  },
  {
    number: '04.',
    title: 'Bespoke Joinery & Exterior Craft',
    description:
      'Custom teakwood doors and louvered windows, natural granite steps, terracotta jaali screens, toughened glass railings, and permeable stone-and-turf driveways.',
    specDetail: 'Teak Joinery · Natural Stone Cladding · Landscape Pavers',
    spanWide: true,
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: 'Stage 01',
    title: 'Bhoomi Pooja & Site Blessing',
    subtitle: 'Respecting tradition before breaking ground',
    description:
      'Every project begins on site alongside your family. Our team coordinates plot clearing, orientation marking, and traditional Kutti Pooja arrangements before excavation starts.',
    image: '/assets/aistudio/IMG-20261126-WA0214_61a0579e.jpg',
    imageAlt: 'Family and Element Builders team performing traditional lamp-lighting Bhoomi Pooja ceremony on red laterite plot',
    deliverable: 'Soil assessment & approved site marking',
  },
  {
    step: 'Stage 02',
    title: 'Kallidal & Deep Stone Foundation',
    subtitle: 'Engineered for local laterite and sloped terrain',
    description:
      'During the ceremonial foundation stone laying, our engineers verify trench depth, hard-strata bearing capacity, and anti-termite treatment prior to random-rubble masonry.',
    image: '/assets/aistudio/IMG-20261126-WA0212_93ba4287.jpg',
    imageAlt: 'Master mason and homeowners laying the first stone in a deep red-earth foundation trench during Kallidal ceremony',
    deliverable: 'Verified footing depth & rubble foundation grid',
  },
  {
    step: 'Stage 03',
    title: 'Transparent BOQ & Agreement Signing',
    subtitle: 'Clear material brands and milestone schedules',
    description:
      'Every steel grade, cement brand, tile allowance, and timber specification is documented in writing at our office so there are zero mid-project cost surprises.',
    image: '/assets/aistudio/IMG-20261126-WA0198_fa6965e0.jpg',
    imageAlt: 'Element Builders leadership and client exchanging signed construction agreement documents in the studio office',
    deliverable: 'Signed turnkey contract & stage payment chart',
  },
  {
    step: 'Stage 04',
    title: 'Quality Handover & Post-Build Care',
    subtitle: 'From structural checks to moving-in day',
    description:
      'We conduct pressure testing, roof ponding waterproofing checks, and electrical load verification before handing over your keys—backed by a 5-year structural warranty.',
    image: '/assets/aistudio/IMG-20261127-WA0101_d3b7270f.jpg',
    imageAlt: 'Completed modern two-storey residence built by Element Builders ready for family occupancy',
    deliverable: 'As-built drawings, warranty & final key handover',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'What turnkey residential construction services does Element Builders provide in Kochi?',
    answer:
      'Element Builders delivers single-contract residential construction in Kochi, covering plot inspection, Vastu-aligned 2D floor plans, 3D elevations, local panchayat or municipal permit drawings, excavation, laterite or RCC foundation works, plumbing, electrical, custom teakwood joinery, and final key handover.',
  },
  {
    question: 'Which locations around Kochi does Element Builders serve?',
    answer:
      'Operating from Kakkanad for over 15 years, Element Builders constructs custom independent homes and gated villa communities—including Element Signature, Element Paradise, Element Nalanda, Element Meadows, and Element Iris—across Kakkanad, Infopark, Thrikkakara, Vazhakkala, Aluva, and greater Ernakulam.',
  },
  {
    question: 'How does Element Builders structure project pricing and prevent cost overruns?',
    answer:
      'Before construction begins, every steel grade, cement brand, tile allowance, sanitaryware line, and timber specification is documented in a signed fixed-rate Bill of Quantities (BOQ) alongside a stage-wise milestone payment chart, preventing mid-build pricing surprises.',
  },
  {
    question: 'What structural and Kerala monsoon protection standards are followed?',
    answer:
      'Every home undergoes trench-depth soil and bearing checks suited to red laterite terrain, IS-6313 pre-construction anti-termite treatment, mechanical needle-vibrator concrete compaction, terrace ponding waterproofing tests, and overhanging eave detailing engineered for heavy Kerala monsoons.',
  },
  {
    question: 'How long does a custom 3 BHK or 4 BHK villa take to build, and what warranty is included?',
    answer:
      'Depending on plot terrain and built-up area (typically 2,240 to 2,920 sq. ft.), turnkey villas are delivered in 10 to 12 months. Completed homes include as-built drawings, quality audit sign-offs, and a 5-year structural and terrace waterproofing warranty.',
  },
  {
    question: 'Where is the Element Builders office located and how can I schedule a consultation?',
    answer:
      'The Element Builders studio is located at 1C, CVC, opposite the Airmen Selection Center, Elohim Manor, Vayu Sena Rd, Kakkanad, Kochi, Kerala 682030 (open Monday to Saturday, 9:30 AM – 6:00 PM). You can call or message +91 98460 98472 on WhatsApp to arrange a site check or BOQ review.',
  },
];

