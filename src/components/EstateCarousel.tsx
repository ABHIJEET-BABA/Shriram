import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ESTATE_CAROUSEL_ITEMS,
  EstateShowcaseItem,
} from '../data/chhabraData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './ScrollEffects';

interface EstateCarouselProps {
  onSelectEstate: (item: EstateShowcaseItem) => void;
}

type CategoryFilter = 'All' | 'Farmhouses' | 'Villas' | 'Farmlands';

export const EstateCarousel: React.FC<EstateCarouselProps> = ({
  onSelectEstate,
}) => {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const items =
    filter === 'All'
      ? ESTATE_CAROUSEL_ITEMS
      : ESTATE_CAROUSEL_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, items.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const currentItem = items[activeIndex] || items[0];

  return (
    <section
      id="estates"
      className="max-w-[1240px] w-full mx-auto px-6 md:px-10 py-20 border-t border-neutral-200"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
        <div>
          <p className="text-xs font-medium text-neutral-500">
            Curated Land &amp; Living Collection
          </p>
          <h2 className="mt-2 font-display font-medium tracking-tight leading-[1.1] text-[clamp(2rem,3.5vw,3rem)] text-[#111111] text-balance">
            Farmhouses, Villas{' '}
            <span className="text-neutral-400">&amp; Farmlands.</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div
            className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg"
            role="tablist"
            aria-label="Filter estates by category"
          >
            {(['All', 'Farmhouses', 'Villas', 'Farmlands'] as CategoryFilter[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    filter === tab
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous estate"
              className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono tabular-nums text-neutral-500 px-1">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next estate"
              className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Reveal>

      {/* Main Editorial Slide Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-[#F7F7F6]">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{
            transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
          }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[460px] overflow-hidden bg-neutral-900 group">
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-white/90 font-mono">
                  <span>
                    {item.category} · {item.area}
                  </span>
                  <span>{item.corridor}</span>
                </div>
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500 font-mono">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>
                  <h3 className="mt-4 font-display font-medium tracking-tight text-2xl sm:text-3xl leading-snug text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm text-neutral-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-mono text-neutral-400">
                      Key Configuration
                    </p>
                    <p className="text-xs font-medium text-[#111111] mt-0.5">
                      {item.spec}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectEstate(item)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
                  >
                    Book Site Visit
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Thumbnail Strip Selector */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {items.map((item, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`text-left p-3 rounded-lg border transition-all duration-200 ${
                isCurrent
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-neutral-200 bg-white text-[#111111] hover:border-neutral-400'
              }`}
            >
              <p
                className={`text-[10px] font-mono ${
                  isCurrent ? 'text-neutral-300' : 'text-neutral-400'
                }`}
              >
                {item.category}
              </p>
              <p className="text-xs font-medium truncate mt-1">
                {item.title}
              </p>
              <p
                className={`text-[11px] truncate mt-0.5 ${
                  isCurrent ? 'text-neutral-400' : 'text-neutral-500'
                }`}
              >
                {item.area}
              </p>
            </button>
          );
        })}
      </div>

      {/* Hidden accessibility announcement of active slide */}
      <span className="sr-only" aria-live="polite">
        Showing {currentItem.title} in {currentItem.location}
      </span>
    </section>
  );
};
