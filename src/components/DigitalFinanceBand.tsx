import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HairlineArrowDiag, HairlineArrowRight } from './BrandIcons';
import { DIGITAL_FINANCE_STAGES, SOFTWARE_EXPERTISE } from '../data/dadwalData';

interface DigitalFinanceBandProps {
  onSelectConsultation: (serviceTitle: string) => void;
}

export function DigitalFinanceBand({ onSelectConsultation }: DigitalFinanceBandProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const currentStage = DIGITAL_FINANCE_STAGES[activeIndex];

  return (
    <section
      id="digital-finance"
      className="relative overflow-x-clip border-b border-[#E5E1D8] bg-[#F9F8F5] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Crisp Editorial Header */}
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#B88933]" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9E7324]">
                API Integration &amp; ERP Solutions &middot; UAE E-Invoicing
              </p>
            </div>
            <h2 className="mt-2.5 max-w-2xl font-display text-[clamp(2rem,3.2vw,2.85rem)] leading-[1.08] font-semibold text-[#071D3B] [text-wrap:balance]">
              From ERP setup to{' '}
              <span className="font-semibold text-[#9E7324]">accredited ASP</span> without billing
              friction.
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:text-right"
          >
            <p className="text-sm leading-relaxed text-[#4C5B6E]">
              Clean ERP setup, automated APIs, and FTA-ready UAE e-invoicing in four clear steps.
            </p>
          </motion.div>
        </div>

        {/* Streamlined Asymmetric Interactive Stage Architecture */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Rail: 4 Scannable Stage Titles Only (Zero Paragraph Clutter) */}
          <div
            className="flex flex-col divide-y divide-[#DFDBD2] border-y border-[#DFDBD2] lg:col-span-4"
            role="tablist"
            aria-label="API Integration, ERP Solutions, and UAE E-Invoicing stages"
          >
            {DIGITAL_FINANCE_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  id={`stage-tab-${stage.id}`}
                  aria-selected={isSelected}
                  aria-controls={`stage-panel-${stage.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex flex-1 cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88933] focus-visible:ring-inset ${
                    isSelected ? 'text-white' : 'text-[#071D3B] hover:bg-white/80'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="digital-finance-active-row"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="absolute inset-0 bg-[#071D3B]"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative z-10 min-w-0">
                    <p
                      className={`text-[10.5px] font-medium uppercase tracking-[0.18em] transition-colors ${
                        isSelected ? 'text-[#DFBA68]' : 'text-[#9E7324]'
                      }`}
                    >
                      {stage.kicker}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug">
                      {stage.title}
                    </h3>
                  </div>

                  <HairlineArrowRight
                    className={`relative z-10 h-4 w-4 shrink-0 transition-all duration-200 ${
                      isSelected
                        ? 'translate-x-0 text-[#DFBA68] opacity-100'
                        : '-translate-x-1 text-[#9E7324] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Panel: Focused, Airy Editorial Scope Card */}
          <div className="lg:col-span-8">
            <div
              role="tabpanel"
              id={`stage-panel-${currentStage.id}`}
              aria-labelledby={`stage-tab-${currentStage.id}`}
              className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#DFDBD2] bg-white shadow-[0_18px_42px_rgba(7,29,59,0.06)]"
            >
              {/* Main Content Area */}
              <div className="flex-1 px-7 py-7 sm:px-9 sm:py-8">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentStage.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
                      {currentStage.kicker}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#071D3B] sm:text-[1.75rem]">
                      {currentStage.title}
                    </h3>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#4C5B6E]">
                      {currentStage.summary}
                    </p>

                    {/* 3 Clean Scannable Deliverables */}
                    <dl className="mt-7 grid gap-6 border-t border-[#EAE6DD] pt-6 sm:grid-cols-3">
                      {currentStage.highlights.map((item) => (
                        <div key={item.label}>
                          <dt className="flex items-center gap-2 text-sm font-semibold text-[#071D3B]">
                            <span
                              className="h-px w-3.5 shrink-0 bg-[#B88933]"
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                          </dt>
                          <dd className="mt-1.5 text-[13px] leading-relaxed text-[#4C5B6E]">
                            {item.detail}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean Royal Navy Outcome & Single Primary CTA Bar */}
              <div className="flex flex-col justify-between gap-4 bg-[#071D3B] px-7 py-5 text-white sm:flex-row sm:items-center sm:px-9">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#DFBA68]">
                    Result
                  </p>
                  <p className="mt-0.5 font-display text-[15px] font-medium leading-snug text-white sm:text-base">
                    {currentStage.outcome}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectConsultation('API Integration & ERP Solutions')}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#C99D47] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#071D3B] transition-colors duration-200 hover:bg-[#DFBA68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#071D3B]"
                >
                  Request Readiness Review
                  <HairlineArrowDiag className="h-4 w-4 text-[#071D3B]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clean One-Line Software Expertise Strip */}
        <div className="mt-8 flex flex-col gap-2.5 border-t border-[#DFDBD2] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7324]">
            Software Expertise
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-[#071D3B]">
            {SOFTWARE_EXPERTISE.map((software, index) => (
              <span key={software} className="inline-flex items-center gap-3">
                <span>{software}</span>
                {index < SOFTWARE_EXPERTISE.length - 1 && (
                  <span className="text-[#C99D47]" aria-hidden="true">
                    &middot;
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
