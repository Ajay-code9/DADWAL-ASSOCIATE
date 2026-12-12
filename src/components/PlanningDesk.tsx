import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HairlineArrowLeft, HairlineArrowRight, HairlineReset } from './BrandIcons';
import {
  COMPLIANCE_QUESTIONS,
  calculateScopeGuide,
  computeFilingDeadlines,
  evaluateComplianceCheck,
  type ComplianceAnswer,
  type EngagementCadence,
  type TransactionVolumeBand,
} from '../utils/businessLogic';

interface PlanningDeskProps {
  onSelectConsultation: (serviceTitle: string) => void;
}

type DeskTab = 'compliance' | 'calendar' | 'scope';

const DESK_TABS: Array<{ id: DeskTab; label: string }> = [
  { id: 'compliance', label: 'Two-Minute Readiness Check' },
  { id: 'calendar', label: 'UAE Filing Calendar' },
  { id: 'scope', label: 'Scope & Engagement Guide' },
];

export function PlanningDesk({ onSelectConsultation }: PlanningDeskProps) {
  const [activeTab, setActiveTab] = useState<DeskTab>('compliance');

  // Tab 1: Step-by-Step Interactive Card Wizard (Vigor-inspired creative UX)
  const [stepIndex, setStepIndex] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [answers, setAnswers] = useState<Record<string, ComplianceAnswer>>({});

  const complianceReport = useMemo(() => evaluateComplianceCheck(answers), [answers]);
  const currentQuestion = COMPLIANCE_QUESTIONS[stepIndex];

  const handleWizardAnswer = (choice: ComplianceAnswer) => {
    const nextAnswers = { ...answers, [currentQuestion.id]: choice };
    setAnswers(nextAnswers);
    if (stepIndex < COMPLIANCE_QUESTIONS.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const resetWizard = () => {
    setAnswers({});
    setStepIndex(0);
    setShowSummary(false);
  };

  // Tab 2: Live UAE Filing Deadlines
  const deadlines = useMemo(() => computeFilingDeadlines(new Date()), []);

  // Tab 3: Indicative Scope Guide State
  const [cadence, setCadence] = useState<EngagementCadence>('monthly');
  const [volumeBand, setVolumeBand] = useState<TransactionVolumeBand>('101_to_350');
  const [includeVatSupport, setIncludeVatSupport] = useState(true);
  const [includeCorporateTax, setIncludeCorporateTax] = useState(true);
  const [includePayrollWps, setIncludePayrollWps] = useState(false);
  const [includeOdooEinvoice, setIncludeOdooEinvoice] = useState(false);

  const scopeEstimate = useMemo(
    () =>
      calculateScopeGuide({
        cadence,
        volumeBand,
        includeVatSupport,
        includeCorporateTax,
        includePayrollWps,
        includeOdooEinvoice,
      }),
    [cadence, volumeBand, includeVatSupport, includeCorporateTax, includePayrollWps, includeOdooEinvoice]
  );

  // SVG Gauge Math for Readiness Summary Ring
  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - complianceReport.scorePercent / 100);

  return (
    <section
      id="planning"
      className="bg-editorial-dots border-b border-[#E5E1D8] bg-[#F9F8F5] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + Single-Row Underline Tab Switcher */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#B88933]" aria-hidden="true" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#9E7324]">
              UAE Compliance &amp; Planning Desk
            </p>
          </div>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.06] font-semibold text-[#071D3B]">
            Check your readiness before{' '}
            <span className="font-semibold text-[#9E7324]">deadlines arrive.</span>
          </h2>
        </div>

        <div
          className="mt-9 flex flex-wrap gap-x-8 gap-y-2 border-b border-[#D4CFC3]"
          role="tablist"
          aria-label="UAE financial planning tools"
        >
          {DESK_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`-mb-px inline-flex cursor-pointer items-center border-b-2 pb-3.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none ${
                  isSelected
                    ? 'border-[#B88933] text-[#071D3B]'
                    : 'border-transparent text-[#6D7B8D] hover:text-[#071D3B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Panel 1: Interactive Step-by-Step Compliance Card Wizard */}
        {activeTab === 'compliance' && (
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center" role="tabpanel">
            {/* Left Editorial Guide */}
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                Two-Minute Diagnostic
              </p>
              <h3 className="mt-3 font-display text-4xl leading-tight font-semibold text-[#071D3B]">
                Is your UAE business ready for its next filing?
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#4C5B6E]">
                Answer six plain questions on Corporate Tax, VAT201, monthly bookkeeping, Odoo
                e-invoicing, WPS payroll, and audit files to spot gaps early.
              </p>

              <ul className="mt-7 space-y-3.5 border-t border-[#E5E1D8] pt-6 text-sm text-[#2A3B52]">
                {[
                  'Takes under two minutes — no email needed to view your score',
                  'Shows which UAE tax or bookkeeping obligations need attention first',
                  'Private to your browser session — nothing is stored or shared',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span
                      className="mt-2.5 h-px w-3 shrink-0 bg-[#B88933]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Interactive Focus Card */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#E5E1D8] bg-white shadow-[0_24px_60px_rgba(7,29,59,0.08)]">
                {!showSummary ? (
                  <div className="p-7 sm:p-10">
                    {/* Top Progress Bar */}
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono-tabular text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                        Question {stepIndex + 1} of {COMPLIANCE_QUESTIONS.length}
                      </span>

                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        {COMPLIANCE_QUESTIONS.map((q, idx) => (
                          <span
                            key={q.id}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              idx === stepIndex
                                ? 'w-7 bg-[#071D3B]'
                                : idx < stepIndex || answers[q.id]
                                ? 'w-3 bg-[#C99D47]'
                                : 'w-2 bg-[#E5E1D8]'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Animated Question Body */}
                    <div className="mt-8 min-h-[155px]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentQuestion.id}
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -18 }}
                          transition={{ duration: 0.22 }}
                        >
                          <h4 className="font-display text-3xl leading-snug font-semibold text-[#071D3B] sm:text-[2.1rem]">
                            {currentQuestion.question}
                          </h4>
                          <p className="mt-3 text-sm leading-relaxed text-[#6D7B8D]">
                            {currentQuestion.helper}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Crisp Answer Actions */}
                    <div
                      className="mt-8 grid grid-cols-3 gap-3"
                      role="group"
                      aria-label={currentQuestion.question}
                    >
                      {(
                        [
                          { id: 'yes', label: 'Yes' },
                          { id: 'no', label: 'No' },
                          { id: 'unsure', label: 'Not sure' },
                        ] as const
                      ).map((opt) => {
                        const isPicked = answers[currentQuestion.id] === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleWizardAnswer(opt.id)}
                            aria-pressed={isPicked}
                            className={`cursor-pointer rounded-xl border py-4 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88933] ${
                              isPicked
                                ? 'border-[#071D3B] bg-[#071D3B] text-white'
                                : 'border-[#D4CFC3] bg-[#F9F8F5] text-[#071D3B] hover:border-[#071D3B] hover:bg-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Footer Navigation Controls */}
                    <div className="mt-7 flex items-center justify-between border-t border-[#ECE8DF] pt-5 text-xs text-[#6D7B8D]">
                      <button
                        type="button"
                        disabled={stepIndex === 0}
                        onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                        className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#071D3B] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <HairlineArrowLeft className="h-3.5 w-3.5" />
                        Previous
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowSummary(true)}
                        className="cursor-pointer font-medium text-[#9E7324] underline underline-offset-4 hover:text-[#071D3B]"
                      >
                        View current summary ({Object.keys(answers).length}/{COMPLIANCE_QUESTIONS.length})
                      </button>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#071D3B] p-7 text-white sm:p-10"
                  >
                    <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-7 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-6">
                        {/* Animated SVG Readiness Gauge */}
                        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                          <svg className="h-28 w-28 -rotate-90" viewBox="0 0 112 112">
                            <circle
                              cx="56"
                              cy="56"
                              r={ringRadius}
                              fill="none"
                              stroke="rgba(255,255,255,0.14)"
                              strokeWidth="6"
                            />
                            <motion.circle
                              cx="56"
                              cy="56"
                              r={ringRadius}
                              fill="none"
                              stroke="#DFBA68"
                              strokeWidth="6"
                              strokeLinecap="round"
                              strokeDasharray={ringCircumference}
                              initial={{ strokeDashoffset: ringCircumference }}
                              animate={{ strokeDashoffset: ringOffset }}
                              transition={{ duration: 0.75, ease: 'easeOut' }}
                            />
                          </svg>
                          <span className="font-mono-tabular absolute text-2xl font-semibold text-white">
                            {complianceReport.scorePercent}%
                          </span>
                        </div>

                        <div>
                          <p className="font-mono-tabular text-xs uppercase tracking-[0.18em] text-[#DFBA68]">
                            {complianceReport.status}
                          </p>
                          <h4 className="mt-1 font-display text-3xl font-semibold text-white">
                            {complianceReport.resolvedCount} of {complianceReport.totalQuestions}{' '}
                            confirmed
                          </h4>
                          <p className="mt-1 text-xs text-[#B5C4D8]">
                            Tailored summary based on your responses.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={resetWizard}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-2 text-xs font-medium text-[#CBD5E1] hover:border-[#DFBA68] hover:text-white"
                      >
                        <HairlineReset className="h-3.5 w-3.5" />
                        Retake
                      </button>
                    </div>

                    <div className="mt-6">
                      {complianceReport.unresolvedItems.length === 0 ? (
                        <div className="flex items-start gap-3.5 rounded-xl border border-[#DFBA68]/35 bg-white/5 p-5">
                          <span
                            className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[#DFBA68]"
                            aria-hidden="true"
                          />
                          <p className="text-sm leading-relaxed text-[#E2E8F0]">
                            Your core UAE accounting, tax, and e-invoicing foundations are in place.
                            Our desk can still assist with periodic MIS, Odoo workflows, or annual
                            Corporate Tax computations.
                          </p>
                        </div>
                      ) : (
                        <>
                          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#DFBA68]">
                            Recommended Focus Areas ({complianceReport.unresolvedItems.length})
                          </p>
                          <ul className="mt-4 max-h-60 space-y-3 overflow-y-auto pr-1">
                            {complianceReport.unresolvedItems.map((gap) => (
                              <li
                                key={gap.id}
                                className="rounded-xl border border-white/12 bg-white/[0.04] p-4"
                              >
                                <div className="flex items-start gap-3">
                                  <span
                                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#DFBA68]"
                                    aria-hidden="true"
                                  />
                                  <div>
                                    <p className="text-sm font-medium text-white">
                                      {gap.obligationLabel}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-[#B5C4D8]">
                                      {gap.actionNote}
                                    </p>
                                  </div>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectConsultation(
                          `Compliance Review (${complianceReport.scorePercent}% readiness)`
                        )
                      }
                      className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DFBA68] px-6 py-3.5 text-sm font-semibold text-[#051328] transition-colors hover:bg-[#C99D47]"
                    >
                      Discuss These Findings With Our Desk
                      <HairlineArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Panel 2: UAE Statutory Filing Calendar */}
        {activeTab === 'calendar' && (
          <div className="mt-12" role="tabpanel">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {deadlines.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E1D8] bg-white p-7 shadow-[0_14px_38px_rgba(7,29,59,0.05)] lg:p-8"
                >
                  <div>
                    <p className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                      {item.kicker}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-[#071D3B]">
                      {item.title}
                    </h3>
                    <div className="mt-6 flex items-baseline gap-3 border-y border-[#ECE8DF] py-5">
                      <span className="font-mono-tabular text-5xl font-medium text-[#071D3B]">
                        {item.daysRemaining}
                      </span>
                      <span className="text-xs uppercase tracking-[0.14em] text-[#6D7B8D]">
                        days to {item.dueDateLabel}
                      </span>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#4C5B6E]">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectConsultation(item.title)}
                    className="mt-7 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#071D3B] underline decoration-[#B88933] underline-offset-4 hover:text-[#9E7324]"
                  >
                    Prepare before {item.dueDateLabel}
                    <HairlineArrowRight className="h-4 w-4 text-[#B88933]" />
                  </button>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-[#6D7B8D]">
              Dates reflect standard calendar-year UAE reporting schedules. Exact deadlines depend on
              your FTA tax-period allocation and trade-licence financial year.
            </p>
          </div>
        )}

        {/* Panel 3: Transparent Scope & Engagement Guide */}
        {activeTab === 'scope' && (
          <div className="mt-12 grid gap-8 lg:grid-cols-12" role="tabpanel">
            <div className="space-y-7 rounded-2xl border border-[#E5E1D8] bg-white p-6 shadow-[0_14px_38px_rgba(7,29,59,0.05)] sm:p-8 lg:col-span-7">
              {/* Cadence Selector */}
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                  Engagement Cadence
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(
                    [
                      { id: 'monthly', label: 'Monthly Support', sub: 'Ongoing books & MIS' },
                      { id: 'quarterly', label: 'Quarterly Cycle', sub: 'Aligned to VAT periods' },
                      { id: 'catchup', label: 'One-Time Catch-Up', sub: 'Backlog & clean-up' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCadence(opt.id)}
                      aria-pressed={cadence === opt.id}
                      className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                        cadence === opt.id
                          ? 'border-[#071D3B] bg-[#071D3B] text-white'
                          : 'border-[#D4CFC3] bg-[#F9F8F5] text-[#071D3B] hover:border-[#071D3B]'
                      }`}
                    >
                      <span className="block text-sm font-medium">{opt.label}</span>
                      <span
                        className={`mt-1 block text-xs ${
                          cadence === opt.id ? 'text-[#CBD5E1]' : 'text-[#6D7B8D]'
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Monthly Transaction Volume */}
              <div className="border-t border-[#ECE8DF] pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                  Monthly Document &amp; Transaction Volume
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(
                    [
                      { id: 'up_to_100', label: 'Up to 100 / mo', sub: 'Startup & lean service' },
                      { id: '101_to_350', label: '101 – 350 / mo', sub: 'Active trading & SME' },
                      { id: '351_plus', label: '350+ / mo', sub: 'High-volume & multi-unit' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVolumeBand(opt.id)}
                      aria-pressed={volumeBand === opt.id}
                      className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                        volumeBand === opt.id
                          ? 'border-[#071D3B] bg-[#071D3B] text-white'
                          : 'border-[#D4CFC3] bg-[#F9F8F5] text-[#071D3B] hover:border-[#071D3B]'
                      }`}
                    >
                      <span className="font-mono-tabular block text-sm font-medium">
                        {opt.label}
                      </span>
                      <span
                        className={`mt-1 block text-xs ${
                          volumeBand === opt.id ? 'text-[#CBD5E1]' : 'text-[#6D7B8D]'
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Connected Scope Options */}
              <div className="border-t border-[#ECE8DF] pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#9E7324]">
                  Additional Connected Services
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      id: 'vat',
                      label: 'VAT Return Preparation & Review',
                      checked: includeVatSupport,
                      toggle: () => setIncludeVatSupport((v) => !v),
                    },
                    {
                      id: 'ct',
                      label: 'Annual Corporate Tax Filing Support',
                      checked: includeCorporateTax,
                      toggle: () => setIncludeCorporateTax((v) => !v),
                    },
                    {
                      id: 'payroll',
                      label: 'Payroll, WPS & Monthly MIS',
                      checked: includePayrollWps,
                      toggle: () => setIncludePayrollWps((v) => !v),
                    },
                    {
                      id: 'odoo',
                      label: 'Odoo ERP & UAE E-Invoicing Integration',
                      checked: includeOdooEinvoice,
                      toggle: () => setIncludeOdooEinvoice((v) => !v),
                    },
                  ].map((addon) => (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors ${
                        addon.checked
                          ? 'border-[#B88933] bg-[#F9F8F5] text-[#071D3B]'
                          : 'border-[#E5E1D8] text-[#4C5B6E]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={addon.checked}
                        onChange={addon.toggle}
                        className="mt-0.5 h-4 w-4 accent-[#071D3B]"
                      />
                      <span className="font-medium">{addon.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Indicative Scope Output */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#071D3B] bg-[#071D3B] p-7 text-white shadow-[0_18px_48px_rgba(7,29,59,0.16)] lg:col-span-5 lg:p-8">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#DFBA68]">
                  Indicative Engagement Outline
                </p>
                <p className="mt-2 font-display text-2xl font-semibold text-white">
                  {scopeEstimate.recommendedPackage}
                </p>

                <div className="mt-6 space-y-4 border-y border-white/15 py-5">
                  {scopeEstimate.monthlyGuideMinAed > 0 && (
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#B5C4D8]">
                        Indicative Monthly Equivalent
                      </p>
                      <p className="font-mono-tabular mt-1 text-3xl font-medium text-white">
                        AED {scopeEstimate.monthlyGuideMinAed.toLocaleString()} –{' '}
                        {scopeEstimate.monthlyGuideMaxAed.toLocaleString()}
                      </p>
                    </div>
                  )}

                  {scopeEstimate.oneTimeProjectAed > 0 && (
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#B5C4D8]">
                        Annual / One-Time Project Components
                      </p>
                      <p className="font-mono-tabular mt-1 text-2xl font-medium text-[#DFBA68]">
                        From AED {scopeEstimate.oneTimeProjectAed.toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>

                <ul className="mt-6 space-y-3">
                  {scopeEstimate.lineItems.map((line) => (
                    <li
                      key={line.label}
                      className="flex items-start justify-between gap-4 border-b border-white/10 pb-2.5 text-xs last:border-b-0"
                    >
                      <span className="text-[#E2E8F0]">{line.label}</span>
                      <span className="shrink-0 font-mono-tabular text-[#DFBA68]">{line.basis}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onSelectConsultation(`Written Proposal — ${scopeEstimate.recommendedPackage}`)
                  }
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DFBA68] px-6 py-3.5 text-sm font-semibold text-[#051328] transition-colors hover:bg-[#C99D47]"
                >
                  Request Written Proposal
                  <HairlineArrowRight className="h-4 w-4" />
                </button>
                <p className="mt-3 text-[11px] leading-relaxed text-[#9FB2CA]">
                  Figures are indicative planning ranges only. Exact fees are confirmed in a written
                  proposal after reviewing your records and activity.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
