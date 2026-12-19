import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Reveal } from './ScrollEffects';

const ADVISOR_EMAIL = 'info@shrirampropertiesnoida.in';
const ADVISOR_PHONE = '+91 99111 07555';
const ADVISOR_WA = '919911107555';

export const ContactFormSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [corridor, setCorridor] = useState('Noida');
  const [category, setCategory] = useState('Luxury Farmhouses');
  const [budget, setBudget] = useState('₹1 Cr – ₹3 Cr');
  const [message, setMessage] = useState('');
  const [siteVisit, setSiteVisit] = useState(true);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s\-+()]/g, '');

    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/^\d{10,13}$/.test(cleanedPhone)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const mailSubject = encodeURIComponent(
    `Property Inquiry: ${category} in ${corridor} — ${name.trim()}`
  );
  const mailBody = encodeURIComponent(
    [
      `Hello Shri Ram Properties Team,`,
      ``,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Mobile: ${phone.trim()}`,
      `Preferred Corridor: ${corridor}`,
      `Property Category: ${category}`,
      `Budget Range: ${budget}`,
      `Guided Site Visit Requested: ${siteVisit ? 'Yes' : 'No'}`,
      ``,
      `Message / Requirements:`,
      message.trim() || 'Please share verified options and layout details.',
    ].join('\n')
  );

  const whatsappText = encodeURIComponent(
    `Hello Shri Ram Properties, I submitted an inquiry via the website.\nName: ${name.trim()}\nEmail: ${email.trim()}\nMobile: ${phone.trim()}\nCorridor: ${corridor}\nInterest: ${category} (${budget})\n${
      message.trim() ? `Notes: ${message.trim()}` : ''
    }`
  );

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setError('');
  };

  return (
    <section
      id="contact"
      className="bg-white border-t border-neutral-200 py-24"
    >
      <div className="max-w-[1240px] w-full mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading & Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-500">
              Direct Inquiry Form
            </p>
            <h2 className="mt-3 font-display font-medium tracking-tight leading-[1.08] text-[clamp(2rem,3.6vw,3.15rem)] text-[#111111] text-balance">
              Get in Touch with{' '}
              <span className="text-neutral-400">Shri Ram Properties</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-md">
              Fill out your requirements to receive verified property options,
              authority layout maps, and scheduled site visits directly from our
              Noida advisory desk.
            </p>

            <div className="mt-10 divide-y divide-neutral-200 border-t border-b border-neutral-200">
              <div className="py-5 flex items-start gap-4">
                <div className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center shrink-0 text-[#111111]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-neutral-500">
                    Official Email
                  </p>
                  <a
                    href={`mailto:${ADVISOR_EMAIL}`}
                    className="mt-1 inline-block text-sm font-medium text-[#111111] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#111111] break-all"
                  >
                    {ADVISOR_EMAIL}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <div className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center shrink-0 text-[#111111]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-neutral-500">
                    Direct Helpline &amp; WhatsApp
                  </p>
                  <a
                    href="tel:+919911107555"
                    className="mt-1 inline-block text-sm font-mono tabular-nums font-medium text-[#111111] hover:underline underline-offset-4"
                  >
                    {ADVISOR_PHONE}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <div className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center shrink-0 text-[#111111]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-neutral-500">
                    Head Office Address
                  </p>
                  <p className="mt-1 text-sm text-[#111111] leading-relaxed">
                    B-14, Sector 132, Noida,
                    <br />
                    Uttar Pradesh 201304
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Full Contact Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="bg-[#F4F4F3]/75 border border-neutral-200 rounded-2xl p-6 sm:p-10">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#111111] text-white flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-semibold text-2xl text-[#111111]">
                    Inquiry Ready for Dispatch
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-medium text-[#111111]">{name}</span>.
                    Your inquiry for <span className="font-medium text-[#111111]">{category}</span> in{' '}
                    <span className="font-medium text-[#111111]">{corridor}</span> has been prepared for{' '}
                    <span className="font-medium text-[#111111]">{ADVISOR_EMAIL}</span>.
                  </p>

                  <div className="mt-6 max-w-md mx-auto text-left bg-white border border-neutral-200 rounded-xl p-4 space-y-1.5 text-xs text-neutral-600">
                    <p>
                      <span className="text-neutral-400">From:</span>{' '}
                      <span className="text-[#111111] font-medium">{email}</span> ·{' '}
                      <span className="font-mono tabular-nums text-[#111111]">{phone}</span>
                    </p>
                    <p>
                      <span className="text-neutral-400">Requirement:</span>{' '}
                      <span className="text-[#111111] font-medium">
                        {category} · {corridor} ({budget})
                      </span>
                    </p>
                    {message.trim() && (
                      <p className="pt-1 border-t border-neutral-100 text-neutral-700">
                        “{message.trim()}”
                      </p>
                    )}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${ADVISOR_EMAIL}?subject=${mailSubject}&body=${mailBody}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Send Email to {ADVISOR_EMAIL}
                    </a>
                    <a
                      href={`https://wa.me/${ADVISOR_WA}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-neutral-300 bg-white text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Send on WhatsApp
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-5 text-xs font-medium text-neutral-500 hover:text-[#111111] underline underline-offset-4"
                  >
                    Fill out another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-neutral-200">
                    <h3 className="font-display font-medium text-lg text-[#111111]">
                      Property &amp; Site Visit Inquiry Form
                    </h3>
                    <span className="text-xs font-mono text-neutral-500">
                      To: {ADVISOR_EMAIL}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-neutral-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium text-neutral-700 mb-1.5"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 99111 XXXXX"
                        className="w-full px-4 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111] font-mono tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-neutral-700 mb-1.5"
                      >
                        Your Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-corridor"
                        className="block text-xs font-medium text-neutral-700 mb-1.5"
                      >
                        Preferred Location
                      </label>
                      <select
                        id="contact-corridor"
                        value={corridor}
                        onChange={(e) => setCorridor(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111]"
                      >
                        <option value="Noida">Noida (Sec 132 / 135 / Expressway)</option>
                        <option value="Greater Noida">Greater Noida</option>
                        <option value="Noida Extension">Noida Extension</option>
                        <option value="Yamuna Expressway">Yamuna Expressway / Jewar</option>
                        <option value="Sikandrabad">Sikandrabad Corridor</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-category"
                        className="block text-xs font-medium text-neutral-700 mb-1.5"
                      >
                        Property Category
                      </label>
                      <select
                        id="contact-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111]"
                      >
                        <option value="Luxury Farmhouses">Luxury Farmhouses</option>
                        <option value="Independent Villas & Kothis">
                          Independent Villas &amp; Kothis
                        </option>
                        <option value="Agricultural & Investment Farmlands">
                          Agricultural &amp; Investment Farmlands
                        </option>
                        <option value="Residential Apartments & Plots">
                          Residential Apartments &amp; Plots
                        </option>
                        <option value="Commercial Suites & Retail">
                          Commercial Suites &amp; Retail
                        </option>
                        <option value="Industrial Land & Warehouse">
                          Industrial Land &amp; Warehouse
                        </option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-xs font-medium text-neutral-700 mb-1.5"
                      >
                        Indicative Budget
                      </label>
                      <select
                        id="contact-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111]"
                      >
                        <option value="Under ₹1 Cr">Under ₹1 Cr</option>
                        <option value="₹1 Cr – ₹3 Cr">₹1 Cr – ₹3 Cr</option>
                        <option value="₹3 Cr – ₹7 Cr">₹3 Cr – ₹7 Cr</option>
                        <option value="₹7 Cr+">₹7 Cr+</option>
                        <option value="Advisory Needed">
                          Flexible / Advisory Needed
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-neutral-700 mb-1.5"
                    >
                      Requirements or Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share preferred sector, plot area, timeline, or site visit availability..."
                      className="w-full px-4 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#111111] resize-none"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={siteVisit}
                      onChange={(e) => setSiteVisit(e.target.checked)}
                      className="w-4 h-4 accent-[#111111] rounded"
                    />
                    <span>
                      Include verified layout maps &amp; schedule a guided site visit
                    </span>
                  </label>

                  {error && (
                    <p className="text-xs font-medium text-red-700" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-neutral-500">
                      Direct dispatch to {ADVISOR_EMAIL}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-xs font-medium hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Send Inquiry
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
