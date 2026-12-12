import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HairlineArrowDiag, HairlineArrowRight } from './BrandIcons';
import { INDUSTRY_SECTORS, WORK_PROCESS_STEPS } from '../data/dadwalData';

interface ProcessAndIndustriesProps {
  onSelectConsultation: (serviceTitle: string) => void;
}

export function ProcessAndIndustries({ onSelectConsultation }: ProcessAndIndustriesProps) {
  const [selectedSectorIndex, setSelectedSectorIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeSector = INDUSTRY_SECTORS[selectedSectorIndex];

  return (
    <section id="process" className="border-b border-[#E5E1D8] bg-white">
      {/* Part A: Kinetic Editorial 5-Stage Horizontal Timeline */}
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-30">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#B88933]" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#9E7324]">
                How We Work
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.06] font-semibold text-[#071D3B]">
              A structured approach to{' '}
              <span className="font-semibold text-[#9E7324]">managing your finances.</span>
            </h2>
          </motion.div>

          <p className="max-w-md text-sm leading-relaxed text-[#4C5B6E] sm:text-base">
            Six organised stages from initial discussion to ongoing compliance — with fixed scope
            in writing and your formal review before any filing goes out.
          </p>
        </div>

        {/* 6-Stage Architectural Process Grid (3x2 on Desktop) */}
        <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WORK_PROCESS_STEPS.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5E1D8] bg-[#F9F8F5] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C99D47] hover:bg-white hover:shadow-[0_18px_40px_rgba(7,29,59,0.08)]"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88933]"
                    aria-hidden="true"
                  />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7324]">
                    {item.subtitle}
                  </p>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#071D3B]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4C5B6E]">
                  {item.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Authentic Switching / Catch-Up Callout Banner */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col justify-between gap-6 rounded-2xl border border-[#E5E1D8] bg-[#F9F8F5] p-7 sm:p-9 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
              Switching or Catching Up?
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#071D3B] sm:text-3xl">
              Already working with another accountant — or behind on your books?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4C5B6E]">
              Many Dubai businesses move to us mid-year or with messy spreadsheets. Once you approve
              the scope, we run the handover checklist, reconcile opening balances, and get your
              ledger current without interrupting daily billing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectConsultation('Opening Balance Review & Handover')}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#071D3B] px-6 py-3.5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#0D2952]"
          >
            Discuss a Clean Handover
            <HairlineArrowDiag className="h-4 w-4 text-[#DFBA68]" />
          </button>
        </motion.div>
      </div>

      {/* Kinetic Horizontal Sector Marquee Ribbon */}
      <div
        className="overflow-hidden border-y border-[#16345E] bg-[#071D3B] py-4 text-white"
        aria-hidden="true"
      >
        <div className="animate-marquee flex items-center gap-10">
          {[...INDUSTRY_SECTORS, ...INDUSTRY_SECTORS].map((sec, idx) => (
            <div key={`${sec.name}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-display text-xl font-medium tracking-wide text-white/92">
                {sec.name}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#DFBA68]/80" />
            </div>
          ))}
        </div>
      </div>

      {/* Part B: Interactive 7-Sector Industry Experience with Border-Beam Spotlight & Spring Layout Rail */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Heading + Rotating Gold Border-Beam Sector Focus Card */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#B88933]" aria-hidden="true" />
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9E7324]">
                  Diversified Industry Experience
                </p>
              </div>
              <h2 className="mt-4 font-display text-[clamp(2rem,3.3vw,3rem)] leading-[1.08] font-semibold text-[#071D3B]">
                Hands-on experience across seven UAE sectors.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4C5B6E] sm:text-base">
                Every industry has its own accounting pressures — from maritime disbursements and
                customs VAT to high-volume FMCG billing and WPS payroll. Select your sector to see
                how we support it.
              </p>

              {/* Border-Beam Active Sector Spotlight */}
              <div className="gold-border-beam mt-8 rounded-2xl bg-[#16345E]/85 p-[1.5px] shadow-[0_22px_54px_rgba(7,29,59,0.18)]">
                <div className="rounded-[14.5px] bg-[#061830] p-7 text-white">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeSector.name}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p className="border-b border-white/15 pb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFBA68]">
                        {activeSector.focus}
                      </p>
                      <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                        {activeSector.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                        {activeSector.description}
                      </p>
                      <div className="mt-5 border-t border-white/15 pt-4">
                        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#DFBA68]">
                          Key Finance &amp; Compliance Focus
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-white/95">
                          {activeSector.accountingNeeds}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectConsultation(`Sector Support — ${activeSector.name}`)
                        }
                        className="mt-6 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#DFBA68] underline decoration-[#DFBA68]/60 underline-offset-4 transition-colors hover:text-white"
                      >
                        Discuss {activeSector.name.split('(')[0].trim()} accounting
                        <HairlineArrowRight className="h-4 w-4" />
                      </button>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Right Interactive Sector List with Spring Sliding Backdrop */}
            <div className="lg:col-span-7">
              <div
                className="divide-y divide-[#E5E1D8] overflow-hidden rounded-2xl border border-[#E5E1D8] bg-white shadow-[0_12px_36px_rgba(7,29,59,0.04)]"
                role="tablist"
                aria-label="Industries served by Dadwal & Associate"
              >
                {INDUSTRY_SECTORS.map((sector, idx) => {
                  const isActive = idx === selectedSectorIndex;
                  return (
                    <button
                      key={sector.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedSectorIndex(idx)}
                      className={`group relative flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B88933] ${
                        isActive ? 'text-white' : 'bg-white text-[#071D3B] hover:bg-[#F9F8F5]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-sector-row-bg"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 bg-[#061830]"
                          aria-hidden="true"
                        />
                      )}

                      <div className="relative z-10 flex items-center gap-4">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rotate-45 transition-colors ${
                            isActive ? 'bg-[#DFBA68]' : 'bg-[#D4CFC3] group-hover:bg-[#B88933]'
                          }`}
                          aria-hidden="true"
                        />
                        <div>
                          <span className="block font-display text-xl font-semibold sm:text-2xl">
                            {sector.name}
                          </span>
                          <span
                            className={`mt-0.5 block text-xs ${
                              isActive ? 'text-[#CBD5E1]' : 'text-[#6D7B8D]'
                            }`}
                          >
                            {sector.focus}
                          </span>
                        </div>
                      </div>
                      <HairlineArrowRight
                        className={`relative z-10 h-4 w-4 shrink-0 transition-transform ${
                          isActive
                            ? 'translate-x-0.5 text-[#DFBA68]'
                            : 'text-[#9CA7B5] group-hover:translate-x-0.5 group-hover:text-[#071D3B]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
