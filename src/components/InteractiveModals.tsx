import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, X } from 'lucide-react';
import {
  CORRIDOR_MAPS,
  CorridorMap,
  PropertyReel,
  ServiceDeal,
} from '../data/chhabraData';
import { MasterPlanVector } from './MasterPlanVector';
import { ResilientImage } from './ResilientImage';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCorridor?: string;
  initialPropertyType?: string;
  initialIntent?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  initialCorridor = 'Greater Noida',
  initialPropertyType = 'Residential Apartments & Kothis',
  initialIntent = 'Schedule Consultation',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [corridor, setCorridor] = useState(initialCorridor);
  const [propertyType, setPropertyType] = useState(initialPropertyType);
  const [siteVisit, setSiteVisit] = useState(true);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setCorridor(initialCorridor);
  }, [initialCorridor]);

  useEffect(() => {
    setPropertyType(initialPropertyType);
  }, [initialPropertyType]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s\-+()]/g, '');
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^\d{10,13}$/.test(cleanedPhone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setNotes('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-lg bg-white text-[#111111] border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-neutral-200">
          <div>
            <p className="text-xs font-medium text-neutral-500">
              Shri Ram Properties · NCR Advisory
            </p>
            <h2
              id="consultation-modal-title"
              className="text-2xl font-display font-semibold tracking-tight text-[#111111] mt-1"
            >
              {initialIntent}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-200 text-neutral-600 hover:text-[#111111] hover:border-neutral-400 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#111111] text-white flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-display font-semibold text-[#111111]">
              Request Confirmed
            </h3>
            <p className="text-sm text-neutral-600 mt-2 max-w-sm mx-auto leading-relaxed">
              Thank you, {name}. A senior property consultant from our{' '}
              <span className="font-medium text-[#111111]">{corridor}</span> desk
              will contact you at <span className="font-mono tabular-nums">{phone}</span>{' '}
              shortly.
            </p>
            <div className="mt-6 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:info@shrirampropertiesnoida.in?subject=${encodeURIComponent(
                  `Consultation Request: ${propertyType} in ${corridor}`
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nPhone: ${phone}\nCorridor: ${corridor}\nProperty Interest: ${propertyType}\nSite Visit: ${
                    siteVisit ? 'Yes' : 'No'
                  }\nNotes: ${notes || 'N/A'}`
                )}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" />
                Email info@shrirampropertiesnoida.in
              </a>
              <a
                href="tel:+919911107555"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap font-mono tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                Call +91 99111 07555
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-5 py-2.5 rounded-full border border-neutral-200 text-neutral-600 text-xs font-medium hover:text-[#111111] transition-colors whitespace-nowrap"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="consult-name"
                  className="block text-xs font-medium text-neutral-700 mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="consult-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111]"
                />
              </div>
              <div>
                <label
                  htmlFor="consult-phone"
                  className="block text-xs font-medium text-neutral-700 mb-1.5"
                >
                  Mobile Number
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111] font-mono tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="consult-corridor"
                  className="block text-xs font-medium text-neutral-700 mb-1.5"
                >
                  Preferred Location
                </label>
                <select
                  id="consult-corridor"
                  value={corridor}
                  onChange={(e) => setCorridor(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-[#111111]"
                >
                  <option value="Noida">Noida</option>
                  <option value="Greater Noida">Greater Noida</option>
                  <option value="Noida Extension">Noida Extension</option>
                  <option value="Yamuna Expressway">Yamuna Expressway / Jewar</option>
                  <option value="Sikandrabad">Sikandrabad</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="consult-type"
                  className="block text-xs font-medium text-neutral-700 mb-1.5"
                >
                  Property Interest
                </label>
                <select
                  id="consult-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-lg bg-white focus:outline-none focus:border-[#111111]"
                >
                  <option value="Residential Apartments & Kothis">
                    Residential Apartments & Kothis
                  </option>
                  <option value="Luxury Villas & Plots">Luxury Villas & Plots</option>
                  <option value="Commercial Suites & Retail">
                    Commercial Suites & Retail
                  </option>
                  <option value="Industrial Land & Warehouse">
                    Industrial Land & Warehouse
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="consult-notes"
                className="block text-xs font-medium text-neutral-700 mb-1.5"
              >
                Budget or Sector Preference (Optional)
              </label>
              <input
                id="consult-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., 100 mtr Kothi in Alpha-II or Sector 90 Office"
                className="w-full px-3.5 py-2.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111]"
              />
            </div>

            <label className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={siteVisit}
                onChange={(e) => setSiteVisit(e.target.checked)}
                className="w-4 h-4 accent-[#111111] rounded"
              />
              <span>Arrange a free guided site visit for shortlisted properties</span>
            </label>

            {error && (
              <p className="text-xs font-medium text-red-700" role="alert">
                {error}
              </p>
            )}

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-xs text-neutral-500">
                Zero hidden charges · Direct verification
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
              >
                Submit Inquiry
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

interface LayoutMapModalProps {
  corridorId: CorridorMap['id'] | null;
  onClose: () => void;
  onBookForCorridor: (corridorName: string) => void;
}

export const LayoutMapModal: React.FC<LayoutMapModalProps> = ({
  corridorId,
  onClose,
  onBookForCorridor,
}) => {
  const [activeId, setActiveId] = useState<CorridorMap['id']>(corridorId || 'noida');

  useEffect(() => {
    if (corridorId) setActiveId(corridorId);
  }, [corridorId]);

  useEffect(() => {
    if (!corridorId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [corridorId, onClose]);

  if (!corridorId) return null;

  const activeMap = CORRIDOR_MAPS.find((c) => c.id === activeId) || CORRIDOR_MAPS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="layout-map-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white text-[#111111] border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-neutral-200">
          <div>
            <p className="text-xs font-medium text-neutral-500">
              Master Plan & Sector Directory
            </p>
            <h2
              id="layout-map-modal-title"
              className="text-2xl font-display font-semibold tracking-tight text-[#111111] mt-0.5"
            >
              {activeMap.name} Layout Map
            </h2>
          </div>

          <div className="flex items-start gap-2 w-full">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg flex-1">
              {CORRIDOR_MAPS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeId === c.id
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-neutral-600 hover:text-[#111111]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-200 text-neutral-600 hover:text-[#111111] transition-colors shrink-0 cursor-pointer"
              aria-label="Close layout map"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7">
            <MasterPlanVector corridor={activeMap.id} />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-medium text-neutral-500">Corridor Overview</p>
              <p className="text-sm text-neutral-700 leading-relaxed mt-1.5">
                {activeMap.summary}
              </p>
            </div>
            <div className="pt-4 border-t border-neutral-200">
              <p className="text-xs font-medium text-neutral-500">Key Sectors & Hubs</p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#111111]">
                {activeMap.keySectors.map((sector) => (
                  <li key={sector} className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                    <span>{sector}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-neutral-200">
              <p className="text-xs font-medium text-neutral-500">Connectivity</p>
              <p className="text-sm text-neutral-700 mt-1">
                {activeMap.connectivity.join(' · ')}
              </p>
            </div>
            <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono tabular-nums text-neutral-600">
                Desk: {activeMap.phone}
              </span>
              <button
                type="button"
                onClick={() => onBookForCorridor(activeMap.name)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap"
              >
                Request Full Layout & Visit
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ServiceDealModalProps {
  deal: ServiceDeal | null;
  onClose: () => void;
  onInquire: (categoryTitle: string) => void;
}

export const ServiceDealModal: React.FC<ServiceDealModalProps> = ({
  deal,
  onClose,
  onInquire,
}) => {
  useEffect(() => {
    if (!deal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deal, onClose]);

  if (!deal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-deal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#161616] text-white border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/15">
          <div>
            <p className="text-xs font-mono text-neutral-400">
              Property Division · 0{deal.index}
            </p>
            <h2
              id="service-deal-title"
              className="text-3xl font-display font-semibold tracking-tight text-white mt-1"
            >
              {deal.title} Properties
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 text-neutral-300 hover:text-white transition-colors"
            aria-label="Close division details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-neutral-300 leading-relaxed mt-5">
          {deal.description}
        </p>

        <div className="mt-6 pt-5 border-t border-white/15">
          <p className="text-xs font-medium text-neutral-400">Available Formats</p>
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white">
            {deal.categories.map((cat) => (
              <div
                key={cat}
                className="px-3.5 py-2.5 rounded-lg border border-white/10 bg-white/5"
              >
                {cat}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/15">
          <p className="text-xs font-medium text-neutral-400">Key Opportunities</p>
          <ul className="mt-2.5 space-y-2 text-sm text-neutral-300">
            {deal.highlights.map((item) => (
              <li key={item} className="leading-relaxed">
                · {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-white/20 text-xs font-medium text-neutral-300 hover:text-white transition-colors whitespace-nowrap"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onInquire(deal.title)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#111111] text-xs font-medium hover:bg-neutral-200 transition-colors whitespace-nowrap"
          >
            Get Verified Shortlist
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface ReelModalProps {
  reel: PropertyReel | null;
  onClose: () => void;
  onInquire: (reelTitle: string) => void;
}

export const ReelModal: React.FC<ReelModalProps> = ({ reel, onClose, onInquire }) => {
  useEffect(() => {
    if (!reel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reel, onClose]);

  if (!reel) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reel-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white text-[#111111] border border-neutral-200 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 md:h-full bg-neutral-900">
          <ResilientImage
            src={reel.image}
            alt={reel.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="text-xs font-mono text-white/80">{reel.handle}</p>
            <p className="text-lg font-display font-semibold mt-0.5">{reel.title}</p>
          </div>
        </div>

        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 pb-4 border-b border-neutral-200">
              <div>
                <p className="text-xs text-neutral-500">{reel.location}</p>
                <h2
                  id="reel-modal-title"
                  className="text-xl font-display font-semibold text-[#111111] mt-1"
                >
                  Property Walkthrough Specs
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-neutral-200 text-neutral-600 hover:text-[#111111]"
                aria-label="Close property preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-neutral-100 pb-2">
                <dt className="text-neutral-500">Plot Area</dt>
                <dd className="font-medium font-mono tabular-nums text-[#111111]">
                  {reel.plotSize}
                </dd>
              </div>
              <div className="flex justify-between border-b border-neutral-100 pb-2">
                <dt className="text-neutral-500">Road Width</dt>
                <dd className="font-medium text-[#111111]">{reel.roadWidth}</dd>
              </div>
              <div className="flex justify-between border-b border-neutral-100 pb-2">
                <dt className="text-neutral-500">Orientation</dt>
                <dd className="font-medium text-[#111111]">{reel.facing}</dd>
              </div>
            </dl>

            <div className="mt-4">
              <p className="text-xs font-medium text-neutral-500 mb-2">Highlights</p>
              <p className="text-xs text-neutral-700 leading-relaxed">
                {reel.highlights.join(' · ')}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between gap-3">
            <a
              href="tel:+919911107555"
              className="text-xs font-mono tabular-nums text-neutral-600 hover:text-[#111111]"
            >
              +91 99111 07555
            </a>
            <button
              type="button"
              onClick={() => onInquire(reel.title)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap"
            >
              Book Site Visit
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
