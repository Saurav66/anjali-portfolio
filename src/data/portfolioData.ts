export interface MediaPlate {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  kind: 'render' | 'drawing';
  sheetCode?: string;
  dimensions?: string;
  notes?: string;
  aspect?: 'landscape' | 'portrait' | 'square';
}

export type ProjectCategory = 'Residential' | 'Furniture & Storage' | '3D Visualization';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  disciplines: string[];
  year: string;
  scale: string;
  tools: string[];
  coverImage: string;
  coverAlt: string;
  summary: string;
  approach: string;
  highlights: string[];
  plates: MediaPlate[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  studio: string;
  location?: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface ClientCommission {
  id: string;
  clientName: string;
  projectTitle: string;
  location: string;
  year: string;
  scope: string[];
  palette: string[];
  summary: string;
  highlights: string[];
  plates: MediaPlate[];
}

const BASE_URL = import.meta.env.BASE_URL || '/';

export function assetUrl(path: string): string {
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const cleanBase = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}

export const PORTFOLIO_PDF_URL =
  import.meta.env.VITE_PORTFOLIO_PDF_URL?.trim() ||
  assetUrl(
    'assets/aistudio/Anjali_kumari_interior_designer_portfolio._ac59c4b6.pdf'
  );

export const DESIGNER_PROFILE = {
  name: 'Anjali Kumari',
  role: 'Interior Designer',
  specialties: ['Residential', 'Commercial', 'Furniture Design'],
  location: 'Delhi, India',
  email: 'anjalikumari27566@gmail.com',
  phone: '+91 7858911992',
  statement:
    'I create practical and aesthetically balanced interiors that combine functionality, comfort, and modern design. My focus is on residential, commercial, and furniture design with attention to detail and client needs.',
  heroSlides: [
    {
      id: 'hero-choudhary',
      src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.04.38_fcfdbc30.jpeg',
      title: 'The Choudhary Residence',
      caption: 'Client Commission · Ghaziabad, UP · Master Suite & Bespoke Joinery',
      targetSection: '#clients',
    },
    {
      id: 'hero-living',
      src: '/assets/portfolio/render-formal-living.jpg',
      title: 'Formal Living Suite',
      caption: '2BHK Residence · Wall Mouldings, Walnut Slats & Brass Lighting',
      projectId: '2bhk-residential',
    },
    {
      id: 'hero-master',
      src: '/assets/portfolio/render-master-bedroom.jpg',
      title: 'Master Bedroom Retreat',
      caption: '2BHK Residence · Backlit Rust-Suede Arches & Cove Ceiling',
      projectId: '2bhk-residential',
    },
    {
      id: 'hero-secondary',
      src: '/assets/portfolio/render-secondary-bedroom.jpg',
      title: 'Botanical Guest Suite',
      caption: '2BHK Residence · Fluted Sage Headboard & Soft Oak Millwork',
      projectId: '2bhk-residential',
    },
  ],
};

export const CLIENT_COMMISSIONS: ClientCommission[] = [
  {
    id: 'nishant-choudhary-ghaziabad',
    clientName: 'Nishant Choudhary',
    projectTitle: 'Master Suite & Bespoke Joinery',
    location: 'Ghaziabad, Uttar Pradesh',
    year: '2026',
    scope: [
      'Master Bedroom Interior',
      'Custom Arched Wardrobe',
      'Illuminated Dressing Console',
      'False Ceiling & Cove Lighting',
    ],
    palette: ['Warm Taupe-Greige', 'Champagne Cream', 'Sage Olive', 'Brushed Brass'],
    summary:
      'A serene residential master suite commissioned for Nishant Choudhary in Ghaziabad, uniting cohesive custom joinery—an arched fluted wardrobe, a backlit dressing vanity, and a warm botanical feature wall—under layered architectural cove lighting.',
    highlights: [
      'Master sleeping sanctuary framed by a backlit botanical feature panel, symmetrical vertical flutes, illuminated floral niches, and a channel-tufted cream upholstered bed with sage accents.',
      'Floor-to-ceiling champagne-greige wardrobe featuring a halo-lit arched fluted centrepiece, brushed brass trim and pulls, upper loft cabinetry, and soft-radius lower drawers.',
      'Custom dressing console combining an arched-corner LED mirror, fluted vertical detailing, six brass-pull drawers, and a tall glass-fronted illuminated display cabinet.',
    ],
    plates: [
      {
        id: 'nc-bedroom',
        title: 'Master Bedroom & Cove Ceiling',
        subtitle:
          'Backlit botanical feature wall, fluted timber panels, recessed floral niches, upholstered cream bed & layered warm cove ceiling',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.04.38_fcfdbc30.jpeg',
        kind: 'render',
        dimensions: 'Master Suite · Ghaziabad, UP',
        notes:
          'Designed for Nishant Choudhary: warm neutral surfaces paired with sage-olive textiles, matching brass-pull nightstands, and multi-tier warm LED ceiling coves.',
        aspect: 'landscape',
      },
      {
        id: 'nc-wardrobe',
        title: 'Bespoke Arched Fluted Wardrobe',
        subtitle:
          'Champagne-greige full-height wardrobe with backlit fluted arch doors, brushed brass framing, loft storage & curved-corner drawers',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.37.25_8e23238b.jpeg',
        kind: 'render',
        dimensions: 'Custom Joinery · Full-Height Elevation',
        notes:
          'Integrated LED arch backlighting elevates the fluted door geometry while slim brushed-brass pulls and perimeter framing unify the bedroom hardware palette.',
        aspect: 'portrait',
      },
      {
        id: 'nc-vanity',
        title: 'Illuminated Dressing Console & Vitrine',
        subtitle:
          'Rounded-corner LED backlit mirror, fluted side inlay, six brass-pull drawers & glass-fronted backlit display cabinet',
        src: '/assets/aistudio/WhatsApp_Image_2026-11-27_at_10.36.48_ada9385c.jpeg',
        kind: 'render',
        dimensions: 'Custom Joinery · Vanity & Display Unit',
        notes:
          'Pairs generous cosmetics and accessories drawer storage with a tall rounded-aperture glass cabinet featuring warm under-shelf illumination.',
        aspect: 'portrait',
      },
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: '2bhk-residential',
    index: '01',
    title: '2BHK Residence — Space Planning, Working Drawings & 3D Interiors',
    shortTitle: '2BHK Residence Architecture & Interiors',
    category: 'Residential',
    disciplines: ['Space Planning', 'AutoCAD Working Set', 'Joinery Detailing', '3D Visualization'],
    year: '2026',
    scale: "31' × 33' (1,023 sq ft)",
    tools: ['AutoCAD', 'SketchUp', '3ds Max', 'Photoshop'],
    coverImage: '/assets/portfolio/render-formal-living.jpg',
    coverAlt: 'Formal living room interior render with wall mouldings, vertical walnut timber slats, brass sputnik chandelier, and L-shaped greige sofa',
    summary:
      'A complete 2BHK residential interior package progressing from single-line spatial allocation and circulation zoning through electrical layouts, bespoke bed joinery details, and photorealistic 3D interior renders across every room.',
    approach:
      'The 31\' × 33\' footprint is organised into clear private, shared, and service zones—pairing two generously proportioned bedrooms with an open living-dining core, a quiet mandir alcove, a handleless modular kitchen, and a richly veined stone bathroom. Warm walnut millwork, classic wall mouldings, backlit arched panels, and brushed brass fixtures establish continuity across spaces.',
    highlights: [
      'Complete 6-sheet AutoCAD working drawing set covering space allocation, zoning, furniture layout, electrical switching (SB01–SB07), and custom bed joinery.',
      'Master suite anchored by backlit burnt-sienna suede arches, warm cove ceiling lighting, and custom walnut cabinetry.',
      'Formal living lounge featuring vertical fluted wood slats, backlit marble media wall, and a curated illuminated vitrine.',
      'Coordinated modular taupe-brown kitchen and dual-marble bathroom with black-and-gold veined feature stone.',
    ],
    plates: [
      {
        id: 'p2-living',
        title: 'Formal Living Room',
        subtitle: 'Classic wall mouldings, walnut timber slats, sputnik chandelier & backlit display vitrine',
        src: '/assets/portfolio/render-formal-living.jpg',
        kind: 'render',
        dimensions: "10' × 11'-6\" Living & Dining",
        aspect: 'landscape',
      },
      {
        id: 'p2-master',
        title: 'Master Bedroom Suite',
        subtitle: 'Sage-olive walls, backlit rust-suede arched panels, fluted brass sconces & floating media console',
        src: '/assets/portfolio/render-master-bedroom.jpg',
        kind: 'render',
        dimensions: "12' × 12'-6\"",
        aspect: 'landscape',
      },
      {
        id: 'p2-secondary',
        title: 'Secondary Bedroom',
        subtitle: 'Fluted sage-green upholstered headboard, botanical diptych art & warm oak wardrobe millwork',
        src: '/assets/portfolio/render-secondary-bedroom.jpg',
        kind: 'render',
        dimensions: "12' × 11'",
        aspect: 'landscape',
      },
      {
        id: 'p2-kitchen',
        title: 'Handleless Modular Kitchen',
        subtitle: 'Matte taupe-brown cabinetry, dark stone backsplash, timber-louvred window & under-cabinet LED task lighting',
        src: '/assets/portfolio/render-kitchen.jpg',
        kind: 'render',
        dimensions: "9'-11\" × 11'",
        aspect: 'portrait',
      },
      {
        id: 'p2-bath',
        title: 'Master Bathroom',
        subtitle: 'Beige marble surfaces paired with dramatic black-and-gold veined stone feature wall and brushed brass fixtures',
        src: '/assets/portfolio/render-bathroom.jpg',
        kind: 'render',
        dimensions: "8' × 7'",
        aspect: 'portrait',
      },
      {
        id: 'cad-space-allocation',
        title: 'Space Allocation Plan',
        subtitle: 'Single-line diagram organising bedrooms, living-dining, kitchen, bathroom, mandir & staircase',
        src: '/assets/portfolio/cad-space-allocation.png',
        kind: 'drawing',
        sheetCode: 'DWG 05',
        dimensions: "31'-0\" × 33'-0\" Footprint",
        notes: 'Establishes structural room clearances: Master Bedroom (12\'×12\'-6"), Second Bedroom (12\'×11\'), Living/Dining (10\'×11\'-6"), Kitchen (9\'-11"×11\'), Bathroom (8\'×7\'), Mandir (6\'×8\'), and Staircase (6\'-7"×12\').',
        aspect: 'portrait',
      },
      {
        id: 'cad-zoning-plan',
        title: 'Spatial Zoning Plan',
        subtitle: 'Private, shared, and service zone hierarchy maintaining clear circulation',
        src: '/assets/portfolio/cad-zoning-plan.png',
        kind: 'drawing',
        sheetCode: 'DWG 06',
        dimensions: '3-Zone Circulation Study',
        notes: 'Color-coded functional zoning separates private sleeping quarters on the west flank from the central dining-circulation spine and eastern service/kitchen and mandir areas.',
        aspect: 'portrait',
      },
      {
        id: 'cad-furniture-layout',
        title: 'Furniture Layout Plan',
        subtitle: 'Dimensioned 2BHK furniture placement balancing seating, storage, and movement',
        src: '/assets/portfolio/cad-furniture-layout.png',
        kind: 'drawing',
        sheetCode: 'DWG 07',
        dimensions: 'Full 2BHK Joinery & Clearance',
        notes: 'Coordinates king/queen beds with dual bedside tables, full-height wardrobes, six-seater dining table, overhead kitchen storage, and mandir millwork with unobstructed door swings.',
        aspect: 'portrait',
      },
      {
        id: 'cad-lighting-plan',
        title: 'Lighting & Electrical Plan',
        subtitle: 'Coordinated ceiling luminaires, fans, exhaust units, and switchboard schedules',
        src: '/assets/portfolio/cad-lighting-plan.png',
        kind: 'drawing',
        sheetCode: 'DWG 08',
        dimensions: 'SB01–SB07 @1050 / @600 AFF',
        notes: 'Specifies recessed downlights, pendant & mirror lights, ceiling fans (F1–F3), kitchen/bath exhaust fans (EF1–EF2), and ergonomic switchboard mounting heights.',
        aspect: 'portrait',
      },
      {
        id: 'cad-bed-panel',
        title: 'Bed Back Panel Design',
        subtitle: 'Layered feature wall elevation with mirror inlay, high-gloss PU & quilted headboard',
        src: '/assets/portfolio/cad-bed-panel.png',
        kind: 'drawing',
        sheetCode: 'DWG 09',
        dimensions: "LVL ±0'-0\" to +0'-4\" Relief",
        notes: 'Details 6mm ply with decorative mirror design work, brown and white high-gloss PU painted boards, hanging pendant lights, integrated wardrobe alignment, and upholstered headboard.',
        aspect: 'portrait',
      },
      {
        id: 'cad-bed-construction',
        title: 'Bed Construction Details',
        subtitle: 'Plans, front/side elevations, and sections 1 & 2 of custom hydraulic storage bed',
        src: '/assets/portfolio/cad-bed-construction.png',
        kind: 'drawing',
        sheetCode: 'DWG 10',
        dimensions: "6'-3\" × 6'-6\" Storage Bed",
        notes: 'Production joinery sheet specifying 3"×3" and 1"×1.5" timber framing, 12mm sunmica-finished box shutter, 6" mattress recess, leather-quilted headboard, and high-gloss brown & golden PU polish.',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'contemporary-living-room',
    index: '02',
    title: 'Contemporary Living Room — Accent Walls & Dual Palette Studies',
    shortTitle: 'Contemporary Living Room Studies',
    category: 'Residential',
    disciplines: ['Living Space Design', 'Accent Wall Millwork', 'Color Theory', 'Lighting'],
    year: '2026',
    scale: 'Open Living Lounge · 2 Material Schemes',
    tools: ['SketchUp', '3ds Max', 'Photoshop'],
    coverImage: '/assets/portfolio/render-living-sofa-day.jpg',
    coverAlt: 'Contemporary living room with L-shaped wooden-base sofa, vertical fluted timber accent wall, deep navy panels, and circular wall sconces',
    summary:
      'A warm contemporary living space developed across two distinct atmospheric schemes—deep navy-slate with fluted oak slats and sculptural ring sconces, and an airy teal-and-beige interpretation featuring a woven rattan pendant and floating walnut media unit.',
    approach:
      'Anchored by an L-shaped timber-plinth sectional and dual-finish floating TV consoles, the room demonstrates how vertical architectural panelling, concealed linear LED grazing, and sculptural wall accents can transform the mood of the same spatial shell from crisp daylight to intimate dusk.',
    highlights: [
      'Two curated palette studies: Midnight Navy + Fluted Oak and Deep Teal + Warm Beige.',
      'Custom floating media consoles integrating vertical backlit coves and closed storage.',
      'Sculptural lighting composition combining ring wall sconces, cluster globe pendants, and woven rattan fixtures.',
      'Daylight and twilight lighting simulations validating glare control and evening ambience.',
    ],
    plates: [
      {
        id: 'p4-day',
        title: 'Navy & Fluted Oak — Daylight Perspective',
        subtitle: 'Wide lounge perspective connecting the balcony doors, L-sectional & vertical timber wall',
        src: '/assets/portfolio/render-living-sofa-day.jpg',
        kind: 'render',
        dimensions: 'Scheme A · Daylight Study',
        aspect: 'landscape',
      },
      {
        id: 'p4-evening',
        title: 'Navy & Fluted Oak — Evening Ambience',
        subtitle: 'Warm linear wall grazing and circular sconces against twilight skyline views',
        src: '/assets/portfolio/render-living-sofa-evening.jpg',
        kind: 'render',
        dimensions: 'Scheme A · Twilight Lighting',
        aspect: 'landscape',
      },
      {
        id: 'p4-tv-walnut',
        title: 'Media Wall Variation I — Fluted Walnut',
        subtitle: 'Full-height vertical timber slats with recessed LED channels and two-tone floating console',
        src: '/assets/portfolio/render-living-tv-walnut.jpg',
        kind: 'render',
        dimensions: 'Media Elevation A',
        aspect: 'portrait',
      },
      {
        id: 'p4-tv-navy',
        title: 'Media Wall Variation II — Ribbed Navy & Oak',
        subtitle: 'Asymmetric navy vertical panelling paired with natural oak console and sculptural butterfly wall art',
        src: '/assets/portfolio/render-living-tv-navy.jpg',
        kind: 'render',
        dimensions: 'Media Elevation B',
        aspect: 'portrait',
      },
      {
        id: 'p4-teal-tv',
        title: 'Teal & Beige Scheme — Media Wall',
        subtitle: 'Deep teal colour-blocked backdrop with woven rattan pendant and cantilevered walnut shelving',
        src: '/assets/portfolio/render-living-teal-tv.jpg',
        kind: 'render',
        dimensions: 'Scheme B · Media Elevation',
        aspect: 'portrait',
      },
      {
        id: 'p4-teal-corner',
        title: 'Teal & Beige Scheme — Lounge Corner',
        subtitle: 'Oversized Roman-numeral wall clock, vertical sconces, and crisp beige wall panels',
        src: '/assets/portfolio/render-living-teal-corner.jpg',
        kind: 'render',
        dimensions: 'Scheme B · Corner View',
        aspect: 'landscape',
      },
      {
        id: 'p4-teal-day',
        title: 'Teal & Beige Scheme — Window Elevation',
        subtitle: 'Daylit seating orientation balancing natural illumination with teal focal walls',
        src: '/assets/portfolio/render-living-teal-day.jpg',
        kind: 'render',
        dimensions: 'Scheme B · Wide View',
        aspect: 'landscape',
      },
    ],
  },
  {
    id: 'arched-bedroom-3d',
    index: '03',
    title: 'Residential Bedroom — Architectural Arches & Ambient 3D Visualization',
    shortTitle: 'Arched Bedroom 3D Visualization',
    category: '3D Visualization',
    disciplines: ['3D Modelling', 'Photorealistic Rendering', 'Lighting Design', 'Bespoke Joinery'],
    year: '2026',
    scale: 'Master Suite Concept Study',
    tools: ['3ds Max', 'SketchUp', 'Photoshop'],
    coverImage: '/assets/portfolio/render-arched-bedroom.jpg',
    coverAlt: 'Contemporary bedroom render with three backlit burnt-sienna upholstered arches, fluted brass wall sconces, ivory bed, and geometric black-inlay oak door',
    summary:
      'A contemporary bedroom study balancing tactile limewash plaster walls, triple backlit burnt-sienna arched headboard panels, custom geometric black-inlay oak door design, and layered cove lighting.',
    approach:
      'Designed as an atmospheric exercise in materiality and indirect light, the elevation pairs warm earth tones with sculptural arched symmetry. Fluted brass sconces accentuate the vertical rhythm between arches while a recessed perimeter ceiling cove softens the spatial envelope.',
    highlights: [
      'Triple backlit terracotta-suede arched panels forming a serene architectural focal wall.',
      'Custom-detailed natural oak entrance door with curved black metal/wood geometric inlay.',
      'Layered lighting hierarchy: perimeter ceiling cove, arch halo backlighting, and fluted vertical sconces.',
      'Tactile neutral styling with upholstered ivory bed frame, Roman blinds, and floating bedside joinery.',
    ],
    plates: [
      {
        id: 'p3-arched-main',
        title: 'Arched Feature Wall & Suite Perspective',
        subtitle: 'Limewash walls, backlit burnt-sienna arches, fluted sconces & geometric inlay door',
        src: '/assets/portfolio/render-arched-bedroom.jpg',
        kind: 'render',
        dimensions: '3D Visualisation Plate',
        aspect: 'portrait',
      },
    ],
  },
  {
    id: 'walk-in-wardrobe',
    index: '04',
    title: 'Walk-in Wardrobe for Business Women — Ergonomic Storage & Joinery Study',
    shortTitle: 'Executive Walk-in Wardrobe System',
    category: 'Furniture & Storage',
    disciplines: ['Furniture Design', 'Ergonomic Zoning', 'AutoCAD Drafting', 'Millwork Detailing'],
    year: '2025',
    scale: '5487mm × 3657mm U-Shaped Suite',
    tools: ['AutoCAD', 'Furniture Layout Planning'],
    coverImage: '/assets/portfolio/cad-wardrobe-iso.png',
    coverAlt: 'Isometric AutoCAD wireframe drawing of a custom walk-in wardrobe showing hanging rails, accessory drawers, tie/belt racks, purse and sandal drawers',
    summary:
      'Comprehensive storage planning and ergonomic joinery study for a U-shaped executive walk-in wardrobe tailored for business women, integrating dedicated hanging heights, velvet accessory trays, handbag and footwear bays, a central display island, and a full-height dressing mirror.',
    approach:
      'Every internal bay is proportioned around real garment dimensions—separating full-length formal coats and dresses from tailored shirts, while clustering high-frequency drawers for jewelry, scarves, belts, handbags, and footwear around a 1369mm × 628mm central island for effortless daily dressing.',
    highlights: [
      'U-shaped dressing layout (5487mm × 3657mm) anchored by a 1369mm × 627.69mm central accessories island.',
      'Segmented internal zoning: long/short hanging bays, long-shelf drawers, stacked accessories trays, and tie/belt organizers.',
      'Dedicated lower pull-out compartments calibrated for structured purses and heeled footwear.',
      'Complete four-view technical package: 3D isometric wireframe, front elevation (3419mm × 1650mm), top plan, and 650mm side section.',
    ],
    plates: [
      {
        id: 'cad-wardrobe-iso',
        title: 'Wardrobe Unit — Isometric View',
        subtitle: 'Annotated 3D wireframe detailing internal compartments across 5487mm × 600mm carcass',
        src: '/assets/portfolio/cad-wardrobe-iso.png',
        kind: 'drawing',
        sheetCode: 'DWG 01',
        dimensions: '5487mm L × 600mm D',
        notes: 'Maps upper overhead luggage storage, long-shelf drawers, triple stacked accessory drawers, tie/belt rail, and dedicated purse & sandal pull-out drawers.',
        aspect: 'landscape',
      },
      {
        id: 'cad-wardrobe-front',
        title: 'Walk-in Wardrobe — Front Elevation',
        subtitle: 'Symmetrical dressing elevation with integrated full-height mirror and hanging modules',
        src: '/assets/portfolio/cad-wardrobe-front.png',
        kind: 'drawing',
        sheetCode: 'DWG 02',
        dimensions: '3419.01mm W × 1650mm H',
        notes: 'Organises short/long garment hanging bays flanking a central full-height dressing mirror, with tiered shoe and handbag shelving below.',
        aspect: 'landscape',
      },
      {
        id: 'cad-wardrobe-plan',
        title: 'U-Shaped Walk-in — Top Plan',
        subtitle: 'Floor layout coordinating perimeter cabinetry and central accessories island',
        src: '/assets/portfolio/cad-wardrobe-plan.png',
        kind: 'drawing',
        sheetCode: 'DWG 03',
        dimensions: '5487mm × 3657mm · Island 1369 × 628mm',
        notes: 'Ensures generous walk-around clearance on all three flanks while grouping daily accessories, belts, purses, and sandals by reach zone.',
        aspect: 'landscape',
      },
      {
        id: 'cad-wardrobe-side',
        title: 'Wardrobe Module — Side Elevation',
        subtitle: 'Cross-sectional depth study detailing vertical ergonomics and drawer clearances',
        src: '/assets/portfolio/cad-wardrobe-side.png',
        kind: 'drawing',
        sheetCode: 'DWG 04',
        dimensions: '650mm Depth × Full Height',
        notes: 'Specifies 300mm upper storage, 1000mm hanging zone, 450mm purse bay, 300mm sandal drawer, and 150mm plinth base.',
        aspect: 'portrait',
      },
    ],
  },
];

export const TECHNICAL_DRAWING_PLATES: (MediaPlate & { projectTitle: string; projectId: string; group: 'wardrobe' | 'residence' })[] = [
  ...PORTFOLIO_PROJECTS.find((p) => p.id === 'walk-in-wardrobe')!.plates.map((plate) => ({
    ...plate,
    projectTitle: 'Walk-in Wardrobe for Business Women',
    projectId: 'walk-in-wardrobe',
    group: 'wardrobe' as const,
  })),
  ...PORTFOLIO_PROJECTS.find((p) => p.id === '2bhk-residential')!
    .plates.filter((plate) => plate.kind === 'drawing')
    .map((plate) => ({
      ...plate,
      projectTitle: '2BHK Residence Working Drawings',
      projectId: '2bhk-residential',
      group: 'residence' as const,
    })),
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1bydesign',
    role: 'Interior Design Intern',
    studio: '1ByDesign',
    location: 'Gurugram',
    period: 'Aug 2026 – Present',
    highlights: [
      'Developed reception layouts, elevations, isometric drawings, and custom counter details.',
      'Assisted senior designers with renovation planning and client project presentations.',
    ],
  },
  {
    id: 'exp-mars',
    role: 'Interior Design Intern',
    studio: 'Mars Interior Turnkeys Solution',
    period: 'Feb 2026 – Jul 2026',
    highlights: [
      'Prepared detailed furniture layouts, product catalogues, and workshop production drawings.',
      'Curated materials and surface finishes and compiled structured presentation sheets.',
    ],
  },
  {
    id: 'exp-aura',
    role: 'Interior Design Intern',
    studio: 'Aura Alchemy Architectural Interior Design Studio',
    period: 'Oct 2025 – Jan 2026',
    highlights: [
      'Assisted on residential interiors, AutoCAD working drawings, and furniture space planning.',
      'Created curated mood boards, tactile material palettes, and visual client presentations.',
    ],
  },
];

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    id: 'edu-aaft',
    degree: 'Diploma in Interior Design',
    institution: 'AAFT University, Noida',
    period: '2025 – 2026',
  },
  {
    id: 'edu-ba',
    degree: "Bachelor's of Arts",
    institution: 'Magadh University, Bodh Gaya, Bihar',
    period: '2018 – 2022',
  },
  {
    id: 'edu-senior',
    degree: 'Senior Secondary',
    institution: 'Bihar Examination Selection Board, Bihar',
    period: '2016 – 2018',
  },
  {
    id: 'edu-secondary',
    degree: 'Secondary',
    institution: 'Bihar Examination Selection Board, Bihar',
    period: '2015 – 2016',
  },
];

export const SOFTWARE_SKILLS = [
  'AutoCAD',
  'SketchUp',
  '3ds Max',
  'Adobe Photoshop',
  'Canva',
  'MS PowerPoint',
  'BOQ (Basic)',
  'Flooring Layout',
];

export const DESIGN_SKILLS = [
  'Space Planning',
  'Furniture Design',
  'Working Drawings',
  'Material Selection',
  'Furniture Layout Planning',
  'Mood Boards',
  'Presentation Design',
  'Color Theory',
];
