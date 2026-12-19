import React, { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  ProjectCategory,
} from '../data/projectsData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './ScrollEffects';

interface FeaturedProjectsSectionProps {
  onSelectProject: (project: FeaturedProject) => void;
  onBookSiteVisit: (project: FeaturedProject) => void;
}

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = [
  'All',
  'Township Plots',
  'Hill Villas',
  'Residences',
  'Farmland',
  'Industrial',
];

export const FeaturedProjectsSection: React.FC<FeaturedProjectsSectionProps> = ({
  onSelectProject,
  onBookSiteVisit,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const visibleProjects =
    activeFilter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      className="max-w-[1240px] w-full mx-auto px-6 md:px-10 py-24 border-t border-neutral-200"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-neutral-200">
        <Reveal>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500">
            Curated Launches · Direct Advisory
          </p>
          <h2 className="mt-2 font-display font-medium tracking-tight leading-[1.08] text-[clamp(2rem,3.6vw,3.15rem)] text-[#111111]">
            Featured{' '}
            <span className="text-neutral-400">Projects</span>
          </h2>
          <p className="mt-3 text-sm text-neutral-600 max-w-xl leading-relaxed">
            Explore verified plotted townships, luxury hill villas, and industrial
            parks across Vrindavan, Uttarakhand, and the Ghaziabad corridor.
          </p>
        </Reveal>

        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg self-start lg:self-auto"
          role="tablist"
          aria-label="Filter featured projects"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeFilter === filter
                  ? 'bg-white text-[#111111] shadow-xs'
                  : 'text-neutral-600 hover:text-[#111111]'
              }`}
            >
              {filter === 'All' ? 'All Projects (11)' : filter}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {visibleProjects.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 80}>
            <article className="group flex flex-col h-full bg-white border border-neutral-200 rounded-2xl overflow-hidden hover:border-neutral-400 transition-colors">
              {/* Clean Photo Container */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="relative h-64 sm:h-72 overflow-hidden bg-neutral-100 text-left cursor-pointer"
                aria-label={`View full details for ${project.name}`}
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </button>

              {/* Editorial Content Body */}
              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
                    <span>{project.statusLabel}</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-3 font-display font-medium text-2xl sm:text-[1.75rem] tracking-tight text-[#111111]">
                    {project.name}
                  </h3>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-500">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{project.location}</span>
                  </p>

                  <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {/* 3-Column Tabular Metrics Strip */}
                  <div className="mt-6 py-4 border-y border-neutral-200 grid grid-cols-3 gap-3">
                    {project.cardMetrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                          {metric.label}
                        </p>
                        <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#111111] tabular-nums">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price & Actions Footer */}
                <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                      Starting Price
                    </p>
                    <p className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#111111] tabular-nums">
                      {project.priceHeadline}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onBookSiteVisit(project)}
                      className="px-4 py-2.5 rounded-full border border-neutral-300 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Site Visit
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
