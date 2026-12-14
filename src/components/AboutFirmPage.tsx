import {
  HairlineArrowDiag,
  HairlineArrowRight,
  HairlinePhone,
  WhatsAppMark,
} from './BrandIcons';
import { OurFirmSubnav } from './OurFirmSubnav';
import {
  BUSINESSES_WE_SUPPORT,
  ENGAGEMENT_NOTICE,
  FIRM_CONTACT,
  FIRM_VALUES,
  MEDIA_ASSETS,
  SOFTWARE_EXPERTISE,
  WHY_WORK_WITH_US,
} from '../data/dadwalData';
import { type FirmPageId } from '../utils/firmRouting';

interface AboutFirmPageProps {
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateFirmPage: (id: FirmPageId) => void;
  onSelectConsultation: (serviceTitle?: string) => void;
}

const CORE_PRACTICAL_PILLARS = [
  {
    title: 'Practical support',
    detail: 'Solutions shaped around the actual needs, licence type, and size of your UAE business.',
  },
  {
    title: 'Clear communication',
    detail: 'Defined deliverables, document requirements, and agreed timelines confirmed upfront.',
  },
  {
    title: 'Connected services',
    detail: 'Bookkeeping, VAT, Corporate Tax, and e-invoicing coordination under one trusted desk.',
  },
  {
    title: 'Systems & process focus',
    detail: 'Organised ERP workflows, clean reconciliations, and useful monthly management numbers.',
  },
] as const;

const FIRM_MISSION_ITEMS = [
  'Promote digital accounting and automation across UAE SMEs.',
  'Simplify UAE VAT and Corporate Tax compliance ahead of every deadline.',
  'Deliver integrated e-invoicing and ERP solutions across leading platforms.',
  'Improve financial transparency, control, and business efficiency.',
  'Support ambitious startups and established businesses in sustainable growth.',
] as const;

export function AboutFirmPage({
  onNavigateHome,
  onNavigateFirmPage,
  onSelectConsultation,
}: AboutFirmPageProps) {
  return (
    <article className="bg-[#F9F8F5] text-[#071D3B]">
      {/* 1. Compact Architectural Royal Navy Hero */}
      <section className="relative overflow-hidden bg-[#051328] pt-28 pb-12 text-white sm:pt-32 lg:pt-34 lg:pb-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={MEDIA_ASSETS.heroOffice}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-22"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051328] via-[#061830]/94 to-[#071D3B]/78" />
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
            <span className="text-[#CBD5E1]">Our Firm</span>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span className="font-medium text-[#DFBA68]">About Dadwal &amp; Associate</span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#DFBA68]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                  About the Firm · {FIRM_CONTACT.experienceHeadline}
                </p>
              </div>

              <h1 className="mt-4 max-w-2xl font-display text-[clamp(2rem,3.4vw,3.15rem)] leading-[1.09] font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
                A reliable partner for your finance function.
              </h1>

              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#D8E1EC] sm:text-base">
                From day-to-day bookkeeping to UAE VAT, Corporate Tax support, and digital
                invoicing, we help businesses keep their financial processes organised and their
                records ready — through consistent record-keeping, responsive communication, and
                technology-enabled workflows.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onSelectConsultation('About Firm — General Advisory')}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#DFBA68] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#051328] shadow-[0_10px_28px_rgba(223,186,104,0.22)] transition-colors hover:bg-[#E8C87D]"
                >
                  <span>Speak With Our Desk</span>
                  <HairlineArrowDiag className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href={FIRM_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-4.5 py-3 text-sm font-medium whitespace-nowrap text-white transition-colors hover:border-[#DFBA68]/70 hover:bg-white/12"
                >
                  <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                  <span>Message on WhatsApp</span>
                </a>

                <a
                  href={FIRM_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium whitespace-nowrap text-[#D8E1EC] transition-colors hover:text-[#DFBA68]"
                >
                  <HairlinePhone className="h-4 w-4 text-[#DFBA68]" />
                  <span className="font-mono-tabular">{FIRM_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Executive Firm Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="gold-border-beam rounded-2xl bg-white/15 p-[1.5px] shadow-[0_20px_50px_rgba(0,0,0,0.38)]">
                <div className="rounded-[14.5px] bg-[#061830]/96 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                      Firm Profile · At a Glance
                    </p>
                    <span className="text-[11px] text-[#9FB2CA]">Dubai, UAE</span>
                  </div>

                  <dl className="divide-y divide-white/10">
                    <div className="py-3 first:pt-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs font-medium text-[#B5C4D8]">Experience</dt>
                        <dd className="font-mono-tabular text-[15px] font-semibold text-white">
                          15 Years
                        </dd>
                      </div>
                      <p className="mt-1 text-xs text-[#9FB2CA]">
                        Accounting, bookkeeping, UAE tax &amp; digital finance support
                      </p>
                    </div>
                    <div className="py-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs font-medium text-[#B5C4D8]">Coverage</dt>
                        <dd className="font-mono-tabular text-[15px] font-semibold text-white">
                          Dubai &amp; UAE-Wide
                        </dd>
                      </div>
                      <p className="mt-1 text-xs text-[#9FB2CA]">
                        Mainland, DMCC, DIFC, JAFZA, IFZA &amp; Northern Emirates
                      </p>
                    </div>
                    <div className="py-3 last:pb-0.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs font-medium text-[#B5C4D8]">Platforms</dt>
                        <dd className="font-mono-tabular text-[15px] font-semibold text-white">
                          7 Major ERPs
                        </dd>
                      </div>
                      <p className="mt-1 text-xs text-[#9FB2CA]">
                        Fact ERP, Odoo, Zoho Books, SAP, Tally Prime, QuickBooks &amp; Oracle
                      </p>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Instant Our Firm Page Switcher */}
      <OurFirmSubnav activePage="about" onNavigateFirmPage={onNavigateFirmPage} />

      {/* 3. Strategic Objective, Vision & Mission (Warm Alabaster) */}
      <section className="bg-[#F9F8F5] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#B88933]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Empowering Business Growth Through Digital Finance
                </p>
              </div>
              <h2 className="mt-3 font-display text-[clamp(1.6rem,2.5vw,2.25rem)] leading-[1.15] font-semibold text-[#071D3B]">
                Our strategic objective
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#2C3E55]">
                To become a trusted accounting and digital finance partner in Dubai’s rapidly
                evolving business environment by delivering technology-driven accounting, automated
                bookkeeping, UAE tax compliance, and integrated e-invoicing solutions.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4C5B6E]">
                Our objective is to empower startups, SMEs, and established businesses to embrace
                digital transformation, improve financial efficiency, strengthen compliance, and
                achieve sustainable, high-growth business performance.
              </p>

              {/* Supported Software Line */}
              <div className="mt-6 rounded-xl border border-[#E5E1D8] bg-white px-5 py-4">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Digital Accounting Platforms We Support
                </p>
                <p className="mt-1.5 text-[13.5px] font-medium text-[#071D3B]">
                  {SOFTWARE_EXPERTISE.join(' · ')}
                </p>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              {/* Vision */}
              <div className="rounded-xl border border-[#E5E1D8] bg-white p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Our Vision
                </p>
                <p className="mt-2.5 font-display text-lg leading-snug font-semibold text-[#071D3B]">
                  To become a recognised and trusted financial consultancy in the UAE, supporting
                  business growth through innovation, digital transformation, and professional
                  financial solutions.
                </p>
              </div>

              {/* Mission */}
              <div className="rounded-xl border border-[#E5E1D8] bg-white p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Our Mission
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {FIRM_MISSION_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#24364E]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88933]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Work With Us, Core Values & Businesses We Support (Crisp White) */}
      <section className="border-y border-[#E5E1D8] bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#B88933]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Why Work With Us
                </p>
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.15] font-semibold text-[#071D3B]">
                Built for dependable execution and direct accountability.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigateFirmPage('how-we-work')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#071D3B] transition-colors hover:text-[#9E7324]"
            >
              <span>Explore Our 6-Step Process &amp; Sectors</span>
              <HairlineArrowRight className="h-3.5 w-3.5 text-[#B88933]" />
            </button>
          </div>

          {/* 4 Practical Pillars from Client Reference */}
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PRACTICAL_PILLARS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#ECE8DF] bg-[#FAF8F4]/75 p-5 transition-colors hover:border-[#C99D47]/70 hover:bg-white"
              >
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#B88933]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-semibold text-[#071D3B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4C5B6E]">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* 6-Pillar Commitment Grid */}
          <div className="mt-10 grid gap-5 border-t border-[#ECE8DF] pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_WORK_WITH_US.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h3 className="font-display text-[15.5px] font-semibold text-[#071D3B]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#4C5B6E]">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Side-by-Side: Core Values + Businesses We Support */}
          <div className="mt-10 grid gap-6 border-t border-[#ECE8DF] pt-10 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E5E1D8] bg-[#FAF8F4] p-6 lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                Our Core Values
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#071D3B]">
                Principles guiding every engagement.
              </h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {FIRM_VALUES.map((val) => (
                  <li
                    key={val}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#24364E]"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88933]"
                      aria-hidden="true"
                    />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E5E1D8] bg-white p-6 lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                Businesses We Support · What Clients Can Expect
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#071D3B]">
                A practical point of contact, organised records, and clear reporting.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4C5B6E]">
                Every client receives defined timelines, transparent deliverables, and direct
                specialist support tailored to their scope of engagement.
              </p>
              <ul className="mt-4 grid gap-2.5 border-t border-[#F0ECE3] pt-4 sm:grid-cols-2">
                {BUSINESSES_WE_SUPPORT.map((biz) => (
                  <li
                    key={biz}
                    className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#24364E]"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#071D3B]"
                      aria-hidden="true"
                    />
                    <span>{biz}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Leadership & Engagement Transparency Band (Royal Navy) */}
      <section className="bg-[#061830] py-14 text-white lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#DFBA68]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                  Leadership
                </p>
              </div>
              <blockquote className="mt-4 font-display text-2xl leading-snug font-semibold text-white sm:text-3xl">
                “{FIRM_CONTACT.directorQuote}”
              </blockquote>
              <div className="mt-5 flex items-center gap-4">
                <img
                  src={FIRM_CONTACT.directorPhoto}
                  alt={FIRM_CONTACT.directorName}
                  className="h-14 w-14 shrink-0 rounded-full border-2 border-[#DFBA68]/80 object-cover object-top"
                />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {FIRM_CONTACT.directorName}{' '}
                    <span className="font-normal text-[#DFBA68]">· {FIRM_CONTACT.directorTitle}</span>
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-white/75">
                    {FIRM_CONTACT.directorHeadline}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={FIRM_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#DFBA68] px-5 py-2.5 text-sm font-semibold text-[#051328] transition-colors hover:bg-[#E8C87D]"
                >
                  <HairlinePhone className="h-4 w-4" />
                  <span className="font-mono-tabular">Call {FIRM_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={FIRM_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#DFBA68]"
                >
                  <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/14 bg-[#041022]/85 p-6 lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFBA68]">
                Engagement &amp; Regulatory Transparency
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">{ENGAGEMENT_NOTICE}</p>
              <div className="mt-5 flex flex-wrap gap-4 border-t border-white/12 pt-4 text-xs">
                <button
                  type="button"
                  onClick={() => onNavigateFirmPage('how-we-work')}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#DFBA68] hover:text-white"
                >
                  <span>See How We Work &amp; Sectors</span>
                  <HairlineArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateFirmPage('api-scope-desk')}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#CBD5E1] hover:text-[#DFBA68]"
                >
                  <span>Open API &amp; Scope Desk</span>
                  <HairlineArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
