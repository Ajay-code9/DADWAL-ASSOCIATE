import { HairlineArrowDiag, HairlineArrowRight, HairlinePhone, WhatsAppMark } from './BrandIcons';
import { ENGAGEMENT_NOTICE, FIRM_CONTACT } from '../data/dadwalData';
import { type InsightArticle } from '../data/insightsData';
import {
  getInsightPathBySlug,
  getRelatedInsights,
  INSIGHTS_ROUTE_ROOT,
} from '../utils/insightsRouting';
import { findServicePageBySlug, getServicePathBySlug } from '../utils/serviceRouting';

interface InsightArticlePageProps {
  article: InsightArticle;
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateInsightsHub: () => void;
  onNavigateInsightArticle: (slug: string) => void;
  onNavigateService: (slug: string) => void;
  onSelectConsultation: (serviceTitle?: string) => void;
}

export function InsightArticlePage({
  article,
  onNavigateHome,
  onNavigateInsightsHub,
  onNavigateInsightArticle,
  onNavigateService,
  onSelectConsultation,
}: InsightArticlePageProps) {
  const relatedServices = article.relatedServiceSlugs
    .map((slug) => findServicePageBySlug(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const relatedInsights = getRelatedInsights(article.slug, 3);

  return (
    <article className="bg-[#F9F8F5] text-[#071D3B]">
      {/* Dark Royal Navy Editorial Article Header */}
      <header className="bg-navy-atelier border-b border-[#16345E] pt-30 pb-14 text-white sm:pt-36 lg:pt-40 lg:pb-18">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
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
            <a
              href={INSIGHTS_ROUTE_ROOT}
              onClick={(e) => {
                e.preventDefault();
                onNavigateInsightsHub();
              }}
              className="cursor-pointer transition-colors hover:text-[#DFBA68]"
            >
              Insights
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-[#DFBA68]">{article.category}</span>
          </nav>

          <p className="mt-7 text-xs font-medium text-[#DFBA68]">
            {article.category} <span aria-hidden="true">&middot;</span> {article.readTime}
          </p>

          <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] font-bold tracking-[-0.02em] text-white [text-wrap:balance]">
            {article.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#D8E1EC] sm:text-lg">
            {article.excerpt}
          </p>

          {/* Mandatory Attribution & Date Metadata Strip (Clean Unboxed Typography) */}
          <dl className="mt-8 grid gap-4 border-t border-white/15 pt-6 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-[#9FB2CA]">Prepared By</dt>
              <dd className="mt-1 font-medium text-white">{article.authorName}</dd>
            </div>
            <div>
              <dt className="text-[#9FB2CA]">Reviewed By</dt>
              <dd className="mt-1 font-medium text-white">
                {article.reviewerName} &middot; {article.reviewerRole}
              </dd>
            </div>
            <div>
              <dt className="text-[#9FB2CA]">Published</dt>
              <dd className="mt-1 font-medium text-white">{article.publishedDate}</dd>
            </div>
            <div>
              <dt className="text-[#9FB2CA]">Last Updated</dt>
              <dd className="mt-1 font-medium text-[#DFBA68]">{article.lastUpdatedDate}</dd>
            </div>
          </dl>
        </div>
      </header>

      {/* Main Article Body + Sidebar */}
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-22">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Reading Column */}
          <div className="lg:col-span-8">
            {/* Key Takeaways Box */}
            <section
              aria-label="Key takeaways"
              className="rounded-2xl border border-[#DFDBD2] bg-white p-7 sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                Key Takeaways
              </p>
              <ul className="mt-4 space-y-3">
                {article.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#1D3048]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88933]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Article Prose Sections */}
            <div className="mt-10 space-y-10">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl leading-snug font-semibold text-[#071D3B] sm:text-[1.7rem]">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-[15.5px] leading-[1.75] text-[#2A3B52]">
                    {section.paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-5 space-y-3 rounded-xl border border-[#E8E4DC] bg-white p-6">
                      {section.bullets.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#1D3048]"
                        >
                          <span
                            className="mt-2.5 h-px w-3 shrink-0 bg-[#B88933]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Official UAE Regulatory Sources */}
            <section className="mt-12 rounded-2xl border border-[#E5E1D8] bg-white p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                Official Regulatory References
              </p>
              <ul className="mt-4 divide-y divide-[#ECE8DF]">
                {article.officialReferences.map((ref) => (
                  <li key={ref.label} className="py-3 first:pt-0 last:pb-0">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-start justify-between gap-4 text-sm font-medium text-[#071D3B] transition-colors hover:text-[#9E7324]"
                    >
                      <span>
                        {ref.label}{' '}
                        <span className="font-normal text-[#6D7B8D]">
                          &middot; {ref.authority}
                        </span>
                      </span>
                      <HairlineArrowDiag className="mt-0.5 h-4 w-4 shrink-0 text-[#B88933]" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-[#ECE8DF] pt-4 text-xs leading-relaxed text-[#6D7B8D]">
                General information notice: This briefing summarises published UAE regulatory
                guidance as of {article.lastUpdatedDate} and does not replace formal advice tailored
                to your company licence or financial records. {ENGAGEMENT_NOTICE}
              </p>
            </section>
          </div>

          {/* Right Sticky Advisory Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
            {/* Primary Consultation CTA Card */}
            <div className="rounded-2xl bg-[#061830] p-7 text-white shadow-[0_18px_46px_rgba(7,29,59,0.16)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                Direct Dubai Desk
              </p>
              <h2 className="mt-2 font-display text-2xl leading-snug font-semibold text-white">
                Need practical help implementing this for your UAE business?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                With 15 years of experience, Dadwal &amp; Associate provides clear written scope,
                reconciled records, and timely compliance support.
              </p>
              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onSelectConsultation(article.ctaServiceTitle)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DFBA68] px-5 py-3 text-sm font-semibold text-[#051328] transition-colors hover:bg-[#E7C679]"
                >
                  <span>{article.ctaLabel}</span>
                  <HairlineArrowDiag className="h-4 w-4" />
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={FIRM_CONTACT.phoneHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 px-3 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#DFBA68] hover:text-[#DFBA68]"
                  >
                    <HairlinePhone className="h-3.5 w-3.5 text-[#DFBA68]" />
                    <span>Call Desk</span>
                  </a>
                  <a
                    href={FIRM_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 px-3 py-2.5 text-xs font-medium text-white transition-colors hover:border-[#DFBA68] hover:text-[#DFBA68]"
                  >
                    <WhatsAppMark className="h-3.5 w-3.5 text-[#DFBA68]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Internal Links to Relevant Dedicated Service Pages */}
            <div className="rounded-2xl border border-[#E5E1D8] bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                Relevant Services
              </p>
              <ul className="mt-4 divide-y divide-[#ECE8DF]">
                {relatedServices.map((svc) => (
                  <li key={svc.slug} className="py-3 first:pt-0 last:pb-0">
                    <a
                      href={getServicePathBySlug(svc.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateService(svc.slug);
                      }}
                      className="group flex items-center justify-between gap-3 text-sm font-semibold text-[#071D3B] transition-colors hover:text-[#9E7324]"
                    >
                      <span>{svc.title}</span>
                      <HairlineArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B88933] transition-transform group-hover:translate-x-0.5" />
                    </a>
                    <p className="mt-1 text-xs text-[#6D7B8D]">{svc.category}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Related Insights Footer Row */}
        <section className="mt-16 border-t border-[#E5E1D8] pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                Continue Reading
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#071D3B] sm:text-3xl">
                More UAE Accounting &amp; Tax Guides
              </h2>
            </div>
            <a
              href={INSIGHTS_ROUTE_ROOT}
              onClick={(e) => {
                e.preventDefault();
                onNavigateInsightsHub();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#071D3B] underline decoration-[#C99D47] underline-offset-4 hover:text-[#9E7324]"
            >
              View all 12 guides
            </a>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {relatedInsights.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E1D8] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#C99D47]"
              >
                <div>
                  <p className="text-xs font-medium text-[#9E7324]">
                    {item.category} <span aria-hidden="true">&middot;</span>{' '}
                    <span className="text-[#6D7B8D]">{item.readTime}</span>
                  </p>
                  <h3 className="mt-2.5 font-display text-lg leading-snug font-semibold text-[#071D3B]">
                    <a
                      href={getInsightPathBySlug(item.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateInsightArticle(item.slug);
                      }}
                      className="transition-colors group-hover:text-[#9E7324]"
                    >
                      {item.title}
                    </a>
                  </h3>
                </div>
                <a
                  href={getInsightPathBySlug(item.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateInsightArticle(item.slug);
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#071D3B] group-hover:text-[#9E7324]"
                >
                  <span>Read Guide</span>
                  <HairlineArrowRight className="h-3.5 w-3.5 text-[#B88933]" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
