import {
  HairlineArrowDiag,
  HairlineArrowRight,
  WhatsAppMark,
} from './BrandIcons';
import { DigitalFinanceBand } from './DigitalFinanceBand';
import { OurFirmSubnav } from './OurFirmSubnav';
import { PlanningDesk } from './PlanningDesk';
import {
  FIRM_CONTACT,
  MEDIA_ASSETS,
  SOFTWARE_EXPERTISE,
  UAE_COMPLIANCE_DISCIPLINES,
} from '../data/dadwalData';
import { type FirmPageId } from '../utils/firmRouting';
import { getInsightPathBySlug } from '../utils/insightsRouting';
import { getServicePathBySlug } from '../utils/serviceRouting';

interface ApiScopeDeskPageProps {
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateFirmPage: (id: FirmPageId) => void;
  onNavigateService: (slug: string) => void;
  onNavigateInsightArticle: (slug: string) => void;
  onSelectConsultation: (serviceTitle?: string) => void;
}

export function ApiScopeDeskPage({
  onNavigateHome,
  onNavigateFirmPage,
  onNavigateService,
  onNavigateInsightArticle,
  onSelectConsultation,
}: ApiScopeDeskPageProps) {
  return (
    <article className="bg-[#F9F8F5] text-[#071D3B]">
      {/* 1. Compact Architectural Royal Navy Hero */}
      <section className="relative overflow-hidden bg-[#051328] pt-28 pb-12 text-white sm:pt-32 lg:pt-34 lg:pb-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={MEDIA_ASSETS.einvoicePrism}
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
            <span className="font-medium text-[#DFBA68]">API Integration &amp; Scope Desk</span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#DFBA68]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                  Digital Finance · ERP Automation &amp; Planning Tools
                </p>
              </div>

              <h1 className="mt-4 max-w-2xl font-display text-[clamp(2rem,3.4vw,3.15rem)] leading-[1.09] font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
                API integration, UAE e-invoicing readiness, and live scope tools.
              </h1>

              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#D8E1EC] sm:text-base">
                Test your UAE compliance readiness, check upcoming VAT &amp; Corporate Tax dates,
                estimate your monthly scope, and map clean API workflows across {SOFTWARE_EXPERTISE.slice(0, 4).join(', ')} and more.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('planning')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#DFBA68] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#051328] shadow-[0_10px_28px_rgba(223,186,104,0.22)] transition-colors hover:bg-[#E8C87D]"
                >
                  <span>Use Live Scope Desk</span>
                  <HairlineArrowDiag className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href={FIRM_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-4.5 py-3 text-sm font-medium whitespace-nowrap text-white transition-colors hover:border-[#DFBA68]/70 hover:bg-white/12"
                >
                  <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                  <span>Discuss ERP Setup</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="gold-border-beam rounded-2xl bg-white/15 p-[1.5px] shadow-[0_20px_50px_rgba(0,0,0,0.38)]">
                <div className="rounded-[14.5px] bg-[#061830]/96 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                      Included On This Desk
                    </p>
                    <span className="text-[11px] text-[#9FB2CA]">Interactive</span>
                  </div>
                  <dl className="divide-y divide-white/10">
                    <div className="py-3 first:pt-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs font-medium text-[#B5C4D8]">Planning Tools</dt>
                        <dd className="font-mono-tabular text-[15px] font-semibold text-white">
                          3 Live Utilities
                        </dd>
                      </div>
                      <p className="mt-1 text-xs text-[#9FB2CA]">
                        Compliance Readiness Check, UAE Filing Calendar &amp; Scope Estimator
                      </p>
                    </div>
                    <div className="py-3">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs font-medium text-[#B5C4D8]">ERP Coverage</dt>
                        <dd className="font-mono-tabular text-[15px] font-semibold text-white">
                          7 Platforms
                        </dd>
                      </div>
                      <p className="mt-1 text-xs text-[#9FB2CA]">
                        Fact ERP, Odoo, Zoho Books, SAP, Tally Prime, QuickBooks &amp; Oracle
                      </p>
                    </div>
                    <div className="py-3 last:pb-0.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs font-medium text-[#B5C4D8]">UAE E-Invoicing</dt>
                        <dd className="font-mono-tabular text-[15px] font-semibold text-white">
                          ASP Coordinated
                        </dd>
                      </div>
                      <p className="mt-1 text-xs text-[#9FB2CA]">
                        TRN master data, tax-grid mapping &amp; accredited ASP API coordination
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
      <OurFirmSubnav activePage="api-scope-desk" onNavigateFirmPage={onNavigateFirmPage} />

      {/* 3. Live Interactive Readiness Check, UAE Statutory Calendar & Scope Estimator */}
      <PlanningDesk onSelectConsultation={onSelectConsultation} />

      {/* 4. 4-Stage Digital Finance, API & Accredited ASP Architecture */}
      <DigitalFinanceBand onSelectConsultation={onSelectConsultation} />

      {/* 5. 5 UAE Compliance Disciplines + Direct Technical Service Links */}
      <section className="border-t border-[#E5E1D8] bg-[#F9F8F5] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#B88933]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Five UAE Compliance Disciplines
                </p>
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#071D3B] sm:text-3xl">
                Built into every ERP and bookkeeping workflow.
              </h2>
            </div>
            <p className="text-xs font-medium text-[#526276]">
              Stay Compliant · Build Trust · Grow Sustainably
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {UAE_COMPLIANCE_DISCIPLINES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#E5E1D8] bg-white p-4.5"
              >
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-[#B88933]" aria-hidden="true" />
                <h3 className="mt-2.5 font-display text-sm font-semibold text-[#071D3B]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4C5B6E]">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Direct Links to Related Dedicated Technical Pages */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <a
              href={getServicePathBySlug('api-integration-erp-solutions')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateService('api-integration-erp-solutions');
              }}
              className="group flex items-center justify-between gap-4 rounded-xl border border-[#E5E1D8] bg-white p-5 transition-colors hover:border-[#B88933]"
            >
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                  Dedicated Service Page
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#071D3B] group-hover:text-[#9E7324]">
                  API Integration &amp; ERP Solutions
                </p>
              </div>
              <HairlineArrowRight className="h-4 w-4 shrink-0 text-[#B88933]" />
            </a>

            <a
              href={getServicePathBySlug('fact-erp-odoo-zoho-books-setup')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateService('fact-erp-odoo-zoho-books-setup');
              }}
              className="group flex items-center justify-between gap-4 rounded-xl border border-[#E5E1D8] bg-white p-5 transition-colors hover:border-[#B88933]"
            >
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                  Dedicated Service Page
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#071D3B] group-hover:text-[#9E7324]">
                  Fact ERP, Odoo &amp; Zoho Books Setup
                </p>
              </div>
              <HairlineArrowRight className="h-4 w-4 shrink-0 text-[#B88933]" />
            </a>

            <a
              href={getInsightPathBySlug('uae-einvoicing-implementation-requirements-important-dates')}
              onClick={(e) => {
                e.preventDefault();
                onNavigateInsightArticle(
                  'uae-einvoicing-implementation-requirements-important-dates'
                );
              }}
              className="group flex items-center justify-between gap-4 rounded-xl border border-[#E5E1D8] bg-white p-5 transition-colors hover:border-[#B88933]"
            >
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                  UAE Regulatory Guide
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#071D3B] group-hover:text-[#9E7324]">
                  UAE E-Invoicing Dates &amp; ASP Rules
                </p>
              </div>
              <HairlineArrowRight className="h-4 w-4 shrink-0 text-[#B88933]" />
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
