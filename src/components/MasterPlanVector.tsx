import React from 'react';
import { CorridorMapId } from '../data/chhabraData';

interface MasterPlanVectorProps {
  corridor: CorridorMapId;
  compact?: boolean;
}

const GridBg: React.FC<{ id: string }> = ({ id }) => (
  <>
    <defs>
      <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E5E5E0" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width="640" height="380" fill={`url(#${id})`} />
  </>
);

const Badge: React.FC<{ x: number; y: number; width: number; text: string }> = ({
  x,
  y,
  width,
  text,
}) => (
  <g>
    <rect x={x} y={y} width={width} height="24" rx="4" fill="#111111" />
    <text
      x={x + 12}
      y={y + 16}
      fill="#FFFFFF"
      fontSize="10"
      fontFamily="JetBrains Mono, monospace"
    >
      {text}
    </text>
  </g>
);

export const MasterPlanVector: React.FC<MasterPlanVectorProps> = ({
  corridor,
  compact = false,
}) => {
  const frameClass = `w-full h-auto bg-[#F7F7F5] border border-neutral-200 ${
    compact ? 'rounded-lg' : 'rounded-xl'
  }`;

  if (corridor === 'noida') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Noida Master Plan 2031 Corridor Diagram"
      >
        <GridBg id="grid-noida" />

        {/* Yamuna River Edge */}
        <path
          d="M 0 120 Q 90 190 120 380 L 0 380 Z"
          fill="#E4ECEF"
          stroke="#CBD8DE"
          strokeWidth="1.5"
        />
        <text x="16" y="340" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">
          YAMUNA RIVER
        </text>

        {/* Expressway & Aqua Line Metro placed behind labels */}
        <path d="M 85 38 L 285 215 L 595 340" fill="none" stroke="#111111" strokeWidth="3.5" />
        <path
          d="M 190 38 L 335 166 L 560 278"
          fill="none"
          stroke="#71717A"
          strokeWidth="1.8"
          strokeDasharray="6 4"
        />

        {/* Sector Blocks (solid light fills so roads never cut across text) */}
        <rect x="126" y="54" width="102" height="56" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />
        <rect x="242" y="54" width="104" height="56" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />
        <rect x="360" y="54" width="110" height="56" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />
        <rect x="136" y="136" width="118" height="62" rx="4" fill="#F2F2EE" stroke="#111111" strokeWidth="1.2" />
        <rect x="275" y="136" width="126" height="62" rx="4" fill="#F2F2EE" stroke="#111111" strokeWidth="1.2" />
        <rect x="418" y="136" width="118" height="62" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />
        <rect x="218" y="228" width="136" height="68" rx="4" fill="#F0F0EC" stroke="#111111" strokeWidth="1.2" />
        <rect x="372" y="228" width="138" height="68" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />

        {/* Labels */}
        <text x="138" y="86" fill="#52525B" fontSize="11" fontWeight="600">Sector 44 / 50</text>
        <text x="256" y="86" fill="#52525B" fontSize="11" fontWeight="600">Sector 62 IT</text>
        <text x="376" y="86" fill="#3F6212" fontSize="11" fontWeight="600">Green Belt</text>
        <text x="148" y="164" fill="#111111" fontSize="11" fontWeight="700">Sector 132</text>
        <text x="148" y="180" fill="#52525B" fontSize="9.5">Head Office · B-14</text>
        <text x="288" y="164" fill="#111111" fontSize="11" fontWeight="700">Sector 90</text>
        <text x="288" y="180" fill="#52525B" fontSize="9.5">Bhutani Alphathum</text>
        <text x="432" y="164" fill="#52525B" fontSize="11" fontWeight="600">Noida Exp.</text>
        <text x="432" y="180" fill="#71717A" fontSize="9.5">IT / Commercial</text>
        <text x="232" y="258" fill="#111111" fontSize="11" fontWeight="700">Sector 150</text>
        <text x="232" y="274" fill="#52525B" fontSize="9.5">Sports City</text>
        <text x="386" y="258" fill="#3F6212" fontSize="11" fontWeight="600">Sector 135</text>
        <text x="386" y="274" fill="#52525B" fontSize="9.5">Farmhouse Belt</text>

        <Badge x={405} y={20} width={212} text="NOIDA MASTER PLAN 2031" />
        <text x="365" y="346" fill="#111111" fontSize="10" fontWeight="600">
          Noida–Greater Noida Expressway →
        </text>
      </svg>
    );
  }

  if (corridor === 'greater-noida') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Greater Noida Master Plan Corridor Diagram"
      >
        <GridBg id="grid-gn" />

        <path d="M 40 95 L 600 95" stroke="#D4D4CE" strokeWidth="2.5" />
        <path d="M 40 245 L 600 245" stroke="#111111" strokeWidth="3.5" />
        <path d="M 210 35 L 210 355" stroke="#111111" strokeWidth="2.5" />
        <path d="M 445 35 L 445 355" stroke="#71717A" strokeWidth="2" strokeDasharray="6 4" />

        <rect x="64" y="116" width="128" height="106" rx="4" fill="#F2F2EE" stroke="#111111" strokeWidth="1.2" />
        <rect x="232" y="116" width="192" height="50" rx="4" fill="#F0F0EC" stroke="#111111" strokeWidth="1.2" />
        <rect x="232" y="176" width="192" height="46" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />
        <rect x="466" y="116" width="132" height="106" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />
        <rect x="232" y="268" width="192" height="72" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />

        <circle cx="210" cy="245" r="14" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
        <circle cx="210" cy="245" r="4" fill="#111111" />

        <text x="76" y="144" fill="#111111" fontSize="11" fontWeight="700">Techzone IV</text>
        <text x="76" y="162" fill="#52525B" fontSize="9.5">Golden I · Noida Ext.</text>
        <text x="246" y="144" fill="#111111" fontSize="11" fontWeight="700">Alpha-I Commercial Belt</text>
        <text x="246" y="203" fill="#52525B" fontSize="11" fontWeight="600">Alpha-II Kothis (100–300m)</text>
        <text x="480" y="144" fill="#111111" fontSize="11" fontWeight="700">Sector Eta-1</text>
        <text x="480" y="162" fill="#52525B" fontSize="9.5">Near Metro &amp; Mall</text>
        <text x="246" y="302" fill="#52525B" fontSize="11" fontWeight="600">Knowledge Park · Institutional</text>
        <text x="128" y="270" fill="#111111" fontSize="10" fontWeight="700">Pari Chowk</text>

        <Badge x={380} y={20} width={236} text="GREATER NOIDA MASTER PLAN" />
      </svg>
    );
  }

  if (corridor === 'yamuna-expressway') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Yamuna Expressway YEIDA Master Plan Diagram"
      >
        <GridBg id="grid-yeida" />

        <path d="M 40 320 L 590 75" stroke="#111111" strokeWidth="4" />
        <path d="M 140 50 L 310 340" stroke="#71717A" strokeWidth="2" strokeDasharray="6 4" />

        <rect x="74" y="210" width="136" height="68" rx="4" fill="#F2F2EE" stroke="#111111" strokeWidth="1.2" />
        <rect x="235" y="138" width="136" height="64" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />
        <rect x="388" y="205" width="160" height="82" rx="4" fill="#F0F0EC" stroke="#111111" strokeWidth="1.2" />
        <rect x="400" y="70" width="142" height="58" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />

        <circle cx="468" cy="246" r="10" fill="#111111" />
        <path d="M 463 246 L 473 246 M 468 241 L 468 251" stroke="#FFFFFF" strokeWidth="1.8" />

        <text x="86" y="238" fill="#111111" fontSize="11" fontWeight="700">Gaur Yamuna City</text>
        <text x="86" y="254" fill="#52525B" fontSize="9.5">Township &amp; Villas</text>
        <text x="248" y="166" fill="#52525B" fontSize="11" fontWeight="600">YEIDA Sec 18 &amp; 20</text>
        <text x="248" y="182" fill="#71717A" fontSize="9.5">Residential Plots</text>
        <text x="402" y="230" fill="#111111" fontSize="11" fontWeight="700">Jewar Airport Zone</text>
        <text x="402" y="274" fill="#52525B" fontSize="9.5">Noida International Airport</text>
        <text x="412" y="96" fill="#3F6212" fontSize="11" fontWeight="700">Sikandrabad Belt</text>
        <text x="412" y="112" fill="#52525B" fontSize="9.5">Industrial &amp; Warehousing</text>

        <Badge x={372} y={20} width={244} text="YEIDA MASTER PLAN (PHASE-I)" />
      </svg>
    );
  }

  if (corridor === 'braj-vrindaan') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Braj Vrindaan 333-Acre Sector 02 Township Layout"
      >
        <GridBg id="grid-braj" />

        {/* Outer Township Boundary */}
        <rect x="44" y="54" width="552" height="278" rx="8" fill="#F2F2EE" stroke="#111111" strokeWidth="1.5" strokeDasharray="6 4" />

        {/* 100 ft Boulevard */}
        <rect x="44" y="176" width="552" height="26" fill="#111111" fillOpacity="0.12" />
        <line x1="44" y1="189" x2="596" y2="189" stroke="#111111" strokeWidth="2.5" strokeDasharray="8 6" />
        <text x="200" y="193" fill="#111111" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          100 FT MAIN BOULEVARD
        </text>

        {/* 9m Internal Roads */}
        <line x1="210" y1="54" x2="210" y2="332" stroke="#71717A" strokeWidth="2" />
        <line x1="420" y1="54" x2="420" y2="332" stroke="#71717A" strokeWidth="2" />

        {/* North Blocks */}
        <rect x="64" y="72" width="128" height="88" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="228" y="72" width="174" height="88" rx="4" fill="#E5EFE8" stroke="#8FB89B" strokeWidth="1.2" />
        <rect x="438" y="72" width="140" height="88" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />

        {/* South Blocks */}
        <rect x="64" y="218" width="128" height="94" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="228" y="218" width="174" height="94" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="438" y="218" width="140" height="94" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />

        {/* Labels */}
        <text x="76" y="100" fill="#111111" fontSize="11" fontWeight="700">Commercial Plaza</text>
        <text x="76" y="116" fill="#52525B" fontSize="9.5">Clubhouse &amp; Entry Gate</text>
        <text x="76" y="138" fill="#52525B" fontSize="9">Raal Road Frontage</text>

        <text x="244" y="102" fill="#3F6212" fontSize="11" fontWeight="700">2-Acre Nidhi-Van Park</text>
        <text x="244" y="118" fill="#3F6212" fontSize="9.5">Central Green Spine</text>
        <text x="244" y="140" fill="#52525B" fontSize="9">9 m Internal Sector Roads</text>

        <text x="452" y="100" fill="#111111" fontSize="11" fontWeight="600">Hotel &amp; School</text>
        <text x="452" y="116" fill="#52525B" fontSize="9.5">Planned Social Infra</text>

        <text x="76" y="248" fill="#111111" fontSize="11" fontWeight="700">Plot Block A</text>
        <text x="76" y="264" fill="#52525B" fontSize="9.5">145 &amp; 180 sq yd</text>
        <text x="76" y="286" fill="#111111" fontSize="9.5" fontFamily="JetBrains Mono, monospace">EOI: ₹5 Lakh</text>

        <text x="244" y="248" fill="#111111" fontSize="11" fontWeight="700">Sector 02 · Prime Plots</text>
        <text x="244" y="264" fill="#52525B" fontSize="9.5">230, 270, 315 &amp; 350 sq yd</text>
        <text x="244" y="286" fill="#111111" fontSize="9.5" fontFamily="JetBrains Mono, monospace">₹52,000 / sq yd</text>

        <text x="452" y="248" fill="#52525B" fontSize="11" fontWeight="600">Future Phase</text>
        <text x="452" y="264" fill="#71717A" fontSize="9.5">333-Acre Township</text>

        <text x="46" y="356" fill="#52525B" fontSize="10" fontFamily="JetBrains Mono, monospace">
          RAAL ROAD, VRINDAVAN · ILLUSTRATIVE SECTOR 02 LAYOUT
        </text>
        <Badge x={348} y={18} width={248} text="BRAJ VRINDAAN · 333 ACRES" />
      </svg>
    );
  }

  if (corridor === 'bhimtal-villas') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Bhimtal Villas Enclave Site Layout"
      >
        <GridBg id="grid-bhimtal" />

        {/* Bhimtal Lake contour at bottom */}
        <path
          d="M 0 296 Q 160 272 330 296 T 640 288 L 640 380 L 0 380 Z"
          fill="#DCEAF0"
          stroke="#B6D0DB"
          strokeWidth="1.5"
        />
        <text x="24" y="346" fill="#475569" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          BHIMTAL LAKE · 1.5 KM SOUTH
        </text>

        {/* Access Road */}
        <path d="M 48 164 L 592 164" stroke="#111111" strokeWidth="3" />
        <text x="52" y="154" fill="#111111" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          NORTH-FACING VASTU RIDGE ROAD →
        </text>

        {/* Ridge Greenery */}
        <rect x="48" y="54" width="544" height="44" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />
        <text x="64" y="80" fill="#3F6212" fontSize="10.5" fontWeight="600">
          Shivalik Pine Forest Edge · 100% North-Facing Vista
        </text>

        {/* Villa Clusters */}
        <rect x="52" y="184" width="164" height="82" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.4" />
        <rect x="234" y="184" width="184" height="82" rx="4" fill="#F2F2EE" stroke="#111111" strokeWidth="1.2" />
        <rect x="436" y="184" width="152" height="82" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />

        {/* Small Villa Footprint Markers */}
        {[68, 96, 124, 152, 180].map((vx) => (
          <rect key={vx} x={vx} y="198" width="18" height="14" rx="2" fill="#111111" />
        ))}

        <text x="64" y="232" fill="#111111" fontSize="11" fontWeight="700">5 Ready-to-Move</text>
        <text x="64" y="248" fill="#52525B" fontSize="9.5">240 sq yd · ₹2.75 Cr*</text>

        <text x="248" y="216" fill="#111111" fontSize="11" fontWeight="700">28 Duplex Villas</text>
        <text x="248" y="232" fill="#52525B" fontSize="9.5">1,850 sq ft + 875 sq ft Garden</text>
        <text x="248" y="248" fill="#52525B" fontSize="9">Possession: 18 Months</text>

        <text x="450" y="216" fill="#111111" fontSize="11" fontWeight="600">Estate Villas</text>
        <text x="450" y="232" fill="#52525B" fontSize="9.5">600 sq yd Plots</text>
        <text x="450" y="248" fill="#71717A" fontSize="9">Price on Request</text>

        <text x="430" y="346" fill="#334155" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          33 VILLAS · NAINITAL
        </text>
        <Badge x={372} y={18} width={220} text="BHIMTAL VILLAS · SITE MAP" />
      </svg>
    );
  }

  if (corridor === 'amrala-msme') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="MSME Industrial Park Amrala Demarcation Layout"
      >
        <GridBg id="grid-amrala" />

        {/* 100 ft Commercial Frontage Road */}
        <rect x="38" y="64" width="564" height="28" fill="#111111" fillOpacity="0.1" />
        <line x1="38" y1="78" x2="602" y2="78" stroke="#111111" strokeWidth="3" />
        <text x="50" y="56" fill="#111111" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          100 FT BHOJPUR–PILKHUWA FRONTAGE ROAD
        </text>

        {/* Commercial Blocks C-1, C-2, C-3 */}
        <rect x="46" y="102" width="166" height="48" rx="4" fill="#111111" fillOpacity="0.08" stroke="#111111" strokeWidth="1.2" />
        <rect x="236" y="102" width="166" height="48" rx="4" fill="#111111" fillOpacity="0.08" stroke="#111111" strokeWidth="1.2" />
        <rect x="426" y="102" width="166" height="48" rx="4" fill="#111111" fillOpacity="0.08" stroke="#111111" strokeWidth="1.2" />

        <text x="72" y="124" fill="#111111" fontSize="11" fontWeight="700">Commercial C-1</text>
        <text x="72" y="139" fill="#52525B" fontSize="9">₹30,000 / sq yd indic.</text>
        <text x="262" y="124" fill="#111111" fontSize="11" fontWeight="700">Commercial C-2</text>
        <text x="262" y="139" fill="#52525B" fontSize="9">100 ft Road Front</text>
        <text x="452" y="124" fill="#111111" fontSize="11" fontWeight="700">Commercial C-3</text>
        <text x="452" y="139" fill="#52525B" fontSize="9">Retail &amp; Offices</text>

        {/* 80ft & 60ft Internal Arterial Roads */}
        <line x1="224" y1="92" x2="224" y2="326" stroke="#111111" strokeWidth="2.4" />
        <line x1="414" y1="92" x2="414" y2="326" stroke="#71717A" strokeWidth="2" strokeDasharray="5 4" />
        <line x1="46" y1="242" x2="592" y2="242" stroke="#71717A" strokeWidth="1.8" />

        {/* Industrial Zones */}
        <rect x="46" y="164" width="166" height="66" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="236" y="164" width="166" height="66" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="426" y="164" width="166" height="66" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />

        <rect x="46" y="256" width="166" height="62" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="236" y="256" width="166" height="62" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />
        <rect x="426" y="256" width="166" height="62" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />

        <text x="60" y="192" fill="#111111" fontSize="11" fontWeight="700">250 sq yd Plots</text>
        <text x="60" y="208" fill="#52525B" fontSize="9.5">MSME Units · 40/50 ft Rd</text>
        <text x="250" y="192" fill="#111111" fontSize="11" fontWeight="700">500 sq yd Plots</text>
        <text x="250" y="208" fill="#52525B" fontSize="9.5">60 ft Internal Road</text>
        <text x="440" y="192" fill="#111111" fontSize="11" fontWeight="700">1,000 sq yd Plots</text>
        <text x="440" y="208" fill="#52525B" fontSize="9.5">Heavy Access · 80 ft Rd</text>

        <text x="60" y="284" fill="#111111" fontSize="10.5" fontWeight="600">161 Numbered Plots</text>
        <text x="60" y="300" fill="#52525B" fontSize="9.5">₹20,000–₹25,000 / sq yd</text>
        <text x="250" y="284" fill="#52525B" fontSize="10.5" fontWeight="600">Pilkhuwa Link</text>
        <text x="250" y="300" fill="#71717A" fontSize="9.5">Textile &amp; Labour Hub</text>
        <text x="440" y="284" fill="#3F6212" fontSize="10.5" fontWeight="600">Modinagar North</text>
        <text x="440" y="300" fill="#52525B" fontSize="9.5">Namo Bharat (~11 km)</text>

        <text x="46" y="352" fill="#52525B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          ROADS: 100 FT · 80 FT · 60 FT · 50 FT · 40 FT
        </text>
        <Badge x={360} y={16} width={236} text="AMRALA MSME PARK · 161 PLOTS" />
      </svg>
    );
  }

  if (corridor === 'corbett-county') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Corbett County 18-Acre Estate Layout"
      >
        <GridBg id="grid-corbett" />

        {/* 18-Acre Estate Perimeter */}
        <rect x="44" y="54" width="552" height="270" rx="8" fill="#F2F2EE" stroke="#111111" strokeWidth="1.5" />

        {/* 12m Main Road */}
        <path d="M 44 190 L 596 190" stroke="#111111" strokeWidth="4" />
        <line x1="250" y1="54" x2="250" y2="324" stroke="#71717A" strokeWidth="2" strokeDasharray="5 4" />
        <line x1="436" y1="54" x2="436" y2="324" stroke="#71717A" strokeWidth="2" strokeDasharray="5 4" />

        {/* Top Zones */}
        <rect x="64" y="72" width="166" height="98" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="268" y="72" width="150" height="98" rx="4" fill="#E5EFE8" stroke="#8FB89B" strokeWidth="1.2" />
        <rect x="454" y="72" width="122" height="98" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />

        {/* Bottom Zones */}
        <rect x="64" y="210" width="166" height="96" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />
        <rect x="268" y="210" width="150" height="96" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="454" y="210" width="122" height="96" rx="4" fill="#EAEAE6" stroke="#D4D4CE" />

        <text x="78" y="102" fill="#111111" fontSize="11" fontWeight="700">Sylvian Villas</text>
        <text x="78" y="118" fill="#52525B" fontSize="9.5">Fully Furnished · Terrace</text>
        <text x="78" y="138" fill="#52525B" fontSize="9">Private Jacuzzi &amp; BBQ</text>

        <text x="282" y="102" fill="#3F6212" fontSize="11" fontWeight="700">Community Orchard</text>
        <text x="282" y="118" fill="#3F6212" fontSize="9.5">Water Body &amp; Trails</text>
        <text x="282" y="138" fill="#52525B" fontSize="9">2 Landscaped Parks</text>

        <text x="466" y="102" fill="#111111" fontSize="11" fontWeight="700">Clubhouse</text>
        <text x="466" y="118" fill="#52525B" fontSize="9.5">50+ Amenities</text>
        <text x="466" y="138" fill="#52525B" fontSize="9">Pool · Spa · Gym</text>

        <text x="78" y="242" fill="#3F6212" fontSize="11" fontWeight="600">Park &amp; Sports</text>
        <text x="78" y="258" fill="#52525B" fontSize="9.5">Tennis · Cycle Track</text>
        <text x="78" y="276" fill="#52525B" fontSize="9">Kids &amp; Senior Zone</text>

        <text x="282" y="242" fill="#111111" fontSize="11" fontWeight="700">Elysian Villas</text>
        <text x="282" y="258" fill="#52525B" fontSize="9.5">Phase 2 Townhouses</text>
        <text x="282" y="276" fill="#111111" fontSize="9" fontFamily="JetBrains Mono, monospace">₹38,500 / sq yd*</text>

        <text x="466" y="242" fill="#111111" fontSize="11" fontWeight="600">Grand Gate</text>
        <text x="466" y="258" fill="#52525B" fontSize="9.5">24×7 Security</text>
        <text x="466" y="276" fill="#52525B" fontSize="9">12 m Main Road</text>

        <text x="46" y="352" fill="#52525B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          UKREP08250000669 · BAIL PARAO, RAMNAGAR (14 KM TO CORBETT FALLS)
        </text>
        <Badge x={366} y={18} width={230} text="CORBETT COUNTY · 18 ACRES" />
      </svg>
    );
  }

  if (corridor === 'velora-residences') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Velora Residences Noida Extension Location Diagram"
      >
        <GridBg id="grid-velora" />

        {/* Arterial Connectivity Lines */}
        <path d="M 40 90 L 600 90" stroke="#71717A" strokeWidth="2.5" strokeDasharray="6 4" />
        <path d="M 40 270 L 600 270" stroke="#111111" strokeWidth="3.5" />
        <path d="M 320 40 L 320 350" stroke="#111111" strokeWidth="2.5" />

        <rect x="64" y="118" width="160" height="122" rx="6" fill="#EAEAE6" stroke="#D4D4CE" />
        <rect x="242" y="118" width="162" height="122" rx="6" fill="#FFFFFF" stroke="#111111" strokeWidth="1.8" />
        <rect x="424" y="118" width="156" height="122" rx="6" fill="#E5EFE8" stroke="#C7DDD0" />

        <text x="80" y="156" fill="#52525B" fontSize="11" fontWeight="600">Noida Sector Link</text>
        <text x="80" y="174" fill="#71717A" fontSize="9.5">IT &amp; Business Hubs</text>
        <text x="80" y="200" fill="#52525B" fontSize="9.5">Direct Expressway Access</text>

        <rect x="256" y="132" width="134" height="22" rx="3" fill="#111111" />
        <text x="266" y="147" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          VELORA RESIDENCES
        </text>
        <text x="256" y="178" fill="#111111" fontSize="11" fontWeight="700">Noida Extension</text>
        <text x="256" y="196" fill="#52525B" fontSize="9.5">From ₹91.00 Lakh*</text>
        <text x="256" y="218" fill="#52525B" fontSize="9">Free Weekend Visits</text>

        <text x="440" y="156" fill="#3F6212" fontSize="11" fontWeight="600">Greater Noida</text>
        <text x="440" y="174" fill="#52525B" fontSize="9.5">Central Greens &amp; Malls</text>
        <text x="440" y="200" fill="#52525B" fontSize="9.5">Verified Title &amp; Registry</text>

        <text x="48" y="294" fill="#111111" fontSize="10" fontWeight="600">
          ← Noida / NH-24 Corridor · Greater Noida Spine →
        </text>
        <text x="48" y="346" fill="#52525B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          NOIDA EXTENSION, UTTAR PRADESH · UPCOMING RESIDENCES
        </text>
        <Badge x={366} y={18} width={230} text="VELORA RESIDENCES · NOIDA" />
      </svg>
    );
  }

  if (corridor === 'veda-farms') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Veda Farms TechZone Greater Noida Farmland Layout"
      >
        <GridBg id="grid-veda" />
        <rect x="44" y="54" width="552" height="266" rx="8" fill="#F2F2EE" stroke="#111111" strokeWidth="1.5" />
        <line x1="44" y1="188" x2="596" y2="188" stroke="#111111" strokeWidth="3.5" strokeDasharray="8 5" />
        <text x="210" y="178" fill="#111111" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          35 FT INTERNAL FARMLAND ROAD
        </text>
        <rect x="64" y="72" width="164" height="94" rx="4" fill="#E5EFE8" stroke="#8FB89B" strokeWidth="1.2" />
        <rect x="242" y="72" width="164" height="94" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="420" y="72" width="156" height="94" rx="4" fill="#E5EFE8" stroke="#8FB89B" strokeWidth="1.2" />
        <rect x="64" y="210" width="246" height="90" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="328" y="210" width="248" height="90" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />
        <text x="78" y="108" fill="#3F6212" fontSize="11" fontWeight="700">Farmhouse Lawn</text>
        <text x="78" y="124" fill="#52525B" fontSize="9.5">Gazebo &amp; Stone Walkways</text>
        <text x="256" y="108" fill="#111111" fontSize="11" fontWeight="700">1,008 sq yd Plots</text>
        <text x="256" y="124" fill="#52525B" fontSize="9.5">₹8,000 / sq yd Base Rate</text>
        <text x="434" y="108" fill="#3F6212" fontSize="11" fontWeight="700">Orchard Buffer</text>
        <text x="434" y="124" fill="#52525B" fontSize="9.5">Green Belt Perimeter</text>
        <text x="78" y="246" fill="#111111" fontSize="11" fontWeight="700">Yamuna Expressway Belt</text>
        <text x="78" y="264" fill="#52525B" fontSize="9.5">Starting ₹80.64 Lakh*</text>
        <text x="342" y="246" fill="#3F6212" fontSize="11" fontWeight="600">TechZone, Greater Noida</text>
        <text x="342" y="264" fill="#52525B" fontSize="9.5">Direct Corridor Approach</text>
        <text x="48" y="352" fill="#52525B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          TECHZONE, GREATER NOIDA · 1,008 SQ YD PLOTS · 35 FT ROADS
        </text>
        <Badge x={368} y={18} width={228} text="VEDA FARMS · ₹8,000/SQ YD" />
      </svg>
    );
  }

  if (corridor === 'virasat-forest-farms') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Virasat Forest Farms 100-Acre Community Layout"
      >
        <GridBg id="grid-virasat" />
        <rect x="44" y="54" width="552" height="266" rx="8" fill="#E5EFE8" fillOpacity="0.45" stroke="#111111" strokeWidth="1.5" />
        <rect x="44" y="176" width="552" height="26" fill="#111111" fillOpacity="0.1" />
        <line x1="44" y1="189" x2="596" y2="189" stroke="#111111" strokeWidth="3.5" />
        <line x1="224" y1="54" x2="224" y2="320" stroke="#71717A" strokeWidth="2.5" strokeDasharray="6 4" />
        <line x1="418" y1="54" x2="418" y2="320" stroke="#71717A" strokeWidth="2.5" strokeDasharray="6 4" />
        <text x="206" y="168" fill="#111111" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          60 FT PRIMARY AVENUE · 35 FT INTERNAL
        </text>
        <rect x="62" y="72" width="144" height="84" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="242" y="72" width="158" height="84" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="436" y="72" width="142" height="84" rx="4" fill="#E5EFE8" stroke="#8FB89B" strokeWidth="1.2" />
        <rect x="62" y="218" width="144" height="82" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="242" y="218" width="158" height="82" rx="4" fill="#E5EFE8" stroke="#8FB89B" strokeWidth="1.2" />
        <rect x="436" y="218" width="142" height="82" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <text x="74" y="106" fill="#111111" fontSize="11" fontWeight="700">1 Bigha Min.</text>
        <text x="74" y="122" fill="#52525B" fontSize="9.5">Walled Farm Plots</text>
        <text x="256" y="106" fill="#111111" fontSize="11" fontWeight="700">100-Acre Enclave</text>
        <text x="256" y="122" fill="#52525B" fontSize="9.5">₹7,500 / sq yd Rate</text>
        <text x="450" y="106" fill="#3F6212" fontSize="11" fontWeight="700">Forest Greens</text>
        <text x="450" y="122" fill="#52525B" fontSize="9.5">Tree-Lined Boundary</text>
        <text x="74" y="252" fill="#111111" fontSize="10.5" fontWeight="700">Registry Ready</text>
        <text x="74" y="268" fill="#52525B" fontSize="9.5">Mutation Available</text>
        <text x="256" y="252" fill="#3F6212" fontSize="10.5" fontWeight="700">Weekend Estates</text>
        <text x="256" y="268" fill="#52525B" fontSize="9.5">Starting ₹75.60 Lakh*</text>
        <text x="450" y="252" fill="#111111" fontSize="10.5" fontWeight="600">TechZone Link</text>
        <text x="450" y="268" fill="#52525B" fontSize="9.5">Greater Noida</text>
        <text x="48" y="352" fill="#52525B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          TECHZONE, GREATER NOIDA · 100-ACRE COMMUNITY · 35 &amp; 60 FT ROADS
        </text>
        <Badge x={346} y={18} width={250} text="VIRASAT FOREST FARMS · 100 AC" />
      </svg>
    );
  }

  if (corridor === 'velotech-city') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Velotech City 33-Bigha Dholera Township Layout"
      >
        <GridBg id="grid-velotech" />
        <rect x="44" y="54" width="552" height="266" rx="8" fill="#F2F2EE" stroke="#111111" strokeWidth="1.5" />
        <rect x="294" y="54" width="52" height="266" fill="#111111" fillOpacity="0.1" />
        <line x1="320" y1="54" x2="320" y2="320" stroke="#111111" strokeWidth="2.5" strokeDasharray="8 5" />
        <rect x="64" y="72" width="212" height="106" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="364" y="72" width="212" height="106" rx="4" fill="#DCEAF0" stroke="#9FC2D1" strokeWidth="1.2" />
        <rect x="64" y="198" width="212" height="104" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="364" y="198" width="212" height="104" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <text x="80" y="108" fill="#111111" fontSize="11" fontWeight="700">Block A01 – A03 Plots</text>
        <text x="80" y="126" fill="#52525B" fontSize="9.5">150 sq yd Residential Plots</text>
        <text x="80" y="148" fill="#111111" fontSize="9.5" fontFamily="JetBrains Mono, monospace">₹10,000 / sq yd</text>
        <text x="380" y="108" fill="#334155" fontSize="11" fontWeight="700">Central Lake &amp; Park</text>
        <text x="380" y="126" fill="#475569" fontSize="9.5">Landscaped Waterfront Spine</text>
        <text x="80" y="236" fill="#111111" fontSize="11" fontWeight="700">33-Bigha Township</text>
        <text x="80" y="254" fill="#52525B" fontSize="9.5">Gated Entry &amp; Boulevard</text>
        <text x="380" y="236" fill="#111111" fontSize="11" fontWeight="700">Dholera SIR Proximity</text>
        <text x="380" y="254" fill="#52525B" fontSize="9.5">Starting ₹15.00 Lakh*</text>
        <text x="48" y="352" fill="#52525B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          ADHELAI, NEAR DHOLERA SIR · 33 BIGHA · 150 SQ YD+ PLOTS
        </text>
        <Badge x={366} y={18} width={230} text="VELOTECH CITY · 33 BIGHA" />
      </svg>
    );
  }

  if (corridor === 'vayora-valley') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Vayora Valley 65.49-Bigha Dehradun Layout"
      >
        <GridBg id="grid-vayora" />
        <rect x="40" y="54" width="560" height="58" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />
        <text x="56" y="88" fill="#3F6212" fontSize="11" fontWeight="600">
          Mussoorie / Himalayan Foothill Forest Ridge
        </text>
        <path
          d="M 40 282 Q 200 240 360 278 T 600 248 L 600 322 L 40 322 Z"
          fill="#DCEAF0"
          stroke="#B6D0DB"
          strokeWidth="1.5"
        />
        <text x="420" y="302" fill="#475569" fontSize="10" fontFamily="JetBrains Mono, monospace">
          RIVER VALLEY EDGE
        </text>
        <rect x="56" y="132" width="248" height="106" rx="6" fill="#FFFFFF" stroke="#111111" strokeWidth="1.4" />
        <rect x="326" y="132" width="256" height="106" rx="6" fill="#F2F2EE" stroke="#111111" strokeWidth="1.2" />
        <text x="74" y="168" fill="#111111" fontSize="11.5" fontWeight="700">Valley-View Plot Enclave</text>
        <text x="74" y="186" fill="#52525B" fontSize="9.5">65.49 Bigha · Min. 250 sq yd</text>
        <text x="74" y="208" fill="#111111" fontSize="9.5" fontFamily="JetBrains Mono, monospace">₹39,999 / sq yd · ₹99.99 Lakh*</text>
        <text x="344" y="168" fill="#111111" fontSize="11.5" fontWeight="600">Near Le Méridien Dehradun</text>
        <text x="344" y="186" fill="#52525B" fontSize="9.5">Dhaulas Scenic Corridor</text>
        <text x="344" y="208" fill="#52525B" fontSize="9">Panoramic River &amp; Hill Views</text>
        <text x="48" y="352" fill="#52525B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          DHAULAS, DEHRADUN · 65.49 BIGHA · MIN. 250 SQ YD
        </text>
        <Badge x={364} y={18} width={232} text="VAYORA VALLEY · 65.49 BIGHA" />
      </svg>
    );
  }

  if (corridor === 'vista-homes') {
    return (
      <svg
        viewBox="0 0 640 380"
        className={frameClass}
        role="img"
        aria-label="Vista Homes 84-Plot Gated Layout near Jewar Airport"
      >
        <GridBg id="grid-vista" />
        <rect x="44" y="54" width="552" height="266" rx="8" fill="#F2F2EE" stroke="#111111" strokeWidth="1.5" />
        {/* Rear community park */}
        <rect x="64" y="68" width="512" height="36" rx="4" fill="#E5EFE8" stroke="#8FB89B" />
        <text x="226" y="90" fill="#3F6212" fontSize="10" fontWeight="600">
          Rear Community Park &amp; Kids’ Lawn
        </text>
        {/* Central 35 ft Road */}
        <rect x="292" y="104" width="56" height="162" fill="#111111" fillOpacity="0.1" />
        <line x1="320" y1="104" x2="320" y2="266" stroke="#111111" strokeWidth="2.5" strokeDasharray="6 4" />
        {/* Plot Blocks */}
        <rect x="64" y="114" width="214" height="142" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <rect x="362" y="114" width="214" height="142" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
        <text x="80" y="156" fill="#111111" fontSize="11" fontWeight="700">West Plot Block (42 Plots)</text>
        <text x="80" y="174" fill="#52525B" fontSize="9.5">100 sq yd+ Residential</text>
        <text x="80" y="196" fill="#111111" fontSize="9.5" fontFamily="JetBrains Mono, monospace">₹35,000 / sq yd</text>
        <text x="378" y="156" fill="#111111" fontSize="11" fontWeight="700">East Plot Block (42 Plots)</text>
        <text x="378" y="174" fill="#52525B" fontSize="9.5">35 ft Main Road Spine</text>
        <text x="378" y="196" fill="#111111" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Starting ₹35.00 Lakh*</text>
        {/* 16 Entrance Commercial Shops */}
        <rect x="64" y="268" width="214" height="36" rx="3" fill="#111111" fillOpacity="0.08" stroke="#111111" />
        <rect x="362" y="268" width="214" height="36" rx="3" fill="#111111" fillOpacity="0.08" stroke="#111111" />
        <text x="82" y="290" fill="#111111" fontSize="9.5" fontWeight="700">8 Entrance Shops (Left)</text>
        <text x="380" y="290" fill="#111111" fontSize="9.5" fontWeight="700">8 Entrance Shops (Right)</text>
        <text x="296" y="290" fill="#111111" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">GATE</text>
        <text x="48" y="352" fill="#52525B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          JATTARI, ALIGARH · NEAR NOIDA INTERNATIONAL AIRPORT (JEWAR)
        </text>
        <Badge x={364} y={18} width={232} text="VISTA HOMES · 84 PLOTS" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 380"
      className={frameClass}
      role="img"
      aria-label="Vistara Forest Farms 40.38 Bigha Dehradun Survey Layout"
    >
      <GridBg id="grid-vistara" />

      {/* Doon Valley / Shivalik Foothill Band */}
      <rect x="38" y="54" width="564" height="46" rx="4" fill="#E5EFE8" stroke="#C7DDD0" />
      <text x="54" y="81" fill="#3F6212" fontSize="10.5" fontWeight="600">
        Forest Edge · Shivalik Foothills &amp; Doon Valley Views
      </text>

      {/* Main 40.38 Bigha Diagonal Parcel Block */}
      <polygon
        points="82,126 520,126 576,274 132,274"
        fill="#FFFFFF"
        stroke="#111111"
        strokeWidth="1.6"
      />
      {/* 30 ft Paved Internal Road */}
      <line x1="108" y1="200" x2="548" y2="200" stroke="#111111" strokeWidth="3.5" strokeDasharray="8 5" />
      <text x="220" y="191" fill="#111111" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        30 FT PAVED INTERNAL ROAD
      </text>

      {/* Plot Division Lines */}
      {[170, 235, 300, 365, 430, 495].map((px) => (
        <React.Fragment key={px}>
          <line x1={px - 10} y1="126" x2={px} y2="198" stroke="#D4D4CE" strokeWidth="1.2" />
          <line x1={px} y1="202" x2={px + 12} y2="274" stroke="#D4D4CE" strokeWidth="1.2" />
        </React.Fragment>
      ))}

      <text x="118" y="160" fill="#111111" fontSize="11" fontWeight="700">29 Farmhouse Plots</text>
      <text x="330" y="160" fill="#52525B" fontSize="10" fontWeight="600">400 to 1,287 sq yd</text>

      <text x="148" y="236" fill="#111111" fontSize="10.5" fontWeight="700">40.38 Bigha (~32,990 sq yd)</text>
      <text x="366" y="236" fill="#3F6212" fontSize="10" fontWeight="600">Immediate Registry &amp; Mutation</text>

      {/* Delhi-Dehradun Expressway Bar */}
      <path d="M 38 318 L 602 318" stroke="#111111" strokeWidth="4" />
      <text x="48" y="340" fill="#111111" fontSize="10" fontWeight="600">
        Delhi–Dehradun Expressway · Ganeshpur Toll Plaza (2 km) · ~2 hr 20 min to Delhi NCR
      </text>
      <text x="48" y="362" fill="#52525B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
        30.3165° N, 78.0322° E · ₹18,000 / SQ YD
      </text>
      <Badge x={346} y={18} width={250} text="VISTARA FOREST FARMS · 29" />
    </svg>
  );
};
