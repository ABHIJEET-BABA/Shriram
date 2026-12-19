import heroResidenceImg from '../assets/images/hero_modern_residence_1797529512170.jpg';
import aerialEnclaveImg from '../assets/images/aerial_villa_enclave_1797529511812.jpg';
import interiorLivingImg from '../assets/images/interior_luxury_living_1797529512061.jpg';
import commercialTowerImg from '../assets/images/noida_commercial_tower_1797529511015.jpg';
import consultationPortraitImg from '../assets/images/client_consultation_portrait_1797529513398.jpg';
import familyEveningImg from '../assets/images/warm_family_home_evening_1797529514851.jpg';

const BASE = import.meta.env.BASE_URL;

export const IMAGES = {
  heroResidence: heroResidenceImg,
  aerialSunsetFarmhouse: `${BASE}assets/hero/aerial-sunset-farmhouse.jpg`,
  aerialResidentialArea: `${BASE}assets/hero/aerial-residential-area.jpg`,
  aerialEnclave: aerialEnclaveImg,
  interiorLiving: interiorLivingImg,
  commercialTower: commercialTowerImg,
  consultationPortrait: consultationPortraitImg,
  familyEvening: familyEveningImg,
} as const;

export interface EstateShowcaseItem {
  id: string;
  category: 'Farmhouses' | 'Villas' | 'Farmlands';
  title: string;
  location: string;
  corridor: string;
  area: string;
  spec: string;
  description: string;
  image: string;
}

export const ESTATE_CAROUSEL_ITEMS: EstateShowcaseItem[] = [
  {
    id: 'fh-sec135',
    category: 'Farmhouses',
    title: 'Sunset Pavilion & Infinity Pool Farmhouse',
    location: 'Sector 135, Noida Expressway',
    corridor: 'Noida',
    area: '1.5 Acre Estate',
    spec: 'Private Pool · Landscaped Orchard',
    description:
      'Gated green estate minutes from Noida–Greater Noida Expressway featuring contemporary glass living pavilions, deck lounge, and mature fruit trees.',
    image: IMAGES.aerialSunsetFarmhouse,
  },
  {
    id: 'villa-alpha2',
    category: 'Villas',
    title: 'Alpha-II Luxury Independent Corner Villa',
    location: 'Sector Alpha-II, Greater Noida',
    corridor: 'Greater Noida',
    area: '300 Sq. Mtr.',
    spec: '12 Mtr Wide Road · Vastu Corner',
    description:
      'Architect-designed independent kothi & villa with private lawn, double-height living room, wide avenue access, and ready authority mutation.',
    image: IMAGES.aerialEnclave,
  },
  {
    id: 'farm-yeida',
    category: 'Farmlands',
    title: 'Jewar Corridor Organic Investment Farmland',
    location: 'Yamuna Expressway Growth Belt',
    corridor: 'Yamuna Expressway',
    area: '2 – 10 Acre Parcels',
    spec: 'Clear Title · Boundary & Approach Road',
    description:
      'Fertile, cleanly demarcated agricultural and weekend farmland holdings positioned along the high-appreciation Noida International Airport corridor.',
    image: IMAGES.heroResidence,
  },
  {
    id: 'fh-yamuna',
    category: 'Farmhouses',
    title: 'Weekend Courtyard & Verandah Farmhouse',
    location: 'Yamuna Green Belt, Greater Noida',
    corridor: 'Greater Noida',
    area: '2.0 Acre Estate',
    spec: '360° Lawn · Solar & Borewell Ready',
    description:
      'Serene private retreat built for family gatherings and organic living, complete with stone pathways, outdoor dining deck, and round-the-clock security.',
    image: IMAGES.familyEvening,
  },
  {
    id: 'villa-gyc',
    category: 'Villas',
    title: 'Gaur Yamuna City Township Signature Villa',
    location: 'Gaur Yamuna City, Yamuna Expressway',
    corridor: 'Yamuna Expressway',
    area: '250 Sq. Mtr.',
    spec: 'Gated Township · Clubhouse Access',
    description:
      'Ready-to-move luxury villa inside a lush integrated township with tree-lined avenues, lake park proximity, and seamless expressway connectivity.',
    image: IMAGES.interiorLiving,
  },
  {
    id: 'farm-sikandrabad',
    category: 'Farmlands',
    title: 'Sikandrabad Highway Prime Farmland',
    location: 'Sikandrabad Corridor, UP',
    corridor: 'Sikandrabad',
    area: '1 – 5 Bigha Holdings',
    spec: 'Registry Ready · 40 Ft Approach Road',
    description:
      'Verified agricultural land parcels ideal for boutique farmhouses, nurseries, or long-term land banking with complete legal due diligence.',
    image: IMAGES.commercialTower,
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Share Requirements.',
    description:
      'Tell us your budget, preferred corridor, and residential or commercial goals.',
  },
  {
    number: '02',
    title: 'Free Site Visit.',
    description:
      'We arrange personalised tours to carefully shortlisted, RERA-verified properties.',
  },
  {
    number: '03',
    title: 'Documentation.',
    description:
      'Our team verifies authority clearances, title history, and assists with complete paperwork.',
  },
  {
    number: '04',
    title: 'Possession.',
    description:
      'From registry and mutation to final key handover, we stay beside you at every step.',
  },
];

export type CorridorMapId =
  | 'noida'
  | 'greater-noida'
  | 'yamuna-expressway'
  | 'veda-farms'
  | 'virasat-forest-farms'
  | 'velotech-city'
  | 'vistara-forest-farms'
  | 'vayora-valley'
  | 'vista-homes'
  | 'velora-residences'
  | 'bhimtal-villas'
  | 'corbett-county'
  | 'braj-vrindaan'
  | 'amrala-msme';

export interface CorridorMap {
  id: CorridorMapId;
  group: 'corridor' | 'project';
  name: string;
  subtitle: string;
  summary: string;
  phone: string;
  keySectors: string[];
  connectivity: string[];
  propertyMix: string;
}

export const CORRIDOR_MAPS: CorridorMap[] = [
  {
    id: 'noida',
    group: 'corridor',
    name: 'Noida',
    subtitle: 'Master Plan 2031 · Metro-Connected Sectors',
    summary:
      'Explore 850+ verified projects across established residential sectors, expressway commercial towers, and high-ROI investment corridors.',
    phone: '+91 99111 07555',
    keySectors: ['Sector 132 (Head Office)', 'Sector 90 (Bhutani Alphathum)', 'Sector 150 Sports City', 'Noida Expressway'],
    connectivity: ['Aqua Line & Blue Line Metro', 'DND Flyway & Noida Expressway', 'FNG Corridor'],
    propertyMix: 'Luxury Apartments · Commercial Suites · Independent Kothis',
  },
  {
    id: 'greater-noida',
    group: 'corridor',
    name: 'Greater Noida',
    subtitle: 'Planned Townships · Alpha, Beta, Eta & Techzone IV',
    summary:
      'Discover wide-road plotted sectors, modern gated townships, luxury independent kothis, and thriving IT/retail hubs in Noida Extension.',
    phone: '+91 99111 07555',
    keySectors: ['Alpha-I Commercial Belt', 'Alpha-II Residential Kothis', 'Sector Eta-1', 'Techzone IV (Golden I)'],
    connectivity: ['Pari Chowk Hub', 'Aqua Line Extension', 'Eastern Peripheral Expressway'],
    propertyMix: 'Independent Kothis · Plotted Sectors · Retail & IT Spaces',
  },
  {
    id: 'yamuna-expressway',
    group: 'corridor',
    name: 'Yamuna Expressway',
    subtitle: 'YEIDA Master Plan · Jewar International Airport Corridor',
    summary:
      'High-appreciation residential plots, Gaur Yamuna City townships, industrial parks, and logistics warehouses near Noida International Airport.',
    phone: '+91 99111 07555',
    keySectors: ['Gaur Yamuna City', 'YEIDA Sector 18 & 20', 'Film City & Medical Park', 'Sikandrabad Industrial Belt'],
    connectivity: ['6-Lane Yamuna Expressway', 'Noida International Airport (Jewar)', 'Dedicated Freight Corridor'],
    propertyMix: 'YEIDA Plots · Township Villas · Industrial & Warehouse Land',
  },
  {
    id: 'braj-vrindaan',
    group: 'project',
    name: 'Braj Vrindaan',
    subtitle: 'Sector 02 Layout · 333-Acre Township · Raal Road, Vrindavan',
    summary:
      'Pre-launch plotted township by Vrindaan Infrastructure featuring a 100 ft boulevard, 9 m internal roads, 2-acre Nidhi-Van park, clubhouse, hotel & school.',
    phone: '+91 99111 07555',
    keySectors: ['145 – 350 sq yd Plot Blocks', '100 ft Main Boulevard', '2-Acre Nidhi-Van Park', 'Clubhouse & Commercial Plaza'],
    connectivity: ['Raal Road, Vrindavan', 'Yamuna Expressway Approach', '9 m Internal Sector Roads'],
    propertyMix: 'Residential Plots · ₹52,000 / sq yd Pre-Launch · ₹5 Lakh EOI',
  },
  {
    id: 'bhimtal-villas',
    group: 'project',
    name: 'Bhimtal Villas',
    subtitle: 'Site Enclave · 33 North-Facing Villas · Bhimtal, Uttarakhand',
    summary:
      'Vastu-planned stone & timber duplex villas 1.5 km from Bhimtal Lake on 240 & 600 sq yd plots with 5 ready-to-move units and private gardens.',
    phone: '+91 99111 07555',
    keySectors: ['Phase I: 5 Ready-to-Move Villas', '240 sq yd 3BHK Duplex Enclave', '600 sq yd Estate Plots', '100% North-Facing Layout'],
    connectivity: ['1.5 km from Bhimtal Lake', 'Nainital District Hill Road', 'Kathgodam Rail Approach'],
    propertyMix: 'Luxury Hill Villas · Starting ₹2.75 Cr* · Private Garden (~875 sq ft)',
  },
  {
    id: 'amrala-msme',
    group: 'project',
    name: 'Amrala MSME',
    subtitle: 'Demarcation Layout · 161 Industrial Plots + 3 Commercial Blocks',
    summary:
      'Master-planned industrial park on Bhojpur–Pilkhuwa Road featuring 250, 500 & 1,000 sq yd industrial plots and C-1, C-2 & C-3 commercial frontage.',
    phone: '+91 99111 07555',
    keySectors: ['161 Numbered Industrial Plots', 'Commercial Blocks C-1, C-2 & C-3', '100 ft Commercial Frontage', '80 / 60 / 50 / 40 ft Internal Roads'],
    connectivity: ['Bhojpur–Pilkhuwa Road, Amrala', '~11 km Namo Bharat Modinagar North', 'Delhi–Meerut Exp. (Bhojpur Exit)'],
    propertyMix: 'Industrial ₹20,000–₹25,000/sq yd · Commercial ₹30,000/sq yd',
  },
  {
    id: 'corbett-county',
    group: 'project',
    name: 'Corbett County',
    subtitle: '18-Acre Estate Plan · RERA: UKREP08250000669',
    summary:
      'Gated resort-style villa community by Belvoir Realty at Bail Parao featuring Sylvian & Elysian Villas, 12 m main road, orchard & 50+ amenity clubhouse.',
    phone: '+91 99111 07555',
    keySectors: ['Sylvian Villas Collection', 'Elysian Villas (Phase 2)', 'Clubhouse (50+ Amenities)', 'Two Parks & Community Orchard'],
    connectivity: ['Bail Parao, Ramnagar–Kaladhungi Rd', '14 km Ramnagar Stn & Corbett Falls', '63 km Pantnagar Airport'],
    propertyMix: 'Fully Furnished Resort Villas · From ₹38,500 / sq yd Basic Price',
  },
  {
    id: 'velora-residences',
    group: 'project',
    name: 'Velora Residences',
    subtitle: 'Corridor Location Plan · Noida Extension, UP',
    summary:
      'Upcoming residential enclave in Noida Extension positioned between Noida and Greater Noida with verified title paperwork and free weekend site visits.',
    phone: '+91 99111 07555',
    keySectors: ['Residential Tower Precinct', 'Central Green & Arrival Court', 'Noida Extension Main Spine', 'Close to Noida & Greater Noida'],
    connectivity: ['Noida Extension Link Corridor', 'NH-24 & FNG Access', 'Direct Noida / Greater Noida Drive'],
    propertyMix: 'Premium Residences · Starting ₹91.00 Lakh* · Weekend Visits',
  },
  {
    id: 'vistara-forest-farms',
    group: 'project',
    name: 'Vistara Forest Farms',
    subtitle: 'Survey Layout · 40.38 Bigha · 29 Farmhouse Plots · Dehradun',
    summary:
      'Gated farmhouse community at Ganeshpur, Biharigarh with 30 ft paved internal roads, immediate registry & mutation, 2 km from Delhi–Dehradun Expressway.',
    phone: '+91 99111 07555',
    keySectors: ['29 Plots (400 – 1,287 sq yd)', '30 ft Paved Internal Road', 'Gated Security Entry', 'Forest Edge Doon Valley Belt'],
    connectivity: ['2 km Ganeshpur Toll Plaza', 'Delhi–Dehradun Expressway', '~2 hr 20 min from Delhi NCR'],
    propertyMix: 'Farmhouse Plots · ₹18,000 / sq yd · Starting ₹72.00 Lakh*',
  },
  {
    id: 'veda-farms',
    group: 'project',
    name: 'Veda Farms',
    subtitle: 'Farmland Layout · 1,008 sq yd Plots · TechZone, Greater Noida',
    summary:
      'Yamuna Expressway corridor farmland plots featuring 35 ft internal roads, organic greenery, and ₹8,000 / sq yd base rate starting at ₹80.64 Lakh*.',
    phone: '+91 99111 07555',
    keySectors: ['1,008 sq yd Standard Plots', '35 ft Internal Access Roads', 'Organic Lawn & Gazebo Enclave', 'TechZone Green Belt'],
    connectivity: ['TechZone, Greater Noida', 'Yamuna Expressway Corridor', 'Direct Sector Approach'],
    propertyMix: 'Farmland Plots · ₹8,000 / sq yd · Starting ₹80.64 Lakh*',
  },
  {
    id: 'virasat-forest-farms',
    group: 'project',
    name: 'Virasat Forest Farms',
    subtitle: '100-Acre Community · Min. 1 Bigha · TechZone, Greater Noida',
    summary:
      'Registry and mutation-ready 100-acre gated farmland community with 35 & 60 ft wide avenues and minimum 1-bigha holdings at ₹7,500 / sq yd.',
    phone: '+91 99111 07555',
    keySectors: ['100-Acre Gated Community', 'Min. 1 Bigha Farmland Plots', '35 ft & 60 ft Wide Roads', 'Registry & Mutation Available'],
    connectivity: ['TechZone, Greater Noida', '60 ft Primary Approach Road', 'Expressway Growth Corridor'],
    propertyMix: 'Farmland · ₹7,500 / sq yd · Starting ₹75.60 Lakh*',
  },
  {
    id: 'velotech-city',
    group: 'project',
    name: 'Velotech City',
    subtitle: '33-Bigha Township · Adhelai, Near Dholera SIR, Gujarat',
    summary:
      'Master-planned plotted township near Dholera offering 150 sq yd residential plots from ₹15.00 Lakh* at ₹10,000 / sq yd with lakeside green spine.',
    phone: '+91 99111 07555',
    keySectors: ['Block A01 – A03 Plots (150+ sq yd)', '33-Bigha Gated Township', 'Central Lake & Park Zone', 'Grand Entrance Boulevard'],
    connectivity: ['Adhelai, near Dholera SIR', 'Expressway Smart City Link', 'Regional Airport Corridor'],
    propertyMix: 'Residential Plots · ₹10,000 / sq yd · Starting ₹15.00 Lakh*',
  },
  {
    id: 'vayora-valley',
    group: 'project',
    name: 'Vayora Valley',
    subtitle: '65.49-Bigha Valley Estate · Dhaulas, Dehradun',
    summary:
      'Scenic valley-view residential plots near Le Méridien Dehradun overlooking the river valley and pine hills with minimum 250 sq yd plots.',
    phone: '+91 99111 07555',
    keySectors: ['65.49-Bigha Hill Estate', 'Min. 250 sq yd Valley Plots', 'River & Forest Edge Vista', 'Near Le Méridien Dehradun'],
    connectivity: ['Dhaulas, Dehradun', 'Near Le Méridien Resort', 'Dehradun City Approach'],
    propertyMix: 'Valley-View Plots · ₹39,999 / sq yd · Starting ₹99.99 Lakh*',
  },
  {
    id: 'vista-homes',
    group: 'project',
    name: 'Vista Homes',
    subtitle: '84 Plots + 16 Shops · Jattari, Aligarh (Near Jewar Airport)',
    summary:
      'Gated 84-plot residential enclave positioned near Noida International Airport featuring 16 entrance commercial shops and a 35 ft main spine road.',
    phone: '+91 99111 07555',
    keySectors: ['84 Residential Plots (100+ sq yd)', '16 Commercial Entrance Shops', '35 ft Wide Main Road', 'Rear Community Park'],
    connectivity: ['Jattari, Aligarh', 'Near Noida International Airport (Jewar)', 'Yamuna Expressway Corridor'],
    propertyMix: 'Residential Plots · ₹35,000 / sq yd · Starting ₹35.00 Lakh*',
  },
];

export interface BranchOffice {
  id: string;
  code: string;
  region: string;
  name: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  image: string;
}

export const BRANCH_OFFICES: BranchOffice[] = [
  {
    id: 'noida',
    code: 'Office 01',
    region: 'Noida · Head Office',
    name: 'Noida Head Office',
    tagline: 'Expert guidance for farmhouses, luxury villas, residential, commercial, and investment properties across Noida & NCR.',
    address: 'B-14, Sector 132, Noida, Uttar Pradesh 201304',
    phone: '+91 99111 07555',
    whatsapp: '919911107555',
    image: IMAGES.commercialTower,
  },
  {
    id: 'greater-noida',
    code: 'Office 02',
    region: 'Greater Noida · Alpha-I',
    name: 'Greater Noida Desk',
    tagline: 'Independent kothis, residential plots, and commercial advisory across Greater Noida sectors.',
    address: 'Alpha-I Commercial Belt, Greater Noida, Uttar Pradesh (Managed via Head Office: B-14, Sector 132, Noida 201304)',
    phone: '+91 99111 07555',
    whatsapp: '919911107555',
    image: IMAGES.interiorLiving,
  },
  {
    id: 'noida-extension',
    code: 'Office 03',
    region: 'Noida Extension · Techzone IV',
    name: 'Noida Extension Desk',
    tagline: 'Dedicated advisory for Greater Noida West townships, modern apartments, and high-footfall retail.',
    address: 'Techzone-4, Greater Noida West, Uttar Pradesh (Managed via Head Office: B-14, Sector 132, Noida 201304)',
    phone: '+91 99111 07555',
    whatsapp: '919911107555',
    image: IMAGES.aerialEnclave,
  },
  {
    id: 'gaur-yamuna-city',
    code: 'Office 04',
    region: 'Yamuna Expressway · Jewar Corridor',
    name: 'Yamuna Expressway Desk',
    tagline: 'Township villas, plotted developments, and Jewar Airport corridor investment opportunities.',
    address: 'Yamuna Expressway Corridor, Greater Noida, UP (Managed via Head Office: B-14, Sector 132, Noida 201304)',
    phone: '+91 99111 07555',
    whatsapp: '919911107555',
    image: IMAGES.heroResidence,
  },
  {
    id: 'sikandrabad',
    code: 'Office 05',
    region: 'Sikandrabad · Farmlands & Industrial',
    name: 'Farmlands & Industrial Desk',
    tagline: 'Farmhouses, agricultural farmlands, industrial plots, and logistics warehouses.',
    address: 'Sikandrabad & Expressway Corridor, UP (Managed via Head Office: B-14, Sector 132, Noida 201304)',
    phone: '+91 99111 07555',
    whatsapp: '919911107555',
    image: IMAGES.familyEvening,
  },
];

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  property: string;
  rating: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      'Shri Ram Properties made buying our 100-meter independent kothi in Alpha-II completely effortless. Every authority clearance and registry document was verified upfront, and they guided us right through possession.',
    author: 'Rajesh & Sunita Verma',
    role: 'Homebuyers',
    property: 'Independent Kothi · Alpha-II, Greater Noida',
    rating: '4.9 / 5 Verified Client',
  },
  {
    id: 2,
    quote:
      'Their Noida Sector 132 team helped me evaluate commercial office units along the Expressway with clear ROI projections and zero hidden charges. Transparent numbers from day one.',
    author: 'Vikramaditya Kapoor',
    role: 'Commercial Investor',
    property: 'Office Suite · Sector 132, Noida',
    rating: '5.0 / 5 Verified Client',
  },
  {
    id: 3,
    quote:
      'Living abroad, I needed someone trustworthy to handle YEIDA plot verification near the Jewar Airport corridor. Their team arranged live video site tours and completed the mutation smoothly.',
    author: 'Ananya Malhotra',
    role: 'NRI Investor',
    property: 'Residential Plot · Yamuna Expressway',
    rating: '4.9 / 5 Verified Client',
  },
  {
    id: 4,
    quote:
      'We visited four shortlisted societies in Noida Extension with their advisory desk. No pushy sales tactics—just honest comparisons on builder track record, carpet area, and loan approval.',
    author: 'Prateek & Meera Joshi',
    role: 'First-Time Buyers',
    property: '3 BHK Residence · Noida Extension',
    rating: '5.0 / 5 Verified Client',
  },
  {
    id: 5,
    quote:
      'For our warehousing expansion in Sikandrabad, Shri Ram Properties handled industrial land due diligence, road width checks, and fast-track paperwork within three weeks.',
    author: 'Harshvardhan Goel',
    role: 'Logistics Director',
    property: 'Industrial Land · Sikandrabad Corridor',
    rating: '4.9 / 5 Verified Client',
  },
];

export interface ServiceDeal {
  index: string;
  title: string;
  description: string;
  categories: string[];
  highlights: string[];
}

export const SERVICE_DEALS: ServiceDeal[] = [
  {
    index: '1',
    title: 'Residential',
    description:
      'Ready-to-move apartments, luxury villas, independent kothis, and authority-allotted residential plots across Noida & Greater Noida.',
    categories: ['Residential House & Kothi', 'Luxury Villas', 'High-Rise Apartments', 'Residential Land'],
    highlights: [
      '100 & 300 Mtr North-West Facing Kothis in Alpha-II & Eta-1',
      'Metro-connected 3 & 4 BHK residences from Tier-1 developers',
      'Complete home loan assistance with leading public & private banks',
    ],
  },
  {
    index: '2',
    title: 'Commercial',
    description:
      'High-yield retail shops, IT/ITES office spaces at Bhutani Alphathum & Golden I, and corporate towers built for steady rental income.',
    categories: ['IT / ITES Office Suites', 'High-Street Retail Shops', 'Corporate Towers', 'Lease-Assured Spaces'],
    highlights: [
      'Direct inventory in Bhutani Alphathum (Sec 90) & Golden I (Techzone IV)',
      'Alpha-I Commercial Belt showrooms and office floors',
      'Transparent rental yield analysis & developer-direct pricing',
    ],
  },
  {
    index: '3',
    title: 'Industrial',
    description:
      'YEIDA industrial plots, Sikandrabad warehouses, agricultural holdings, and strategic land parcels near Jewar International Airport.',
    categories: ['Industrial Warehouse', 'Industrial Land', 'YEIDA Plots', 'Agricultural & Investment Land'],
    highlights: [
      'Clean-title industrial land along Sikandrabad & Eastern Peripheral corridors',
      'Authority allotment transfers & mutation paperwork handled end-to-end',
      'Long-term appreciation guidance around Noida International Airport',
    ],
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Verified Properties',
    description: 'Every property is legally verified to ensure complete transparency and a secure investment.',
  },
  {
    number: '02',
    title: 'Trusted Developers',
    description: 'Direct partnerships with Delhi NCR’s leading real estate developers for prime inventory.',
  },
  {
    number: '03',
    title: 'Best Investment',
    description: 'Access high-ROI residential, commercial, and airport-corridor investment opportunities.',
  },
  {
    number: '04',
    title: 'Prime Locations',
    description: 'Curated addresses across Noida, Greater Noida, Gaur Yamuna City, and Yamuna Expressway.',
  },
  {
    number: '05',
    title: 'End-to-End Assistance',
    description: 'From guided site visits to documentation and registration, we assist at every step.',
  },
  {
    number: '06',
    title: 'Transparent Deals',
    description: 'No hidden charges. Honest pricing structures with complete documentation support.',
  },
  {
    number: '07',
    title: 'Expert Consultants',
    description: 'Experienced local advisors match the right sector and layout to your exact budget.',
  },
  {
    number: '08',
    title: 'Dedicated Support',
    description: 'Responsive client care before, during, and long after your property purchase.',
  },
];

export interface PropertyReel {
  id: string;
  handle: string;
  title: string;
  location: string;
  plotSize: string;
  roadWidth: string;
  facing: string;
  highlights: string[];
  image: string;
}

export const INSTAGRAM_REELS: PropertyReel[] = [
  {
    id: 'alpha2-100',
    handle: '@shriramproperties.noida',
    title: 'Alpha 2 · 100 Mtr Kothi',
    location: 'Sector Alpha-II, Greater Noida',
    plotSize: '100 Sq. Mtr.',
    roadWidth: '12 Mtr Wide Road',
    facing: 'North-West Facing',
    highlights: ['Spacious Layout', 'Premium Interiors', 'Wide Road Access', 'Prime Location'],
    image: IMAGES.aerialEnclave,
  },
  {
    id: 'eta1-premium',
    handle: '@shriramproperties.noida',
    title: 'Sector Eta 1 · Premium Property',
    location: 'Sector Eta-1, Greater Noida',
    plotSize: '120–200 Sq. Mtr.',
    roadWidth: '12 Mtr Wide Road',
    facing: 'Park & Metro Proximity',
    highlights: ['Near Metro & Mall', '12 Mtr Wide Road', 'All Civic Facilities', 'Ideal for Living & Investment'],
    image: IMAGES.interiorLiving,
  },
  {
    id: '300mtr-kothi',
    handle: '@shriramproperties.noida',
    title: '300 Mtr Premium Kothi For Sale',
    location: 'Greater Noida Prime Sector',
    plotSize: '300 Sq. Mtr.',
    roadWidth: 'Wide Avenue Access',
    facing: 'Vastu-Compliant Corner',
    highlights: ['Expansive Lawn & Parking', 'Luxury Interiors', 'Prime Residential Belt', 'Ready for Registry'],
    image: IMAGES.heroResidence,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What types of properties do you deal in?',
    answer:
      'We deal in residential, commercial, industrial, agricultural, and investment properties across Noida, Greater Noida, Yamuna Expressway, Sikandrabad, and Delhi NCR.',
  },
  {
    question: 'Do you help with home loans and financing?',
    answer:
      'Yes. Our financing desk assists with home loans, plot loans, and commercial mortgage approvals through leading public and private sector banks with full paperwork coordination.',
  },
  {
    question: 'Is there any brokerage or hidden charge?',
    answer:
      'We believe in transparent deals with zero hidden charges. All pricing, authority fees, and developer terms are shared clearly in writing before any commitment.',
  },
  {
    question: 'Can I schedule a property visit?',
    answer:
      'Yes—we arrange free personalised site visits across Noida, Greater Noida, Noida Extension, Gaur Yamuna City, and Yamuna Expressway tailored to your schedule.',
  },
  {
    question: 'Do you provide legal and documentation support?',
    answer:
      'Yes. Our dedicated documentation team verifies RERA registration, authority clearances (NOIDA, GNIDA, YEIDA), title deeds, and assists through registry and mutation.',
  },
  {
    question: 'Do you work with investors as well?',
    answer:
      'Yes. Over 50% of our clients are domestic and NRI investors seeking high-ROI commercial suites, pre-leased retail, and YEIDA plots around the Jewar International Airport corridor.',
  },
];

export const DIRECTORY_COLUMNS = [
  {
    region: 'Noida',
    links: [
      { label: 'Sector 90 · Bhutani Alphathum', corridor: 'noida' as const },
      { label: 'Luxury Apartments', corridor: 'noida' as const },
      { label: 'Noida Expressway Towers', corridor: 'noida' as const },
      { label: 'Sector 150 Residences', corridor: 'noida' as const },
    ],
  },
  {
    region: 'Greater Noida',
    links: [
      { label: 'Alpha-I Commercial Belt', corridor: 'greater-noida' as const },
      { label: 'Alpha-II Independent Kothis', corridor: 'greater-noida' as const },
      { label: 'Techzone IV · Golden I', corridor: 'greater-noida' as const },
      { label: 'Sector Eta-1 Plots & Homes', corridor: 'greater-noida' as const },
    ],
  },
  {
    region: 'Yamuna Expressway',
    links: [
      { label: 'Gaur Yamuna City', corridor: 'yamuna-expressway' as const },
      { label: 'Jewar Airport Corridor Plots', corridor: 'yamuna-expressway' as const },
      { label: 'Sikandrabad Industrial Land', corridor: 'yamuna-expressway' as const },
      { label: 'Industrial Warehouses', corridor: 'yamuna-expressway' as const },
    ],
  },
];
