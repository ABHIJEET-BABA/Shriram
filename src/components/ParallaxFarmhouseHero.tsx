import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { IMAGES } from '../data/chhabraData';
import { ResilientImage } from './ResilientImage';
import { ShriRamLogo } from './ShriRamLogo';

interface ParallaxFarmhouseHeroProps {
  onBookConsultation: () => void;
}

const clamp = (val: number, min = 0, max = 1) => Math.min(max, Math.max(min, val));
const smoothRange = (progress: number, start: number, end: number) =>
  clamp((progress - start) / (end - start));

export const ParallaxFarmhouseHero: React.FC<ParallaxFarmhouseHeroProps> = ({
  onBookConsultation,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [pastHero, setPastHero] = useState(false);
  const [activeScene, setActiveScene] = useState<'aerial' | 'sunset'>('aerial');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let frameId = 0;
    const updateScroll = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setPastHero(rect.bottom <= 96);

      if (prefersReducedMotion) return;
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) {
        setProgress(0);
        return;
      }
      const scrolled = -rect.top;
      setProgress(clamp(scrolled / totalScrollable));
    };

    const onScroll = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReducedMotion]);

  // Phase curves:
  // 1) 0.00 - 0.25: Crisp Aerial Residential Enclave (or Sunset Farmhouse) + centered headline
  // 2) 0.20 - 0.72: Aerial estate dives forward into Sunset Farmhouse + wireframe logo outline emerges
  // 3) 0.62 - 0.96: Bright sky & clouds soften background while knockout photo logo takes center stage
  const headlineFade = 1 - smoothRange(progress, 0.04, 0.26);
  const headlineShiftY = smoothRange(progress, 0, 0.26) * -28;

  // Dual-layer forward zoom parallax
  const estateScale = 1 + progress * 0.28;
  const estateShiftY = progress * -3;
  const aerialFadeOut = 1 - smoothRange(progress, 0.24, 0.54);
  const aerialOpacity = activeScene === 'aerial' ? aerialFadeOut : 0;

  const sunsetReveal =
    activeScene === 'sunset' ? 1 : smoothRange(progress, 0.20, 0.46);
  const sunsetClimaxFade = 1 - smoothRange(progress, 0.68, 0.96) * 0.85;
  const sunsetOpacity = sunsetReveal * sunsetClimaxFade;

  // Wireframe logo fades in during mid-scroll and hands off to the knockout logo
  const wireframeIn = smoothRange(progress, 0.18, 0.42);
  const wireframeOut = 1 - smoothRange(progress, 0.64, 0.82);
  const wireframeOpacity = wireframeIn * wireframeOut;
  const wireframeScale = 0.88 + smoothRange(progress, 0.18, 0.75) * 0.16;

  // Knockout photo logo fades in as sky clouds brighten
  const knockoutOpacity = smoothRange(progress, 0.58, 0.86);
  const knockoutScale = 0.94 + smoothRange(progress, 0.58, 1) * 0.08;

  // Bright atmospheric cloud veil only appears during climax frame so initial photo stays 100% clean
  const cloudVeilOpacity = smoothRange(progress, 0.60, 0.92);

  return (
    <div
      id="top"
      ref={stageRef}
      className={prefersReducedMotion ? 'relative h-screen' : 'relative h-[280vh]'}
    >
      {/* STRICT 3-ZONE FIXED TOP BAR: Black logo inside hero, default gold past hero */}
      <div
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          pastHero
            ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200'
            : 'bg-gradient-to-b from-white/80 via-white/45 to-transparent'
        }`}
      >
        <header className="max-w-[1360px] w-full mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Black logo inside hero, default gold once past hero */}
          <a
            href="#top"
            className="inline-flex items-center whitespace-nowrap shrink-0"
            aria-label="Shri Ram Properties Home"
          >
            <ShriRamLogo
              variant={pastHero ? 'brand' : 'dark'}
              className="w-28 sm:w-32 h-auto overflow-visible"
            />
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#111111]"
          >
            <a
              href="#properties"
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Properties
            </a>
            <a
              href="#maps"
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Layout Maps
            </a>
            <a
              href="#offices"
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Offices
            </a>
            <a
              href="#projects"
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookConsultation}
              className="hidden sm:inline-flex items-center px-5 py-2.5 text-xs font-medium text-white bg-[#111111] rounded-full hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
            >
              Book Consultation
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-full bg-white/90 border border-neutral-300 text-[#111111]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </header>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed top-[76px] left-6 right-6 z-40 md:hidden p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-neutral-200 shadow-lg flex flex-col gap-3">
          {[
            { label: 'Properties', href: '#properties' },
            { label: 'Projects', href: '#projects' },
            { label: 'Layout Maps', href: '#maps' },
            { label: 'Offices', href: '#offices' },
            { label: 'Contact', href: '#contact' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-medium text-[#111111] border-b border-neutral-100 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookConsultation();
            }}
            className="mt-2 w-full py-3 rounded-full bg-[#111111] text-white text-xs font-medium"
          >
            Book Consultation
          </button>
        </div>
      )}

      <section className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between bg-[#111111] pt-20">
        {/* LAYER 0A: Clean Aerial Residential Enclave & Lush Green Farmlands */}
        <div
          aria-hidden="true"
          className="absolute inset-0 will-change-transform transition-opacity duration-700 ease-out"
          style={{
            transform: `scale(${estateScale}) translate3d(0, ${estateShiftY}%, 0)`,
            opacity: aerialOpacity,
          }}
        >
          <ResilientImage
            src={IMAGES.aerialResidentialArea}
            alt="Aerial view of luxury residential villas and pools surrounded by green farmlands"
            className="w-full h-full object-cover object-[50%_68%]"
          />
        </div>

        {/* LAYER 0B: Clean Aerial Sunset Farmhouse & Infinity Pool */}
        <div
          aria-hidden="true"
          className="absolute inset-0 will-change-transform transition-opacity duration-700 ease-out"
          style={{
            transform: `scale(${estateScale}) translate3d(0, ${estateShiftY}%, 0)`,
            opacity: sunsetOpacity,
          }}
        >
          <ResilientImage
            src={IMAGES.aerialSunsetFarmhouse}
            alt="Aerial luxury farmhouse estate with infinity pool at sunset"
            className="w-full h-full object-cover object-[50%_58%]"
          />
        </div>

        {/* Subtle centered contrast scrim behind hero text only (fades out on scroll so photo stays crisp) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: prefersReducedMotion ? 1 : headlineFade,
            background:
              'radial-gradient(circle at 50% 50%, rgba(10,12,16,0.48) 0%, rgba(10,12,16,0.20) 52%, rgba(10,12,16,0.05) 100%)',
          }}
        />

        {/* LAYER 0B: Climax Cloud & Sky Veil (only fades in during final logo reveal) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: cloudVeilOpacity,
            background:
              'linear-gradient(180deg, rgba(220,235,248,0.92) 0%, rgba(244,242,240,0.84) 55%, rgba(255,255,255,0.98) 100%)',
          }}
        />



        {/* CENTER PARALLAX STAGE (All elements cleanly centered in the middle) */}
        <div className="relative z-20 flex-1 flex items-center justify-center px-6">
          {/* STAGE 1: Hero Text Centered in Middle */}
          <div
            className="max-w-4xl mx-auto text-center will-change-transform"
            style={{
              opacity: prefersReducedMotion ? 1 : headlineFade,
              transform: `translate3d(0, ${headlineShiftY}px, 0)`,
              pointerEvents: headlineFade < 0.15 ? 'none' : 'auto',
            }}
          >
            <h1 className="font-display font-bold tracking-tight text-white leading-[1.04] text-[clamp(2.4rem,5.8vw,5rem)] text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]">
              Find What Moves You
            </h1>
            <p className="mt-4 text-sm sm:text-lg text-white/90 max-w-2xl mx-auto drop-shadow-[0_1px_10px_rgba(0,0,0,0.4)]">
              Luxury farmhouses, residences &amp; estates.{' '}
              <strong className="font-semibold text-white">Real guidance.</strong>{' '}
              Noida, Greater Noida &amp; Yamuna Expressway.
            </p>
            <div className="mt-7 flex justify-center">
              <a
                href="#properties"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-[#111111] text-xs font-medium hover:bg-neutral-100 transition-colors whitespace-nowrap shrink-0 shadow-lg"
              >
                Explore Properties
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* STAGE 2 & 3: Architectural Wireframe Outline Logo over zooming farmhouse */}
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none will-change-transform drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]"
              style={{
                opacity: wireframeOpacity,
                transform: `scale(${wireframeScale})`,
              }}
            >
              <div className="w-full max-w-[680px] mx-auto">
                <ShriRamLogo variant="wireframe" />
              </div>
            </div>
          )}

          {/* STAGE 4: Giant Sunset-Farmhouse Knockout Logo Climax */}
          {!prefersReducedMotion && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center px-6 pointer-events-none will-change-transform"
              style={{
                opacity: knockoutOpacity,
                transform: `scale(${knockoutScale})`,
              }}
            >
              <div className="w-full max-w-[700px] mx-auto drop-shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
                <ShriRamLogo
                  variant="knockout"
                  imageHref={IMAGES.aerialSunsetFarmhouse}
                />
              </div>
              <p className="mt-4 text-xs sm:text-sm font-medium tracking-wide text-[#111111]/80 text-center">
                Noida · Greater Noida · Yamuna Expressway
              </p>
            </div>
          )}
        </div>

        {/* Bottom Clean Scene Switcher & Scroll Indicator (fades away once scrolling starts) */}
        <div
          className="relative z-20 pb-6 px-6 flex flex-col items-center gap-3 transition-opacity duration-200"
          style={{
            opacity: prefersReducedMotion ? 1 : headlineFade,
            pointerEvents: headlineFade < 0.2 && !prefersReducedMotion ? 'none' : 'auto',
          }}
        >
          <div className="flex items-center gap-5 text-[11px] font-mono uppercase tracking-[0.16em]">
            <button
              type="button"
              onClick={() => setActiveScene('aerial')}
              className={`pb-1 border-b transition-all cursor-pointer drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] ${
                activeScene === 'aerial'
                  ? 'text-white border-white font-semibold'
                  : 'text-white/65 border-transparent hover:text-white'
              }`}
            >
              01 · Aerial Enclave
            </button>
            <span className="text-white/35" aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => setActiveScene('sunset')}
              className={`pb-1 border-b transition-all cursor-pointer drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)] ${
                activeScene === 'sunset'
                  ? 'text-white border-white font-semibold'
                  : 'text-white/65 border-transparent hover:text-white'
              }`}
            >
              02 · Sunset Farmhouse
            </button>
          </div>
          {!prefersReducedMotion && (
            <span className="text-xs font-medium tracking-wide text-white/85 pointer-events-none drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
              Scroll to explore the estate ↓
            </span>
          )}
        </div>
      </section>
    </div>
  );
};
