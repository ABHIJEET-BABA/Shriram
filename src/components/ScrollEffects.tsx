import React, { useEffect, useRef, useState } from 'react';
import { ShriRamLogo } from './ShriRamLogo';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'up'
      ? 'translate3d(0, 26px, 0)'
      : direction === 'left'
      ? 'translate3d(-26px, 0, 0)'
      : direction === 'right'
      ? 'translate3d(26px, 0, 0)'
      : 'translate3d(0, 0, 0)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0)' : hiddenTransform,
        transition: `opacity 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 700ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
};

interface ParallaxImageFrameProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

export const ParallaxImageFrame: React.FC<ParallaxImageFrameProps> = ({
  children,
  className = '',
  speed = 28,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let frameId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Normalized -1 (entering bottom) to +1 (leaving top)
      const centerProgress = ((vh / 2) - (rect.top + rect.height / 2)) / (vh / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, centerProgress));
      setOffsetY(clamped * speed);
    };

    const onScroll = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        className="w-full h-full will-change-transform"
        style={{
          transform: `translate3d(0, ${offsetY}px, 0) scale(1.1)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

interface CountUpMetricProps {
  target: number;
  suffix?: string;
  decimals?: number;
  formatLocale?: boolean;
}

export const CountUpMetric: React.FC<CountUpMetricProps> = ({
  target,
  suffix = '',
  decimals = 0,
  formatLocale = false,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(target);
  const startedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setValue(target);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 950;
          const startTime = performance.now();

          const step = (now: number) => {
            const t = Math.min(1, (now - startTime) / duration);
            // Ease out expo
            const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
            setValue(target * eased);
            if (t < 1) requestAnimationFrame(step);
          };

          setValue(0);
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : formatLocale
      ? Math.round(value).toLocaleString('en-US')
      : Math.round(value).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
};

interface FooterBrandShowcaseProps {
  imageHref: string;
  children?: React.ReactNode;
}

export const FooterBrandShowcase: React.FC<FooterBrandShowcaseProps> = ({
  imageHref,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setProgress(1);
      return;
    }

    let frameId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // 0 when top enters bottom of viewport -> 1 when comfortably visible
      const raw = (vh - rect.top) / (vh * 0.55);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const wireframeOpacity = Math.max(0.18, 1 - progress * 0.72);
  const knockoutOpacity = Math.max(0, Math.min(1, (progress - 0.18) / 0.72));
  const scale = 0.93 + progress * 0.07;
  const imageShiftY = (1 - progress) * 32 - 14;

  return (
    <div
      ref={ref}
      className="pt-8 pb-8 flex justify-center select-none"
      aria-hidden="true"
    >
      <div
        className="relative w-full max-w-[680px] mx-auto will-change-transform group"
        style={{
          transform: `scale(${scale})`,
        }}
      >
        {/* Architectural wireframe outline base */}
        <div
          className="w-full transition-opacity duration-200"
          style={{ opacity: wireframeOpacity }}
        >
          <ShriRamLogo variant="wireframe" className="w-full h-auto opacity-70" />
        </div>

        {/* Sunset Farmhouse Knockout reveal over dark footer */}
        <div
          className="absolute inset-0 w-full transition-transform duration-500 group-hover:scale-[1.015]"
          style={{ opacity: knockoutOpacity }}
        >
          <ShriRamLogo
            variant="knockout"
            imageHref={imageHref}
            rimColor="rgba(218, 165, 58, 0.65)"
            imageShiftY={imageShiftY}
            className="w-full h-auto drop-shadow-[0_10px_28px_rgba(197,137,23,0.16)]"
          />
        </div>
      </div>
    </div>
  );
};

interface ChevronScrollTrackProps {
  children: React.ReactNode;
  className?: string;
}

export const ChevronScrollTrack: React.FC<ChevronScrollTrackProps> = ({
  children,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [shiftX, setShiftX] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let frameId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const ratio = (vh / 2 - (rect.top + rect.height / 2)) / vh;
      const clamped = Math.max(-1, Math.min(1, ratio));
      setShiftX(clamped * 24);
    };

    const onScroll = () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: `translate3d(${shiftX}px, 0, 0)`,
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
};

interface SpotlightDarkSectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
}

export const SpotlightDarkSection: React.FC<SpotlightDarkSectionProps> = ({
  id,
  children,
  className = '',
}) => {
  const [coords, setCoords] = useState({ x: 50, y: 30, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  };

  return (
    <section
      id={id}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(650px circle at ${coords.x}% ${coords.y}%, rgba(197, 137, 23, 0.08), transparent 65%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
};


