export type ProjectCategory =
  | 'Township Plots'
  | 'Hill Villas'
  | 'Industrial'
  | 'Residences'
  | 'Farmland';

export interface ProjectSpecItem {
  label: string;
  value: string;
}

export interface ProjectDistanceItem {
  place: string;
  distance: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  category: ProjectCategory;
  statusLabel: string;
  location: string;
  corridorValue: string;
  developer: string;
  priceHeadline: string;
  priceSubline: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  overview: string[];
  cardMetrics: [ProjectSpecItem, ProjectSpecItem, ProjectSpecItem];
  specsTable: ProjectSpecItem[];
  highlights: string[];
  amenities: string[];
  distances?: ProjectDistanceItem[];
  legalNote?: string;
  paymentPlan?: string;
  plotCalculator?: {
    minSqYd: number;
    maxSqYd: number;
    presetSizes: number[];
    ratePerSqYd: number;
    eoiAmount: string;
    note: string;
  };
}

const projectImage = (filename: string) =>
  `${import.meta.env.BASE_URL}assets/projects/${filename}`;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'braj-vrindaan',
    name: 'Braj Vrindaan',
    category: 'Township Plots',
    statusLabel: 'Upcoming · EOI Open',
    location: 'Raal Road, Vrindavan, Uttar Pradesh',
    corridorValue: 'Yamuna Expressway',
    developer: 'Vrindaan Infrastructure',
    priceHeadline: '₹75.40 Lakh*',
    priceSubline: 'Starting 145 sq yd · ₹52,000 / sq yd pre-launch',
    image: projectImage('braj-vrindaan.jpg'),
    imageAlt: 'Braj Vrindaan 333-acre plotted township master layout illustration on Raal Road, Vrindavan',
    shortDescription:
      'Plotted township spanning 333 acres on Raal Road, Vrindavan, offered at pre-launch rates with wide boulevard access.',
    overview: [
      'Braj Vrindaan is a 333-acre plotted township on Raal Road, Vrindavan, by Vrindaan Infrastructure, currently open for Expressions of Interest (EOI).',
      'Residential plots range from 145 to 350 sq yd along a 100 ft boulevard and 9 m internal roads, with a planned clubhouse, commercial plaza, hotel, school, and a 2-acre Nidhi-Van park.',
    ],
    cardMetrics: [
      { label: 'Township', value: '333 Acres' },
      { label: 'Plot Sizes', value: '145–350 sq yd' },
      { label: 'Pre-Launch', value: '₹52,000/sq yd' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Braj Vrindaan' },
      { label: 'Developer', value: 'Vrindaan Infrastructure' },
      { label: 'Location', value: 'Raal Road, Vrindavan, Uttar Pradesh' },
      { label: 'Township Area', value: '333 acres' },
      { label: 'Plot Sizes', value: '145, 180, 230, 270, 315 & 350 sq yd' },
      { label: 'Pre-Launch Rate', value: '₹52,000 per sq yd (charges extra)' },
      { label: 'EOI Amount', value: '₹5 Lakh (adjusted after launch)' },
      { label: 'Road Network', value: '100 ft boulevard & 9 m internal roads' },
    ],
    highlights: [
      'Pre-launch rate of ₹52,000 per sq yd, expected to rise to ₹65,000 within three months of RERA.',
      'Expression of Interest (EOI) of ₹5 Lakh, adjusted against the allotted plot after launch.',
      'Plot sizes available in 145, 180, 230, 270, 315 and 350 sq yd.',
      '100 ft boulevard and 9 m internal roads as per the Sector 02 layout.',
      'Planned clubhouse, commercial plaza, hotel, school and 2-acre Nidhi-Van park.',
    ],
    amenities: [
      '100 ft Main Boulevard',
      '9 m Internal Sector Roads',
      '2-Acre Nidhi-Van Park',
      'Clubhouse & Commercial Plaza',
      'Planned Hotel & School',
    ],
    legalNote:
      'Upcoming launch — verify RERA registration details, Sector 02 layout approval, and title documents prior to allotment. Base prices exclude stamp duty, registry, and PLC.',
    plotCalculator: {
      minSqYd: 145,
      maxSqYd: 350,
      presetSizes: [145, 180, 230, 270, 315, 350],
      ratePerSqYd: 52000,
      eoiAmount: '₹5 Lakh',
      note: 'Base price at ₹52,000 / sq yd. Stamp duty, registry and preferential-location charges are extra and vary by state.',
    },
  },
  {
    id: 'bhimtal-villas',
    name: 'Bhimtal Villas',
    category: 'Hill Villas',
    statusLabel: '5 Ready to Move · 33 Villas',
    location: 'Bhimtal, Nainital, Uttarakhand',
    corridorValue: 'Greater Noida',
    developer: 'Shri Ram Advisory Curated',
    priceHeadline: '₹2.75 Cr*',
    priceSubline: '240 sq yd villa · 600 sq yd on request',
    image: projectImage('bhimtal-villas.jpg'),
    imageAlt: 'Bhimtal Villas stone and timber luxury hill residences near Bhimtal lake',
    shortDescription:
      'Thirty-three north-facing stone and timber duplex villas situated 1.5 km above Bhimtal lake with private gardens.',
    overview: [
      'Bhimtal Villas is a boutique collection of 33 north-facing, Vastu-planned villas in Bhimtal, Nainital district, located 1.5 km from Bhimtal lake and crafted in stone and timber.',
      'Villas sit on 240 or 600 sq yd plots. Five villas are ready to move in now, with the remaining 28 scheduled for possession in 18 months. Each 3-bedroom duplex offers 1,850 sq ft covered area and a private garden of around 875 sq ft.',
    ],
    cardMetrics: [
      { label: 'Total Villas', value: '33 Units' },
      { label: 'Plot Sizes', value: '240 & 600 sq yd' },
      { label: 'Lake Distance', value: '1.5 km' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Bhimtal Villas' },
      { label: 'Location', value: 'Bhimtal, Nainital District, Uttarakhand' },
      { label: 'Total Collection', value: '33 north-facing Vastu-planned villas' },
      { label: 'Possession', value: '5 ready to move · 28 in 18 months' },
      { label: 'Plot Configurations', value: '240 sq yd (₹2.75 Cr*) & 600 sq yd (on request)' },
      { label: 'Built-Up Area', value: '1,850 sq ft covered (3BHK duplex)' },
      { label: 'Private Garden', value: 'Approx. 875 sq ft' },
      { label: 'Lake Proximity', value: '1.5 km from Bhimtal lake' },
    ],
    highlights: [
      '33 independent villas, 100% north-facing and planned in line with Vastu principles.',
      '240 sq yd villas start at ₹2.75 Cr*; 600 sq yd villa pricing available on request.',
      'Five villas ready for immediate handover; 28 scheduled for possession in 18 months.',
      'Stone and timber hill architecture with full-height glass living spaces and double-height timber-roof hall.',
    ],
    amenities: [
      '100% North-Facing, Vastu-Planned',
      'Full-Height Glass Living Rooms',
      'Double-Height Hall with Timber Roof',
      'Private Garden (~875 sq ft)',
      'Stone & Timber Elevation',
    ],
    paymentPlan:
      'Ready to move: 50% at booking, 50% within 3 months. Under construction: 25% at booking, 75% over 18 months. GST, stamp duty and registration extra.',
    legalNote:
      'Request complete title verification, hill development approvals, and individual villa floor plans through our Noida desk before booking.',
  },
  {
    id: 'msme-industrial-park-amrala',
    name: 'MSME Industrial Park Amrala',
    category: 'Industrial',
    statusLabel: 'Industrial & Commercial · 161 Plots',
    location: 'Amrala, Modinagar, Ghaziabad, UP',
    corridorValue: 'Sikandrabad',
    developer: 'Amrala Industrial Layout',
    priceHeadline: 'From ₹20,000',
    priceSubline: 'Per sq yd indicative · Commercial ₹30,000 / sq yd',
    image: projectImage('amrala-msme.jpg'),
    imageAlt: 'MSME Industrial Park Amrala modern solar-roofed industrial facility and green boulevard',
    shortDescription:
      'Master-planned industrial and commercial plotted park on Bhojpur–Pilkhuwa Road with 100 ft frontage and wide internal roads.',
    overview: [
      'MSME Industrial Park Amrala is a plotted industrial development on the Bhojpur–Pilkhuwa Road at Amrala in the Modinagar region of Ghaziabad, purpose-built for MSME manufacturing and logistics units.',
      'The master layout comprises 161 numbered industrial plots in 250, 500 and 1,000 sq yd sizes alongside three commercial blocks (C-1, C-2 & C-3) fronting a 100 ft road, supported by 80, 60, 50 and 40 ft internal roads.',
    ],
    cardMetrics: [
      { label: 'Industrial Plots', value: '161 + 3 Comm.' },
      { label: 'Plot Sizes', value: '250–1,000 sq yd' },
      { label: 'Frontage Road', value: '100 ft Wide' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'MSME Industrial Park Amrala' },
      { label: 'Location', value: 'Bhojpur–Pilkhuwa Road, Amrala, Modinagar, Ghaziabad' },
      { label: 'Inventory', value: '161 industrial plots + 3 commercial blocks (C-1, C-2, C-3)' },
      { label: 'Industrial Plot Sizes', value: '250, 500 & 1,000 sq yd' },
      { label: 'Industrial Rate', value: '₹20,000 – ₹25,000 per sq yd (indicative)' },
      { label: 'Commercial Rate', value: '₹30,000 per sq yd (indicative)' },
      { label: 'Road Widths', value: '100 ft frontage · 80, 60, 50 & 40 ft internal' },
      { label: 'Rapid Rail Link', value: 'Namo Bharat Modinagar North (~11 km)' },
    ],
    highlights: [
      '161 numbered industrial plots and three commercial blocks (C-1, C-2 & C-3) in one master layout.',
      'Industrial plot sizes of 250, 500 and 1,000 sq yd with plot-wise mapping.',
      'Indicative industrial rates: ₹20,000–₹25,000/sq yd; commercial frontage: ₹30,000/sq yd.',
      'Five road widths: 100 ft commercial frontage plus 80, 60, 50 and 40 ft internal roads.',
      '~11 km from Namo Bharat Modinagar North station; connected to Delhi–Meerut Expressway via Bhojpur exit.',
    ],
    amenities: [
      '100 ft Commercial Frontage Road',
      '80, 60, 50 & 40 ft Internal Roads',
      '250, 500 & 1,000 sq yd Industrial Plots',
      'Three Commercial Blocks (C-1 to C-3)',
      'Numbered Demarcated Master Layout',
    ],
    distances: [
      { place: 'Namo Bharat Modinagar North Station', distance: '11 km' },
      { place: 'Delhi–Meerut Expressway (Bhojpur Exit)', distance: 'Direct access' },
      { place: 'Modinagar Industrial Belt', distance: 'Close proximity' },
      { place: 'Pilkhuwa Textile Hub', distance: 'Close proximity' },
    ],
    legalNote:
      'Indicative rates subject to change without notice. Ask our desk for the demarcation PDF, khasra verification, and industrial zoning clearances.',
  },
  {
    id: 'corbett-county',
    name: 'Corbett County',
    category: 'Hill Villas',
    statusLabel: 'RERA Registered · 18-Acre Estate',
    location: 'Bail Parao, Ramnagar, Jim Corbett, Uttarakhand',
    corridorValue: 'Greater Noida',
    developer: 'Belvoir Realty',
    priceHeadline: '₹38,500',
    priceSubline: 'Basic sale price per sq yd · GST & charges extra',
    image: projectImage('corbett-county.jpg'),
    imageAlt: 'Corbett County gated resort-style estate entrance in Ramnagar near Jim Corbett National Park',
    shortDescription:
      'RERA-registered 18-acre gated estate of fully furnished resort villas with 50+ amenities near Jim Corbett National Park.',
    overview: [
      'Corbett County is an 18-acre master-planned estate of resort-style villas at Bail Parao on the Ramnagar–Kaladhungi Road, registered under Uttarakhand RERA (UKREP08250000669, dated 19 August 2025).',
      'Two villa collections—Sylvian Villas and Elysian Villas (Phase 2 townhouses)—are arranged along a 12 m main road and 9 m internal roads, with two parks, a community orchard, and a clubhouse offering 50+ amenities. Homes come fully furnished with a private terrace, jacuzzi, and barbecue station.',
    ],
    cardMetrics: [
      { label: 'Estate Size', value: '18 Acres' },
      { label: 'Amenities', value: '50+ Curated' },
      { label: 'Basic Price', value: '₹38,500/sq yd' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Corbett County' },
      { label: 'Developer', value: 'Belvoir Realty' },
      { label: 'Location', value: 'Bail Parao, Ramnagar, Uttarakhand' },
      { label: 'RERA Registration', value: 'UKREP08250000669 (dated 19 Aug 2025)' },
      { label: 'Estate Area', value: '18 acres, master-planned' },
      { label: 'Roads', value: '12 m main road, 9 m internal roads' },
      { label: 'Basic Sale Price', value: 'From ₹38,500 per sq yd (charges & GST extra)' },
      { label: 'Villa Collections', value: 'Sylvian Villas & Elysian Villas (Phase 2)' },
    ],
    highlights: [
      'Registered under Uttarakhand RERA: UKREP08250000669 (dated 19 August 2025).',
      'Fully furnished villas including Smart TVs, 1.5-ton ACs, modular kitchen, king & queen beds.',
      'Private terrace featuring jacuzzi and outdoor barbecue station.',
      'Clubhouse with 50+ amenities: pool, spa, gym, yoga studio, restaurant & banquet hall.',
      'Two landscaped parks, community orchard with water body, tennis court & cycle track.',
    ],
    amenities: [
      'Swimming Pool & Spa',
      'Gym & Yoga Studio',
      'Restaurant & Banquet Hall',
      'Kids’ Play Area & Senior Zone',
      'Gated Estate with 24×7 Security',
      'Two Parks & Community Orchard',
      'Tennis Court & Cycle Track',
      'Fully Furnished with Private Jacuzzi',
    ],
    distances: [
      { place: 'Ramnagar Railway Station', distance: '14 km' },
      { place: 'Corbett Falls', distance: '14 km' },
      { place: 'Kaladhungi', distance: '17 km' },
      { place: 'Dhikuli', distance: '22 km' },
      { place: 'Dhela Gate, Jim Corbett', distance: '26 km' },
      { place: 'Garjiya Devi Temple', distance: '28 km' },
      { place: 'Haldwani', distance: '41 km' },
      { place: 'Kathgodam Station', distance: '46 km' },
      { place: 'Nainital', distance: '47 km' },
      { place: 'Pantnagar Airport', distance: '63 km' },
      { place: 'Delhi NCR (by road)', distance: '~240 km' },
    ],
    legalNote:
      'Uttarakhand RERA Registration: UKREP08250000669 (dated 19 August 2025). Contact Shri Ram Properties for unit availability, floor plans, and cost sheets.',
  },
  {
    id: 'velora-residences',
    name: 'Velora Residences',
    category: 'Residences',
    statusLabel: 'Upcoming · Noida Extension',
    location: 'Noida Extension, Uttar Pradesh',
    corridorValue: 'Noida Extension',
    developer: 'Shri Ram Advisory Curated',
    priceHeadline: '₹91.00 Lakh*',
    priceSubline: 'Starting price · Full price list on request',
    image: projectImage('velora-residences.jpg'),
    imageAlt: 'Velora Residences luxury mid-rise residential balconies and palm-lined arrival court in Noida Extension',
    shortDescription:
      'Premium residential living in Noida Extension with end-to-end support from free weekend site visits to registry.',
    overview: [
      'Velora Residences is a premium residential project in Noida Extension, Uttar Pradesh, with starting prices from ₹91.00 Lakh* plus applicable charges.',
      'Shri Ram Properties shares title papers for independent legal review before booking, arranges free weekend site visits, and guides buyers through due diligence, registry, and post-sale support.',
    ],
    cardMetrics: [
      { label: 'Location', value: 'Noida Ext.' },
      { label: 'Starting Price', value: '₹91 Lakh*' },
      { label: 'Site Visit', value: 'Free Weekends' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Velora Residences' },
      { label: 'Location', value: 'Noida Extension, Uttar Pradesh' },
      { label: 'Starting Price', value: '₹91.00 Lakh* (other charges extra)' },
      { label: 'Site Visit', value: 'Free, on weekends' },
      { label: 'Price List & Availability', value: 'Shared on request' },
    ],
    highlights: [
      'Premium residences in Noida Extension with convenient access to Noida and Greater Noida.',
      'Prices start from ₹91.00 Lakh*; full price list and unit configurations shared on request.',
      'Title papers shared for your lawyer’s independent review before any payment.',
      'Free weekend site visits coordinated with a Shri Ram Properties advisor.',
      'Complete legal due diligence, registry support, and after-sale assistance.',
    ],
    amenities: [
      'Independent Title Paper Verification',
      'Free Guided Weekend Site Visits',
      'Direct Registry & Mutation Support',
      'End-to-End Advisory & After-Sale Care',
    ],
    legalNote:
      'Request the project brochure, layout & khasra details, title/land-use papers, and full cost sheet from Shri Ram Properties before booking.',
  },
  {
    id: 'vistara-forest-farms',
    name: 'Vistara Forest Farms',
    category: 'Farmland',
    statusLabel: 'Immediate Registry & Mutation · 29 Farms',
    location: 'Ganeshpur, Biharigarh, Dehradun',
    corridorValue: 'Yamuna Expressway',
    developer: 'Shri Ram Advisory Curated',
    priceHeadline: '₹72.00 Lakh*',
    priceSubline: '400 sq yd plot · ₹18,000 / sq yd flat rate',
    image: projectImage('vistara-forest-farms.jpg'),
    imageAlt: 'Vistara Forest Farms gated green farmhouse land plots at the edge of Doon Valley, Dehradun',
    shortDescription:
      'Gated 40.38-bigha farmhouse plot enclave at the forest edge of Doon Valley, just 2 km from the Delhi–Dehradun Expressway.',
    overview: [
      'Vistara Forest Farms is a gated farmhouse plot development situated 2 km from the Delhi–Dehradun Expressway toll plaza at Ganeshpur, Biharigarh, approximately 2 hr 20 min from Delhi NCR.',
      'Spread across 40.38 bigha (about 32,990 sq yd), the community features 29 farmhouse plots ranging from 400 sq yd to 1,287 sq yd at a flat rate of ₹18,000 per sq yd, with immediate sub-registrar registry and land mutation.',
    ],
    cardMetrics: [
      { label: 'Land Parcel', value: '40.38 Bigha' },
      { label: 'Plot Sizes', value: '400–1,287 sq yd' },
      { label: 'Rate', value: '₹18,000/sq yd' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Vistara Forest Farms' },
      { label: 'Location', value: 'Ganeshpur, Biharigarh, Dehradun (30.3165° N, 78.0322° E)' },
      { label: 'Total Parcel', value: '40.38 Bigha (~32,990 sq yd)' },
      { label: 'Inventory', value: '29 gated farmhouse plots' },
      { label: 'Plot Sizes', value: '400 to 1,287 sq yd' },
      { label: 'Flat Rate', value: '₹18,000 per sq yd (charges extra)' },
      { label: 'Internal Roads', value: '30 ft paved wide internal roads' },
      { label: 'Registry Status', value: 'Immediate sub-registrar registry & mutation' },
    ],
    highlights: [
      'At the forest edge of the Doon Valley with Shivalik foothill views and clean air.',
      '2 km from the Ganeshpur toll plaza on the Delhi–Dehradun Expressway (~2 hr 20 min from Delhi NCR).',
      'Flat rate of ₹18,000 per sq yd; entry from ₹72.00 Lakh* for a 400 sq yd plot.',
      'Master parcel of ~32,990 sq yd (40.38 Bigha) with 30 ft paved internal roads.',
      '29 demarcated farmhouse plots from 400 to 1,287 sq yd with immediate registry and mutation.',
    ],
    amenities: [
      'Immediate Registry & Mutation',
      '30 ft Wide Paved Internal Roads',
      'Scenic Mountain & Forest Edge Views',
      'Gated Farmhouse Community & Security',
      'Dedicated Electricity & Water Infrastructure',
    ],
    distances: [
      { place: 'Ganeshpur Toll Plaza (Delhi–Dehradun Exp.)', distance: '2 km' },
      { place: 'Rajaji National Park & Dehradun City', distance: 'Short drive' },
      { place: 'Delhi NCR (via Expressway)', distance: '~2 hr 20 min' },
    ],
    legalNote:
      'Starting price calculated on the smallest 400 sq yd plot (400 × ₹18,000 = ₹72,00,000*). Verify khasra numbers, demarcation plan, and land-use records with our advisory desk.',
    plotCalculator: {
      minSqYd: 400,
      maxSqYd: 1287,
      presetSizes: [400, 500, 600, 800, 1000, 1287],
      ratePerSqYd: 18000,
      eoiAmount: '',
      note: 'Calculated at ₹18,000 / sq yd flat rate. Stamp duty, registry, and applicable charges are extra.',
    },
  },
  {
    id: 'veda-farms',
    name: 'Veda Farms',
    category: 'Farmland',
    statusLabel: 'Yamuna Expressway Corridor · Base Rate ₹8,000 / sq yd',
    location: 'TechZone, Greater Noida',
    corridorValue: 'Greater Noida',
    developer: 'Shri Ram Advisory Curated',
    priceHeadline: '₹80.64 Lakh*',
    priceSubline: '1,008 sq yd plot · ₹8,000 / sq yd base rate',
    image: projectImage('veda-farms.jpg'),
    imageAlt: 'Veda Farms landscaped bamboo pavilion and green farmland garden in TechZone, Greater Noida',
    shortDescription:
      'Serene farmland plots along the Yamuna Expressway corridor in TechZone with 35 ft internal roads and lush organic landscaping.',
    overview: [
      'Veda Farms offers 1,008 sq yd farmland plots positioned in TechZone, Greater Noida along the high-growth Yamuna Expressway corridor.',
      'Designed for weekend retreats and long-term land banking, the enclave features 35 ft internal roads, landscaped garden pathways, and clear advisory support from Shri Ram Properties.',
    ],
    cardMetrics: [
      { label: 'Plot Size', value: '1,008 sq yd' },
      { label: 'Roads', value: '35 ft' },
      { label: 'Rate', value: '₹8,000/sq yd' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Veda Farms' },
      { label: 'Location', value: 'TechZone, Greater Noida' },
      { label: 'Standard Plot', value: '1,008 sq yd' },
      { label: 'Road Width', value: '35 ft' },
      { label: 'Base Rate', value: '₹8,000 per sq yd (charges extra)' },
      { label: 'Starting Price', value: '₹80.64 Lakh*' },
    ],
    highlights: [
      'Prime Yamuna Expressway corridor positioning in TechZone, Greater Noida.',
      'Generous 1,008 sq yd plot size with 35 ft internal access roads.',
      'Base rate of ₹8,000 per sq yd starting from ₹80.64 Lakh*.',
    ],
    amenities: [
      '35 ft Wide Internal Roads',
      'Landscaped Gardens & Stone Walkways',
      'Weekend Farmhouse Living Environment',
    ],
    legalNote: 'Request layout details, khasra records, and registry support from Shri Ram Properties.',
    plotCalculator: {
      minSqYd: 1008,
      maxSqYd: 3024,
      presetSizes: [1008, 1500, 2016, 2520, 3024],
      ratePerSqYd: 8000,
      eoiAmount: '',
      note: 'Calculated at ₹8,000 / sq yd base rate. Registry and applicable charges extra.',
    },
  },
  {
    id: 'virasat-forest-farms',
    name: 'Virasat Forest Farms',
    category: 'Farmland',
    statusLabel: 'Registry & Mutation Available · 100-Acre Community',
    location: 'TechZone, Greater Noida',
    corridorValue: 'Greater Noida',
    developer: 'Shri Ram Advisory Curated',
    priceHeadline: '₹75.60 Lakh*',
    priceSubline: 'Min. 1 Bigha · ₹7,500 / sq yd rate',
    image: projectImage('virasat-forest-farms.jpg'),
    imageAlt: 'Virasat Forest Farms walled green farmhouse community and wide roads in TechZone, Greater Noida',
    shortDescription:
      '100-acre gated farmland community in TechZone offering minimum 1-bigha plots with registry and mutation ready.',
    overview: [
      'Virasat Forest Farms is a 100-acre gated farmland enclave in TechZone, Greater Noida with immediate registry and mutation availability.',
      'Featuring wide 35 ft and 60 ft avenues and minimum 1-bigha holdings at ₹7,500 per sq yd, it blends peaceful green living with strong NCR connectivity.',
    ],
    cardMetrics: [
      { label: 'Min. Plot', value: '1 Bigha' },
      { label: 'Roads', value: '35 & 60 ft' },
      { label: 'Rate', value: '₹7,500/sq yd' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Virasat Forest Farms' },
      { label: 'Location', value: 'TechZone, Greater Noida' },
      { label: 'Community Scale', value: '100 acres' },
      { label: 'Minimum Plot', value: '1 Bigha (~1,008 sq yd)' },
      { label: 'Road Widths', value: '35 ft & 60 ft' },
      { label: 'Rate', value: '₹7,500 per sq yd (charges extra)' },
    ],
    highlights: [
      'Registry and mutation available for immediate buyer assurance.',
      'Expansive 100-acre gated community with 35 & 60 ft wide avenues.',
      'Entry from ₹75.60 Lakh* for a 1-bigha holding at ₹7,500 / sq yd.',
    ],
    amenities: [
      'Registry & Mutation Available',
      '35 ft & 60 ft Wide Avenues',
      'Walled Gated Farmland Plots',
    ],
    legalNote: 'Title verification and site visits arranged through Shri Ram Properties Sector 132 Noida desk.',
  },
  {
    id: 'velotech-city',
    name: 'Velotech City',
    category: 'Township Plots',
    statusLabel: '150 sq yd Plots · ₹10,000 / sq yd',
    location: 'Adhelai, near Dholera, Gujarat',
    corridorValue: 'Yamuna Expressway',
    developer: 'Shri Ram Advisory Curated',
    priceHeadline: '₹15.00 Lakh*',
    priceSubline: '150 sq yd plot · ₹10,000 / sq yd',
    image: projectImage('velotech-city.jpg'),
    imageAlt: 'Velotech City plotted township entrance boulevard and central park near Dholera SIR',
    shortDescription:
      'Accessible 33-bigha plotted township at Adhelai near Dholera Smart City with 150 sq yd plots starting at ₹15.00 Lakh*.',
    overview: [
      'Velotech City is a 33-bigha gated plotted township situated at Adhelai near the Dholera growth zone.',
      'Residential plots start from 150 sq yd at ₹10,000 per sq yd (entry ₹15.00 Lakh*), built around wide boulevards and a central landscaped lake park.',
    ],
    cardMetrics: [
      { label: 'Township', value: '33 Bigha' },
      { label: 'Plots From', value: '150 sq yd' },
      { label: 'Rate', value: '₹10,000/sq yd' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Velotech City' },
      { label: 'Location', value: 'Adhelai, near Dholera' },
      { label: 'Township Area', value: '33 Bigha' },
      { label: 'Minimum Plot', value: '150 sq yd' },
      { label: 'Rate', value: '₹10,000 per sq yd (charges extra)' },
      { label: 'Starting Price', value: '₹15.00 Lakh*' },
    ],
    highlights: [
      'Strategic smart-city adjacency near Dholera SIR corridor.',
      'Accessible ₹15.00 Lakh* starting entry for 150 sq yd plots.',
      'Gated plotted layout featuring numbered blocks and central park.',
    ],
    amenities: [
      'Gated Entrance Boulevard',
      'Central Landscaped Lake & Park',
      'Demarcated Numbered Plot Blocks',
    ],
    plotCalculator: {
      minSqYd: 150,
      maxSqYd: 600,
      presetSizes: [150, 200, 300, 450, 600],
      ratePerSqYd: 10000,
      eoiAmount: '',
      note: 'Calculated at ₹10,000 / sq yd. Applicable charges and stamp duty extra.',
    },
  },
  {
    id: 'vayora-valley',
    name: 'Vayora Valley',
    category: 'Township Plots',
    statusLabel: 'Valley-View Plots · Near Le Méridien Dehradun',
    location: 'Dhaulas, Dehradun, Uttarakhand',
    corridorValue: 'Greater Noida',
    developer: 'Shri Ram Advisory Curated',
    priceHeadline: '₹99.99 Lakh*',
    priceSubline: 'Min. 250 sq yd · ₹39,999 / sq yd',
    image: projectImage('vayora-valley.jpg'),
    imageAlt: 'Vayora Valley lush green hills and river valley view in Dhaulas, Dehradun',
    shortDescription:
      'Scenic 65.49-bigha valley-view plotted estate near Le Méridien Dehradun with minimum 250 sq yd plots overlooking the river.',
    overview: [
      'Vayora Valley spans 65.49 bigha in Dhaulas, Dehradun near Le Méridien Resort, surrounded by dense forest hills and sweeping river-valley vistas.',
      'Plots begin at 250 sq yd at ₹39,999 per sq yd (starting from ₹99.99 Lakh*), ideal for custom hill homes or boutique retreats.',
    ],
    cardMetrics: [
      { label: 'Estate', value: '65.49 Bigha' },
      { label: 'Min. Plot', value: '250 sq yd' },
      { label: 'Rate', value: '₹39,999/sq yd' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Vayora Valley' },
      { label: 'Location', value: 'Dhaulas, Dehradun (near Le Méridien)' },
      { label: 'Estate Scale', value: '65.49 Bigha' },
      { label: 'Minimum Plot', value: '250 sq yd' },
      { label: 'Rate', value: '₹39,999 per sq yd (charges extra)' },
      { label: 'Starting Price', value: '₹99.99 Lakh*' },
    ],
    highlights: [
      'Prime hill location in Dhaulas near Le Méridien Dehradun.',
      'Panoramic river valley and forested mountain views.',
      '65.49-bigha estate offering 250 sq yd+ custom residential plots.',
    ],
    amenities: [
      'River Valley & Forest Edge Views',
      'Low-Density Hill Living',
      'Hospitality Landmark Proximity',
    ],
  },
  {
    id: 'vista-homes',
    name: 'Vista Homes',
    category: 'Township Plots',
    statusLabel: 'Near Noida International Airport · 84 Plots',
    location: 'Jattari, Aligarh, UP',
    corridorValue: 'Yamuna Expressway',
    developer: 'Shri Ram Advisory Curated',
    priceHeadline: '₹35.00 Lakh*',
    priceSubline: '100 sq yd plot · ₹35,000 / sq yd',
    image: projectImage('vista-homes.jpg'),
    imageAlt: 'Vista Homes gated residential plot enclave with entrance commercial shops near Jewar Airport',
    shortDescription:
      'Gated 84-plot residential enclave near Noida International Airport with 16 entrance commercial shops and a 35 ft main spine.',
    overview: [
      'Vista Homes is a compact, gated 84-plot residential community in Jattari, Aligarh, strategically located near Noida International Airport (Jewar).',
      'With 16 commercial shops at the entrance, a 35 ft central road, and a rear community park, 100 sq yd residential plots start at ₹35.00 Lakh* (₹35,000 / sq yd).',
    ],
    cardMetrics: [
      { label: 'Main Road', value: '35 ft' },
      { label: 'Shops', value: '16 at Entrance' },
      { label: 'Rate', value: '₹35,000/sq yd' },
    ],
    specsTable: [
      { label: 'Project Name', value: 'Vista Homes' },
      { label: 'Location', value: 'Jattari, Aligarh (near Jewar Airport)' },
      { label: 'Total Inventory', value: '84 residential plots + 16 entrance shops' },
      { label: 'Main Road Width', value: '35 ft' },
      { label: 'Rate', value: '₹35,000 per sq yd (charges extra)' },
      { label: 'Starting Price', value: '₹35.00 Lakh* (100 sq yd)' },
    ],
    highlights: [
      'Positioned in the high-appreciation Noida International Airport (Jewar) zone.',
      'Integrated 16 commercial shops fronting the gated entrance.',
      '84 residential plots organized along a 35 ft main road and rear park.',
    ],
    amenities: [
      '16 Entrance Commercial Shops',
      '35 ft Wide Main Road Spine',
      'Gated Security & Rear Community Park',
    ],
    plotCalculator: {
      minSqYd: 100,
      maxSqYd: 300,
      presetSizes: [100, 125, 150, 200, 250, 300],
      ratePerSqYd: 35000,
      eoiAmount: '',
      note: 'Calculated at ₹35,000 / sq yd. Applicable registry and PLC extra.',
    },
  },
];
