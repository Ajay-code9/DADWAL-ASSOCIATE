import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HairlineArrowDiag,
  HairlineArrowRight,
  HairlinePhone,
  HairlineToggle,
  WhatsAppMark,
} from './BrandIcons';
import {
  ENGAGEMENT_NOTICE,
  FIRM_CONTACT,
  MEDIA_ASSETS,
  SOFTWARE_EXPERTISE,
} from '../data/dadwalData';
import { type ServicePageData } from '../data/servicePageTypes';
import { getServiceQuickBrief } from '../data/serviceQuickBriefs';
import {
  getRelatedServicePages,
  getServicePagesByCategory,
  getServicePathBySlug,
} from '../utils/serviceRouting';
import { findInsightBySlug, getInsightPathBySlug } from '../utils/insightsRouting';

interface ServiceDetailPageProps {
  page: ServicePageData;
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateService: (slug: string) => void;
  onNavigateInsightArticle?: (slug: string) => void;
  onSelectConsultation: (serviceTitle?: string) => void;
}

export function ServiceDetailPage({
  page,
  onNavigateHome,
  onNavigateService,
  onNavigateInsightArticle,
  onSelectConsultation,
}: ServiceDetailPageProps) {
  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setCheckedDocs({});
    setOpenFaqIdx(0);
  }, [page.slug]);

  const quickBrief = getServiceQuickBrief(page);
  const siblingPages = getServicePagesByCategory(page.category);
  const relatedPages = getRelatedServicePages(page);
  const relatedInsight = quickBrief.relatedInsightSlug
    ? findInsightBySlug(quickBrief.relatedInsightSlug)
    : null;

  const checkedCount = Object.values(checkedDocs).filter(Boolean).length;
  const totalDocs = page.documentsRequired.length;
  const readinessPct = totalDocs > 0 ? Math.round((checkedCount / totalDocs) * 100) : 0;

  const heroImage = MEDIA_ASSETS[page.visualKey];

  const whatsappHref = `https://wa.me/971547618820?text=${encodeURIComponent(
    `Hello Dadwal & Associate, I would like to discuss ${page.title} for our UAE business.`
  )}`;

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <article className="bg-[#F9F8F5] text-[#071D3B]">
      {/* 1. Compact Architectural Royal Navy Hero */}
      <section className="relative overflow-hidden bg-[#051328] pt-28 pb-12 text-white sm:pt-32 lg:pt-34 lg:pb-16">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={heroImage}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051328] via-[#061830]/94 to-[#071D3B]/78" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051328] via-transparent to-[#051328]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          {/* Clean Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#9FB2CA]"
          >
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="cursor-pointer transition-colors hover:text-[#DFBA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA68]"
            >
              Home
            </button>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <button
              type="button"
              onClick={() => {
                document
                  .getElementById('category-switcher')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="cursor-pointer transition-colors hover:text-[#DFBA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA68]"
            >
              {page.category}
            </button>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span className="font-medium text-[#DFBA68]">{page.title}</span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Clear Proposition */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#DFBA68]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                  {page.authorityTag}
                </p>
              </div>

              <h1 className="mt-4 max-w-2xl font-display text-[clamp(1.95rem,3.3vw,3.05rem)] leading-[1.1] font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
                {page.heroHeadline}
              </h1>

              <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-[#D8E1EC] sm:text-base">
                {page.heroLead}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onSelectConsultation(page.title)}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#DFBA68] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#051328] shadow-[0_10px_28px_rgba(223,186,104,0.22)] transition-colors hover:bg-[#E8C87D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#051328]"
                >
                  <span>Request Written Quote</span>
                  <HairlineArrowDiag className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-4.5 py-3 text-sm font-medium whitespace-nowrap text-white transition-colors hover:border-[#DFBA68]/70 hover:bg-white/12"
                >
                  <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                  <span>WhatsApp Desk</span>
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

            {/* Right Compact 3-Fact At-a-Glance Card */}
            <div className="lg:col-span-5">
              <div className="gold-border-beam rounded-2xl bg-white/15 p-[1.5px] shadow-[0_20px_50px_rgba(0,0,0,0.38)]">
                <div className="rounded-[14.5px] bg-[#061830]/96 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                      At a Glance · UAE Facts
                    </p>
                    <span className="text-[11px] text-[#9FB2CA]">Dubai Desk</span>
                  </div>

                  <dl className="divide-y divide-white/10">
                    {page.keyFacts.map((fact) => (
                      <div key={fact.label} className="py-3 first:pt-3 last:pb-0.5">
                        <div className="flex items-baseline justify-between gap-4">
                          <dt className="text-xs font-medium text-[#B5C4D8]">{fact.label}</dt>
                          <dd className="font-mono-tabular text-right text-[15px] font-semibold text-white">
                            {fact.value}
                          </dd>
                        </div>
                        <p className="mt-1 text-xs leading-snug text-[#9FB2CA]">{fact.note}</p>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Instant Category Service Switcher Strip — One-Click Jump Across All Sibling Pages */}
      <nav
        id="category-switcher"
        aria-label={`${page.category} services`}
        className="border-b border-[#E5E1D8] bg-white"
      >
        <div className="mx-auto max-w-7xl px-6 py-3.5 lg:px-10">
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
              All {page.category} Pages
            </p>
            <div className="flex flex-wrap gap-1.5">
              {siblingPages.map((item) => {
                const isCurrent = item.slug === page.slug;
                return (
                  <a
                    key={item.slug}
                    href={getServicePathBySlug(item.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      if (!isCurrent) onNavigateService(item.slug);
                    }}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      isCurrent
                        ? 'bg-[#071D3B] text-white'
                        : 'bg-[#F5F2EB] text-[#24364E] hover:bg-[#ECE6D8] hover:text-[#071D3B]'
                    }`}
                  >
                    {item.title}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      {/* 3. 30-Second Executive Summary & Who It's For (Warm Alabaster) */}
      <section className="bg-[#F9F8F5] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left 7 Cols: Plain-English Overview + Key UAE Rule Alert */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#B88933]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  In Simple Terms
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.16] font-semibold text-[#071D3B] [text-wrap:balance]">
                {page.overviewHeading}
              </h2>

              <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#2C3E55]">
                {quickBrief.inSimpleTerms}
              </p>

              {/* Crisp UAE Penalty / Compliance Alert Box */}
              <div className="mt-6 rounded-xl border border-[#DFD6C3] bg-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                  {quickBrief.uaeAlertLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#071D3B]">
                  {quickBrief.uaeAlertText}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#EFECE4] pt-3.5">
                  {page.complianceHighlights.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#394A60]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88933]"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 5 Cols: Ideal For + Software Stack + Related Guide */}
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-xl border border-[#E5E1D8] bg-white p-5 sm:p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                  Best Suited For
                </p>
                <ul className="mt-3 divide-y divide-[#F0ECE3]">
                  {page.whoNeedsThis.map((profile) => (
                    <li
                      key={profile}
                      className="flex items-start gap-2.5 py-2.5 text-[13.5px] leading-snug text-[#24364E] first:pt-1 last:pb-0"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#071D3B]"
                        aria-hidden="true"
                      />
                      <span>{profile}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {page.showSoftwareStack && (
                <div className="rounded-xl border border-[#E5E1D8] bg-[#FAF8F4] px-5 py-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                    Platforms We Work Inside
                  </p>
                  <p className="mt-1.5 text-[13px] leading-relaxed font-medium text-[#071D3B]">
                    {SOFTWARE_EXPERTISE.join(' · ')}
                  </p>
                </div>
              )}

              {relatedInsight && onNavigateInsightArticle && (
                <a
                  href={getInsightPathBySlug(relatedInsight.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateInsightArticle(relatedInsight.slug);
                  }}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-[#E5E1D8] bg-white px-5 py-4 transition-colors hover:border-[#B88933]"
                >
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                      UAE Quick Guide · {relatedInsight.readTime}
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-snug text-[#071D3B] transition-colors group-hover:text-[#9E7324]">
                      {relatedInsight.title}
                    </p>
                  </div>
                  <HairlineArrowRight className="h-4 w-4 shrink-0 text-[#B88933] transition-transform group-hover:translate-x-0.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. What's Included + Engagement Scope Tiers (Crisp White Band) */}
      <section className="border-y border-[#E5E1D8] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Compact 6-Point Deliverables */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#B88933]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  What You Get
                </p>
              </div>
              <h2 className="mt-2 font-display text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.15] font-semibold text-[#071D3B]">
                Core deliverables included in {page.title}.
              </h2>
            </div>
            <p className="text-xs text-[#5A6A7E]">
              Every item confirmed upfront in your written scope proposal.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.deliverables.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#ECE8DF] bg-[#FAF8F4]/70 p-4.5 transition-colors hover:border-[#C99D47]/70 hover:bg-white"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88933]"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[15.5px] font-semibold leading-snug text-[#071D3B]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4C5B6E]">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Competitor-Benchmarked Engagement Scope Tiers */}
          <div className="mt-12 border-t border-[#ECE8DF] pt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Tailored Engagement Options
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#071D3B]">
                  {quickBrief.comparisonTitle ?? `Scope Options for ${page.title}`}
                </h3>
              </div>
              <p className="text-xs text-[#5A6A7E]">
                Fixed written fee agreed before work begins — no surprise hourly billing.
              </p>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              {quickBrief.tiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`flex flex-col justify-between rounded-xl border p-6 transition-all ${
                    tier.featured
                      ? 'border-[#071D3B] bg-[#061830] text-white shadow-[0_18px_40px_rgba(7,29,59,0.16)]'
                      : 'border-[#E5E1D8] bg-[#FAF8F4]/60 text-[#071D3B]'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h4
                        className={`font-display text-lg font-semibold ${
                          tier.featured ? 'text-white' : 'text-[#071D3B]'
                        }`}
                      >
                        {tier.name}
                      </h4>
                      <span
                        className={`font-mono-tabular text-[11px] font-medium ${
                          tier.featured ? 'text-[#DFBA68]' : 'text-[#9E7324]'
                        }`}
                      >
                        {tier.volumeNote}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        tier.featured ? 'text-[#B5C4D8]' : 'text-[#526276]'
                      }`}
                    >
                      {tier.idealFor}
                    </p>

                    <ul
                      className={`mt-4 space-y-2 border-t pt-4 ${
                        tier.featured ? 'border-white/12' : 'border-[#E7E2D8]'
                      }`}
                    >
                      {tier.highlights.map((point) => (
                        <li
                          key={point}
                          className={`flex items-start gap-2.5 text-[13px] leading-snug ${
                            tier.featured ? 'text-[#D8E1EC]' : 'text-[#24364E]'
                          }`}
                        >
                          <span
                            className={`mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 ${
                              tier.featured ? 'bg-[#DFBA68]' : 'bg-[#B88933]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectConsultation(`${page.title} (${tier.name})`)}
                    className={`mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors ${
                      tier.featured
                        ? 'bg-[#DFBA68] text-[#051328] hover:bg-[#E8C87D]'
                        : 'border border-[#071D3B]/20 bg-white text-[#071D3B] hover:border-[#071D3B] hover:bg-[#071D3B] hover:text-white'
                    }`}
                  >
                    <span>Get Written Quote</span>
                    <HairlineArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Side-by-Side 4-Step Process + Interactive Documents Checklist (Royal Navy) */}
      <section className="bg-[#061830] py-12 text-white lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* Left 6 Cols: Simple 4-Step Execution */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#DFBA68]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                  How It Works
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-[clamp(1.5rem,2.3vw,2.05rem)] leading-[1.15] font-semibold text-white">
                Four simple steps — zero confusion.
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {page.processStages.map((step) => (
                  <div
                    key={step.stage}
                    className="rounded-xl border border-white/12 bg-white/[0.03] p-4.5 transition-colors hover:border-[#DFBA68]/50"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#DFBA68]"
                        aria-hidden="true"
                      />
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                        {step.stage}
                      </p>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#B5C4D8]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-[11.5px] leading-relaxed text-[#93A8C3]">
                {ENGAGEMENT_NOTICE}
              </p>
            </div>

            {/* Right 6 Cols: Interactive Documents Readiness Checklist */}
            <div className="rounded-2xl border border-white/14 bg-[#041022]/85 p-5 sm:p-6 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFBA68]">
                    Documents Needed
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-white">
                    Tick what you already have ready.
                  </h3>
                </div>
                <span
                  data-testid="doc-readiness-count"
                  className="font-mono-tabular text-xs font-medium text-[#DFBA68]"
                >
                  {checkedCount} of {totalDocs} ready
                </span>
              </div>

              <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-[#DFBA68] transition-all duration-300"
                  style={{ width: `${readinessPct}%` }}
                />
              </div>

              <ul className="mt-4 space-y-2">
                {page.documentsRequired.map((doc, idx) => {
                  const isChecked = Boolean(checkedDocs[idx]);
                  return (
                    <li key={doc}>
                      <label className="flex min-h-[42px] cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[13.5px] transition-colors hover:border-[#DFBA68]/50 hover:bg-white/[0.06]">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleDoc(idx)}
                          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#DFBA68]"
                        />
                        <span
                          className={`leading-snug transition-colors ${
                            isChecked ? 'text-[#DFBA68] line-through opacity-85' : 'text-[#D8E1EC]'
                          }`}
                        >
                          {doc}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4">
                <p className="text-xs text-[#9FB2CA]">
                  Missing a few files? Share what you have — we send a clean gap list.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectConsultation(page.title)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#DFBA68] px-5 py-2.5 text-xs font-semibold text-[#051328] transition-colors hover:bg-[#E8C87D]"
                >
                  <span>Start {page.title}</span>
                  <HairlineArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Quick UAE FAQs + Frequently Paired Services (Warm Alabaster) */}
      <section className="bg-[#F9F8F5] pt-12 pb-6 lg:pt-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="h-px w-7 bg-[#B88933]" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Quick FAQs
                </p>
              </div>
              <h2 className="mt-2.5 font-display text-2xl font-semibold text-[#071D3B] sm:text-3xl [text-wrap:balance]">
                Common questions on {page.title}.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4C5B6E]">
                Need an answer for your exact UAE license? Call{' '}
                <a
                  href={FIRM_CONTACT.phoneHref}
                  className="font-mono-tabular font-medium text-[#071D3B] underline decoration-[#B88933] underline-offset-4"
                >
                  {FIRM_CONTACT.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div className="divide-y divide-[#E5E1D8] border-y border-[#E5E1D8] lg:col-span-8">
              {page.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-[#071D3B] transition-colors hover:text-[#9E7324]"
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
                          transition={{ duration: 0.16 }}
                        >
                          <p className="pb-4 text-sm leading-relaxed text-[#4C5B6E]">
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

          {/* Frequently Paired Services */}
          <div className="mt-12 border-t border-[#E5E1D8] pt-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                  Related Services
                </p>
                <h2 className="mt-1.5 font-display text-xl font-semibold text-[#071D3B] sm:text-2xl">
                  Often paired with {page.title}.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigateHome('#services')}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#071D3B] transition-colors hover:text-[#9E7324]"
              >
                <span>All Practice Areas</span>
                <HairlineArrowRight className="h-3.5 w-3.5 text-[#B88933]" />
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedPages.map((rel) => (
                <a
                  key={rel.slug}
                  href={getServicePathBySlug(rel.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateService(rel.slug);
                  }}
                  className="group flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-white p-4.5 transition-all hover:border-[#B88933] hover:shadow-[0_10px_24px_rgba(7,29,59,0.06)]"
                >
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9E7324]">
                      {rel.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-[15px] font-semibold leading-snug text-[#071D3B] transition-colors group-hover:text-[#9E7324]">
                      {rel.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4C5B6E]">
                      {rel.heroLead}
                    </p>
                  </div>
                  <div className="mt-3.5 flex items-center justify-between border-t border-[#F0ECE3] pt-2.5 text-xs font-semibold text-[#071D3B]">
                    <span>View Page</span>
                    <HairlineArrowRight className="h-3.5 w-3.5 text-[#B88933] transition-transform group-hover:translate-x-0.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
