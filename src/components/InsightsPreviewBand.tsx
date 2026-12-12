import { motion, useReducedMotion } from 'motion/react';
import { HairlineArrowDiag, HairlineArrowRight } from './BrandIcons';
import { INSIGHT_ARTICLES } from '../data/insightsData';
import { getInsightPathBySlug, INSIGHTS_ROUTE_ROOT } from '../utils/insightsRouting';

interface InsightsPreviewBandProps {
  onNavigateInsightsHub: () => void;
  onNavigateInsightArticle: (slug: string) => void;
}

export function InsightsPreviewBand({
  onNavigateInsightsHub,
  onNavigateInsightArticle,
}: InsightsPreviewBandProps) {
  const prefersReducedMotion = useReducedMotion();
  const featured = INSIGHT_ARTICLES[0];
  const secondary = [INSIGHT_ARTICLES[1], INSIGHT_ARTICLES[4], INSIGHT_ARTICLES[2]];

  return (
    <section id="insights" className="border-b border-[#E5E1D8] bg-[#F9F8F5] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E1D8] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#B88933]" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9E7324]">
                UAE Accounting &amp; Tax Insights
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.08] font-semibold text-[#071D3B] [text-wrap:balance]">
              Stay informed. Make better{' '}
              <span className="text-[#9E7324]">financial decisions.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4C5B6E] sm:text-base">
              Practical UAE guides on VAT thresholds, Corporate Tax readiness, monthly bookkeeping,
              and e-invoicing — reviewed by our Dubai advisory desk with official FTA and Ministry
              of Finance references.
            </p>
          </div>

          <a
            href={INSIGHTS_ROUTE_ROOT}
            onClick={(e) => {
              e.preventDefault();
              onNavigateInsightsHub();
            }}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg bg-[#071D3B] px-6 py-3.5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#0D2952] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88933]"
          >
            <span>Explore All 12 Guides</span>
            <HairlineArrowDiag className="h-4 w-4 text-[#DFBA68]" />
          </a>
        </div>

        {/* Asymmetric Editorial Layout: 1 Deep Navy Featured Guide + 3 Clean Ivory Briefings */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Lead Featured Briefing */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl bg-[#061830] p-8 text-white shadow-[0_20px_52px_rgba(7,29,59,0.16)] sm:p-10 lg:col-span-6"
          >
            <div>
              <p className="text-xs font-medium text-[#DFBA68]">
                {featured.category} <span aria-hidden="true">&middot;</span> Updated{' '}
                {featured.lastUpdatedDate} <span aria-hidden="true">&middot;</span>{' '}
                {featured.readTime}
              </p>
              <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-white sm:text-3xl">
                <a
                  href={getInsightPathBySlug(featured.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateInsightArticle(featured.slug);
                  }}
                  className="transition-colors hover:text-[#DFBA68] focus-visible:outline-none focus-visible:underline"
                >
                  {featured.title}
                </a>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]">
                {featured.excerpt}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-white/12 pt-5">
                {featured.keyTakeaways.slice(0, 2).map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D8E1EC]">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#DFBA68]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
              <p className="text-xs text-[#9FB2CA]">
                Reviewed by <span className="font-medium text-white">{featured.reviewerName}</span>
              </p>
              <a
                href={getInsightPathBySlug(featured.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateInsightArticle(featured.slug);
                }}
                className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#DFBA68] transition-colors hover:text-white"
              >
                <span>Read Full Guide</span>
                <HairlineArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.article>

          {/* Right Column: 3 Crisp Editorial Articles Separated by Hairlines */}
          <div className="flex flex-col justify-between divide-y divide-[#E5E1D8] rounded-2xl border border-[#E5E1D8] bg-white px-7 py-2 sm:px-8 lg:col-span-6">
            {secondary.map((article) => (
              <article key={article.slug} className="group py-6">
                <p className="text-xs font-medium text-[#9E7324]">
                  {article.category} <span aria-hidden="true">&middot;</span>{' '}
                  <span className="text-[#6D7B8D]">Updated {article.lastUpdatedDate}</span>{' '}
                  <span aria-hidden="true">&middot;</span>{' '}
                  <span className="text-[#6D7B8D]">{article.readTime}</span>
                </p>
                <h3 className="mt-2 font-display text-xl leading-snug font-semibold text-[#071D3B]">
                  <a
                    href={getInsightPathBySlug(article.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateInsightArticle(article.slug);
                    }}
                    className="transition-colors group-hover:text-[#9E7324] focus-visible:outline-none focus-visible:underline"
                  >
                    {article.title}
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4C5B6E]">{article.excerpt}</p>
                <a
                  href={getInsightPathBySlug(article.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateInsightArticle(article.slug);
                  }}
                  className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#071D3B] transition-colors hover:text-[#9E7324]"
                >
                  <span>Read Briefing</span>
                  <HairlineArrowRight className="h-3.5 w-3.5 text-[#B88933] transition-transform group-hover:translate-x-0.5" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
