import { useMemo, useState } from 'react';
import {
  HairlineArrowRight,
  HairlineReset,
  WhatsAppMark,
} from './BrandIcons';
import { MEDIA_ASSETS } from '../data/dadwalData';
import {
  calculateScopeGuide,
  type EngagementCadence,
  type TransactionVolumeBand,
} from '../utils/businessLogic';
import { type FirmPageId } from '../utils/firmRouting';

interface ScopeCalculatorPageProps {
  onNavigateHome: (sectionHash?: string) => void;
  onNavigateFirmPage: (id: FirmPageId) => void;
  onRequestProposal: (serviceTitle: string, scopeNote: string) => void;
}

interface QuickPlanPreset {
  id: 'starter' | 'growth' | 'full';
  name: string;
  tag: string;
  priceFrom: string;
  bestFor: string;
  includes: string;
  config: {
    cadence: EngagementCadence;
    volumeBand: TransactionVolumeBand;
    includeVatSupport: boolean;
    includeCorporateTax: boolean;
    includePayrollWps: boolean;
    includeOdooEinvoice: boolean;
  };
}

const READY_PLANS: QuickPlanPreset[] = [
  {
    id: 'starter',
    name: 'Basic Accounting',
    tag: 'Small business & startups',
    priceFrom: 'From AED 500 / mo',
    bestFor: 'Up to 50 transactions per month',
    includes: 'Up to 50 transactions; one bank reconciliation; basic P&L; AR/AP tracking.',
    config: {
      cadence: 'monthly',
      volumeBand: 'up_to_100',
      includeVatSupport: false,
      includeCorporateTax: true,
      includePayrollWps: false,
      includeOdooEinvoice: false,
    },
  },
  {
    id: 'growth',
    name: 'Standard Accounting',
    tag: 'Most common · SMEs & trading',
    priceFrom: 'From AED 850 / mo',
    bestFor: 'Up to 150 transactions per month',
    includes: 'Up to 150 transactions; up to 2 bank accounts; monthly P&L and Balance Sheet; AR/AP ageing; accounting reports.',
    config: {
      cadence: 'monthly',
      volumeBand: '101_to_350',
      includeVatSupport: true,
      includeCorporateTax: true,
      includePayrollWps: false,
      includeOdooEinvoice: false,
    },
  },
  {
    id: 'full',
    name: 'Complete Accounting',
    tag: 'Growing & multi-branch teams',
    priceFrom: 'From AED 1,250 / mo',
    bestFor: 'Up to 250 transactions per month',
    includes: 'Up to 250 transactions; bank reconciliation; MIS; inventory reconciliation; cash flow; payroll/WPS up to 5 employees.',
    config: {
      cadence: 'monthly',
      volumeBand: '351_plus',
      includeVatSupport: true,
      includeCorporateTax: true,
      includePayrollWps: true,
      includeOdooEinvoice: false,
    },
  },
];

const FREQUENCY_OPTIONS: Array<{ id: EngagementCadence; label: string; sub: string }> = [
  { id: 'monthly', label: 'Every Month', sub: 'Regular monthly accounts' },
  { id: 'quarterly', label: 'Every Quarter', sub: 'Matched to VAT periods' },
  { id: 'catchup', label: 'One-Time Cleanup', sub: 'Clear pending backlog' },
];

const VOLUME_OPTIONS: Array<{ id: TransactionVolumeBand; label: string; sub: string }> = [
  { id: 'up_to_100', label: 'Up to 100 / mo', sub: 'Small & startup volume' },
  { id: '101_to_350', label: '101 – 350 / mo', sub: 'Regular SME & trading' },
  { id: '351_plus', label: '350+ / mo', sub: 'High volume & busy ops' },
];

function getFriendlyPlanTitle(cadence: EngagementCadence, volumeBand: TransactionVolumeBand): string {
  if (cadence === 'catchup') return 'One-Time Backlog Cleanup';
  if (volumeBand === 'up_to_100') return 'Starter Accounting Plan';
  if (volumeBand === '101_to_350') return 'Growth Accounting Plan';
  return 'Full Finance Desk Plan';
}

export function ScopeCalculatorPage({
  onNavigateHome,
  onNavigateFirmPage,
  onRequestProposal,
}: ScopeCalculatorPageProps) {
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
    [
      cadence,
      volumeBand,
      includeVatSupport,
      includeCorporateTax,
      includePayrollWps,
      includeOdooEinvoice,
    ]
  );

  const activePresetId = useMemo(() => {
    const match = READY_PLANS.find(
      (p) =>
        p.config.cadence === cadence &&
        p.config.volumeBand === volumeBand &&
        p.config.includeVatSupport === includeVatSupport &&
        p.config.includeCorporateTax === includeCorporateTax &&
        p.config.includePayrollWps === includePayrollWps &&
        p.config.includeOdooEinvoice === includeOdooEinvoice
    );
    return match?.id ?? null;
  }, [
    cadence,
    volumeBand,
    includeVatSupport,
    includeCorporateTax,
    includePayrollWps,
    includeOdooEinvoice,
  ]);

  const applyPreset = (preset: QuickPlanPreset) => {
    setCadence(preset.config.cadence);
    setVolumeBand(preset.config.volumeBand);
    setIncludeVatSupport(preset.config.includeVatSupport);
    setIncludeCorporateTax(preset.config.includeCorporateTax);
    setIncludePayrollWps(preset.config.includePayrollWps);
    setIncludeOdooEinvoice(preset.config.includeOdooEinvoice);
  };

  const handleReset = () => {
    applyPreset(READY_PLANS[1]);
  };

  const friendlyTitle = getFriendlyPlanTitle(cadence, volumeBand);

  const includedPlainList = useMemo(() => {
    const items: Array<{ label: string; tag: string }> = [
      {
        label:
          cadence === 'catchup'
            ? 'Backlog bookkeeping & account cleanup'
            : cadence === 'quarterly'
              ? 'Quarterly bookkeeping & bank reconciliation'
              : 'Monthly bookkeeping, bills & bank reconciliation',
        tag: cadence === 'catchup' ? 'One-time' : cadence === 'quarterly' ? 'Quarterly' : 'Monthly',
      },
    ];
    if (includeVatSupport) {
      items.push({ label: 'UAE VAT review & VAT201 return filing', tag: 'Per period' });
    }
    if (includeCorporateTax) {
      items.push({ label: 'Annual UAE Corporate Tax filing', tag: 'Yearly' });
    }
    if (includePayrollWps) {
      items.push({ label: 'Staff payroll, WPS files & monthly MIS', tag: 'Monthly' });
    }
    if (includeOdooEinvoice) {
      items.push({ label: 'Odoo ERP & UAE e-invoicing setup', tag: 'Setup' });
    }
    return items;
  }, [cadence, includeVatSupport, includeCorporateTax, includePayrollWps, includeOdooEinvoice]);

  const scopeSummaryNote = useMemo(() => {
    const parts: string[] = [`Plan: ${friendlyTitle}`];
    if (scopeEstimate.monthlyGuideMinAed > 0) {
      parts.push(
        `Estimated monthly fee: AED ${scopeEstimate.monthlyGuideMinAed.toLocaleString()} – ${scopeEstimate.monthlyGuideMaxAed.toLocaleString()}`
      );
    }
    if (scopeEstimate.oneTimeProjectAed > 0) {
      parts.push(`Yearly / setup add-ons: From AED ${scopeEstimate.oneTimeProjectAed.toLocaleString()}`);
    }
    const extras: string[] = [];
    if (includeVatSupport) extras.push('VAT Filing');
    if (includeCorporateTax) extras.push('Corporate Tax');
    if (includePayrollWps) extras.push('Payroll & WPS');
    if (includeOdooEinvoice) extras.push('Odoo / E-Invoicing');
    if (extras.length > 0) {
      parts.push(`Included: ${extras.join(', ')}`);
    }
    return parts.join(' | ');
  }, [
    friendlyTitle,
    scopeEstimate.monthlyGuideMinAed,
    scopeEstimate.monthlyGuideMaxAed,
    scopeEstimate.oneTimeProjectAed,
    includeVatSupport,
    includeCorporateTax,
    includePayrollWps,
    includeOdooEinvoice,
  ]);

  const whatsappQuoteHref = `https://wa.me/971547618820?text=${encodeURIComponent(
    `Hello Dadwal & Associate, I would like an exact quote for my UAE business. ${scopeSummaryNote}`
  )}`;

  const extraServices = [
    {
      id: 'vat',
      label: 'VAT Return Filing',
      detail: 'Quarterly or monthly VAT check & FTA filing',
      checked: includeVatSupport,
      toggle: () => setIncludeVatSupport((v) => !v),
    },
    {
      id: 'ct',
      label: 'Corporate Tax Filing',
      detail: 'Yearly Corporate Tax calculation & return',
      checked: includeCorporateTax,
      toggle: () => setIncludeCorporateTax((v) => !v),
    },
    {
      id: 'payroll',
      label: 'Staff Payroll & WPS',
      detail: 'Monthly salary sheets, WPS & simple MIS report',
      checked: includePayrollWps,
      toggle: () => setIncludePayrollWps((v) => !v),
    },
    {
      id: 'odoo',
      label: 'Odoo / E-Invoicing Setup',
      detail: 'ERP setup, API connection & UAE e-invoicing readiness',
      checked: includeOdooEinvoice,
      toggle: () => setIncludeOdooEinvoice((v) => !v),
    },
  ];

  return (
    <article className="bg-[#F9F8F5] text-[#071D3B]">
      {/* 1. Calm Compact Royal Navy Hero */}
      <section className="relative overflow-hidden bg-[#051328] pt-28 pb-12 text-white sm:pt-32 lg:pt-34 lg:pb-14">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={MEDIA_ASSETS.einvoicePrism}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051328] via-[#061830]/94 to-[#071D3B]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051328] via-transparent to-[#051328]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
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
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span className="font-medium text-[#DFBA68]">Get a Quote</span>
          </nav>

          <div className="mt-5 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#DFBA68]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                Simple UAE Pricing · Instant Estimate
              </p>
            </div>
            <h1 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.09] font-bold tracking-[-0.025em] text-white [text-wrap:balance]">
              Get a quick quote for your accounting &amp; tax.
            </h1>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#D8E1EC] sm:text-base">
              Pick a ready plan below or customise your own in seconds — see estimated AED fees
              straight away with no email or sign-up needed.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Three Simple Ready-Made Plans */}
      <section className="border-b border-[#E5E1D8] bg-white py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                Popular Monthly Plans
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#071D3B]">
                Choose a starting plan, then adjust anything below
              </h2>
            </div>
            <p className="text-xs text-[#526276]">All prices are indicative UAE monthly guides</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {READY_PLANS.map((plan) => {
              const isSelected = activePresetId === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => applyPreset(plan)}
                  aria-pressed={isSelected}
                  className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88933] ${
                    isSelected
                      ? 'border-[#071D3B] bg-[#071D3B] text-white shadow-[0_14px_34px_rgba(7,29,59,0.14)]'
                      : 'border-[#E5E1D8] bg-[#F9F8F5] text-[#071D3B] hover:border-[#B88933] hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
                          isSelected ? 'text-[#DFBA68]' : 'text-[#9E7324]'
                        }`}
                      >
                        {plan.tag}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold">{plan.name}</h3>
                    <p
                      className={`font-mono-tabular mt-2 text-base font-semibold ${
                        isSelected ? 'text-[#DFBA68]' : 'text-[#071D3B]'
                      }`}
                    >
                      {plan.priceFrom}
                    </p>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isSelected ? 'text-[#CBD5E1]' : 'text-[#4C5B6E]'
                      }`}
                    >
                      {plan.includes}
                    </p>
                  </div>

                  <p
                    className={`mt-4 border-t pt-3 text-xs font-medium ${
                      isSelected
                        ? 'border-white/15 text-[#E2E8F0]'
                        : 'border-[#E5E1D8] text-[#526276]'
                    }`}
                  >
                    {plan.bestFor}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Simple Customiser + Live Estimated Fee Card */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            {/* Left: Three Easy Questions */}
            <div className="space-y-7 rounded-2xl border border-[#E5E1D8] bg-white p-6 shadow-[0_14px_38px_rgba(7,29,59,0.05)] sm:p-8 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                  1. How often do you need us?
                </p>
                <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {FREQUENCY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCadence(opt.id)}
                      aria-pressed={cadence === opt.id}
                      className={`cursor-pointer rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88933] ${
                        cadence === opt.id
                          ? 'border-[#071D3B] bg-[#071D3B] text-white'
                          : 'border-[#D4CFC3] bg-[#F9F8F5] text-[#071D3B] hover:border-[#071D3B]'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{opt.label}</span>
                      <span
                        className={`mt-1 block text-xs ${
                          cadence === opt.id ? 'text-[#CBD5E1]' : 'text-[#526276]'
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#ECE8DF] pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                  2. Rough bills &amp; invoices per month
                </p>
                <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {VOLUME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVolumeBand(opt.id)}
                      aria-pressed={volumeBand === opt.id}
                      className={`cursor-pointer rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88933] ${
                        volumeBand === opt.id
                          ? 'border-[#071D3B] bg-[#071D3B] text-white'
                          : 'border-[#D4CFC3] bg-[#F9F8F5] text-[#071D3B] hover:border-[#071D3B]'
                      }`}
                    >
                      <span className="font-mono-tabular block text-sm font-semibold">
                        {opt.label}
                      </span>
                      <span
                        className={`mt-1 block text-xs ${
                          volumeBand === opt.id ? 'text-[#CBD5E1]' : 'text-[#526276]'
                        }`}
                      >
                        {opt.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#ECE8DF] pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7324]">
                  3. Anything else to include?
                </p>
                <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                  {extraServices.map((addon) => (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                        addon.checked
                          ? 'border-[#B88933] bg-[#F9F8F5] text-[#071D3B]'
                          : 'border-[#E5E1D8] bg-white text-[#4C5B6E] hover:border-[#C7C1B5]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={addon.checked}
                        onChange={addon.toggle}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#071D3B]"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-[#071D3B]">
                          {addon.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-[#526276]">
                          {addon.detail}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#ECE8DF] pt-5">
                <p className="text-xs text-[#6D7B8D]">Your estimate updates live on the right.</p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#071D3B] transition-colors hover:text-[#9E7324]"
                >
                  <HairlineReset className="h-3.5 w-3.5 text-[#B88933]" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Right: Simple Royal Navy Estimated Fee Summary */}
            <aside className="rounded-2xl bg-[#071D3B] p-7 text-white shadow-[0_18px_48px_rgba(7,29,59,0.16)] sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBA68]">
                Your Estimated Fee
              </p>
              <h2 className="mt-2 font-display text-2xl leading-snug font-semibold text-white">
                {friendlyTitle}
              </h2>

              <div className="mt-5 space-y-4 border-y border-white/14 py-5">
                {scopeEstimate.monthlyGuideMinAed > 0 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#B5C4D8]">
                      Estimated Monthly Fee
                    </p>
                    <p
                      data-testid="scope-monthly-range"
                      className="font-mono-tabular mt-1 text-3xl font-semibold text-white"
                    >
                      AED {scopeEstimate.monthlyGuideMinAed.toLocaleString()} –{' '}
                      {scopeEstimate.monthlyGuideMaxAed.toLocaleString()}
                    </p>
                  </div>
                )}

                {scopeEstimate.oneTimeProjectAed > 0 && (
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#B5C4D8]">
                      Yearly / One-Time Add-Ons
                    </p>
                    <p
                      data-testid="scope-onetime-range"
                      className="font-mono-tabular mt-1 text-2xl font-semibold text-[#DFBA68]"
                    >
                      From AED {scopeEstimate.oneTimeProjectAed.toLocaleString()}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFBA68]">
                  What&apos;s Included
                </p>
                <ul className="mt-3 space-y-2.5">
                  {includedPlainList.map((line) => (
                    <li
                      key={line.label}
                      className="flex items-start justify-between gap-4 border-b border-white/10 pb-2.5 text-xs last:border-b-0 last:pb-0"
                    >
                      <span className="text-[#E2E8F0]">{line.label}</span>
                      <span className="font-mono-tabular shrink-0 text-[#DFBA68]">{line.tag}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 space-y-3">
                <button
                  type="button"
                  onClick={() => onRequestProposal(`Quote Request — ${friendlyTitle}`, scopeSummaryNote)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DFBA68] px-6 py-3.5 text-sm font-semibold whitespace-nowrap text-[#051328] transition-colors hover:bg-[#E8C87D]"
                >
                  <span>Get Exact Written Quote</span>
                  <HairlineArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={whatsappQuoteHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/22 bg-white/[0.05] px-5 py-3 text-sm font-medium whitespace-nowrap text-white transition-colors hover:border-[#DFBA68]/70 hover:bg-white/10"
                >
                  <WhatsAppMark className="h-4 w-4 text-[#DFBA68]" />
                  <span>Share on WhatsApp</span>
                </a>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-[#9FB2CA]">
                Estimated range only. We confirm your exact fixed fee in writing before starting.
              </p>
            </aside>
          </div>

          {/* 4. Simple 3-Point Clarity Strip */}
          <div className="mt-10 grid gap-4 border-t border-[#E5E1D8] pt-8 md:grid-cols-3">
            <div className="rounded-xl border border-[#E5E1D8] bg-white p-5">
              <p className="text-sm font-semibold text-[#071D3B]">No hidden charges</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4C5B6E]">
                Every task, filing date, and monthly fee is agreed upfront in writing before we
                start.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E1D8] bg-white p-5">
              <p className="text-sm font-semibold text-[#071D3B]">Works with your software</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4C5B6E]">
                Fact ERP, Odoo, Zoho Books, SAP, Tally Prime, QuickBooks, and Oracle — we work in
                what you already use.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E5E1D8] bg-white p-5">
              <div>
                <p className="text-sm font-semibold text-[#071D3B]">
                  Want to check tax deadlines too?
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4C5B6E]">
                  Try our quick 2-minute UAE Compliance Check &amp; live FTA filing calendar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateFirmPage('api-scope-desk')}
                className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#9E7324] transition-colors hover:text-[#071D3B]"
              >
                <span>Open Compliance &amp; Calendar Desk</span>
                <HairlineArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
