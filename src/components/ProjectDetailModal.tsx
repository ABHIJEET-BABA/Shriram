import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { FeaturedProject } from '../data/projectsData';
import { ResilientImage } from './ResilientImage';

interface ProjectDetailModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
  onBookSiteVisit: (project: FeaturedProject, customNote?: string) => void;
}

const ADVISOR_EMAIL = 'info@shrirampropertiesnoida.in';
const ADVISOR_PHONE = '+91 99111 07555';
const ADVISOR_WA = '919911107555';

const formatInrFromSqYd = (sqYd: number, ratePerSqYd: number): string => {
  const total = sqYd * ratePerSqYd;
  if (total >= 10000000) {
    return `₹${(total / 10000000).toFixed(2)} Cr*`;
  }
  return `₹${(total / 100000).toFixed(2)} Lakh*`;
};

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onBookSiteVisit,
}) => {
  const [selectedSqYd, setSelectedSqYd] = useState<number>(145);

  useEffect(() => {
    if (project?.plotCalculator) {
      setSelectedSqYd(project.plotCalculator.minSqYd);
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const waMessage = encodeURIComponent(
    `Hello Shri Ram Properties, I would like the brochure, layout plan, and cost sheet for ${project.name} (${project.location}).`
  );
  const mailSubject = encodeURIComponent(
    `Project Inquiry: ${project.name} — ${project.location}`
  );
  const mailBody = encodeURIComponent(
    `Hello Shri Ram Properties Team,\n\nPlease share verified details, brochure, and available units for ${project.name} (${project.location}).${
      project.plotCalculator
        ? `\nSelected plot size interest: ${selectedSqYd} sq yd (${formatInrFromSqYd(
            selectedSqYd,
            project.plotCalculator.ratePerSqYd
          )}).`
        : ''
    }\n\nRegards,`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-[#111111] border border-neutral-200 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs border-b border-neutral-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500 truncate">
              {project.category} · {project.statusLabel}
            </p>
            <h2
              id="project-detail-title"
              className="font-display font-semibold text-xl sm:text-2xl tracking-tight text-[#111111] truncate"
            >
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:text-[#111111] hover:border-neutral-400 transition-colors shrink-0 cursor-pointer"
            aria-label="Close project details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Hero Photo + Price & Quick Specs */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
              <ResilientImage
                src={project.image}
                alt={project.imageAlt}
                className="w-full h-64 sm:h-72 object-cover"
              />
            </div>

            <div className="md:col-span-5 flex flex-col justify-between gap-5">
              <div>
                <p className="flex items-center gap-1.5 text-xs text-neutral-600">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{project.location}</span>
                </p>
                <p className="mt-4 text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                  Indicative Pricing
                </p>
                <p className="mt-1 font-display font-bold text-3xl tracking-tight text-[#111111] tabular-nums">
                  {project.priceHeadline}
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  {project.priceSubline}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 py-4 border-y border-neutral-200">
                {project.cardMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="text-[10px] font-mono uppercase text-neutral-400">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#111111] tabular-nums">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onBookSiteVisit(
                      project,
                      project.plotCalculator
                        ? `${selectedSqYd} sq yd plot`
                        : undefined
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Book Site Visit / Request Brochure
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${ADVISOR_PHONE.replace(/\s/g, '')}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-neutral-300 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call Desk
                  </a>
                  <a
                    href={`https://wa.me/${ADVISOR_WA}?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-neutral-300 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Plot Calculator (Braj Vrindaan) */}
          {project.plotCalculator && (
            <div className="bg-[#F4F4F3] border border-neutral-200 rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-neutral-300/70">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                    Plot Calculator · ₹{project.plotCalculator.ratePerSqYd.toLocaleString('en-IN')} / sq yd
                  </p>
                  <h3 className="font-display font-medium text-lg text-[#111111]">
                    Estimate your plot cost
                  </h3>
                </div>
                {project.plotCalculator.eoiAmount && (
                  <span className="text-xs font-mono text-neutral-600 tabular-nums">
                    EOI: {project.plotCalculator.eoiAmount}
                  </span>
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="flex items-baseline justify-between">
                    <label
                      htmlFor="plot-size-range"
                      className="text-xs font-medium text-neutral-600"
                    >
                      Choose plot size
                    </label>
                    <span className="font-display font-semibold text-xl text-[#111111] tabular-nums">
                      {selectedSqYd} sq yd
                    </span>
                  </div>
                  <input
                    id="plot-size-range"
                    type="range"
                    min={project.plotCalculator.minSqYd}
                    max={project.plotCalculator.maxSqYd}
                    step={5}
                    value={selectedSqYd}
                    onChange={(e) => setSelectedSqYd(Number(e.target.value))}
                    className="w-full accent-[#111111] cursor-pointer"
                  />
                  <div className="flex flex-wrap gap-2">
                    {project.plotCalculator.presetSizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSqYd(size)}
                        className={`px-3 py-1 rounded-full text-xs font-mono tabular-nums border transition-colors cursor-pointer ${
                          selectedSqYd === size
                            ? 'bg-[#111111] text-white border-[#111111]'
                            : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#111111]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="bg-white border border-neutral-200 rounded-lg p-3">
                      <p className="text-[10px] font-mono uppercase text-neutral-400">
                        Sq Ft
                      </p>
                      <p className="text-sm font-semibold text-[#111111] tabular-nums">
                        {(selectedSqYd * 9).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="bg-white border border-neutral-200 rounded-lg p-3">
                      <p className="text-[10px] font-mono uppercase text-neutral-400">
                        Sq M
                      </p>
                      <p className="text-sm font-semibold text-[#111111] tabular-nums">
                        {Math.round(selectedSqYd * 0.8361).toLocaleString('en-IN')}
                      </p>
                    </div>
                    <div className="bg-white border border-neutral-200 rounded-lg p-3">
                      <p className="text-[10px] font-mono uppercase text-neutral-400">
                        Bigha
                      </p>
                      <p className="text-sm font-semibold text-[#111111] tabular-nums">
                        {(selectedSqYd / 1008).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5 bg-white border border-neutral-200 rounded-xl p-5 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-mono uppercase text-neutral-500">
                      Estimated Plot Value
                    </p>
                    <p className="mt-1 font-display font-bold text-3xl text-[#111111] tabular-nums">
                      {formatInrFromSqYd(
                        selectedSqYd,
                        project.plotCalculator.ratePerSqYd
                      )}
                    </p>
                    <p className="mt-2 text-xs text-neutral-500 leading-relaxed">
                      {project.plotCalculator.note}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onBookSiteVisit(project, `${selectedSqYd} sq yd plot inquiry`)
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Ask about a {selectedSqYd} sq yd plot
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Overview Narrative */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500 mb-3">
              Overview
            </h3>
            <div className="space-y-3 text-sm text-neutral-700 leading-relaxed max-w-3xl">
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Key Highlights & Amenities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-neutral-200">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500 mb-4">
                Key Highlights
              </h3>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-neutral-700 leading-relaxed"
                  >
                    <Check className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500 mb-4">
                Features &amp; Infrastructure
              </h3>
              <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
                {project.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="py-2.5 text-sm text-[#111111]"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Master Plan Specifications Table */}
          <div className="pt-6 border-t border-neutral-200">
            <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500 mb-4">
              Specifications &amp; Parameters
            </h3>
            <div className="divide-y divide-neutral-200 border-y border-neutral-200">
              {project.specsTable.map((row) => (
                <div
                  key={row.label}
                  className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 text-sm"
                >
                  <span className="sm:col-span-4 text-xs font-mono uppercase tracking-wider text-neutral-500">
                    {row.label}
                  </span>
                  <span className="sm:col-span-8 text-[#111111] font-medium">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Connectivity Distances (when available) */}
          {project.distances && project.distances.length > 0 && (
            <div className="pt-6 border-t border-neutral-200">
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500 mb-4">
                Distances &amp; Connectivity
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-neutral-200 border-b border-neutral-200">
                {project.distances.map((item) => (
                  <div
                    key={item.place}
                    className="py-2.5 flex items-center justify-between gap-4 text-sm border-t border-neutral-200 first:border-t"
                  >
                    <span className="text-neutral-700">{item.place}</span>
                    <span className="font-mono text-xs font-medium text-[#111111] tabular-nums shrink-0">
                      {item.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Payment Plan / Legal Note */}
          {(project.paymentPlan || project.legalNote) && (
            <div className="bg-[#F4F4F3] border border-neutral-200 rounded-xl p-5 space-y-2 text-xs text-neutral-600 leading-relaxed">
              {project.paymentPlan && (
                <p>
                  <strong className="text-[#111111]">Payment Plan: </strong>
                  {project.paymentPlan}
                </p>
              )}
              {project.legalNote && (
                <p>
                  <strong className="text-[#111111]">Verification Note: </strong>
                  {project.legalNote}
                </p>
              )}
            </div>
          )}

          {/* Direct Email Dispatch Footer */}
          <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-600">
            <span>
              Advisory Desk: Shri Ram Properties · B-14, Sector 132, Noida 201304
            </span>
            <a
              href={`mailto:${ADVISOR_EMAIL}?subject=${mailSubject}&body=${mailBody}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#111111] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#111111]"
            >
              <Mail className="w-3.5 h-3.5" />
              Email {ADVISOR_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
