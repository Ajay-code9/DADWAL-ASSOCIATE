import { useEffect, useState, type FormEvent } from 'react';
import {
  HairlineArrowRight,
  HairlineLocation,
  HairlineMail,
  HairlinePhone,
  WhatsAppMark,
} from './BrandIcons';
import {
  FIRM_CONTACT,
  MEDIA_ASSETS,
  PRACTICE_AREAS,
  UAE_BUSINESS_LOCATIONS,
} from '../data/dadwalData';
import { validateConsultationForm } from '../utils/businessLogic';

interface ContactPageProps {
  preselectedService: string;
  preselectedNote: string;
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateScopeCalculator: () => void;
}

const NEXT_STEPS = [
  {
    title: 'Direct reply within one business day',
    detail:
      'No call centres or switchboards — you hear back directly from our Dubai accounting team.',
  },
  {
    title: 'Brief 15-minute scope call',
    detail:
      'We review your books, upcoming FTA deadlines, or software (Fact ERP, Odoo, Zoho Books, Tally, QuickBooks, SAP, Oracle).',
  },
  {
    title: 'Clear written proposal',
    detail:
      'Exact deliverables, document checklist, timelines, and agreed fees confirmed in writing before work starts.',
  },
] as const;

export function ContactPage({
  preselectedService,
  preselectedNote,
  onNavigateHome,
  onNavigateScopeCalculator,
}: ContactPageProps) {
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [businessLocation, setBusinessLocation] = useState<string>(UAE_BUSINESS_LOCATIONS[0]);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || PRACTICE_AREAS[0].title);
  const [message, setMessage] = useState(preselectedNote || '');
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

  useEffect(() => {
    if (preselectedNote) {
      setMessage(preselectedNote);
      setSubmittedRef(null);
    }
  }, [preselectedNote]);

  const selectableServices = PRACTICE_AREAS.map((area) => area.title);
  if (service && !selectableServices.includes(service)) {
    selectableServices.unshift(service);
  }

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

  return (
    <article className="bg-[#F9F8F5] text-[#071D3B]">
      {/* 1. Calm Compact Royal Navy Hero */}
      <section className="relative overflow-hidden bg-[#051328] pt-28 pb-12 text-white sm:pt-32 lg:pt-34 lg:pb-14">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={MEDIA_ASSETS.heroOffice}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051328] via-[#061830]/94 to-[#071D3B]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051328] via-transparent to-[#051328]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#9FB2CA]"
          >
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="cursor-pointer transition-colors hover:text-[#DFBA68]"
            >
              Home
            </button>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span className="font-medium text-[#DFBA68]">Contact</span>
          </nav>

          <div className="mt-5 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#DFBA68]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                Dubai Advisory Desk · UAE-Wide Support
              </p>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.09] font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
              Speak directly with our Dubai accounting team.
            </h1>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#D8E1EC] sm:text-base">
              Call, WhatsApp, or share a short note below. We confirm your deliverables, timeline,
              and fixed fee in writing before work begins.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Four Clean Direct Contact Channels */}
      <section className="border-b border-[#E5E1D8] bg-white py-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={FIRM_CONTACT.phoneHref}
              className="group flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-[#F9F8F5] p-5 transition-colors hover:border-[#B88933] hover:bg-white"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7324]">
                  Call Directly
                </span>
                <HairlinePhone className="h-4 w-4 text-[#B88933]" />
              </div>
              <p className="font-mono-tabular mt-3 text-base font-semibold text-[#071D3B] group-hover:text-[#9E7324]">
                {FIRM_CONTACT.phoneDisplay}
              </p>
              <p className="mt-1 text-xs text-[#526276]">Mon – Sat · 9:00 AM – 6:00 PM GST</p>
            </a>

            <a
              href={FIRM_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-[#F9F8F5] p-5 transition-colors hover:border-[#B88933] hover:bg-white"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7324]">
                  WhatsApp Desk
                </span>
                <WhatsAppMark className="h-4 w-4 text-[#B88933]" />
              </div>
              <p className="mt-3 text-base font-semibold text-[#071D3B] group-hover:text-[#9E7324]">
                Message on WhatsApp
              </p>
              <p className="mt-1 text-xs text-[#526276]">Quickest channel for instant questions</p>
            </a>

            <a
              href={FIRM_CONTACT.emailHref}
              className="group flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-[#F9F8F5] p-5 transition-colors hover:border-[#B88933] hover:bg-white"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7324]">
                  Email Desk
                </span>
                <HairlineMail className="h-4 w-4 text-[#B88933]" />
              </div>
              <p className="mt-3 truncate text-sm font-semibold text-[#071D3B] group-hover:text-[#9E7324]">
                {FIRM_CONTACT.email}
              </p>
              <p className="mt-1 text-xs text-[#526276]">Share requirements or documents</p>
            </a>

            <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-[#F9F8F5] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7324]">
                  Office &amp; Coverage
                </span>
                <HairlineLocation className="h-4 w-4 text-[#B88933]" />
              </div>
              <p className="mt-3 text-base font-semibold text-[#071D3B]">
                {FIRM_CONTACT.location}
              </p>
              <p className="mt-1 text-xs text-[#526276]">
                Dubai Mainland, Free Zones &amp; UAE-wide
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Simple Consultation Form + What Happens Next */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left: Simple Enquiry Form */}
            <div className="rounded-2xl border border-[#E5E1D8] bg-white p-6 shadow-[0_14px_38px_rgba(7,29,59,0.05)] sm:p-8 lg:col-span-7">
              <div className="border-b border-[#ECE8DF] pb-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Quick Enquiry
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#071D3B]">
                  Tell us briefly what you need
                </h2>
                <p className="mt-1 text-sm text-[#4C5B6E]">
                  Takes less than a minute. Only your name, email, and phone are required.
                </p>
              </div>

              {submittedRef ? (
                <div
                  className="mt-6 rounded-xl border border-[#071D3B] bg-[#F9F8F5] p-6"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-[#B88933]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-display text-2xl font-semibold text-[#071D3B]">
                        Thank you, {submittedRef.name}.
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#4C5B6E]">
                        Your enquiry for{' '}
                        <span className="font-semibold text-[#071D3B]">{submittedRef.service}</span>
                        {submittedRef.companyName && (
                          <>
                            {' '}
                            for{' '}
                            <span className="font-semibold text-[#071D3B]">
                              {submittedRef.companyName}
                            </span>
                          </>
                        )}{' '}
                        ({submittedRef.businessLocation}) is noted. Our Dubai desk will contact you
                        on{' '}
                        <span className="font-mono-tabular font-semibold text-[#071D3B]">
                          {submittedRef.phone}
                        </span>{' '}
                        with consultation times and your tailored checklist.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E1D8] pt-5">
                    <a
                      href={whatsappPrefillHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#071D3B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D2952]"
                    >
                      <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="cursor-pointer rounded-lg border border-[#D4CFC3] px-5 py-2.5 text-sm font-medium text-[#071D3B] transition-colors hover:border-[#071D3B]"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-page-service"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4C5B6E]"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-page-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D4CFC3] bg-white px-4 py-3 text-sm font-medium text-[#071D3B] focus:border-[#071D3B] focus:outline-none"
                    >
                      {selectableServices.map((label) => (
                        <option key={label} value={label}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-page-name"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4C5B6E]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-page-name"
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
                        htmlFor="contact-page-company"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4C5B6E]"
                      >
                        Company Name (Optional)
                      </label>
                      <input
                        id="contact-page-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Al Noor Trading LLC"
                        className="mt-1.5 w-full rounded-lg border border-[#D4CFC3] px-4 py-3 text-sm text-[#071D3B] placeholder:text-[#9AA5B4] focus:border-[#071D3B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-page-email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4C5B6E]"
                      >
                        Business Email *
                      </label>
                      <input
                        id="contact-page-email"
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
                        htmlFor="contact-page-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4C5B6E]"
                      >
                        Mobile / WhatsApp *
                      </label>
                      <input
                        id="contact-page-phone"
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

                  <div>
                    <label
                      htmlFor="contact-page-location"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4C5B6E]"
                    >
                      UAE Business Location
                    </label>
                    <select
                      id="contact-page-location"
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

                  <div>
                    <label
                      htmlFor="contact-page-message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4C5B6E]"
                    >
                      Short Note (Optional)
                    </label>
                    <textarea
                      id="contact-page-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Mention your software (e.g. Odoo, Zoho Books, Fact ERP, Tally) or upcoming VAT / Corporate Tax deadline..."
                      className="mt-1.5 w-full rounded-lg border border-[#D4CFC3] px-4 py-3 text-sm text-[#071D3B] placeholder:text-[#9AA5B4] focus:border-[#071D3B] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-[#ECE8DF] pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#6D7B8D]">
                      Written scope &amp; fee confirmed before starting.
                    </p>
                    <button
                      type="submit"
                      className="cursor-pointer rounded-lg bg-[#071D3B] px-7 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0D2952] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88933] focus-visible:ring-offset-2"
                    >
                      Send Enquiry
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Calm Royal Navy What Happens Next Card */}
            <aside className="rounded-2xl bg-[#061830] p-7 text-white shadow-[0_18px_48px_rgba(7,29,59,0.14)] sm:p-8 lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                What Happens Next
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                Simple, direct onboarding in three steps.
              </h2>

              <ul className="mt-6 space-y-5 border-y border-white/12 py-6">
                {NEXT_STEPS.map((step) => (
                  <li key={step.title} className="flex items-start gap-3.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#DFBA68]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{step.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#B5C4D8]">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <p className="text-xs font-medium text-[#B5C4D8]">
                  Want to check estimated monthly fees before booking a call?
                </p>
                <button
                  type="button"
                  onClick={onNavigateScopeCalculator}
                  className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DFBA68] px-5 py-3 text-sm font-semibold whitespace-nowrap text-[#051328] transition-colors hover:bg-[#E8C87D]"
                >
                  <span>Get a Quick Quote</span>
                  <HairlineArrowRight className="h-4 w-4" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </article>
  );
}
