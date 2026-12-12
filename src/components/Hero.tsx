import { type MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'motion/react';
import {
  HairlineArrowDiag,
  HairlineArrowRight,
  HairlinePhone,
  WhatsAppMark,
} from './BrandIcons';
import { CARD_PILLARS, FIRM_CONTACT, MEDIA_ASSETS } from '../data/dadwalData';
import { getServicePathBySlug } from '../utils/serviceRouting';

interface HeroProps {
  onSelectConsultation: (serviceTitle?: string) => void;
  onNavigateService: (slug: string) => void;
}

const QUICK_FOCUS_ITEMS = [
  { label: 'VAT201 Filing', slug: 'quarterly-vat201-return-filing' },
  { label: 'Corporate Tax', slug: 'corporate-tax-computation-filing' },
  { label: 'ERP & API Integration', slug: 'api-integration-erp-solutions' },
  { label: 'Audit Readiness', slug: 'external-audit-readiness-schedules' },
] as const;

export function Hero({
  onSelectConsultation,
  onNavigateService,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(720);
  const mouseY = useMotionValue(360);
  const ambientGlow = useMotionTemplate`radial-gradient(620px circle at ${mouseX}px ${mouseY}px, rgba(223, 186, 104, 0.14), transparent 72%)`;

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[840px] flex-col justify-between overflow-hidden bg-[#051328] text-white lg:min-h-[900px]"
    >
      {/* Full-bleed Dubai Executive Office with Slow Cinematic Settle & Cursor-Tracked Gold Veil */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.img
          src={MEDIA_ASSETS.heroOffice}
          alt=""
          initial={prefersReducedMotion ? false : { scale: 1.07, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 0.74 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#051328]/96 via-[#061830]/84 to-[#071D3B]/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051328] via-transparent to-[#051328]/58" />
        <motion.div className="absolute inset-0" style={{ background: ambientGlow }} />
      </div>

      {/* Main Choreographed Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-6 pt-30 pb-12 sm:pt-36 lg:px-8 lg:pt-40 lg:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Left Dominant Editorial Headline */}
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <motion.span
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="h-px w-10 origin-left bg-[#DFBA68]"
                aria-hidden="true"
              />
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#DFBA68]">
                {FIRM_CONTACT.location} &middot; {FIRM_CONTACT.experienceHeadline}
              </p>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-3xl font-display text-[clamp(2.25rem,3.9vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white [text-wrap:balance]"
            >
              Your Business Finances.{' '}
              <span className="font-semibold text-[#DFBA68]">
                Organised, Compliant &amp; Ready to Grow.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#D8E1EC] sm:text-lg"
            >
              With 15 years of experience, Dadwal &amp; Associate supports startups, SMEs, and
              established UAE businesses with accounting, bookkeeping, VAT, Corporate Tax, Fact ERP,
              Odoo, Zoho Books, and UAE e-invoicing readiness.
            </motion.p>

            {/* Primary & Secondary Interactive CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => onSelectConsultation()}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#DFBA68] px-7 py-3.5 text-sm font-semibold text-[#051328] shadow-[0_12px_34px_rgba(223,186,104,0.28)] transition-all hover:bg-[#C99D47] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#051328]"
              >
                <span>Book a Consultation</span>
                <HairlineArrowDiag className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/8 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#DFBA68]/70 hover:bg-white/15"
              >
                <span>Explore Our Services</span>
                <HairlineArrowRight className="h-4 w-4 text-[#DFBA68]" />
              </a>
            </motion.div>
          </div>

          {/* Right Border-Beam Direct Advisory Desk Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div className="gold-border-beam rounded-2xl bg-white/15 p-[1.5px] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
              <div className="rounded-[14.5px] bg-[#061830]/92 p-6 backdrop-blur-xl">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#DFBA68]">
                  Direct Advisory Desk
                </p>
                <p className="mt-2 font-display text-2xl leading-snug font-medium text-white">
                  {FIRM_CONTACT.directorQuote}
                </p>

                {/* Quick Direct Focus Links into Dedicated Service Pages */}
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/12 pt-4">
                  {QUICK_FOCUS_ITEMS.map((item) => (
                    <a
                      key={item.slug}
                      href={getServicePathBySlug(item.slug)}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateService(item.slug);
                      }}
                      className="cursor-pointer rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-[#D8E1EC] transition-colors hover:border-[#DFBA68]/70 hover:bg-[#DFBA68]/15 hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>

                <div className="mt-5 space-y-3 border-t border-white/12 pt-4 text-sm">
                  <a
                    href={FIRM_CONTACT.phoneHref}
                    className="flex items-center justify-between text-white transition-colors hover:text-[#DFBA68]"
                  >
                    <span className="inline-flex items-center gap-2 text-[#CBD5E1]">
                      <HairlinePhone className="h-4 w-4 text-[#DFBA68]" />
                      Direct Line
                    </span>
                    <span className="font-mono-tabular font-medium">
                      {FIRM_CONTACT.phoneDisplay}
                    </span>
                  </a>
                  <a
                    href={FIRM_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between text-white transition-colors hover:text-[#DFBA68]"
                  >
                    <span className="inline-flex items-center gap-2 text-[#CBD5E1]">
                      <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                      WhatsApp
                    </span>
                    <span className="underline decoration-[#DFBA68]/70 underline-offset-4">
                      Message Desk
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Floating Architectural Horizon Strip (Vigor-caliber frame, 100% authentic Dadwal pillars) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto mb-6 w-full max-w-[1380px] px-4 sm:px-6 lg:px-8"
      >
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#061830]/82 shadow-[0_20px_50px_rgba(0,0,0,0.38)] backdrop-blur-xl">
          <div className="grid grid-cols-1 divide-y divide-white/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {CARD_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="group px-6 py-5 transition-colors hover:bg-white/[0.04] sm:border-b sm:border-white/12 lg:border-b-0 lg:px-7"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#DFBA68] transition-transform duration-300 group-hover:scale-125"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-lg font-semibold text-white">{pillar.title}</h2>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#B5C4D8]">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
