export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  thickness: string;
  colors: ProductColor[];
  image: string;
  features: string[];
  ratePerSqFt: number;
}

export interface ServiceItem {
  id: string;
  name: string;
  badge: string;
  metric: string;
  short: string;
  details: string;
  highlights: string[];
}

export interface InstallationStep {
  step: number;
  title: string;
  desc: string;
  tag: string;
  precision: string;
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Residential' | 'Industrial' | 'Commercial';
  location: string;
  description: string;
  specs: string;
  image: string;
}

export interface TestimonialItem {
  name: string;
  location: string;
  role: string;
  comment: string;
  rating: number;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface VideoItem {
  id: string;
  title: string;
  duration: string;
  tag: string;
  camCode: string;
  frames: { image: string; caption: string }[];
  youtubeQueryUrl: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'Godavari Roofing Industries Pvt. Ltd.',
  shortName: 'GODAVARI ROOFING',
  subName: 'INDUSTRIES',
  iso: 'AN ISO 9001:2015 CERTIFIED COMPANY',
  partner: 'Official Authorised Partner — JSW Steel Ltd (JSW Indradhanush+)',
  logoUrl: '/images/logo-emblem.jpg',
  heroImage: '/images/hero-roof.jpg',
  factoryImage: '/images/factory-facility.jpg',
  beforeAsbestosImage: '/images/project-before-asbestos.jpg',
  phone: '+91 98886 86555',
  phoneRaw: '919888686555',
  email: 'godavariroofingindustries@gmail.com',
  address: '270-1, NH16, Opposite HP Petrol Pump, Ravulapalem, East Godavari District, Andhra Pradesh 533238',
  shortAddress: '270-1, NH16, Ravulapalem, AP',
  hours: 'Monday - Saturday: 8:30 AM - 7:30 PM | Sunday: Closed',
  coordinates: {
    lat: 16.7387402,
    lng: 81.8340553,
  },
  mapEmbed:
    'https://www.google.com/maps/embed?origin=mfe&pb=!1m4!2m1!1sGodavari+Roofing+Industries,+Ravulapalem,+Andhra+Pradesh+533238!5e0!6i15',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Godavari+Roofing+Industries+Ravulapalem&query_place_id=ChIJo-ANcLDBNzoR8h7aUOERfTA',
  whatsappBase: 'https://wa.me/919888686555',
};

export const STATS = [
  { label: 'Years of Excellence', value: 14, suffix: '+', unit: 'Years' },
  { label: 'Projects Completed', value: 2500, suffix: '+', unit: 'Roofs' },
  { label: 'Satisfied Customers', value: 2200, suffix: '+', unit: 'Clients' },
  { label: 'Roof Sheet Varieties', value: 18, suffix: '+', unit: 'Profiles' },
];

export const ABOUT_TABS = {
  story: {
    label: 'Our Story',
    content:
      '14+ years delivering JSW Steel roofing systems, tile profiles, and PEB structures built for South Indian weather.',
  },
  mission: {
    label: 'Mission',
    content:
      'Customer-first roofing with dependable weatherproofing, structural safety, and long-term value.',
  },
  vision: {
    label: 'Vision',
    content:
      'Raising architectural standards across residential, commercial, and industrial roofing.',
  },
};

export const ABOUT_CREDENTIALS = [
  'Authorised JSW Indradhanush+ Partner',
  'ISO 9001:2015 Quality Certified',
  'Custom C & Z Purlin Fabrication',
  '15+ Yr Anti-Corrosion Guarantee',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-roofing',
    name: 'Residential Roofing Solutions',
    badge: '01 • HOMES & VILLAS',
    metric: '3–5 Day Turnaround',
    short: 'Villa roofs, tile profiles & home sheds built for heat and coastal rain.',
    details: 'Insulated, leak-proof residential roofing installed cleanly in 3–5 days.',
    highlights: ['Mangalore Tile Look', 'Thermal Comfort', 'Zero-Leak Fastening'],
  },
  {
    id: 'commercial-industrial',
    name: 'Commercial & PEB Shed Solutions',
    badge: '02 • INDUSTRIAL & PEB',
    metric: '180 km/h Wind Rated',
    short: 'Turnkey PEB factory sheds, godowns, and heavy structural steel framing.',
    details: 'Custom wide-span trusses engineered for coastal wind loads and fast delivery.',
    highlights: ['C & Z Steel Trusses', 'Wide-Span Godowns', 'On-Time Handover'],
  },
  {
    id: 'renovation-restoration',
    name: 'Roof Renovation & Waterproof Coating',
    badge: '03 • RETROFIT & COATING',
    metric: '3x Anti-Rust Life',
    short: 'Safe asbestos replacement, leak proofing, and heat-reflective roof coatings.',
    details: 'Upgrade aging roofs without disruption using reflective PPGL sheets.',
    highlights: ['Asbestos Retrofit', 'Waterproof Seal', 'Heat-Reflective'],
  },
  {
    id: 'daylight-ventilation',
    name: 'Skylight & Ventilation Systems',
    badge: '04 • DAYLIGHT & AIRFLOW',
    metric: 'Up to 30% Energy Saved',
    short: 'UV polycarbonate skylights and zero-power turbo ventilators.',
    details: 'Cut daytime lighting and cooling costs by up to 30%.',
    highlights: ['85% Natural Light', 'Zero-Power Exhaust', '99% UV Shield'],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'color-coated-sheets',
    name: 'JSW Indradhanush+ Color Coated Sheets',
    category: 'Color Coated',
    description: 'Multi-layer UV-protected JSW steel sheets with high corrosion resistance.',
    thickness: '0.35mm - 0.80mm',
    colors: [
      { name: 'Tile Red', hex: '#B9382C' },
      { name: 'Royal Blue', hex: '#1E4C9A' },
      { name: 'Terracotta Orange', hex: '#D96B27' },
      { name: 'Turquoise Green', hex: '#0E7C6B' },
      { name: 'Off White', hex: '#E5E7EB' },
    ],
    image: '/images/product-color-sheets.jpg',
    features: [
      'Anti-Corrosive Primer Layer',
      'UV Resisting Paint',
      'High Tensile Steel Core',
      '15+ Years Warranty',
    ],
    ratePerSqFt: 85,
  },
  {
    id: 'tile-profile-sheets',
    name: 'Mangalore Tile Profile Roofing Sheets',
    category: 'Tile Profile',
    description: 'Traditional clay tile look with lightweight, high-strength coated steel.',
    thickness: '0.45mm - 0.60mm',
    colors: [
      { name: 'Terracotta Red', hex: '#C0482A' },
      { name: 'Deep Green', hex: '#14533B' },
      { name: 'Charcoal Slate', hex: '#374151' },
    ],
    image: '/images/product-tile-profile.jpg',
    features: [
      'Classic Clay Tile Look',
      'Zero Water Leakage',
      'Lightweight Structural Load',
      'Easy Fastening',
    ],
    ratePerSqFt: 105,
  },
  {
    id: 'cz-purlins',
    name: 'C & Z Galvanized Purlins',
    category: 'Structural Steel',
    description: 'High-tensile cold-formed steel purlins for strong, lightweight roof framing.',
    thickness: '1.5mm - 3.0mm',
    colors: [{ name: 'Galvanized Silver', hex: '#94A3B8' }],
    image: '/images/product-cz-purlins.jpg',
    features: [
      'Pre-punched Bolt Holes',
      'High Load-to-Weight Ratio',
      'Rust Inhibiting Coating',
      'Custom Length Cut',
    ],
    ratePerSqFt: 130,
  },
  {
    id: 'polycarbonate-sheets',
    name: 'Multiwall Polycarbonate Skylight Sheets',
    category: 'Polycarbonate',
    description: 'UV-stabilized clear and tinted skylight sheets for natural daylighting.',
    thickness: '2.0mm - 10.0mm',
    colors: [
      { name: 'Ocean Blue', hex: '#0284C7' },
      { name: 'Clear Glass', hex: '#E0F2FE' },
      { name: 'Bronze Tint', hex: '#92400E' },
      { name: 'Opal White', hex: '#F8FAFC' },
    ],
    image: '/images/product-polycarbonate.jpg',
    features: [
      '85% Light Transmission',
      '200x Stronger than Glass',
      '99% UV Blocking',
      'Impact Resistant',
    ],
    ratePerSqFt: 115,
  },
  {
    id: 'turbo-ventilators',
    name: 'Stainless Steel Wind-Driven Turbo Ventilators',
    category: 'Ventilation',
    description: 'Zero-electricity stainless steel rooftop fans for continuous airflow.',
    thickness: 'Grade 304 Stainless Steel',
    colors: [{ name: 'Metallic Silver', hex: '#CBD5E1' }],
    image: '/images/product-turbo-vent.jpg',
    features: [
      'Zero Electricity Cost',
      'Silent Sealed Bearings',
      'Rain-proof Louvers',
      '24/7 Air Exchange',
    ],
    ratePerSqFt: 75,
  },
  {
    id: 'ppgl-gl-coils',
    name: 'PPGL & Galvalume Coils',
    category: 'Raw Steel Coils',
    description: 'JSW PPGL and bare Galvalume coils with 55% Al-Zn protection.',
    thickness: '0.30mm - 1.20mm',
    colors: [
      { name: 'Aluzinc Silver', hex: '#9CA3AF' },
      { name: 'Custom Coated', hex: '#E87A14' },
    ],
    image: '/images/product-ppgl-coils.jpg',
    features: [
      '55% Al-Zn Alloy Coating',
      'Superior Thermal Reflectivity',
      'High Formability',
      'ASTM Standard Compliant',
    ],
    ratePerSqFt: 95,
  },
];

export const INSTALLATION_STEPS: InstallationStep[] = [
  {
    step: 1,
    title: 'Site Inspection & Laser Survey',
    desc: 'Laser measurement of roof span, slope, and anchor points.',
    tag: 'PHASE 01 • LASER SURVEY',
    precision: '±1mm Laser Accuracy',
    image: '/images/install-step-1.jpg',
  },
  {
    step: 2,
    title: 'Design & Material Selection',
    desc: 'Choosing JSW profile, gauge thickness, color, and purlin spacing.',
    tag: 'PHASE 02 • CAD BLUEPRINT',
    precision: 'JSW Indradhanush+ Spec',
    image: '/images/install-step-2.jpg',
  },
  {
    step: 3,
    title: 'Framework & Purlin Structure',
    desc: 'Installing C/Z galvanized purlins and welded steel rafters.',
    tag: 'PHASE 03 • STEEL SKELETON',
    precision: 'High-Tensile 550 MPa',
    image: '/images/install-step-3.jpg',
  },
  {
    step: 4,
    title: 'Underlayment & Waterproof Layer',
    desc: 'Laying thermal insulation felt and moisture barrier membrane.',
    tag: 'PHASE 04 • THERMAL BARRIER',
    precision: '100% Moisture Shield',
    image: '/images/install-step-4.jpg',
  },
  {
    step: 5,
    title: 'Sheet Installation & Interlock',
    desc: 'Precision sheet alignment with anti-capillary lap interlocking.',
    tag: 'PHASE 05 • SHEET CLADDING',
    precision: 'Anti-Capillary Lock',
    image: '/images/install-step-5.jpg',
  },
  {
    step: 6,
    title: 'Fasteners & Ridge Capping',
    desc: 'EPDM crest screws, ridge caps, and rain gutters.',
    tag: 'PHASE 06 • STORM LOCK',
    precision: 'EPDM Leakproof Seal',
    image: '/images/install-step-6.jpg',
  },
  {
    step: 7,
    title: 'Quality Check & Handover',
    desc: 'Water spray leak check and 15-year warranty handover.',
    tag: 'PHASE 07 • ISO HANDOVER',
    precision: '15+ Yr Warranty Issued',
    image: '/images/install-step-7.jpg',
  },
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'JSW Steel Sheet Manufacturing & Installation',
    duration: '01:45',
    tag: 'LIVE SITE FOOTAGE',
    camCode: 'CAM 01 • ROLL-FORMING LINE',
    frames: [
      { image: '/images/factory-facility.jpg', caption: 'CNC Roll-Forming of JSW Coils' },
      { image: '/images/product-ppgl-coils.jpg', caption: '55% Al-Zn Galvalume Master Coils' },
      { image: '/images/product-color-sheets.jpg', caption: 'UV Color Coated Sheet Profiles' },
    ],
    youtubeQueryUrl: 'https://www.youtube.com/results?search_query=JSW+Indradhanush+roofing+sheet+installation',
    description: 'Precision roll-forming and JSW sheet installation by our crew.',
  },
  {
    id: 'vid-2',
    title: 'Aerial View of Metal Roof Installation',
    duration: '02:10',
    tag: 'CREW IN ACTION',
    camCode: 'CAM 02 • ARCHITECTURAL ROOFING',
    frames: [
      { image: '/images/hero-roof.jpg', caption: 'Villa Tile & Color-Coated Roof Finish' },
      { image: '/images/product-tile-profile.jpg', caption: 'Crest-Locked Seam Protection' },
      { image: '/images/project-skylight-canopy.jpg', caption: 'UV Skylight Integration' },
    ],
    youtubeQueryUrl: 'https://www.youtube.com/results?search_query=metal+roof+tile+profile+installation+India',
    description: 'Fast 3–5 day residential and commercial metal roof installation.',
  },
  {
    id: 'vid-3',
    title: 'Pre-Engineered Building Steel Truss Erection',
    duration: '01:55',
    tag: 'PEB ENGINEERING',
    camCode: 'CAM 03 • PEB TRUSS RIGGING',
    frames: [
      { image: '/images/product-cz-purlins.jpg', caption: 'Cold-Rolled C & Z Purlin Framing' },
      { image: '/images/project-peb-warehouse.jpg', caption: '15,000 Sq Ft Warehouse Cladding' },
      { image: '/images/product-turbo-vent.jpg', caption: 'Grade 304 Turbo Ventilator Array' },
    ],
    youtubeQueryUrl: 'https://www.youtube.com/results?search_query=PEB+warehouse+steel+truss+roof+installation',
    description: 'Heavy C & Z purlin trusses built for coastal wind loads.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Modern Villa Tile Profile Roof',
    category: 'Residential',
    location: 'Rajahmundry',
    description: 'Terracotta tile profile sheets with custom ridge capping.',
    specs: '2,400 Sq. Ft. • 0.50mm Tile Profile',
    image: '/images/hero-roof.jpg',
  },
  {
    id: 'proj-2',
    title: '15,000 Sq Ft PEB Warehouse Shed',
    category: 'Industrial',
    location: 'Ravulapalem',
    description: 'Heavy C&Z purlin warehouse with 18 turbo ventilators.',
    specs: '15,000 Sq. Ft. • 18 Turbo Vents',
    image: '/images/project-peb-warehouse.jpg',
  },
  {
    id: 'proj-3',
    title: 'Commercial Complex Skylight Canopy',
    category: 'Commercial',
    location: 'Kakinada',
    description: 'Multiwall polycarbonate skylight canopy over steel arches.',
    specs: '4,800 Sq. Ft. • 6mm UV Polycarbonate',
    image: '/images/project-skylight-canopy.jpg',
  },
  {
    id: 'proj-4',
    title: 'Color Coated Shed Addition',
    category: 'Residential',
    location: 'Amalapuram',
    description: 'Royal Blue JSW coated sheets over steel truss porch.',
    specs: '1,650 Sq. Ft. • Royal Blue 0.45mm',
    image: '/images/product-color-sheets.jpg',
  },
  {
    id: 'proj-5',
    title: 'Factory Roof Renovation',
    category: 'Industrial',
    location: 'Rajahmundry',
    description: 'Asbestos-to-PPGL heat-reflective factory roof upgrade.',
    specs: '9,200 Sq. Ft. • Asbestos Retrofit',
    image: '/images/factory-facility.jpg',
  },
  {
    id: 'proj-6',
    title: 'Agricultural Storage Godown',
    category: 'Industrial',
    location: 'Tanuku',
    description: 'Turnkey PEB godown with leakproof crest fastening.',
    specs: '12,000 Sq. Ft. • Turnkey PEB',
    image: '/images/product-ppgl-coils.jpg',
  },
];

export const ADVANTAGES = [
  {
    title: 'ISO 9001:2015 Certified',
    desc: 'Strict quality and safety compliance across every build.',
    tag: 'QUALITY CODE',
  },
  {
    title: 'Official JSW Steel Partner',
    desc: '100% genuine JSW Indradhanush+ color-coated sheets.',
    tag: 'AUTHENTIC SUPPLY',
  },
  {
    title: 'Trained & Certified Crew',
    desc: 'In-house welders, riggers, and crest-fastening specialists.',
    tag: 'IN-HOUSE TEAM',
  },
  {
    title: '3x Anti-Rust Durability',
    desc: '55% Al-Zn Galvalume core built for coastal monsoons.',
    tag: 'COASTAL SHIELD',
  },
  {
    title: 'Rapid Project Handover',
    desc: 'Most residential roofs completed within 3–5 days.',
    tag: '3–5 DAYS',
  },
  {
    title: 'Direct Factory Pricing',
    desc: 'Transparent mill-direct rates with zero middlemen.',
    tag: 'FACTORY DIRECT',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'K. Venkateswara Rao',
    location: 'Rajahmundry',
    role: 'Residential House Owner',
    comment: 'Clean JSW tile profile work and super accurate framing for our villa roof.',
    rating: 5,
  },
  {
    name: 'Srinivas Reddy',
    location: 'Ravulapalem',
    role: 'Rice Mill Owner',
    comment:
      'Our 15,000 sq ft godown stays noticeably cooler after installing their sheets and vents.',
    rating: 5,
  },
  {
    name: 'P. Ramesh Kumar',
    location: 'Kakinada',
    role: 'Commercial Complex Builder',
    comment: 'Delivered our commercial shed ahead of schedule with transparent pricing.',
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    q: 'Why choose JSW Indradhanush+ sheets?',
    a: 'Zinc-aluminum alloy core and UV-resistant paint give up to 3x longer rust life than ordinary GI sheets.',
  },
  {
    q: 'Do you handle both supply and installation?',
    a: 'Yes, we handle structural purlin framing, JSW sheet supply, installation, and maintenance.',
  },
  {
    q: 'How long does a residential roof take?',
    a: 'Most homes (1,000–3,000 sq. ft.) are completed within 3 to 5 working days.',
  },
];
