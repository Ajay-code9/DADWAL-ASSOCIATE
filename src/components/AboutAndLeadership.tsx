import { motion, useReducedMotion } from 'motion/react';
import {
  BUSINESSES_WE_SUPPORT,
  ENGAGEMENT_NOTICE,
  FIRM_CONTACT,
  FIRM_VALUES,
  MEDIA_ASSETS,
  MISSION_POINTS,
  UAE_COMPLIANCE_DISCIPLINES,
  UAE_TAX_PILLARS,
  WHY_WORK_WITH_US,
} from '../data/dadwalData';

const UAE_TAX_BANNERS = [
  {
    src: '/assets/brand/image_6e05e81c.webp',
    alt: 'Federal Tax Authority UAE Corporate Tax Law and UAE flag over Dubai skyline',
    title: 'UAE Corporate Tax Compliance',
    detail:
      'Registration, taxable income schedules, Small Business Relief reviews, and timely annual filings aligned with UAE Corporate Tax Law.',
  },
  {
    src: '/assets/brand/image_a7e49d1b.webp',
    alt: 'Federal Tax Authority E-Invoicing in UAE and VAT Law covering 5 percent standard rate, 0 percent zero rate, and exempt supplies',
    title: 'E-Invoicing & UAE VAT Law',
    detail:
      'Comply, integrate, and digitise across 5% Standard Rate, 0% Zero Rate, and Exempt Supplies with smooth accredited ASP coordination.',
  },
] as const;

export function AboutAndLeadership() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-[#E5E1D8] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Asymmetric Split: Firm Narrative + Editorial Photography */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#B88933]" aria-hidden="true" />
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9E7324]">
                About The Firm &middot; 15 Years of Experience
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.5vw,3.15rem)] leading-[1.08] font-semibold text-[#071D3B]">
              A reliable financial partner for UAE businesses.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4C5B6E]">
              With 15 years of experience, Dadwal &amp; Associate provides accounting, bookkeeping,
              taxation, and financial compliance support to startups, SMEs, and established firms in
              Dubai and across the UAE — combining practical accounting discipline with Fact ERP,
              Odoo, Zoho Books, and digital e-invoicing workflows.
            </p>

            {/* Vision & Core Values */}
            <div className="mt-8 space-y-6 border-t border-[#E5E1D8] pt-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                  Our Vision
                </p>
                <p className="mt-2 font-display text-2xl leading-snug font-medium text-[#071D3B]">
                  To become a trusted financial and accounting partner for businesses across the UAE
                  through professional service, digital innovation, and long-term client
                  relationships.
                </p>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                  Our Core Values
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {FIRM_VALUES.map((value) => (
                    <li
                      key={value}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#2A3B52]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88933]"
                        aria-hidden="true"
                      />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="group rounded-2xl border border-[#E5E1D8] bg-[#F9F8F5] p-2.5 shadow-[0_16px_42px_rgba(7,29,59,0.06)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#071D3B]">
                <img
                  src={MEDIA_ASSETS.advisoryVisual}
                  alt="Dadwal & Associate Dubai advisory desk and digital finance practice"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051328]/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-4 left-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#DFBA68]">
                  Dubai, United Arab Emirates &middot; Digital Finance Practice
                </p>
              </div>
            </div>

            {/* Mission & Businesses Supported */}
            <div className="mt-8 grid gap-8 border-t border-[#E5E1D8] pt-7 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                  Our Mission
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {MISSION_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#2A3B52]">
                      <span
                        className="mt-2.5 h-px w-3 shrink-0 bg-[#B88933]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                  Businesses We Support
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {BUSINESSES_WE_SUPPORT.map((client) => (
                    <li key={client} className="flex items-start gap-2.5 text-sm text-[#2A3B52]">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#B88933]"
                        aria-hidden="true"
                      />
                      <span>{client}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* UAE Corporate Tax, VAT & E-Invoicing Regulatory Profile Showcase */}
        <div className="mt-16 border-t border-[#E5E1D8] pt-14">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#B88933]" aria-hidden="true" />
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9E7324]">
                  UAE Tax &amp; Regulatory Framework
                </p>
              </div>
              <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.55rem)] leading-[1.1] font-semibold text-[#071D3B]">
                Understand. Implement.{' '}
                <span className="text-[#9E7324]">Comply.</span>
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-[#4C5B6E] lg:col-span-5">
              Together for a tax-compliant UAE — we align your everyday invoicing, VAT rates, and
              Corporate Tax records with Federal Tax Authority requirements so your business stays
              protected year-round.
            </p>
          </div>

          {/* Client Visual Banners — Exact 2:1 Framing, Zero Cropping */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {UAE_TAX_BANNERS.map((banner, idx) => (
              <motion.figure
                key={banner.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-xl border border-[#DFDBD2] bg-white shadow-[0_14px_34px_rgba(7,29,59,0.06)]"
              >
                <div className="aspect-[2/1] w-full overflow-hidden bg-[#F9F8F5]">
                  <img
                    src={banner.src}
                    alt={banner.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="border-t border-[#E8E4DC] bg-[#F9F8F5] px-5 py-4 sm:px-6">
                  <p className="text-base font-semibold text-[#071D3B]">{banner.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4C5B6E] sm:text-[13px]">
                    {banner.detail}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {/* Five-Point UAE Compliance Discipline Band (Content from Reference 3) */}
          <div className="mt-6 rounded-xl bg-[#071D3B] p-6 text-white sm:p-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-white/12">
              {UAE_COMPLIANCE_DISCIPLINES.map((item, idx) => (
                <div
                  key={item.title}
                  className={idx === 0 ? 'lg:pr-6' : idx === 4 ? 'lg:pl-6' : 'lg:px-6'}
                >
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B8C7D9]">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/12 pt-5 sm:flex-row sm:items-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                Together for a Tax Compliant UAE
              </p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-wide text-white sm:text-sm">
                {UAE_TAX_PILLARS.map((pillar, idx) => (
                  <span key={pillar} className="inline-flex items-center gap-3">
                    <span>{pillar}</span>
                    {idx < UAE_TAX_PILLARS.length - 1 && (
                      <span className="text-[#DFBA68]" aria-hidden="true">
                        &middot;
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us — 6-Pillar Architectural Hairline Grid (3x2) */}
        <div className="mt-16 border-t border-[#E5E1D8] pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9E7324]">
                Why Choose Dadwal &amp; Associate
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#071D3B] sm:text-3xl">
                Experience, accuracy, and commitment you can rely on.
              </h3>
            </div>
            <p className="text-xs font-medium text-[#6D7B8D]">
              15 Years Serving UAE Startups, SMEs &amp; Established Groups
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#E5E1D8] bg-[#E5E1D8] sm:grid-cols-2 lg:grid-cols-3">
            {WHY_WORK_WITH_US.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white p-7 transition-colors duration-200 hover:bg-[#F9F8F5]"
              >
                <h4 className="font-display text-xl font-semibold text-[#071D3B]">{item.title}</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4C5B6E]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Authentic Leadership Statement + Transparent Engagement Notice */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid gap-8 rounded-2xl border border-[#E5E1D8] bg-[#F9F8F5] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-6 lg:border-r lg:border-[#E5E1D8] lg:pr-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9E7324]">
              Leadership
            </p>
            <blockquote className="mt-4 font-display text-3xl leading-snug font-medium italic text-[#071D3B]">
              “{FIRM_CONTACT.directorQuote}”
            </blockquote>
            <div className="mt-5 flex items-center gap-4">
              <img
                src={FIRM_CONTACT.directorPhoto}
                alt={FIRM_CONTACT.directorName}
                className="h-14 w-14 shrink-0 rounded-full border-2 border-[#C4A052]/70 object-cover object-top shadow-sm"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-[#071D3B]">{FIRM_CONTACT.directorName}</p>
                  <span className="text-sm text-[#6D7B8D]">&middot; {FIRM_CONTACT.directorTitle}</span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5B6B82]">
                  {FIRM_CONTACT.directorHeadline}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-2">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#071D3B]">
              Engagement &amp; Regulatory Transparency
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#4C5B6E]">{ENGAGEMENT_NOTICE}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
