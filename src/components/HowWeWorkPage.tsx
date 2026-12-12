import {
  HairlineArrowDiag,
  HairlineArrowRight,
  HairlinePhone,
  WhatsAppMark,
} from './BrandIcons';
import { OurFirmSubnav } from './OurFirmSubnav';
import {
  FIRM_CONTACT,
  INDUSTRY_SECTORS,
  MEDIA_ASSETS,
  WORK_PROCESS_STEPS,
} from '../data/dadwalData';
import { type FirmPageId } from '../utils/firmRouting';
import { getServicePathBySlug } from '../utils/serviceRouting';

interface HowWeWorkPageProps {
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateFirmPage: (id: FirmPageId) => void;
  onNavigateService: (slug: string) => void;
  onSelectConsultation: (serviceTitle?: string) => void;
}

const SECTOR_SERVICE_LINKS: Record<string, Array<{ label: string; slug: string }>> = {
  'FMCG (Fast-Moving Consumer Goods)': [
    { label: 'Monthly Bookkeeping', slug: 'monthly-bookkeeping-ledger-control' },
    { label: 'Fact ERP / Odoo Setup', slug: 'fact-erp-odoo-zoho-books-setup' },
  ],
  'Import & Export': [
    { label: 'Dubai Customs Code', slug: 'dubai-customs-code-registration' },
    { label: 'Multi-Currency Reconciliations', slug: 'bank-multi-currency-reconciliation' },
  ],
  'Banking & Financial Services': [
    { label: 'IFRS Financial Statements', slug: 'ifrs-financial-statements-mis' },
    { label: 'External Audit Readiness', slug: 'external-audit-readiness-schedules' },
  ],
  'Shipping & Maritime Services': [
    { label: 'Quarterly VAT201 Filing', slug: 'quarterly-vat201-return-filing' },
    { label: 'Cash Flow Planning', slug: 'cash-flow-working-capital-planning' },
  ],
  'Ship Repair & Maintenance': [
    { label: 'Outsourced Finance Desk', slug: 'outsourced-finance-desk' },
    { label: 'WPS Payroll & Gratuity', slug: 'wps-payroll-gratuity-management' },
  ],
  'Manpower Services': [
    { label: 'WPS Payroll & Gratuity', slug: 'wps-payroll-gratuity-management' },
    { label: 'Corporate Tax Filing', slug: 'corporate-tax-computation-filing' },
  ],
  'Integrated Business Services': [
    { label: 'API Integration & ERP', slug: 'api-integration-erp-solutions' },
    { label: 'Outsourced Finance Desk', slug: 'outsourced-finance-desk' },
  ],
};

export function HowWeWorkPage({
  onNavigateHome,
  onNavigateFirmPage,
  onNavigateService,
  onSelectConsultation,
}: HowWeWorkPageProps) {
  return (
    <article className="bg-[#F9F8F5] text-[#071D3B]">
      {/* 1. Compact Architectural Royal Navy Hero */}
      <section className="relative overflow-hidden bg-[#051328] pt-28 pb-12 text-white sm:pt-32 lg:pt-34 lg:pb-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={MEDIA_ASSETS.advisoryVisual}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-20"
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
            <span className="font-medium text-[#DFBA68]">How We Work &amp; Industries</span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#DFBA68]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                  Delivery Process &amp; UAE Industry Experience
                </p>
              </div>

              <h1 className="mt-4 max-w-2xl font-display text-[clamp(2rem,3.4vw,3.15rem)] leading-[1.09] font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
                Clear scope upfront. Diversified UAE sector experience.
              </h1>

              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#D8E1EC] sm:text-base">
                Every engagement follows a disciplined six-stage rhythm — from initial discussion to
                year-round compliance support — backed by hands-on experience across seven core UAE
                industries.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onSelectConsultation('Engagement Scope Discussion')}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#DFBA68] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#051328] shadow-[0_10px_28px_rgba(223,186,104,0.22)] transition-colors hover:bg-[#E8C87D]"
                >
                  <span>Discuss Your Sector</span>
                  <HairlineArrowDiag className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href={FIRM_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-4.5 py-3 text-sm font-medium whitespace-nowrap text-white transition-colors hover:border-[#DFBA68]/70 hover:bg-white/12"
                >
                  <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="gold-border-beam rounded-2xl bg-white/15 p-[1.5px] shadow-[0_20px_50px_rgba(0,0,0,0.38)]">
                <div className="rounded-[14.5px] bg-[#061830]/96 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                      How Engagements Run
                    </p>
                    <span className="text-[11px] text-[#9FB2CA]">Dubai Desk</span>
                  </div>
                  <dl className="divide-y divide-white/10">
                    <div className="py-3 first:pt-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs font-medium text-[#B5C4D8]">Workflow</dt>
                        <dd className="font-mono-tabular text-[15px] font-semibold text-white">
                          6 Clear Stages
                        </dd>
                      </div>
                      <p className="mt-1 text-xs text-[#9FB2CA]">
                        Written deliverables, fixed fees &amp; formal client sign-off before filing
                      </p>
                    </div>
                    <div className="py-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs font-medium text-[#B5C4D8]">Sector Breadth</dt>
                        <dd className="font-mono-tabular text-[15px] font-semibold text-white">
                          7 Core Sectors
                        </dd>
                      </div>
                      <p className="mt-1 text-xs text-[#9FB2CA]">
                        FMCG, Import-Export, Banking, Maritime, Ship Repair, Manpower &amp; Groups
                      </p>
                    </div>
                    <div className="py-3 last:pb-0.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs font-medium text-[#B5C4D8]">Communication</dt>
                        <dd className="font-mono-tabular text-[15px] font-semibold text-white">
                          Direct Specialist
                        </dd>
                      </div>
                      <p className="mt-1 text-xs text-[#9FB2CA]">
                        One consistent Dubai point of contact — no ticketing queues or hand-offs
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
      <OurFirmSubnav activePage="how-we-work" onNavigateFirmPage={onNavigateFirmPage} />

      {/* 3. Structured 6-Step Client Delivery Process (Warm Alabaster) */}
      <section className="bg-[#F9F8F5] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#B88933]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  How We Work
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-[clamp(1.6rem,2.5vw,2.25rem)] leading-[1.15] font-semibold text-[#071D3B]">
                Six structured stages — zero surprises from day one.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[#526276]">
              Every client receives defined timelines, clear checklists, and management sign-off
              before any statutory filing is submitted.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WORK_PROCESS_STEPS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#E5E1D8] bg-white p-6 transition-colors hover:border-[#C99D47]/70"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88933]"
                    aria-hidden="true"
                  />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                    {item.subtitle}
                  </p>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-[#071D3B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5B6E]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Diversified Industry Experience — 7 Core UAE Operating Sectors (Crisp White) */}
      <section className="border-y border-[#E5E1D8] bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#B88933]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                Industry Experience &amp; Integrated Services
              </p>
            </div>
            <h2 className="mt-2.5 font-display text-[clamp(1.6rem,2.5vw,2.3rem)] leading-[1.14] font-semibold text-[#071D3B] [text-wrap:balance]">
              Diversified experience across seven core UAE operating sectors.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4C5B6E]">
              Our company brings practical accounting, payroll, customs, and compliance expertise
              across diverse Dubai and UAE industries — tailoring charts of accounts, VAT rules,
              and monthly MIS to how your sector actually operates.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_SECTORS.map((sector) => {
              const relatedLinks = SECTOR_SERVICE_LINKS[sector.name] ?? [];
              return (
                <article
                  key={sector.name}
                  className="flex flex-col justify-between rounded-xl border border-[#ECE8DF] bg-[#FAF8F4]/70 p-6 transition-colors hover:border-[#C99D47]/80 hover:bg-white"
                >
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                      {sector.focus}
                    </p>
                    <h3 className="mt-2 font-display text-lg leading-snug font-semibold text-[#071D3B]">
                      {sector.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4C5B6E]">
                      {sector.description}
                    </p>

                    <div className="mt-4 border-t border-[#EAE5DA] pt-3.5">
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#6D7B8D]">
                        Key Accounting &amp; Tax Focus
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#24364E]">
                        {sector.accountingNeeds}
                      </p>
                    </div>
                  </div>

                  {relatedLinks.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#EAE5DA] pt-3.5">
                      {relatedLinks.map((lnk) => (
                        <a
                          key={lnk.slug}
                          href={getServicePathBySlug(lnk.slug)}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateService(lnk.slug);
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-[#DFDBD2] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#071D3B] transition-colors hover:border-[#B88933] hover:text-[#9E7324]"
                        >
                          <span>{lnk.label}</span>
                          <HairlineArrowRight className="h-3 w-3 text-[#B88933]" />
                        </a>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}

            {/* 8th Grid Slot: Integrated Service Approach Highlight Card */}
            <div className="flex flex-col justify-between rounded-xl border border-[#071D3B] bg-[#061830] p-6 text-white md:col-span-2 lg:col-span-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                  Our Integrated Service Approach
                </p>
                <h3 className="mt-2 font-display text-2xl leading-snug font-semibold text-white">
                  Seamless, customized solutions under one integrated business platform.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  With experience spanning FMCG, international trade, maritime logistics, ship
                  repair, manpower, and multi-activity groups, we combine clean bookkeeping, UAE
                  tax compliance, WPS payroll, and ERP automation under one dependable desk —
                  building long-term partnerships with UAE business owners and associates.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/12 pt-5">
                <button
                  type="button"
                  onClick={() => onSelectConsultation('Industry-Specific Advisory Scope')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#DFBA68] px-5 py-2.5 text-xs font-semibold text-[#051328] transition-colors hover:bg-[#E8C87D]"
                >
                  <span>Request Sector Proposal</span>
                  <HairlineArrowDiag className="h-3.5 w-3.5" />
                </button>
                <a
                  href={FIRM_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.05] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#DFBA68]"
                >
                  <HairlinePhone className="h-3.5 w-3.5 text-[#DFBA68]" />
                  <span className="font-mono-tabular">{FIRM_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
