import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HairlineLocation,
  HairlineMail,
  HairlinePhone,
  HairlineToggle,
  WhatsAppMark,
} from './BrandIcons';
import {
  FIRM_CONTACT,
  FIRM_FAQS,
  PRACTICE_AREAS,
  UAE_BUSINESS_LOCATIONS,
} from '../data/dadwalData';
import { INSIGHT_ARTICLES } from '../data/insightsData';
import { getInsightPathBySlug, INSIGHTS_ROUTE_ROOT } from '../utils/insightsRouting';
import { findServicePageByTitle, getServicePathBySlug } from '../utils/serviceRouting';
import { validateConsultationForm } from '../utils/businessLogic';

interface ContactAndFooterProps {
  preselectedService: string;
  onNavigateService: (slug: string) => void;
  onNavigateInsightsHub: () => void;
  onNavigateInsightArticle: (slug: string) => void;
  hideGeneralFaqs?: boolean;
  hideContactStudio?: boolean;
}

const CONSULTATION_STEPS = [
  {
    title: 'Pick your primary need',
    detail:
      'Choose the area closest to what you need — if you are unsure, pick the nearest option and walk us through it on the call.',
  },
  {
    title: 'Speak directly with a specialist',
    detail:
      'No switchboards or call centres. You hear back directly from the person handling your work by phone, WhatsApp, or email.',
  },
  {
    title: 'Clear written scope before starting',
    detail:
      'Exact deliverables, document checklist, timelines, and agreed fees confirmed in writing before anything begins.',
  },
] as const;

const FOOTER_SERVICE_COLUMNS = [
  {
    heading: 'Tax & E-Invoicing',
    items: [
      'VAT Registration & TRN Setup',
      'Quarterly VAT201 Return Filing',
      'UAE Corporate Tax Registration',
      'Corporate Tax Computation & Filing',
      'API Integration & ERP Solutions',
      'Transfer Pricing Documentation',
    ],
  },
  {
    heading: 'Bookkeeping & MIS',
    items: [
      'Monthly Bookkeeping & Ledger Control',
      'Outsourced Finance Desk',
      'IFRS Financial Statements & MIS',
      'Backlog Accounts Catch-Up',
      'Bank & Multi-Currency Reconciliation',
      'WPS Payroll & Gratuity Management',
    ],
  },
  {
    heading: 'Advisory & Setup',
    items: [
      'Cash Flow & Working Capital Planning',
      'Financial Feasibility & Projections',
      'Business Restructuring & Turnaround',
      'Mainland & Free Zone Setup Readiness',
      'Dubai Customs Code Registration',
      'Banking & Accounting Onboarding',
    ],
  },
  {
    heading: 'Audit & Compliance',
    items: [
      'External Audit Readiness & Schedules',
      'Internal Controls & Risk Review',
      'Free Zone Audit Coordination (DMCC, DIFC, JAFZA)',
      'FTA Tax Audit Defense Files',
      'Economic Substance (ESR) Assessment & Filing',
      'goAML Registration & Reporting',
    ],
  },
] as const;

export function ContactAndFooter({
  preselectedService,
  onNavigateService,
  onNavigateInsightsHub,
  onNavigateInsightArticle,
  hideGeneralFaqs = false,
  hideContactStudio = false,
}: ContactAndFooterProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessLocation, setBusinessLocation] = useState<string>(UAE_BUSINESS_LOCATIONS[0]);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || PRACTICE_AREAS[0].title);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [submittedRef, setSubmittedRef] = useState<{
    name: string;
    companyName: string;
    businessLocation: string;
    service: string;
    phone: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmittedRef(null);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateConsultationForm({
      name,
      phone,
      email,
      requireEmail: true,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmittedRef({
      name: name.trim(),
      companyName: companyName.trim(),
      businessLocation,
      service,
      phone: phone.trim(),
    });
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setName('');
    setCompanyName('');
    setBusinessLocation(UAE_BUSINESS_LOCATIONS[0]);
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const whatsappContextCompany = submittedRef?.companyName || companyName.trim();
  const whatsappContextLocation = submittedRef?.businessLocation || businessLocation;
  const whatsappPrefillHref = `https://wa.me/971547618820?text=${encodeURIComponent(
    `Hello Dadwal & Associate, my name is ${submittedRef?.name || name || 'a client'}${
      whatsappContextCompany ? ` from ${whatsappContextCompany}` : ''
    } (${whatsappContextLocation}) and I would like to discuss ${submittedRef?.service || service}.`
  )}`;

  const selectableServices = PRACTICE_AREAS.map((area) => area.title);
  if (service && !selectableServices.includes(service)) {
    selectableServices.push(service);
  }

  return (
    <>
      {!hideContactStudio && (
        <section id="contact" className="bg-[#F9F8F5] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Two-Tone Royal Navy + Crisp White Consultation Studio Card with Rotating Gold Beam Accent */}
          <div className="gold-border-beam rounded-2xl bg-[#E5E1D8] p-[1.5px] shadow-[0_24px_64px_rgba(7,29,59,0.1)]">
            <div className="overflow-hidden rounded-[14.5px] bg-white lg:grid lg:grid-cols-12">
              {/* Left Deep Royal Navy Panel */}
              <div className="flex flex-col justify-between bg-[#061830] p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#DFBA68]">
                    Connect Your Business &middot; Direct Consultation
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(2rem,3.2vw,2.9rem)] leading-[1.08] font-semibold text-white">
                    Let&apos;s discuss your accounting requirements.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                    Share your company details and primary service focus to start onboarding with
                    our Dubai team — covering businesses across Dubai and UAE-wide with clear
                    written scope before work begins.
                  </p>

                  <ul className="mt-8 space-y-5 border-t border-white/15 pt-7">
                    {CONSULTATION_STEPS.map((step) => (
                      <li key={step.title} className="flex items-start gap-3.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#DFBA68]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-white">{step.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#B5C4D8]">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct Contact Channels */}
                <div className="mt-10 space-y-3 border-t border-white/15 pt-6 text-sm">
                  <a
                    href={FIRM_CONTACT.phoneHref}
                    className="flex items-center justify-between text-white transition-colors hover:text-[#DFBA68]"
                  >
                    <span className="inline-flex items-center gap-2.5 text-[#B5C4D8]">
                      <HairlinePhone className="h-4 w-4 text-[#DFBA68]" />
                      Phone
                    </span>
                    <span className="font-mono-tabular font-medium">
                      {FIRM_CONTACT.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={FIRM_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-white transition-colors hover:text-[#DFBA68]"
                  >
                    <span className="inline-flex items-center gap-2.5 text-[#B5C4D8]">
                      <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                      WhatsApp
                    </span>
                    <span className="underline decoration-[#DFBA68]/70 underline-offset-4">
                      Message Directly
                    </span>
                  </a>
                  <a
                    href={FIRM_CONTACT.emailHref}
                    className="flex items-center justify-between text-white transition-colors hover:text-[#DFBA68]"
                  >
                    <span className="inline-flex items-center gap-2.5 text-[#B5C4D8]">
                      <HairlineMail className="h-4 w-4 text-[#DFBA68]" />
                      Email
                    </span>
                    <span>{FIRM_CONTACT.email}</span>
                  </a>
                  <div className="flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-2.5 text-[#B5C4D8]">
                      <HairlineLocation className="h-4 w-4 text-[#DFBA68]" />
                      Location
                    </span>
                    <span className="text-[#CBD5E1]">{FIRM_CONTACT.location}</span>
                  </div>
                </div>
              </div>

              {/* Right Crisp White Interactive Scope & Inquiry Panel */}
              <div className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
                {submittedRef ? (
                  <div
                    className="rounded-xl border border-[#071D3B] bg-[#F9F8F5] p-6 sm:p-8"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className="mt-2 h-2.5 w-2.5 shrink-0 rotate-45 bg-[#B88933]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-2xl font-semibold text-[#071D3B]">
                          Thank you, {submittedRef.name}.
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#4C5B6E]">
                          Your enquiry for{' '}
                          <span className="font-medium text-[#071D3B]">
                            {submittedRef.service}
                          </span>
                          {submittedRef.companyName && (
                            <>
                              {' '}
                              for{' '}
                              <span className="font-medium text-[#071D3B]">
                                {submittedRef.companyName}
                              </span>
                            </>
                          )}{' '}
                          ({submittedRef.businessLocation}) has been recorded. Our Dubai desk will
                          reach out to{' '}
                          <span className="font-mono-tabular font-medium text-[#071D3B]">
                            {submittedRef.phone}
                          </span>{' '}
                          with proposed consultation slots and your tailored document checklist.
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E1D8] pt-5">
                      <a
                        href={whatsappPrefillHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#071D3B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0D2952]"
                      >
                        <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                        Continue on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="cursor-pointer rounded-lg border border-[#D4CFC3] px-5 py-2.5 text-sm font-medium text-[#071D3B] hover:border-[#071D3B]"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Interactive Service Selector Grid */}
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                        Primary Service Focus
                      </p>
                      <div
                        className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                        role="group"
                        aria-label="Primary service focus"
                      >
                        {selectableServices.map((label) => {
                          const selected = service === label;
                          return (
                            <button
                              key={label}
                              type="button"
                              onClick={() => setService(label)}
                              aria-pressed={selected}
                              className={`cursor-pointer rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all ${
                                selected
                                  ? 'border-[#071D3B] bg-[#071D3B] text-white shadow-sm'
                                  : 'border-[#E5E1D8] bg-[#F9F8F5] text-[#071D3B] hover:border-[#B88933]'
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Clean Validated Contact & Business Onboarding Details */}
                    <div className="border-t border-[#ECE8DF] pt-6">
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                        Your Business &amp; Contact Details
                      </p>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="consult-name"
                            className="block text-xs font-medium uppercase tracking-[0.12em] text-[#4C5B6E]"
                          >
                            Full Name *
                          </label>
                          <input
                            id="consult-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Rajesh Nair"
                            className={`mt-1.5 w-full rounded-lg border px-4 py-3 text-sm text-[#071D3B] placeholder:text-[#9AA5B4] focus:outline-none ${
                              errors.name
                                ? 'border-red-600 focus:border-red-700'
                                : 'border-[#D4CFC3] focus:border-[#071D3B]'
                            }`}
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-xs text-red-700" role="alert">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="consult-company"
                            className="block text-xs font-medium uppercase tracking-[0.12em] text-[#4C5B6E]"
                          >
                            Company Name
                          </label>
                          <input
                            id="consult-company"
                            type="text"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            placeholder="e.g. Al Noor Trading LLC"
                            className="mt-1.5 w-full rounded-lg border border-[#D4CFC3] px-4 py-3 text-sm text-[#071D3B] placeholder:text-[#9AA5B4] focus:border-[#071D3B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="consult-email"
                            className="block text-xs font-medium uppercase tracking-[0.12em] text-[#4C5B6E]"
                          >
                            Business Email *
                          </label>
                          <input
                            id="consult-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.ae"
                            className={`mt-1.5 w-full rounded-lg border px-4 py-3 text-sm text-[#071D3B] placeholder:text-[#9AA5B4] focus:outline-none ${
                              errors.email
                                ? 'border-red-600 focus:border-red-700'
                                : 'border-[#D4CFC3] focus:border-[#071D3B]'
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1.5 text-xs text-red-700" role="alert">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="consult-phone"
                            className="block text-xs font-medium uppercase tracking-[0.12em] text-[#4C5B6E]"
                          >
                            Mobile / WhatsApp *
                          </label>
                          <input
                            id="consult-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+971 50 000 0000"
                            className={`font-mono-tabular mt-1.5 w-full rounded-lg border px-4 py-3 text-sm text-[#071D3B] placeholder:text-[#9AA5B4] focus:outline-none ${
                              errors.phone
                                ? 'border-red-600 focus:border-red-700'
                                : 'border-[#D4CFC3] focus:border-[#071D3B]'
                            }`}
                          />
                          {errors.phone && (
                            <p className="mt-1.5 text-xs text-red-700" role="alert">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="consult-location"
                          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#4C5B6E]"
                        >
                          Business Location
                        </label>
                        <select
                          id="consult-location"
                          value={businessLocation}
                          onChange={(e) => setBusinessLocation(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-[#D4CFC3] bg-white px-4 py-3 text-sm text-[#071D3B] focus:border-[#071D3B] focus:outline-none"
                        >
                          {UAE_BUSINESS_LOCATIONS.map((loc) => (
                            <option key={loc} value={loc}>
                              {loc}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="consult-message"
                          className="block text-xs font-medium uppercase tracking-[0.12em] text-[#4C5B6E]"
                        >
                          Message &amp; Software Context (Optional)
                        </label>
                        <textarea
                          id="consult-message"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share your business activity, current software (e.g. Fact ERP, Odoo, Zoho Books, Tally Prime, QuickBooks, SAP, Oracle), or upcoming filing deadline..."
                          className="mt-1.5 w-full rounded-lg border border-[#D4CFC3] px-4 py-3 text-sm text-[#071D3B] placeholder:text-[#9AA5B4] focus:border-[#071D3B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col justify-between gap-4 border-t border-[#ECE8DF] pt-5 sm:flex-row sm:items-center">
                      <p className="text-xs text-[#6D7B8D]">
                        UAE-wide service coverage &middot; Written proposal before work starts.
                      </p>
                      <button
                        type="submit"
                        className="cursor-pointer rounded-lg bg-[#071D3B] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#0D2952] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88933] focus-visible:ring-offset-2"
                      >
                        Submit Your Enquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Smooth Animated General FAQ Row Below Studio (Homepage Only) */}
          {!hideGeneralFaqs && (
            <div className="mt-16 grid gap-10 border-t border-[#E5E1D8] pt-14 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#B88933]" aria-hidden="true" />
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9E7324]">
                    Common Questions
                  </p>
                </div>
                <h3 className="mt-3 font-display text-3xl font-semibold text-[#071D3B]">
                  Questions founders ask before getting started.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4C5B6E]">
                  Don&apos;t see your question here? Call our Dubai desk directly on{' '}
                  <a
                    href={FIRM_CONTACT.phoneHref}
                    className="font-mono-tabular font-medium text-[#071D3B] underline decoration-[#B88933] underline-offset-4"
                  >
                    {FIRM_CONTACT.phoneDisplay}
                  </a>{' '}
                  and a specialist will guide you straight away.
                </p>
              </div>

              <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8] lg:col-span-8">
                {FIRM_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4.5 text-left text-base font-medium text-[#071D3B] transition-colors hover:text-[#9E7324]"
                      >
                        <span>{faq.question}</span>
                        <HairlineToggle open={isOpen} className="h-4 w-4 shrink-0 text-[#B88933]" />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                          >
                            <p className="pb-5 text-sm leading-relaxed text-[#4C5B6E]">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
      )}

      {/* Architectural Multi-Column Royal Navy Footer Mirroring Full UAE Service Directory */}
      <footer className="border-t border-[#16345E] bg-[#051328] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
          {/* Top Brand & Direct Contact Strip */}
          <div className="grid gap-10 border-b border-white/12 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3.5">
                <img
                  src={FIRM_CONTACT.logoDarkPath}
                  alt="Dadwal & Associate monogram"
                  className="h-11 w-auto object-contain"
                />
                <div>
                  <p className="font-display text-xl font-semibold tracking-[0.14em] text-white">
                    DADWAL <span className="text-[#DFBA68]">&amp;</span> ASSOCIATE
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-[#B5C4D8]">
                    {FIRM_CONTACT.descriptor}
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
                {FIRM_CONTACT.tagline} Structured bookkeeping, UAE VAT &amp; Corporate Tax filings,
                Odoo ERP &amp; e-invoicing workflows, and advisory from Dubai.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 lg:col-span-6 lg:justify-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFBA68]">
                  Direct Line
                </p>
                <a
                  href={FIRM_CONTACT.phoneHref}
                  className="font-mono-tabular mt-1 block text-base font-medium text-white hover:text-[#DFBA68]"
                >
                  {FIRM_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFBA68]">
                  Email Desk
                </p>
                <a
                  href={FIRM_CONTACT.emailHref}
                  className="mt-1 block text-sm font-medium text-white hover:text-[#DFBA68]"
                >
                  {FIRM_CONTACT.email}
                </a>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFBA68]">
                  Office
                </p>
                <p className="mt-1 text-sm text-[#CBD5E1]">{FIRM_CONTACT.location}</p>
              </div>
            </div>
          </div>

          {/* 4-Column Interactive UAE Service Directory */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FOOTER_SERVICE_COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFBA68]">
                  {col.heading}
                </p>
                <ul className="mt-4 space-y-2 text-xs text-[#CBD5E1]">
                  {col.items.map((item) => {
                    const page = findServicePageByTitle(item);
                    const slug = page?.slug;
                    return (
                      <li key={item}>
                        <a
                          href={slug ? getServicePathBySlug(slug) : '#services'}
                          onClick={(e) => {
                            e.preventDefault();
                            if (slug) {
                              onNavigateService(slug);
                            }
                          }}
                          className="block text-left transition-colors hover:text-white"
                        >
                          {item}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Latest UAE Insights Row in Footer */}
          <div className="mt-12 border-t border-white/12 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFBA68]">
                Latest UAE Insights
              </p>
              <a
                href={INSIGHTS_ROUTE_ROOT}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateInsightsHub();
                }}
                className="text-xs font-medium text-[#DFBA68] underline decoration-[#DFBA68]/60 underline-offset-4 transition-colors hover:text-white"
              >
                All 12 UAE Guides
              </a>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[INSIGHT_ARTICLES[0], INSIGHT_ARTICLES[1], INSIGHT_ARTICLES[4], INSIGHT_ARTICLES[2]].map(
                (article) => (
                  <a
                    key={article.slug}
                    href={getInsightPathBySlug(article.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateInsightArticle(article.slug);
                    }}
                    className="group block rounded-lg border border-white/10 bg-white/[0.03] p-3.5 transition-colors hover:border-[#DFBA68]/50 hover:bg-white/[0.06]"
                  >
                    <p className="text-[10.5px] font-medium text-[#DFBA68]">{article.category}</p>
                    <p className="mt-1 text-xs leading-snug font-medium text-[#E2E8F0] group-hover:text-white">
                      {article.title}
                    </p>
                  </a>
                )
              )}
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/12 pt-7 text-xs text-[#9FB2CA] sm:flex-row sm:items-center">
            <p>&copy; {new Date().getFullYear()} DADWAL &amp; ASSOCIATE. All rights reserved.</p>
            <p>15 Years of Experience &middot; Accounting &middot; Book Keeping &middot; Compliance &middot; Dubai, UAE</p>
          </div>
        </div>
      </footer>
    </>
  );
}
