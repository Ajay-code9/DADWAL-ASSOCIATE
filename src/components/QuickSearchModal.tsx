import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HairlineArrowRight, HairlineClose, HairlineSearch } from './BrandIcons';
import { ALL_SERVICE_PAGES } from '../data/servicePagesIndex';
import { INSIGHT_ARTICLES } from '../data/insightsData';

interface QuickSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigateService: (slug: string) => void;
  onNavigateInsight: (slug: string) => void;
}

export function QuickSearchModal({
  open,
  onClose,
  onNavigateService,
  onNavigateInsight,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchingServices = useMemo(() => {
    if (!normalized) return ALL_SERVICE_PAGES.slice(0, 6);
    return ALL_SERVICE_PAGES.filter(
      (page) =>
        page.title.toLowerCase().includes(normalized) ||
        page.category.toLowerCase().includes(normalized) ||
        page.group.toLowerCase().includes(normalized) ||
        page.heroLead.toLowerCase().includes(normalized)
    ).slice(0, 8);
  }, [normalized]);

  const matchingInsights = useMemo(() => {
    if (!normalized) return INSIGHT_ARTICLES.slice(0, 4);
    return INSIGHT_ARTICLES.filter(
      (article) =>
        article.title.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized)
    ).slice(0, 5);
  }, [normalized]);

  const totalMatches = matchingServices.length + matchingInsights.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search services and UAE insights"
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#051328]/72 px-4 pt-20 pb-8 backdrop-blur-sm sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DFDBD2] bg-white text-[#071D3B] shadow-[0_32px_80px_rgba(5,19,40,0.36)]"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-[#ECE8DF] bg-[#FAF8F4] px-5 py-4">
              <HairlineSearch className="h-4 w-4 shrink-0 text-[#9E7324]" />
              <label htmlFor="quick-search-input" className="sr-only">
                Search services, tax topics, or ERP guides
              </label>
              <input
                ref={inputRef}
                id="quick-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 37 services & 12 UAE guides (e.g. VAT201, Odoo, Corporate Tax, WPS)..."
                className="w-full bg-transparent text-sm text-[#071D3B] placeholder:text-[#7D8A9A] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search dialog"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E5E1D8] text-[#4C5B6E] transition-colors hover:border-[#071D3B] hover:text-[#071D3B]"
              >
                <HairlineClose className="h-4 w-4" />
              </button>
            </div>

            {/* Results Scroll Panel */}
            <div className="max-h-[65vh] overflow-y-auto px-5 py-4">
              {totalMatches === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-sm text-[#4C5B6E]">
                    No services or UAE insights matched “{query}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-3 cursor-pointer text-xs font-semibold text-[#9E7324] underline underline-offset-4"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {matchingServices.length > 0 && (
                    <div>
                      <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                        {normalized ? 'Matching Service Pages' : 'Popular UAE Service Pages'}
                      </p>
                      <ul className="mt-2 divide-y divide-[#F0ECE4]">
                        {matchingServices.map((svc) => (
                          <li key={svc.slug}>
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onNavigateService(svc.slug);
                              }}
                              className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg px-2.5 py-2.5 text-left transition-colors hover:bg-[#FAF8F4]"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[#071D3B] group-hover:text-[#9E7324]">
                                  {svc.title}
                                </p>
                                <p className="mt-0.5 truncate text-xs text-[#6D7B8D]">
                                  {svc.category} &middot; {svc.group}
                                </p>
                              </div>
                              <HairlineArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B88933]" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {matchingInsights.length > 0 && (
                    <div>
                      <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                        {normalized ? 'Matching UAE Insights' : 'Featured UAE Guides'}
                      </p>
                      <ul className="mt-2 divide-y divide-[#F0ECE4]">
                        {matchingInsights.map((article) => (
                          <li key={article.slug}>
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onNavigateInsight(article.slug);
                              }}
                              className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg px-2.5 py-2.5 text-left transition-colors hover:bg-[#FAF8F4]"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[#071D3B] group-hover:text-[#9E7324]">
                                  {article.title}
                                </p>
                                <p className="mt-0.5 truncate text-xs text-[#6D7B8D]">
                                  {article.category} &middot; Updated {article.lastUpdatedDate}
                                </p>
                              </div>
                              <HairlineArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B88933]" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quiet Footer Hint */}
            <div className="flex items-center justify-between border-t border-[#ECE8DF] bg-[#061830] px-5 py-3 text-[11px] text-[#B5C4D8]">
              <span>Dadwal &amp; Associate &middot; 37 Service Pages &amp; 12 UAE Guides</span>
              <span className="hidden sm:inline">Press Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
