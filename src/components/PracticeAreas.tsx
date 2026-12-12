import { type MouseEvent, useMemo, useState } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from 'motion/react';
import {
  HairlineArrowDiag,
  HairlineArrowRight,
  HairlineClose,
  HairlineSearch,
} from './BrandIcons';
import { CARD_CAPABILITIES_INDEX, PRACTICE_AREAS, type PracticeArea } from '../data/dadwalData';
import { filterPracticeAreas } from '../utils/businessLogic';
import { getServicePathBySlug } from '../utils/serviceRouting';

interface PracticeAreasProps {
  onSelectConsultation: (serviceTitle: string) => void;
  onNavigateService: (slug: string) => void;
}

function PracticeSpotlightCard({
  area,
  idx,
  isSearching,
  onInspect,
  onNavigateService,
  onDiscuss,
}: {
  area: PracticeArea;
  idx: number;
  isSearching: boolean;
  onInspect: (area: PracticeArea) => void;
  onNavigateService: (slug: string) => void;
  onDiscuss: (title: string) => void;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardGlow = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(201, 157, 71, 0.14), transparent 72%)`;

  const colSpanClass = isSearching
    ? 'lg:col-span-6'
    : idx === 0
      ? 'lg:col-span-7'
      : idx === 1
        ? 'lg:col-span-5'
        : 'lg:col-span-6';

  const imageHeightClass = !isSearching && idx < 2 ? 'h-60 sm:h-68' : 'h-52 sm:h-56';

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/14 bg-white text-[#071D3B] shadow-[0_24px_58px_rgba(0,0,0,0.32)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#DFBA68]/75 ${colSpanClass}`}
    >
      {/* Subtle Cursor-Tracked Antique Gold Card Glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: cardGlow }}
        aria-hidden="true"
      />

      {/* Art-Directed Sculptural Visual Header */}
      <div className={`relative overflow-hidden bg-[#0B2242] ${imageHeightClass}`}>
        <img
          src={area.image}
          alt={area.imageAlt}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051328]/80 via-[#051328]/18 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute right-5 bottom-4 left-6 flex items-end justify-between gap-4">
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#DFBA68]">
            {area.cardTags}
          </span>
        </div>
      </div>

      {/* Editorial Card Body */}
      <div className="relative z-20 flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl leading-tight font-semibold text-[#071D3B] sm:text-[1.7rem]">
                <a
                  href={getServicePathBySlug(area.serviceSlug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateService(area.serviceSlug);
                  }}
                  className="transition-colors hover:text-[#9E7324]"
                >
                  {area.title}
                </a>
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#9E7324]">{area.tagline}</p>
            </div>
            <a
              href={getServicePathBySlug(area.serviceSlug)}
              onClick={(e) => {
                e.preventDefault();
                onNavigateService(area.serviceSlug);
              }}
              aria-label={`Open full service page for ${area.title}`}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5E1D8] text-[#071D3B] transition-all duration-200 group-hover:border-[#071D3B] group-hover:bg-[#071D3B] group-hover:text-[#DFBA68]"
            >
              <HairlineArrowDiag className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-[#4C5B6E]">{area.summary}</p>

          {/* Crisp Editorial Deliverables with Antique-Gold Hairline Dashes */}
          <ul className="mt-5 grid gap-2 border-t border-[#ECE8DF] pt-4 sm:grid-cols-2">
            {area.deliverables.slice(0, 4).map((deliv) => (
              <li
                key={deliv}
                className="flex items-start gap-2.5 text-xs leading-snug text-[#2A3B52]"
              >
                <span
                  className="mt-[7px] h-px w-2.5 shrink-0 bg-[#C99D47]"
                  aria-hidden="true"
                />
                <span>{deliv}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE8DF] pt-4">
          <a
            href={getServicePathBySlug(area.serviceSlug)}
            onClick={(e) => {
              e.preventDefault();
              onNavigateService(area.serviceSlug);
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#071D3B] transition-colors hover:text-[#9E7324]"
          >
            Explore Service
            <HairlineArrowRight className="h-3.5 w-3.5 text-[#B88933]" />
          </a>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onInspect(area)}
              className="cursor-pointer text-xs font-medium text-[#4C5B6E] transition-colors hover:text-[#071D3B]"
            >
              Quick scope ({area.deliverables.length})
            </button>
            <button
              type="button"
              onClick={() => onDiscuss(area.title)}
              className="cursor-pointer text-xs font-medium text-[#071D3B] underline decoration-[#C99D47] underline-offset-4 transition-colors hover:text-[#9E7324]"
            >
              Discuss
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function PracticeAreas({ onSelectConsultation, onNavigateService }: PracticeAreasProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [inspectedArea, setInspectedArea] = useState<PracticeArea | null>(null);

  const visiblePractices = useMemo(
    () => filterPracticeAreas(searchTerm, PRACTICE_AREAS),
    [searchTerm]
  );

  return (
    <section
      id="services"
      className="bg-navy-atelier relative overflow-hidden border-b border-[#16345E] pt-24 pb-0 text-white lg:pt-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Dramatic Dark Canvas Editorial Header + All Services Directory Trigger */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/12 pb-12 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#DFBA68]" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#DFBA68]">
                Our Services &middot; What We Do
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.6rem)] leading-[1.04] font-semibold text-white">
              Practical financial clarity.
              <br />
              <span className="font-semibold text-[#DFBA68]">Zero year-end stress.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              Let our Dubai team take the day-to-day weight of bookkeeping, UAE tax filings,
              payroll, and digital invoicing off your shoulders — with written timelines and clear
              monthly updates.
            </p>
          </motion.div>

          <div className="w-full sm:w-72 lg:w-80">
            <label htmlFor="practice-search" className="sr-only">
              Filter services or deliverables
            </label>
            <div className="relative flex items-center rounded-lg border border-white/20 bg-white/[0.06] px-4 backdrop-blur-sm focus-within:border-[#DFBA68]">
              <HairlineSearch className="h-4 w-4 text-[#DFBA68]" />
              <input
                id="practice-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter VAT, Fact ERP, Zoho, Odoo..."
                className="w-full bg-transparent py-2.5 pl-3 text-sm text-white placeholder:text-[#9FB2CA] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Asymmetric Creative Bento Showcase */}
        {visiblePractices.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-white/15 bg-white/[0.04] p-10 text-center">
            <p className="text-base text-[#CBD5E1]">
              No practice area matched “{searchTerm}”.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="cursor-pointer rounded-lg border border-[#DFBA68] px-5 py-2.5 text-sm font-medium text-[#DFBA68] hover:bg-[#DFBA68] hover:text-[#051328]"
              >
                Show all six practice areas
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {visiblePractices.map((area, idx) => (
              <PracticeSpotlightCard
                key={area.id}
                area={area}
                idx={idx}
                isSearching={searchTerm.trim().length > 0}
                onInspect={setInspectedArea}
                onNavigateService={onNavigateService}
                onDiscuss={onSelectConsultation}
              />
            ))}
          </div>
        )}

      </div>

      {/* Luxury Architectural Full-Bleed Capability Marquee */}
      <div className="mt-16 border-y border-white/12 bg-[#041022]/70 py-7 sm:py-8">
        <div className="mx-auto mb-4 flex max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#DFBA68]" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFBA68]">
              Full Capability Mandate
            </span>
          </div>
          <span className="hidden text-[11px] font-medium tracking-wide text-[#9FB2CA] sm:inline">
            Select any capability to enquire directly
          </span>
        </div>

        <div
          className="marquee-edge-mask relative overflow-hidden"
          aria-label="Full capability mandate ticker"
        >
          <div className="animate-marquee items-center">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center"
              >
                {CARD_CAPABILITIES_INDEX.map((label, idx) => (
                  <div key={`${dupIndex}-${label}`} className="flex shrink-0 items-center">
                    <button
                      type="button"
                      tabIndex={dupIndex === 1 ? -1 : 0}
                      onClick={() => onSelectConsultation(label)}
                      className={`cursor-pointer px-6 py-1.5 font-display text-xl font-semibold tracking-tight whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA68] sm:px-8 sm:text-2xl lg:text-[1.7rem] ${
                        idx % 2 === 0
                          ? 'text-white hover:text-[#DFBA68]'
                          : 'text-[#CBD5E1]/85 hover:text-[#DFBA68]'
                      }`}
                    >
                      {label}
                    </button>
                    <span
                      className="inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-[#DFBA68]"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animated Slide-Over Scope Drawer */}
      <AnimatePresence>
        {inspectedArea && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#051328]/75 backdrop-blur-sm"
            onClick={() => setInspectedArea(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${inspectedArea.title} full scope`}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#F9F8F5] text-[#071D3B] shadow-2xl"
            >
              <div className="relative h-56 shrink-0 overflow-hidden bg-[#071D3B]">
                <img
                  src={inspectedArea.image}
                  alt={inspectedArea.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051328]/95 via-[#051328]/60 to-[#051328]/30" />
                <button
                  type="button"
                  onClick={() => setInspectedArea(null)}
                  aria-label="Close service scope drawer"
                  className="absolute top-5 right-5 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#051328]/65 text-white backdrop-blur-sm hover:border-[#DFBA68] hover:text-[#DFBA68]"
                >
                  <HairlineClose className="h-4 w-4" />
                </button>
                <div className="absolute right-6 bottom-6 left-6">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#DFBA68]">
                    {inspectedArea.cadence}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-semibold text-white">
                    {inspectedArea.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <p className="text-base leading-relaxed text-[#2A3B52]">
                    {inspectedArea.summary}
                  </p>

                  <div className="mt-7 border-t border-[#E5E1D8] pt-6">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                      Complete Deliverables Checklist
                    </p>
                    <ul className="mt-4 space-y-3">
                      {inspectedArea.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[#071D3B]">
                          <span
                            className="mt-2 h-px w-3 shrink-0 bg-[#B88933]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 rounded-xl border border-[#E5E1D8] bg-white p-5">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#9E7324]">
                      Client Outcome
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4C5B6E]">
                      {inspectedArea.outcomeNote}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E5E1D8] pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const title = inspectedArea.title;
                      setInspectedArea(null);
                      onSelectConsultation(title);
                    }}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#071D3B] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#0D2952]"
                  >
                    Discuss {inspectedArea.title}
                    <HairlineArrowRight className="h-4 w-4 text-[#DFBA68]" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
