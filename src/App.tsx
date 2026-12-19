import React, { useState } from 'react';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  Play,
  Plus,
  Minus,
} from 'lucide-react';
import {
  BRANCH_OFFICES,
  CORRIDOR_MAPS,
  CorridorMap,
  DIRECTORY_COLUMNS,
  FAQ_ITEMS,
  IMAGES,
  INSTAGRAM_REELS,
  PROCESS_STEPS,
  PropertyReel,
  SERVICE_DEALS,
  ServiceDeal,
  TESTIMONIALS,
  WHY_CHOOSE_PILLARS,
} from './data/chhabraData';
import { EstateCarousel } from './components/EstateCarousel';
import { MasterPlanVector } from './components/MasterPlanVector';
import { ParallaxFarmhouseHero } from './components/ParallaxFarmhouseHero';
import { ResilientImage } from './components/ResilientImage';
import {
  ChevronScrollTrack,
  CountUpMetric,
  FooterBrandShowcase,
  ParallaxImageFrame,
  Reveal,
  SpotlightDarkSection,
} from './components/ScrollEffects';
import {
  ConsultationModal,
  LayoutMapModal,
  ReelModal,
  ServiceDealModal,
} from './components/InteractiveModals';
import { ContactFormSection } from './components/ContactFormSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { FEATURED_PROJECTS, FeaturedProject } from './data/projectsData';

export function App() {
  // Interactive sections state
  const [selectedCorridor, setSelectedCorridor] =
    useState<CorridorMap['id']>('noida');
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [officeFilter, setOfficeFilter] = useState<
    'all' | 'greater-noida' | 'noida' | 'yamuna'
  >('all');
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  // Modals state
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultDefaults, setConsultDefaults] = useState({
    corridor: 'Greater Noida',
    propertyType: 'Residential Apartments & Kothis',
    intent: 'Schedule Consultation',
  });
  const [mapModalCorridor, setMapModalCorridor] =
    useState<CorridorMap['id'] | null>(null);
  const [activeServiceDeal, setActiveServiceDeal] = useState<ServiceDeal | null>(
    null
  );
  const [activeReel, setActiveReel] = useState<PropertyReel | null>(null);
  const [activeProject, setActiveProject] = useState<FeaturedProject | null>(
    null
  );

  // Footer newsletter / quick callback state
  const [callbackContact, setCallbackContact] = useState('');
  const [callbackError, setCallbackError] = useState('');
  const [callbackSent, setCallbackSent] = useState(false);

  const openConsultation = (
    corridor = 'Greater Noida',
    propertyType = 'Residential Apartments & Kothis',
    intent = 'Schedule Consultation'
  ) => {
    setConsultDefaults({ corridor, propertyType, intent });
    setConsultOpen(true);
  };

  const activeMap =
    CORRIDOR_MAPS.find((c) => c.id === selectedCorridor) || CORRIDOR_MAPS[0];
  const activeTestimonial = TESTIMONIALS[activeTestimonialIdx];

  const filteredOffices = BRANCH_OFFICES.filter((office) => {
    if (officeFilter === 'all') return true;
    if (officeFilter === 'greater-noida')
      return (
        office.id === 'greater-noida' || office.id === 'noida-extension'
      );
    if (officeFilter === 'noida') return office.id === 'noida';
    return (
      office.id === 'gaur-yamuna-city' || office.id === 'sikandrabad'
    );
  });

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = callbackContact.trim();
    if (!val || val.length < 5) {
      setCallbackError('Enter a valid phone number or email address.');
      return;
    }
    setCallbackError('');
    setCallbackSent(true);
    setCallbackContact('');
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col">
      {/* SCROLL-DRIVEN PARALLAX FARMHOUSE HERO WITH LOGO REVEAL */}
      <ParallaxFarmhouseHero
        onBookConsultation={() =>
          openConsultation(
            'Greater Noida',
            'Residential Apartments & Kothis',
            'Book Consultation'
          )
        }
      />

      {/* SECTION 2: WHY CHHABRA PROPERTIES + AERIAL ENCLAVE */}
      <section className="max-w-[1240px] w-full mx-auto px-6 md:px-10 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-medium text-[#111111]">
              Why Shri Ram Properties
            </p>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={100}>
            <h2 className="font-display font-medium tracking-tight leading-[1.2] text-[clamp(1.75rem,3.1vw,2.65rem)] text-[#111111] text-balance">
              Your future is moving. Don’t just buy property — find what’s next.{' '}
              <span className="text-neutral-400">
                We help homebuyers and investors move forward with verified
                titles, local clarity, and five NCR offices by your side.
              </span>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={140} className="mt-14 rounded-lg border border-neutral-200 overflow-hidden">
          <ParallaxImageFrame className="h-[300px] sm:h-[420px] lg:h-[520px]" speed={34}>
            <ResilientImage
              src={IMAGES.aerialEnclave}
              alt="Aerial view of luxury independent kothis and green avenues in Greater Noida"
              className="w-full h-full object-cover"
            />
          </ParallaxImageFrame>
        </Reveal>
      </section>

      {/* SECTION 3: CHEVRON MASK SHOWCASE ("This isn't just about real estate.") */}
      <section className="max-w-[1240px] w-full mx-auto px-6 md:px-10 py-20 text-center">
        <Reveal>
          <h2 className="font-display font-medium tracking-tight text-[clamp(1.9rem,3.5vw,3rem)] text-[#111111] text-balance">
            This isn’t just{' '}
            <span className="text-neutral-400">about real estate.</span>
          </h2>
        </Reveal>

        {/* 4 Right-Pointing Chevron Architectural Panels with scroll-driven horizontal glide */}
        <ChevronScrollTrack className="mt-12 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 items-center">
          <Reveal direction="left" delay={40}>
            <div className="chevron-mask h-48 sm:h-64 overflow-hidden bg-neutral-200 group">
              <ResilientImage
                src={IMAGES.interiorLiving}
                alt="Sunlit luxury living room interior"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </Reveal>
          <Reveal direction="left" delay={140}>
            <div className="chevron-mask h-48 sm:h-64 overflow-hidden bg-neutral-200 opacity-90 group">
              <ResilientImage
                src={IMAGES.commercialTower}
                alt="Modern Noida Sector 90 commercial tower"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </Reveal>
          <Reveal direction="left" delay={240}>
            <div className="chevron-mask h-48 sm:h-64 overflow-hidden bg-neutral-200 opacity-70 group">
              <ResilientImage
                src={IMAGES.heroResidence}
                alt="Penthouse terrace residences"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </Reveal>
          <Reveal direction="left" delay={340}>
            <div className="chevron-mask h-48 sm:h-64 overflow-hidden bg-neutral-200 opacity-45 group">
              <ResilientImage
                src={IMAGES.aerialEnclave}
                alt="Greater Noida villa enclave"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </Reveal>
        </ChevronScrollTrack>

        <Reveal delay={180}>
          <p className="mt-10 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-[#111111]">
            Verified titles. Prime corridors. Zero hidden charges.{' '}
            <span className="text-neutral-500">
              You’re not just looking for four walls—you’re looking for lasting
              value across Noida, Greater Noida, and the Yamuna Expressway.
            </span>
          </p>
        </Reveal>
      </section>

      {/* CAROUSEL SHOWCASE: FARMHOUSES, VILLAS & FARMLANDS */}
      <EstateCarousel
        onSelectEstate={(item) =>
          openConsultation(
            item.corridor,
            item.category === 'Farmlands'
              ? 'Industrial Land & Warehouse'
              : 'Luxury Villas & Plots',
            `Site Visit: ${item.title}`
          )
        }
      />

      {/* FEATURED PROJECTS: BRAJ VRINDAAN, BHIMTAL VILLAS, AMRALA MSME & CORBETT COUNTY */}
      <FeaturedProjectsSection
        onSelectProject={(project) => setActiveProject(project)}
        onBookSiteVisit={(project) =>
          openConsultation(
            project.corridorValue,
            project.category === 'Industrial'
              ? 'Industrial Land & Warehouse'
              : 'Luxury Villas & Plots',
            `Site Visit: ${project.name}`
          )
        }
      />

      {/* SECTION 4: 4-STEP PROCESS ("From Search to Possession.") */}
      <section
        id="process"
        className="max-w-[1240px] w-full mx-auto px-6 md:px-10 py-20 border-t border-neutral-200"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 lg:sticky lg:top-8">
            <h2 className="font-display font-medium tracking-tight leading-[1.08] text-[clamp(2.25rem,4vw,3.5rem)] text-[#111111] text-balance">
              From Search to <br />
              <span className="text-neutral-400">Possession.</span>
            </h2>
            <p className="mt-4 text-sm text-neutral-600 max-w-sm leading-relaxed">
              A transparent, structured four-step journey designed to make your
              property acquisition completely stress-free.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() =>
                  openConsultation(
                    'Greater Noida',
                    'Residential Apartments & Kothis',
                    'Book Free Site Visit'
                  )
                }
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                Book Free Site Visit
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-neutral-500 pb-4 border-b border-neutral-200">
              Our 4-Step Process
            </p>
            <div className="divide-y divide-neutral-200">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 90}>
                  <div className="py-7 grid grid-cols-12 gap-4 items-baseline group">
                    <span className="col-span-2 sm:col-span-1 text-xs font-mono tabular-nums text-neutral-400 group-hover:text-[#111111] transition-colors">
                      {step.number}
                    </span>
                    <div className="col-span-10 sm:col-span-11 text-lg sm:text-xl leading-snug group-hover:translate-x-1.5 transition-transform duration-300">
                      <span className="font-display font-medium text-[#111111]">
                        {step.title}{' '}
                      </span>
                      <span className="text-neutral-400">{step.description}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: ASYMMETRIC CORRIDOR & LAYOUT MAPS EXPLORER */}
      <section
        id="maps"
        className="max-w-[1240px] w-full mx-auto px-6 md:px-10 py-24 border-t border-neutral-200"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: label, vertical photo, verified stats */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <p className="text-xs font-medium text-[#111111]">
                Our Layout Maps &amp; Reach
              </p>
              <p className="text-sm text-neutral-500 mt-2 leading-relaxed">
                Verified master plans across Delhi NCR’s highest-growth
                infrastructure corridors.
              </p>
            </div>

            <Reveal className="overflow-hidden rounded-lg border border-neutral-200">
              <ParallaxImageFrame className="h-72" speed={20}>
                <ResilientImage
                  src={IMAGES.interiorLiving}
                  alt="Luxury interior residence in Noida and Greater Noida"
                  className="w-full h-full object-cover"
                />
              </ParallaxImageFrame>
            </Reveal>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-neutral-200">
              <div>
                <p className="text-2xl font-display font-semibold tabular-nums text-[#111111]">
                  <CountUpMetric target={850} suffix="+" />
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  Verified Projects
                </p>
              </div>
              <div>
                <p className="text-2xl font-display font-semibold tabular-nums text-[#111111]">
                  <CountUpMetric target={4.9} decimals={1} suffix=" / 5" />
                </p>
                <p className="text-xs text-neutral-500 mt-1">Client Rating</p>
              </div>
              <div>
                <p className="text-2xl font-display font-semibold tabular-nums text-[#111111]">
                  <CountUpMetric target={1000} suffix="+" formatLocale />
                </p>
                <p className="text-xs text-neutral-500 mt-1">Happy Clients</p>
              </div>
              <div>
                <p className="text-2xl font-display font-semibold tabular-nums text-[#111111]">
                  <CountUpMetric target={10} suffix="+ Yrs" />
                </p>
                <p className="text-xs text-neutral-500 mt-1">NCR Experience</p>
              </div>
            </div>
          </div>

          {/* Right column: Big two-tone headline + Interactive Layout Map Switcher */}
          <Reveal className="lg:col-span-8" delay={120}>
            <div className="space-y-5">
              <h2 className="font-display font-medium tracking-tight leading-[1.12] text-[clamp(2rem,3.6vw,3.15rem)] text-[#111111] text-balance">
                Explore Layout Maps.{' '}
                <span className="text-neutral-400">Own Prime Sectors.</span>
              </h2>

              <div className="space-y-2.5">
                <div
                  className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg w-fit"
                  role="tablist"
                  aria-label="NCR corridor layout maps"
                >
                  {CORRIDOR_MAPS.filter((c) => c.group === 'corridor').map(
                    (corridor) => (
                      <button
                        key={corridor.id}
                        type="button"
                        role="tab"
                        aria-selected={selectedCorridor === corridor.id}
                        onClick={() => setSelectedCorridor(corridor.id)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selectedCorridor === corridor.id
                            ? 'bg-white text-[#111111] shadow-xs'
                            : 'text-neutral-600 hover:text-[#111111]'
                        }`}
                      >
                        {corridor.name}
                      </button>
                    )
                  )}
                </div>

                <div
                  className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100/80 border border-neutral-200/70 rounded-lg w-fit"
                  role="tablist"
                  aria-label="Project layout maps"
                >
                  <span className="px-2.5 text-[10px] font-mono uppercase tracking-wider text-neutral-400 shrink-0">
                    Projects
                  </span>
                  {CORRIDOR_MAPS.filter((c) => c.group === 'project').map(
                    (corridor) => (
                      <button
                        key={corridor.id}
                        type="button"
                        role="tab"
                        aria-selected={selectedCorridor === corridor.id}
                        onClick={() => setSelectedCorridor(corridor.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selectedCorridor === corridor.id
                            ? 'bg-[#111111] text-white shadow-xs'
                            : 'text-neutral-600 hover:text-[#111111]'
                        }`}
                      >
                        {corridor.name}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            <div key={activeMap.id} className="mt-6 transition-all duration-300">
              <MasterPlanVector corridor={activeMap.id} />
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-8">
                <p className="text-xs font-mono text-neutral-500">
                  {activeMap.subtitle}
                </p>
                <p className="mt-2 text-sm sm:text-base text-neutral-700 leading-relaxed">
                  <strong className="font-medium text-[#111111]">
                    {activeMap.group === 'project'
                      ? `${activeMap.name}:`
                      : `${activeMap.name} Corridor:`}
                  </strong>{' '}
                  {activeMap.summary}
                </p>
                <p className="mt-3 text-xs text-neutral-500">
                  {activeMap.propertyMix}
                </p>
              </div>
              <div className="md:col-span-4 flex md:justify-end">
                <button
                  type="button"
                  onClick={() => setMapModalCorridor(activeMap.id)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
                >
                  Inspect Sector Map
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          {/* Right column closing wrapper */}
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: CLIENT TESTIMONIALS & TRUSTED DEVELOPERS / AUTHORITIES */}
      <section className="bg-[#F4F4F3] py-24">
        <div className="max-w-[1240px] w-full mx-auto px-6 md:px-10">
          <Reveal>
            <h2 className="font-display font-medium tracking-tight text-[clamp(2rem,3.6vw,3.15rem)] text-[#111111]">
              Don’t Take <span className="text-neutral-400">Our Word for It.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <Reveal className="lg:col-span-6 overflow-hidden rounded-lg border border-neutral-200/80">
              <ParallaxImageFrame className="h-72 lg:h-full" speed={24}>
                <ResilientImage
                  src={IMAGES.consultationPortrait}
                  alt="Shri Ram Properties advisor meeting with homebuyers"
                  className="w-full h-full object-cover"
                />
              </ParallaxImageFrame>
            </Reveal>

            <div className="lg:col-span-6 flex flex-col justify-between pt-2">
              <div className="flex items-center justify-between border-t border-neutral-300 pt-5">
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Client testimonials"
                >
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTestimonialIdx(idx)}
                      aria-label={`View testimonial ${idx + 1}`}
                      className={`w-9 h-9 rounded-full text-xs font-mono tabular-nums transition-colors ${
                        activeTestimonialIdx === idx
                          ? 'border border-[#111111] bg-white text-[#111111] font-semibold'
                          : 'border border-neutral-300 text-neutral-500 hover:border-neutral-500'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
                <span
                  aria-hidden="true"
                  className="font-display text-4xl leading-none text-[#111111]"
                >
                  ”
                </span>
              </div>

              <div key={activeTestimonial.id} className="py-8 transition-opacity duration-300">
                <p className="text-base sm:text-lg leading-relaxed text-[#111111]">
                  “{activeTestimonial.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-300/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-[#111111] font-medium">
                  <span>{activeTestimonial.author}</span>
                  <span aria-hidden="true" className="text-neutral-400">
                    /
                  </span>
                  <span className="text-neutral-600 font-normal">
                    {activeTestimonial.property}
                  </span>
                </div>
                <span className="font-mono tabular-nums text-neutral-600">
                  {activeTestimonial.rating}
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 7: DARK OBSIDIAN SERVICES & WHY CHOOSE CHHABRA */}
      <SpotlightDarkSection id="properties" className="bg-[#111111] text-white py-24">
        <div className="max-w-[1240px] w-full mx-auto px-6 md:px-10">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/15">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-neutral-400">
                Property Deals &amp; Services
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display font-medium tracking-tight leading-[1.1] text-[clamp(2rem,3.6vw,3.15rem)] text-white">
                How Shri Ram <br />
                <span className="text-neutral-500">Can Help You</span>
              </h2>
            </div>
          </div>

          {/* 3 Giant Typographic Service Rows (Residential, Commercial, Industrial) */}
          <div className="divide-y divide-white/15">
            {SERVICE_DEALS.map((deal, idx) => (
              <Reveal key={deal.index} delay={idx * 80}>
                <button
                  type="button"
                  onClick={() => setActiveServiceDeal(deal)}
                  className="w-full py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center text-left group hover:bg-white/[0.02] transition-colors px-2 -mx-2 rounded-lg"
                >
                  <div className="lg:col-span-5 flex items-start gap-6">
                    <span className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-xs font-mono tabular-nums text-neutral-300 shrink-0 mt-0.5 group-hover:border-white group-hover:text-white transition-colors">
                      {deal.index}
                    </span>
                    <div>
                      <p className="text-sm text-neutral-300 leading-relaxed max-w-md">
                        {deal.description}
                      </p>
                      <p className="mt-3 text-xs text-neutral-500 group-hover:text-white transition-colors inline-flex items-center gap-1.5">
                        Explore {deal.title} Inventory
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </p>
                    </div>
                  </div>
                  <div className="lg:col-span-7 lg:text-right">
                    <span className="inline-block font-display font-normal tracking-tight text-[clamp(2.75rem,7vw,5.75rem)] leading-none text-white group-hover:text-neutral-300 group-hover:-translate-x-2 transition-all duration-300">
                      {deal.title}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          {/* Mid-Band Transition */}
          <Reveal className="py-16 border-t border-white/15">
            <p className="max-w-2xl font-display font-medium text-2xl sm:text-3xl leading-snug text-white">
              Our certified consultants guide you through every stage{' '}
              <span className="text-neutral-500">
                with verified titles, zero hidden charges, and home loan
                support.
              </span>
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => openConsultation()}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/25 text-xs font-medium text-white hover:bg-white hover:text-[#111111] transition-colors whitespace-nowrap"
              >
                Get Started with Shri Ram Properties
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </Reveal>

          {/* Support Beyond Buying and Selling (3 Photo Cards + 8 Pillars) */}
          <div className="pt-16 border-t border-white/15">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-5">
                <h3 className="font-display font-medium tracking-tight leading-[1.12] text-[clamp(1.9rem,3.2vw,2.75rem)] text-white">
                  Support Beyond{' '}
                  <span className="text-neutral-500">
                    Buying and Selling
                  </span>
                </h3>
              </div>
              <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <p className="text-sm text-neutral-300 max-w-md leading-relaxed">
                  From verified documentation and bank financing to post-handover
                  support, our team protects your investment long after registry.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    openConsultation(
                      'Noida',
                      'Commercial Suites & Retail',
                      'Request Investment Advisory'
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#111111] text-xs font-medium hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  Discover Advisory
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </Reveal>

            {/* 3 Dark Architectural Overlay Cards */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  title: 'Verified Legal & Registry Desk',
                  image: IMAGES.commercialTower,
                  type: 'Commercial Suites & Retail',
                },
                {
                  title: 'Home Loans & Bank Financing',
                  image: IMAGES.interiorLiving,
                  type: 'Residential Apartments & Kothis',
                },
                {
                  title: 'NRI & Jewar Corridor Advisory',
                  image: IMAGES.aerialEnclave,
                  type: 'Industrial Land & Warehouse',
                },
              ].map((card, idx) => (
                <Reveal key={card.title} delay={idx * 100}>
                  <div className="relative h-80 rounded-xl overflow-hidden border border-white/10 group">
                    <ResilientImage
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />
                    <div className="absolute inset-0 p-6 flex flex-col justify-between">
                      <h4 className="font-display font-medium text-xl leading-snug text-white max-w-[240px]">
                        {card.title}
                      </h4>
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            openConsultation('Greater Noida', card.type, card.title)
                          }
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/35 bg-black/35 text-xs font-medium text-white hover:bg-white hover:text-[#111111] transition-colors whitespace-nowrap"
                        >
                          Learn More
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* 8 Reasons Why Choose Shri Ram Properties — Clean Hairline Typographic Grid */}
            <div className="mt-16 pt-12 border-t border-white/15">
              <p className="text-xs font-medium text-neutral-400 mb-6">
                Why Choose Shri Ram Properties · 8 Pillars of Trust
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
                {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
                  <Reveal
                    key={pillar.number}
                    delay={(idx % 4) * 70}
                    className="pt-4 border-t border-white/15"
                  >
                    <span className="text-xs font-mono tabular-nums text-neutral-500">
                      {pillar.number}
                    </span>
                    <h4 className="mt-2 font-display font-medium text-base text-white">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SpotlightDarkSection>

      {/* SECTION 8: 5 NCR BRANCH OFFICES (HORIZONTAL EDITORIAL ROWS) */}
      <section
        id="offices"
        className="max-w-[1240px] w-full mx-auto px-6 md:px-10 py-24"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
          <div>
            <h2 className="font-display font-medium tracking-tight leading-[1.08] text-[clamp(2rem,3.6vw,3.15rem)] text-[#111111]">
              Visit Shri Ram <br />
              <span className="text-neutral-400">NCR Offices</span>
            </h2>
            <p className="mt-3 text-xs text-neutral-600">
              Direct Helpline:{' '}
              <a
                href="tel:+919911107555"
                className="font-mono tabular-nums font-medium text-[#111111] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#111111]"
              >
                +91 99111 07555
              </a>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg"
              role="tablist"
              aria-label="Filter offices by zone"
            >
              {[
                { id: 'all', label: 'All 5 Offices' },
                { id: 'greater-noida', label: 'Greater Noida' },
                { id: 'noida', label: 'Noida' },
                { id: 'yamuna', label: 'Yamuna & Sikandrabad' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={officeFilter === tab.id}
                  onClick={() =>
                    setOfficeFilter(
                      tab.id as 'all' | 'greater-noida' | 'noida' | 'yamuna'
                    )
                  }
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    officeFilter === tab.id
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Horizontal Editorial Rows styled after FIND's Blog & Resources */}
        <div className="divide-y divide-neutral-200">
          {filteredOffices.map((office, idx) => (
            <Reveal
              key={office.id}
              delay={idx * 70}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group"
            >
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div className="flex items-center gap-2 text-xs text-neutral-500 font-mono">
                  <span>{office.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{office.region}</span>
                </div>
                <h3 className="mt-3 font-display font-medium text-2xl sm:text-3xl tracking-tight text-[#111111]">
                  {office.name}
                </h3>
                <p className="mt-2 text-sm text-neutral-600 leading-relaxed max-w-lg">
                  {office.tagline}
                </p>
                <p className="mt-3 text-xs text-neutral-500 leading-relaxed max-w-lg">
                  {office.address}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${office.phone}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neutral-300 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap font-mono tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call {office.phone}
                  </a>
                  <a
                    href={`https://wa.me/${office.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 overflow-hidden rounded-lg border border-neutral-200">
                <ResilientImage
                  src={office.image}
                  alt={office.name}
                  className="w-full h-56 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 9: LATEST REELS & FAQ ACCORDION */}
      <section className="bg-[#F4F4F3] py-24 border-t border-neutral-200">
        <div className="max-w-[1240px] w-full mx-auto px-6 md:px-10">
          {/* Instagram Reels Row */}
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-neutral-300/80">
            <div>
              <p className="text-xs font-mono text-neutral-500">
                @shriramproperties.noida · Latest Property Tours
              </p>
              <h2 className="mt-2 font-display font-medium tracking-tight text-2xl sm:text-3xl text-[#111111]">
                Latest Instagram Reels
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActiveReel(INSTAGRAM_REELS[0])}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 bg-white text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              Watch Featured Tour
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSTAGRAM_REELS.map((reel, idx) => (
              <Reveal key={reel.id} delay={idx * 90}>
                <button
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  className="w-full group text-left bg-white border border-neutral-200 rounded-xl overflow-hidden hover:border-neutral-400 transition-colors"
                >
                  <div className="relative h-64 overflow-hidden bg-neutral-900">
                    <ResilientImage
                      src={reel.image}
                      alt={reel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#111111] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-[11px] font-mono text-white/75">
                        {reel.plotSize} · {reel.roadWidth}
                      </p>
                      <h3 className="text-lg font-display font-medium mt-0.5">
                        {reel.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between text-xs text-neutral-600">
                    <span>{reel.location}</span>
                    <span className="font-medium text-[#111111] group-hover:underline">
                      View Specs →
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div id="faq" className="mt-24 pt-16 border-t border-neutral-300/80">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <Reveal className="lg:col-span-5">
                <p className="text-xs font-medium text-neutral-500">
                  Frequently Asked Questions
                </p>
                <h2 className="mt-2 font-display font-medium tracking-tight leading-[1.1] text-[clamp(2rem,3.4vw,2.85rem)] text-[#111111]">
                  Got Questions?{' '}
                  <span className="text-neutral-400">Have Answers.</span>
                </h2>
                <p className="mt-4 text-sm text-neutral-600 max-w-sm leading-relaxed">
                  Clear answers about residential &amp; commercial investments,
                  bank financing, legal verification, and site visits.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="tel:+919911107555"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 bg-white text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap font-mono tabular-nums"
                  >
                    Call +91 99111 07555
                  </a>
                  <a
                    href="https://wa.me/919911107555"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </Reveal>

              <div className="lg:col-span-7 divide-y divide-neutral-300/80 border-t border-b border-neutral-300/80">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={item.question} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left"
                      >
                        <span className="font-display font-medium text-base sm:text-lg text-[#111111]">
                          {item.question}
                        </span>
                        <span className="w-8 h-8 rounded-full border border-neutral-300 bg-white flex items-center justify-center shrink-0 text-[#111111]">
                          {isOpen ? (
                            <Minus className="w-3.5 h-3.5" />
                          ) : (
                            <Plus className="w-3.5 h-3.5" />
                          )}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-sm text-neutral-600 leading-relaxed pr-10">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: FULL-WIDTH ATMOSPHERIC CLOSING BANNER */}
      <section className="relative h-[420px] sm:h-[520px] flex items-center justify-center overflow-hidden">
        <ParallaxImageFrame className="absolute inset-0" speed={30}>
          <ResilientImage
            src={IMAGES.familyEvening}
            alt="Family relaxing in their modern home in the evening"
            className="w-full h-full object-cover"
          />
        </ParallaxImageFrame>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/55"
        />
        <Reveal className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white">
          <h2 className="font-display font-medium tracking-tight leading-[1.1] text-[clamp(2rem,4vw,3.5rem)] text-balance">
            Let’s Find Your{' '}
            <span className="text-white/75">Dream Property.</span>
          </h2>
          <p className="mt-3 text-sm text-white/80 max-w-xl mx-auto">
            Residential, commercial, and industrial opportunities across Noida,
            Greater Noida &amp; Yamuna Expressway.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={() => openConsultation()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#111111] text-xs font-medium hover:bg-neutral-200 transition-colors whitespace-nowrap"
            >
              Let’s Get Started
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* SECTION 10B: DIRECT CONTACT & INQUIRY FORM */}
      <ContactFormSection />

      {/* SECTION 11: FEATURED LOCATIONS & PROPERTY DIRECTORY (3 COLUMNS) */}
      <section className="max-w-[1240px] w-full mx-auto px-6 md:px-10 py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <h2 className="font-display font-medium text-xl sm:text-2xl tracking-tight text-[#111111]">
            Featured corridors &amp; properties across NCR
          </h2>
          <button
            type="button"
            onClick={() => setMapModalCorridor('noida')}
            className="text-xs font-medium text-neutral-600 hover:text-[#111111] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            Explore all layout maps
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {DIRECTORY_COLUMNS.map((col) => (
            <div key={col.region}>
              <h3 className="text-xs font-semibold text-[#111111]">
                {col.region}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => setMapModalCorridor(item.corridor)}
                      className="text-xs text-neutral-600 underline underline-offset-4 decoration-neutral-300 hover:text-[#111111] hover:decoration-[#111111] transition-colors text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 12: DARK OBSIDIAN FOOTER WITH GIANT ARCHITECTURAL WORDMARK */}
      <footer className="bg-[#111111] text-white pt-16 pb-8">
        <div className="max-w-[1240px] w-full mx-auto px-6 md:px-10">
          {/* Top Row: Callback Form + Navigation Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/15">
            <div className="lg:col-span-6">
              <h3 className="font-display font-medium text-lg sm:text-xl text-white">
                Request a Callback or Project Brochure
              </h3>
              <form
                onSubmit={handleFooterSubmit}
                className="mt-5 max-w-md relative"
              >
                <div className="flex items-center border-b border-white/30 focus-within:border-white transition-colors pb-2">
                  <input
                    type="text"
                    value={callbackContact}
                    onChange={(e) => setCallbackContact(e.target.value)}
                    placeholder="Enter phone number or email"
                    aria-label="Enter phone number or email"
                    className="w-full bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Submit callback request"
                    className="w-9 h-9 flex items-center justify-center text-white hover:text-neutral-300 shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {callbackError && (
                  <p className="mt-2 text-xs text-red-400">{callbackError}</p>
                )}
                {callbackSent && (
                  <p className="mt-2 text-xs text-neutral-300">
                    Thank you. Our Sector 132 Noida desk (info@shrirampropertiesnoida.in) will reach out shortly.
                  </p>
                )}
              </form>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <p className="text-xs font-medium text-neutral-500 mb-3">
                  Company
                </p>
                <ul className="space-y-2.5 text-sm font-medium">
                  <li>
                    <a href="#top" className="hover:text-neutral-300">
                      Home
                    </a>
                  </li>
                  <li>
                    <a href="#maps" className="hover:text-neutral-300">
                      Layout Maps
                    </a>
                  </li>
                  <li>
                    <a href="#properties" className="hover:text-neutral-300">
                      Services
                    </a>
                  </li>
                  <li>
                    <a href="#offices" className="hover:text-neutral-300">
                      Offices
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-neutral-300">
                      Contact Form
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-medium text-neutral-500 mb-3">
                  Featured Projects
                </p>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {FEATURED_PROJECTS.map((project) => (
                    <li key={project.id}>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="hover:text-white text-left"
                      >
                        {project.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-medium text-neutral-500 mb-3">
                  Connect
                </p>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  <li>
                    <a
                      href="https://wa.me/919911107555"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      WhatsApp
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com/shriramproperties.noida"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openConsultation()}
                      className="hover:text-white text-left"
                    >
                      Schedule Visit
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Middle Contact Row */}
          <div className="py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
            <div>
              <p className="text-neutral-500">Head Office</p>
              <p className="mt-2 text-neutral-200 leading-relaxed">
                B-14, Sector 132, Noida,
                <br />
                Uttar Pradesh 201304
              </p>
            </div>
            <div>
              <p className="text-neutral-500">Email Us</p>
              <a
                href="mailto:info@shrirampropertiesnoida.in"
                className="mt-2 inline-block text-neutral-200 hover:text-white break-all"
              >
                info@shrirampropertiesnoida.in
              </a>
            </div>
            <div>
              <p className="text-neutral-500">Direct Helpline</p>
              <div className="mt-2">
                <a
                  href="tel:+919911107555"
                  className="inline-block font-mono tabular-nums text-white font-medium hover:text-neutral-300"
                >
                  +91 99111 07555
                </a>
              </div>
            </div>
            <div>
              <p className="text-neutral-500">WhatsApp &amp; Corridors</p>
              <p className="mt-2 text-neutral-300 leading-relaxed">
                <a
                  href="https://wa.me/919911107555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono tabular-nums text-white hover:text-neutral-300"
                >
                  +91 99111 07555
                </a>
                <br />
                Noida · Greater Noida · Yamuna Exp.
              </p>
            </div>
          </div>

          {/* Massive Architectural Brand Mark with Scroll-Reactive Knockout Reveal */}
          <FooterBrandShowcase imageHref={IMAGES.aerialSunsetFarmhouse} />

          {/* Quiet Legal Footer Bar */}
          <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-[11px] text-neutral-500">
            <p>© 2026 Shri Ram Properties. All Rights Reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#faq" className="hover:text-neutral-300">
                RERA &amp; Legal Guidance
              </a>
              <button
                type="button"
                onClick={() => openConsultation()}
                className="hover:text-neutral-300"
              >
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* INTERACTIVE MODALS */}
      <ConsultationModal
        isOpen={consultOpen}
        onClose={() => setConsultOpen(false)}
        initialCorridor={consultDefaults.corridor}
        initialPropertyType={consultDefaults.propertyType}
        initialIntent={consultDefaults.intent}
      />

      <LayoutMapModal
        corridorId={mapModalCorridor}
        onClose={() => setMapModalCorridor(null)}
        onBookForCorridor={(corridorName) => {
          setMapModalCorridor(null);
          openConsultation(
            corridorName,
            'Residential Apartments & Kothis',
            `Request ${corridorName} Layout & Site Visit`
          );
        }}
      />

      <ServiceDealModal
        deal={activeServiceDeal}
        onClose={() => setActiveServiceDeal(null)}
        onInquire={(categoryTitle) => {
          setActiveServiceDeal(null);
          openConsultation(
            categoryTitle === 'Industrial' ? 'Sikandrabad' : 'Greater Noida',
            categoryTitle === 'Commercial'
              ? 'Commercial Suites & Retail'
              : categoryTitle === 'Industrial'
              ? 'Industrial Land & Warehouse'
              : 'Residential Apartments & Kothis',
            `${categoryTitle} Property Inquiry`
          );
        }}
      />

      <ReelModal
        reel={activeReel}
        onClose={() => setActiveReel(null)}
        onInquire={(reelTitle) => {
          setActiveReel(null);
          openConsultation(
            'Greater Noida',
            'Luxury Villas & Plots',
            `Site Visit: ${reelTitle}`
          );
        }}
      />

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onBookSiteVisit={(project, customNote) => {
          setActiveProject(null);
          openConsultation(
            project.corridorValue,
            project.category === 'Industrial'
              ? 'Industrial Land & Warehouse'
              : 'Luxury Villas & Plots',
            customNote
              ? `${project.name} — ${customNote}`
              : `Site Visit: ${project.name}`
          );
        }}
      />
    </div>
  );
}

export default App;
