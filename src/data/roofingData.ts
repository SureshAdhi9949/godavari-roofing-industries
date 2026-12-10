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
  address: '270-1, NH16, Opposite HP Petrol Pump, Ravulapalem, East Godavari District, Andhra Pradesh 533238',
  shortAddress: '270-1, NH16, Ravulapalem, AP',
  hours: 'Monday - Saturday: 8:30 AM - 7:30 PM | Sunday: Closed',
  mapEmbed:
    'https://maps.google.com/maps?q=GODAVARI%20ROOFING%20INDUSTRIES%20270-1%2C%20NH16%2C%20opposite%20HP%20PETROL%20PUMP%2C%20Ravulapalem%2C%20Andhra%20Pradesh%20533238&t=m&z=14&output=embed&iwloc=near',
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
      'Godavari Roofing Industries is a leading provider of high-quality roofing solutions, committed to excellence, structural safety, and customer satisfaction across Andhra Pradesh and South India. Built on over 14 years of structural engineering expertise, we partner with industry leaders like JSW Steel to deliver weather-defying roofing systems designed for homes, commercial complexes, and industrial warehouses.',
  },
  mission: {
    label: 'Mission',
    content:
      'To provide a seamless and professional roofing and structural steel experience that places customer satisfaction, weatherproofing performance, and long-term durability at the center of every project.',
  },
  vision: {
    label: 'Vision',
    content:
      'To elevate the architectural standard of residential, commercial, and industrial roofing through innovative materials, precision craftsmanship, and sustainable practices.',
  },
};

export const ABOUT_CREDENTIALS = [
  'Authorised Partner for JSW Indradhanush+ Color Coated Sheets',
  'ISO 9001:2015 Quality & Safety Management Certified',
  'Custom Cold-Rolled C & Z Galvanized Steel Purlin Fabrication',
  '2,500+ Completed Projects Across Residential & PEB Structures',
  '15+ Years Product Weathering & Anti-Corrosion Guarantee',
  'Expert In-House Structural Framing & Certified Welding Crew',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-roofing',
    name: 'Residential Roofing Solutions',
    badge: '01 • HOMES & VILLAS',
    metric: '3–5 Day Turnaround',
    short:
      'Complete home roofing installations, villa shed additions, and architectural tile profile roofing tailored for longevity and curb appeal.',
    details:
      'We transform residential spaces with durable, insulated, and aesthetically pleasing roofing systems engineered to withstand intense tropical heat and heavy coastal monsoon rain.',
    highlights: ['Mangalore Tile Profiles', 'Thermal Comfort Insulation', 'Zero-Leak Crest Fastening'],
  },
  {
    id: 'commercial-industrial',
    name: 'Commercial & PEB Shed Solutions',
    badge: '02 • INDUSTRIAL & PEB',
    metric: '180 km/h Wind Rated',
    short:
      'Turnkey Pre-Engineered Building (PEB) roofs, factory sheds, agricultural godowns, and warehouse structural steel framing.',
    details:
      'Custom engineered industrial roofing projects delivered on tight schedules with zero compromise on wind-load safety and structural integrity.',
    highlights: ['Heavy C & Z Steel Trusses', 'Wide-Span Godown Roofs', 'Turnkey On-Time Delivery'],
  },
  {
    id: 'renovation-restoration',
    name: 'Roof Renovation & Waterproof Coating',
    badge: '03 • RETROFIT & COATING',
    metric: '3x Anti-Rust Life',
    short:
      'Replacing old asbestos/corrosion sheets, applying elastomeric waterproof coatings, and retrofitting existing roof structures.',
    details:
      'Breathe new life into aging roofs with non-disruptive sheet replacement, leak proofing, and heat-reflective roof coatings.',
    highlights: ['Safe Asbestos Replacement', 'Elastomeric Leak Barrier', 'Heat-Reflective PPGL'],
  },
  {
    id: 'daylight-ventilation',
    name: 'Skylight & Ventilation Systems',
    badge: '04 • DAYLIGHT & AIRFLOW',
    metric: 'Up to 30% Energy Saved',
    short:
      'Integration of polycarbonate skylight strips and wind-driven turbo ventilators for natural lighting and temperature control.',
    details:
      'Reduce energy bills by up to 30% by combining high-transmission daylighting sheets with self-driven roof exhaust fans.',
    highlights: ['85% Natural Daylighting', 'Zero-Electricity Exhaust', '99% UV Block Shields'],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'color-coated-sheets',
    name: 'JSW Indradhanush+ Color Coated Sheets',
    category: 'Color Coated',
    description:
      'Advanced multi-layer protected color coated steel sheets offering superior corrosion resistance, high solar reflectance, and vibrant long-lasting aesthetic appeal.',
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
    description:
      'Combines the traditional elegance of clay roof tiles with the high structural strength and lightweight advantage of modern prepainted metal sheets.',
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
    description:
      'High-tensile cold-formed steel C and Z purlins designed for optimal roof structural framing, providing maximum support with reduced overall steel weight.',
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
    description:
      'Ultra-durable, UV-stabilized clear and tinted polycarbonate sheets designed for natural daylighting in industrial sheds, verandas, and skylights.',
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
    description:
      'Eco-friendly, zero-electricity rooftop exhaust ventilators that continuously draw out hot air, fumes, and humidity from warehouses and factories.',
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
    description:
      'Premium grade Pre-Painted Galvalume (PPGL) and Bare Galvalume steel coils manufactured by JSW Steel for roll-forming and industrial cladding.',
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
    title: 'Site Inspection & Digital Measurement',
    desc: 'Laser measurement of span, slope gradient, wall anchor points, and structural load analysis.',
    tag: 'PHASE 01 • LASER SURVEY',
    precision: '±1mm Laser Accuracy',
  },
  {
    step: 2,
    title: 'Design & Material Selection',
    desc: 'Custom selection of JSW sheet profiles, gauge thickness, color finish, and purlin spacing.',
    tag: 'PHASE 02 • CAD BLUEPRINT',
    precision: 'JSW Indradhanush+ Spec',
  },
  {
    step: 3,
    title: 'Framework & Purlin Structure',
    desc: 'Erection of high-strength C/Z galvanized purlins and heavy-duty steel rafters with precision welding.',
    tag: 'PHASE 03 • STEEL SKELETON',
    precision: 'High-Tensile 550 MPa',
  },
  {
    step: 4,
    title: 'Underlayment & Waterproof Layer',
    desc: 'Laying anti-condensation thermal insulation felt and leak-barrier membrane.',
    tag: 'PHASE 04 • THERMAL BARRIER',
    precision: '100% Moisture Shield',
  },
  {
    step: 5,
    title: 'Sheet Installation & Interlock',
    desc: 'Precision sliding and lap-interlocking of color coated sheets with crest sealing.',
    tag: 'PHASE 05 • SHEET CLADDING',
    precision: 'Anti-Capillary Lock',
  },
  {
    step: 6,
    title: 'Fasteners, Flashing & Ridge Capping',
    desc: 'Securing with EPDM washer self-drilling screws, installing custom ridge caps and gutter downspouts.',
    tag: 'PHASE 06 • STORM LOCK',
    precision: 'EPDM Leakproof Seal',
  },
  {
    step: 7,
    title: 'Final Quality Check & Handover',
    desc: 'Water spray leak testing, alignment inspection, cleanup, and issuance of warranty certificate.',
    tag: 'PHASE 07 • ISO HANDOVER',
    precision: '15+ Yr Warranty Issued',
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
      { image: '/images/factory-facility.jpg', caption: 'CNC Roll-Forming of JSW Indradhanush+ Coils' },
      { image: '/images/product-ppgl-coils.jpg', caption: '55% Al-Zn Galvalume Master Coil Inspection' },
      { image: '/images/product-color-sheets.jpg', caption: 'Multi-Layer UV Color Coated Profile Precision' },
    ],
    youtubeQueryUrl: 'https://www.youtube.com/results?search_query=JSW+Indradhanush+roofing+sheet+installation',
    description: 'Precision roll-formed sheet placement and structural truss alignment by our certified crew.',
  },
  {
    id: 'vid-2',
    title: 'Aerial View of Metal Roof Installation',
    duration: '02:10',
    tag: 'CREW IN ACTION',
    camCode: 'CAM 02 • ARCHITECTURAL ROOFING',
    frames: [
      { image: '/images/hero-roof.jpg', caption: 'Villa Mangalore Tile & Color-Coated Roof Finish' },
      { image: '/images/product-tile-profile.jpg', caption: 'Crest-Locked Anti-Capillary Seam Protection' },
      { image: '/images/project-skylight-canopy.jpg', caption: 'UV-Stabilized Skylight Integration' },
    ],
    youtubeQueryUrl: 'https://www.youtube.com/results?search_query=metal+roof+tile+profile+installation+India',
    description: 'High-speed installation workflow achieving 3–5 day residential and rapid commercial turnarounds.',
  },
  {
    id: 'vid-3',
    title: 'Pre-Engineered Building Steel Truss Erection',
    duration: '01:55',
    tag: 'PEB ENGINEERING',
    camCode: 'CAM 03 • PEB TRUSS RIGGING',
    frames: [
      { image: '/images/product-cz-purlins.jpg', caption: 'Cold-Rolled C & Z Purlin Bolted Framing' },
      { image: '/images/project-peb-warehouse.jpg', caption: '15,000 Sq Ft Industrial Warehouse Cladding' },
      { image: '/images/product-turbo-vent.jpg', caption: 'Grade 304 Stainless Steel Turbo Ventilator Array' },
    ],
    youtubeQueryUrl: 'https://www.youtube.com/results?search_query=PEB+warehouse+steel+truss+roof+installation',
    description: 'Heavy-duty cold-rolled C & Z purlin framework engineered for Godavari coastal wind loads.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Modern Villa Tile Profile Roof',
    category: 'Residential',
    location: 'Rajahmundry',
    description: 'Installed JSW Indradhanush+ terracotta tile profile metal sheets with custom ridge capping.',
    specs: '2,400 Sq. Ft. • 0.50mm Tile Profile',
    image: '/images/hero-roof.jpg',
  },
  {
    id: 'proj-2',
    title: '15,000 Sq Ft PEB Warehouse Shed',
    category: 'Industrial',
    location: 'Ravulapalem',
    description: 'Heavy-duty C&Z purlin framing with stainless steel wind-driven turbo ventilators.',
    specs: '15,000 Sq. Ft. • 18 Turbo Vents',
    image: '/images/project-peb-warehouse.jpg',
  },
  {
    id: 'proj-3',
    title: 'Commercial Complex Skylight Canopy',
    category: 'Commercial',
    location: 'Kakinada',
    description: 'Polycarbonate multiwall daylighting sheets over structural steel arches.',
    specs: '4,800 Sq. Ft. • 6mm UV Polycarbonate',
    image: '/images/project-skylight-canopy.jpg',
  },
  {
    id: 'proj-4',
    title: 'Color Coated Shed Addition',
    category: 'Residential',
    location: 'Amalapuram',
    description: 'Royal Blue color coated JSW steel sheets over steel truss porch.',
    specs: '1,650 Sq. Ft. • Royal Blue 0.45mm',
    image: '/images/product-color-sheets.jpg',
  },
  {
    id: 'proj-5',
    title: 'Factory Roof Renovation',
    category: 'Industrial',
    location: 'Rajahmundry',
    description: 'Replaced old corrugated asbestos with heat-reflective PPGL sheets.',
    specs: '9,200 Sq. Ft. • Asbestos Retrofit',
    image: '/images/factory-facility.jpg',
  },
  {
    id: 'proj-6',
    title: 'Agricultural Storage Godown',
    category: 'Industrial',
    location: 'Tanuku',
    description: 'Full PEB structural steel erection with leakproof crest fastening.',
    specs: '12,000 Sq. Ft. • Turnkey PEB',
    image: '/images/product-ppgl-coils.jpg',
  },
];

export const ADVANTAGES = [
  {
    title: 'ISO 9001:2015 Certified',
    desc: 'Certified manufacturing & structural framing processes ensuring strict compliance with Indian standard codes.',
    tag: 'QUALITY CODE',
  },
  {
    title: 'Official JSW Steel Partner',
    desc: 'Direct partnership with JSW Steel Ltd guaranteeing authentic JSW Indradhanush+ color-coated sheets.',
    tag: 'AUTHENTIC SUPPLY',
  },
  {
    title: 'Trained & Certified Crew',
    desc: 'In-house certified welders, structural riggers, and crest-fastening specialists for safe execution.',
    tag: 'IN-HOUSE TEAM',
  },
  {
    title: '3x Anti-Rust Durability',
    desc: 'Galvalume 55% Al-Zn alloy coating layer providing superior corrosion resistance against heavy monsoon rains.',
    tag: 'COASTAL SHIELD',
  },
  {
    title: 'Rapid Project Handover',
    desc: 'Streamlined fabrication & delivery ensures fast installation (most residential projects completed in 3-5 days).',
    tag: '3–5 DAYS',
  },
  {
    title: 'Direct Factory Pricing',
    desc: 'Transparent pricing with no middleman markup, giving you maximum structural value for your budget.',
    tag: 'FACTORY DIRECT',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'K. Venkateswara Rao',
    location: 'Rajahmundry',
    role: 'Residential House Owner',
    comment:
      'Godavari Roofing installed tile profile sheets for our modern villa roof. The quality of JSW sheets and the precision of their framing crew is top-notch!',
    rating: 5,
  },
  {
    name: 'Srinivas Reddy',
    location: 'Ravulapalem',
    role: 'Rice Mill Owner',
    comment:
      "We covered our 15,000 sq ft industrial godown with Godavari Roofing's color-coated sheets and turbo ventilators. Heat inside dropped significantly!",
    rating: 5,
  },
  {
    name: 'P. Ramesh Kumar',
    location: 'Kakinada',
    role: 'Commercial Complex Builder',
    comment:
      'Their team completed our commercial shed ahead of deadline. Prompt service, transparent pricing, and genuine ISO certified quality.',
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    q: 'What makes JSW Indradhanush+ color coated sheets superior?',
    a: 'JSW Indradhanush+ sheets use advanced zinc-aluminum alloy coating with UV-resistant paint technology, ensuring up to 3x longer life against rust compared to ordinary GI sheets.',
  },
  {
    q: 'Do you provide installation services along with material supply?',
    a: 'Yes! We offer complete turnkey services including structural purlin fabrication, sheet supply, professional installation, and post-installation maintenance.',
  },
  {
    q: 'How long does a typical residential metal roof installation take?',
    a: 'Most residential roofs (1,000 to 3,000 sq. ft.) are fabricated and fully installed within 3 to 5 working days depending on structural design complexity.',
  },
  {
    q: 'Can polycarbonate sheets withstand extreme hail and wind?',
    a: 'Yes, high-grade polycarbonate sheets are up to 200 times stronger than glass and engineered to withstand high wind velocity and heavy impacts.',
  },
];
