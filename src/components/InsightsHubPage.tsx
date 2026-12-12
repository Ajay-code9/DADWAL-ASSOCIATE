import { useMemo, useState } from 'react';
import { HairlineArrowDiag, HairlineArrowRight, HairlineSearch } from './BrandIcons';
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  type InsightCategory,
} from '../data/insightsData';
import { OurFirmSubnav } from './OurFirmSubnav';
import { type FirmPageId } from '../utils/firmRouting';
import { filterInsights, getInsightPathBySlug } from '../utils/insightsRouting';

interface InsightsHubPageProps {
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateFirmPage: (id: FirmPageId) => void;
  onNavigateArticle: (slug: string) => void;
  onSelectConsultation: (serviceTitle?: string) => void;
}

export function InsightsHubPage({
  onNavigateHome,
  onNavigateFirmPage,
  onNavigateArticle,
  onSelectConsultation,
}: InsightsHubPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(
    () => filterInsights(INSIGHT_ARTICLES, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  return (
    <div className="bg-[#F9F8F5] text-[#071D3B]">
      {/* Dark Royal Navy Architectural Hero */}
      <section className="bg-navy-atelier relative border-b border-[#16345E] pt-30 pb-16 text-white sm:pt-36 lg:pt-40 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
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
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#DFBA68]">Insights</span>
          </nav>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#DFBA68]" aria-hidden="true" />
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#DFBA68]">
                  UAE Financial Knowledge Desk
                </p>
              </div>
              <h1 className="mt-4 font-display text-[clamp(2.2rem,3.8vw,3.45rem)] leading-[1.08] font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
                Accounting, Tax &amp; Financial Insights for UAE Businesses.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D8E1EC]">
                Explore practical briefings on UAE VAT, Corporate Tax, monthly bookkeeping, Odoo
                and ERP workflows, and electronic invoicing — reviewed by our Dubai advisory team
                and backed by official UAE regulatory references.
              </p>
            </div>

            <div className="lg:col-span-4">
              <label htmlFor="insights-search" className="sr-only">
                Search UAE accounting and tax insights
              </label>
              <div className="relative flex items-center rounded-lg border border-white/20 bg-white/[0.06] px-4 backdrop-blur-sm focus-within:border-[#DFBA68]">
                <HairlineSearch className="h-4 w-4 text-[#DFBA68]" />
                <input
                  id="insights-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search VAT, Corporate Tax, Odoo..."
                  className="w-full bg-transparent py-3 pl-3 text-sm text-white placeholder:text-[#9FB2CA] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <OurFirmSubnav activePage="insights" onNavigateFirmPage={onNavigateFirmPage} />

      {/* Filter Bar + Complete 12-Article Editorial Directory */}
      <section className="py-12 lg:py-18">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5E1D8] pb-6 sm:flex-row sm:items-center">
            <div
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EFECE4] p-1"
              role="tablist"
              aria-label="Filter insights by topic"
            >
              {(['All', ...INSIGHT_CATEGORIES] as const).map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#071D3B] text-white shadow-sm'
                        : 'text-[#33465E] hover:text-[#071D3B]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#526276]">
              Showing <span className="font-semibold text-[#071D3B]">{filteredArticles.length}</span>{' '}
              of {INSIGHT_ARTICLES.length} UAE guides
            </p>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#E5E1D8] bg-white p-10 text-center">
              <p className="text-base text-[#4C5B6E]">
                No guides matched “{searchQuery}” in {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 cursor-pointer rounded-lg bg-[#071D3B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0D2952]"
              >
                Show all 12 guides
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5E1D8] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#C99D47] hover:shadow-[0_18px_40px_rgba(7,29,59,0.08)]"
                >
                  <div>
                    <p className="text-xs font-medium text-[#9E7324]">
                      {article.category} <span aria-hidden="true">&middot;</span>{' '}
                      <span className="text-[#6D7B8D]">{article.readTime}</span>
                    </p>
                    <h2 className="mt-3 font-display text-xl leading-snug font-semibold text-[#071D3B]">
                      <a
                        href={getInsightPathBySlug(article.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateArticle(article.slug);
                        }}
                        className="transition-colors group-hover:text-[#9E7324] focus-visible:outline-none focus-visible:underline"
                      >
                        {article.title}
                      </a>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#4C5B6E]">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#ECE8DF] pt-4">
                    <span className="text-[11px] text-[#6D7B8D]">
                      Updated {article.lastUpdatedDate}
                    </span>
                    <a
                      href={getInsightPathBySlug(article.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateArticle(article.slug);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#071D3B] transition-colors group-hover:text-[#9E7324]"
                    >
                      <span>Read</span>
                      <HairlineArrowRight className="h-3.5 w-3.5 text-[#B88933]" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Editorial Advisory Callout */}
          <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl bg-[#061830] p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#DFBA68]">
                Need Guidance Specific to Your Licence?
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                Speak directly with our Dubai accounting and compliance team.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                Every mainland and Free Zone company has distinct VAT, Corporate Tax, and software
                requirements. Share your questions and receive a clear written scope upfront.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectConsultation('UAE Advisory & Tax Consultation')}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DFBA68] px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-[#051328] transition-colors hover:bg-[#E7C679]"
            >
              <span>Book a Consultation</span>
              <HairlineArrowDiag className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
