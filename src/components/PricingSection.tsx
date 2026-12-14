import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HairlineArrowRight } from './BrandIcons';
import {
  COMMERCIAL_TERMS,
  PRICE_CATEGORIES,
  PRICING_HEADER,
  UAE_COMMERCIAL_PRICE_LIST,
  WEBSITE_PRICING_SUMMARY,
  type PriceCategoryId,
  type PriceListRow,
} from '../data/pricingData';

interface PricingSectionProps {
  onSelectConsultation: (serviceTitle: string) => void;
}

function formatFeeCell(row: PriceListRow): string {
  const formatted = row.feeAed.toLocaleString('en-AE');
  if (row.billingBasis === 'From') {
    return `From AED ${formatted}`;
  }
  return `AED ${formatted}`;
}

export function PricingSection({ onSelectConsultation }: PricingSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<PriceCategoryId | 'all'>('monthly-accounting');
  const [showTerms, setShowTerms] = useState(false);

  const accountingSummary = WEBSITE_PRICING_SUMMARY.filter((i) => i.section === 'Accounting');
  const einvoicingSummary = WEBSITE_PRICING_SUMMARY.filter((i) => i.section === 'E-Invoicing');
  const taxSummary = WEBSITE_PRICING_SUMMARY.filter((i) => i.section === 'Tax');

  const filteredRows =
    activeCategory === 'all'
      ? UAE_COMMERCIAL_PRICE_LIST
      : UAE_COMMERCIAL_PRICE_LIST.filter((r) => r.categoryId === activeCategory);

  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-t border-[#E5E2DC] bg-[#F7F5F0] py-20 text-[#071D3B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#071D3B]/12 pb-8 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A7830]">
              UAE Commercial Price List
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#071D3B] sm:text-4xl">
              Transparent Launch Pricing in AED
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#42526B] sm:text-base">
              {PRICING_HEADER.subtitle}. Final fees are confirmed in writing after reviewing your
              transaction volume, software, and service scope.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-[#071D3B]/15 bg-white px-4 py-2 text-xs font-medium text-[#071D3B]">
              Minimum launch pricing · AED · Excl. 5% UAE VAT
            </span>
          </div>
        </motion.div>

        {/* Website Pricing Summary: Monthly Accounting 3-Tier Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {accountingSummary.map((item, idx) => {
            const isFeatured = item.offering === 'Standard Accounting';
            return (
              <motion.div
                key={item.offering}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-300 ${
                  isFeatured
                    ? 'border-[#C4A052] bg-[#071D3B] text-white shadow-[0_24px_54px_rgba(7,29,59,0.22)]'
                    : 'border-[#071D3B]/12 bg-white text-[#071D3B] shadow-[0_14px_34px_rgba(7,29,59,0.06)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${
                        isFeatured ? 'text-[#DFBA68]' : 'text-[#9A7830]'
                      }`}
                    >
                      {item.section}
                    </span>
                    {isFeatured && (
                      <span className="rounded-full bg-[#DFBA68]/18 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#DFBA68]">
                        Popular
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-3 text-2xl font-semibold">{item.offering}</h3>
                  <p
                    className={`mt-2 text-2xl font-bold tracking-tight ${
                      isFeatured ? 'text-[#DFBA68]' : 'text-[#071D3B]'
                    }`}
                  >
                    {item.displayWording}
                  </p>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isFeatured ? 'text-white/80' : 'text-[#42526B]'
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectConsultation(`${item.offering} (${item.displayWording})`)}
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    isFeatured
                      ? 'bg-[#DFBA68] text-[#071D3B] hover:bg-[#ebd08b]'
                      : 'border border-[#071D3B]/20 bg-[#F7F5F0] text-[#071D3B] hover:border-[#071D3B] hover:bg-[#071D3B] hover:text-white'
                  }`}
                >
                  Request Quotation
                  <HairlineArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* E-Invoicing & Tax Summary Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 grid gap-6 lg:grid-cols-2"
        >
          {/* E-Invoicing Summary */}
          <div className="rounded-2xl border border-[#071D3B]/12 bg-white p-6 shadow-[0_10px_28px_rgba(7,29,59,0.04)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7830]">
              E-Invoicing Summary
            </p>
            <div className="mt-4 divide-y divide-[#071D3B]/10">
              {einvoicingSummary.map((item) => (
                <div
                  key={item.offering}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#071D3B]">{item.offering}</p>
                    <p className="text-xs text-[#5B6B82]">{item.detail}</p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-lg bg-[#071D3B]/5 px-3 py-1.5 text-sm font-semibold text-[#071D3B]">
                    {item.displayWording}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tax Summary */}
          <div className="rounded-2xl border border-[#071D3B]/12 bg-white p-6 shadow-[0_10px_28px_rgba(7,29,59,0.04)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7830]">
              Tax Summary
            </p>
            <div className="mt-4 divide-y divide-[#071D3B]/10">
              {taxSummary.map((item) => (
                <div
                  key={item.offering}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#071D3B]">{item.offering}</p>
                    <p className="text-xs text-[#5B6B82]">{item.detail}</p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-lg bg-[#071D3B]/5 px-3 py-1.5 text-sm font-semibold text-[#071D3B]">
                    {item.displayWording}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Full Commercial Price List Schedule */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 rounded-2xl border border-[#071D3B]/12 bg-white p-5 shadow-[0_16px_40px_rgba(7,29,59,0.06)] sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#071D3B]/10 pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#071D3B]">
                Complete Commercial Price List
              </h3>
              <p className="mt-1 text-xs text-[#5B6B82]">
                Select a service category to inspect billing basis, professional fees (AED), and
                scope.
              </p>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Price list categories">
            {PRICE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#071D3B] text-[#DFBA68]'
                      : 'border border-[#071D3B]/15 bg-[#F7F5F0] text-[#071D3B] hover:border-[#071D3B]/40'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === 'all'
                  ? 'bg-[#071D3B] text-[#DFBA68]'
                  : 'border border-[#071D3B]/15 bg-[#F7F5F0] text-[#071D3B] hover:border-[#071D3B]/40'
              }`}
            >
              All Services ({UAE_COMMERCIAL_PRICE_LIST.length})
            </button>
          </div>

          {/* Price Table */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#071D3B]/15 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B6B82]">
                  <th className="py-3 pr-4">Service / Package</th>
                  <th className="px-4 py-3">Billing Basis</th>
                  <th className="px-4 py-3">Professional Fee</th>
                  <th className="px-4 py-3">Website Description / Scope</th>
                  <th className="py-3 pl-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#071D3B]/10">
                {filteredRows.map((row) => (
                  <tr
                    key={`${row.categoryId}-${row.service}`}
                    className="transition-colors hover:bg-[#F7F5F0]/70"
                  >
                    <td className="py-4 pr-4 align-top">
                      <p className="font-semibold text-[#071D3B]">{row.service}</p>
                      {activeCategory === 'all' && (
                        <p className="mt-0.5 text-[11px] text-[#9A7830]">{row.category}</p>
                      )}
                    </td>
                    <td className="px-4 py-4 align-top text-xs font-medium text-[#42526B]">
                      {row.billingBasis}
                    </td>
                    <td className="px-4 py-4 align-top font-semibold whitespace-nowrap text-[#071D3B]">
                      {formatFeeCell(row)}
                    </td>
                    <td className="px-4 py-4 align-top text-xs leading-relaxed text-[#42526B]">
                      <p>{row.description}</p>
                      {row.notes && (
                        <p className="mt-1 text-[11px] font-medium text-[#9A7830]">{row.notes}</p>
                      )}
                    </td>
                    <td className="py-4 pl-4 text-right align-top">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectConsultation(`${row.service} (${formatFeeCell(row)})`)
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-[#071D3B]/20 px-3 py-1.5 text-[11px] font-semibold text-[#071D3B] transition hover:bg-[#071D3B] hover:text-white"
                      >
                        Enquire
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Commercial Terms & Conditions Toggle */}
          <div className="mt-8 border-t border-[#071D3B]/10 pt-5">
            <button
              type="button"
              aria-expanded={showTerms}
              onClick={() => setShowTerms((prev) => !prev)}
              className="flex w-full items-center justify-between text-left"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7830]">
                  Commercial Terms &amp; Conditions
                </span>
                <p className="mt-0.5 text-xs text-[#5B6B82]">
                  Currency, 5% UAE VAT, transaction limits, third-party ASP/government charges &amp;
                  engagement scope
                </p>
              </div>
              <span className="rounded-lg border border-[#071D3B]/15 px-3 py-1.5 text-xs font-semibold text-[#071D3B]">
                {showTerms ? 'Hide Terms' : 'View Terms'}
              </span>
            </button>

            {showTerms && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {COMMERCIAL_TERMS.map((term) => (
                  <div
                    key={term.title}
                    className="rounded-xl border border-[#071D3B]/10 bg-[#F7F5F0] p-4"
                  >
                    <p className="text-xs font-semibold text-[#071D3B]">{term.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#42526B]">{term.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
