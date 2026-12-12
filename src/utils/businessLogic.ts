export type ComplianceAnswer = 'yes' | 'no' | 'unsure';

export interface ComplianceQuestionItem {
  id: string;
  question: string;
  helper: string;
  obligationLabel: string;
  actionNote: string;
}

export interface ComplianceReport {
  scorePercent: number;
  resolvedCount: number;
  totalQuestions: number;
  status: 'Well Prepared' | 'Needs Attention' | 'Priority Review';
  unresolvedItems: Array<{
    id: string;
    obligationLabel: string;
    answer: ComplianceAnswer;
    actionNote: string;
  }>;
}

export const COMPLIANCE_QUESTIONS: ComplianceQuestionItem[] = [
  {
    id: 'corporate_tax',
    question: 'Is your UAE Corporate Tax registration complete and tax-period schedule mapped?',
    helper: 'Applies to UAE mainland and free zone businesses under Federal Decree-Law No. 47',
    obligationLabel: 'Corporate Tax Registration & Return Preparation',
    actionNote: 'Late registration carries an AED 10,000 administrative penalty; returns are due within 9 months of financial year end.',
  },
  {
    id: 'vat_filing',
    question: 'Are VAT invoices reconciled and returns reviewed ahead of the 28th deadline?',
    helper: 'Mandatory once taxable supplies exceed AED 375,000 per year',
    obligationLabel: 'VAT Return Preparation & Input/Output Review',
    actionNote: 'Unreconciled tax invoices risk disallowed input VAT and late-filing administrative penalties.',
  },
  {
    id: 'bookkeeping_records',
    question: 'Are your bank accounts, ledgers, and supporting documents reconciled monthly?',
    helper: 'Organised records are required to substantiate tax computations and financial statements',
    obligationLabel: 'Structured Accounting & Bank Reconciliations',
    actionNote: 'Regular reconciliations prevent year-end backlog and keep your records ready for management or audit review.',
  },
  {
    id: 'einvoicing_erp',
    question: 'Is your invoicing system (such as Odoo) assessed for UAE E-Invoicing readiness?',
    helper: 'Covers structured tax fields, credit notes, accredited ASP coordination, and API workflows',
    obligationLabel: 'UAE E-Invoicing & Odoo / API Readiness',
    actionNote: 'Early ERP mapping avoids billing disruption when connecting to an accredited service provider.',
  },
  {
    id: 'payroll_mis',
    question: 'Are monthly payroll schedules, WPS files, and MIS cash-flow reports issued on time?',
    helper: 'Supports UAE labour compliance and clear monthly visibility for directors',
    obligationLabel: 'Payroll, WPS & Monthly MIS Reporting',
    actionNote: 'Structured payroll schedules and monthly MIS keep staff obligations and cash-flow planning aligned.',
  },
  {
    id: 'audit_documentation',
    question: 'Are contracts, opening balances, and tax working papers indexed for audit queries?',
    helper: 'Essential for FTA correspondence, bank renewals, and statutory reviews',
    obligationLabel: 'Tax Audit & Compliance Documentation Pack',
    actionNote: 'Indexed working papers shorten response times for FTA correspondence, bank reviews, and external audits.',
  },
];

export function evaluateComplianceCheck(
  answers: Record<string, ComplianceAnswer>
): ComplianceReport {
  const totalQuestions = COMPLIANCE_QUESTIONS.length;
  let resolvedCount = 0;
  const unresolvedItems: ComplianceReport['unresolvedItems'] = [];

  for (const item of COMPLIANCE_QUESTIONS) {
    const ans = answers[item.id] ?? 'unsure';
    if (ans === 'yes') {
      resolvedCount += 1;
    } else {
      unresolvedItems.push({
        id: item.id,
        obligationLabel: item.obligationLabel,
        answer: ans,
        actionNote: item.actionNote,
      });
    }
  }

  const scorePercent = Math.round((resolvedCount / totalQuestions) * 100);
  let status: ComplianceReport['status'] = 'Priority Review';
  if (scorePercent >= 84) {
    status = 'Well Prepared';
  } else if (scorePercent >= 50) {
    status = 'Needs Attention';
  }

  return {
    scorePercent,
    resolvedCount,
    totalQuestions,
    status,
    unresolvedItems,
  };
}

export type EngagementCadence = 'monthly' | 'quarterly' | 'catchup';
export type TransactionVolumeBand = 'up_to_100' | '101_to_350' | '351_plus';

export interface ScopeEstimatorInput {
  cadence: EngagementCadence;
  volumeBand: TransactionVolumeBand;
  includeVatSupport: boolean;
  includeCorporateTax: boolean;
  includePayrollWps: boolean;
  includeOdooEinvoice: boolean;
}

export interface ScopeEstimateResult {
  monthlyGuideMinAed: number;
  monthlyGuideMaxAed: number;
  oneTimeProjectAed: number;
  recommendedPackage: string;
  lineItems: Array<{ label: string; basis: string }>;
}

const BASE_BAND_MONTHLY: Record<TransactionVolumeBand, { min: number; max: number; label: string }> = {
  up_to_100: { min: 1400, max: 2100, label: 'Essential Accounting Desk (up to 100 transactions/mo)' },
  '101_to_350': { min: 2600, max: 3900, label: 'Growth Finance Function (101–350 transactions/mo)' },
  '351_plus': { min: 4500, max: 6800, label: 'Multi-Division Finance Desk (350+ transactions/mo)' },
};

export function calculateScopeGuide(input: ScopeEstimatorInput): ScopeEstimateResult {
  const base = BASE_BAND_MONTHLY[input.volumeBand];
  const cadenceMultiplier =
    input.cadence === 'quarterly' ? 0.72 : input.cadence === 'catchup' ? 0 : 1;

  let monthlyMin = Math.round(base.min * cadenceMultiplier);
  let monthlyMax = Math.round(base.max * cadenceMultiplier);
  let oneTimeProjectAed =
    input.cadence === 'catchup'
      ? input.volumeBand === 'up_to_100'
        ? 3500
        : input.volumeBand === '101_to_350'
        ? 6200
        : 9800
      : 0;

  const lineItems: ScopeEstimateResult['lineItems'] = [
    {
      label:
        input.cadence === 'catchup'
          ? 'Historical Catch-Up Bookkeeping & Ledger Reconciliation'
          : input.cadence === 'quarterly'
          ? 'Quarterly Bookkeeping & General Ledger Reconciliations'
          : 'Monthly Bookkeeping, AP/AR & Bank Reconciliations',
      basis: input.cadence === 'catchup' ? 'One-time scope' : input.cadence === 'quarterly' ? 'Quarterly cycle' : 'Monthly cycle',
    },
  ];

  if (input.includeVatSupport) {
    if (input.cadence !== 'catchup') {
      monthlyMin += 450;
      monthlyMax += 700;
    } else {
      oneTimeProjectAed += 1500;
    }
    lineItems.push({
      label: 'UAE VAT Input/Output Review & VAT201 Filing Support',
      basis: 'Per tax period',
    });
  }

  if (input.includeCorporateTax) {
    oneTimeProjectAed += 2400;
    lineItems.push({
      label: 'UAE Corporate Tax Computation, Small Business Relief & Filing Support',
      basis: 'Annual engagement',
    });
  }

  if (input.includePayrollWps) {
    if (input.cadence !== 'catchup') {
      monthlyMin += 500;
      monthlyMax += 850;
    } else {
      oneTimeProjectAed += 1200;
    }
    lineItems.push({
      label: 'Payroll Schedules, WPS File Support & Monthly MIS Summary',
      basis: 'Monthly cycle',
    });
  }

  if (input.includeOdooEinvoice) {
    oneTimeProjectAed += 3800;
    lineItems.push({
      label: 'Odoo ERP Configuration, UAE E-Invoicing Readiness & ASP/API Coordination',
      basis: 'Implementation project',
    });
  }

  const recommendedPackage =
    input.cadence === 'catchup'
      ? 'Catch-Up & Compliance Readiness Assignment'
      : base.label;

  return {
    monthlyGuideMinAed: monthlyMin,
    monthlyGuideMaxAed: monthlyMax,
    oneTimeProjectAed,
    recommendedPackage,
    lineItems,
  };
}

export interface FilingDeadlineCard {
  id: string;
  kicker: string;
  title: string;
  daysRemaining: number;
  description: string;
  dueDateLabel: string;
}

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function startOfUtcDay(date: Date): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function diffDaysUtc(from: Date, to: Date): number {
  const ms = startOfUtcDay(to).getTime() - startOfUtcDay(from).getTime();
  return Math.max(0, Math.round(ms / 86400000));
}

export function computeFilingDeadlines(referenceDate: Date = new Date()): FilingDeadlineCard[] {
  const today = startOfUtcDay(referenceDate);
  const year = today.getUTCFullYear();
  const month = today.getUTCMonth();
  const day = today.getUTCDate();

  let vatYear = year;
  let vatMonth = month;
  if (day > 28) {
    vatMonth += 1;
    if (vatMonth > 11) {
      vatMonth = 0;
      vatYear += 1;
    }
  }
  const vatDue = new Date(Date.UTC(vatYear, vatMonth, 28));

  const quarterEndMonth = Math.floor(month / 3) * 3 + 2;
  const quarterClose = new Date(Date.UTC(year, quarterEndMonth + 1, 0));

  const fyEnd = new Date(Date.UTC(year, 11, 31));

  return [
    {
      id: 'vat-return',
      kicker: 'MONTHLY OR QUARTERLY',
      title: 'VAT Return Filing (VAT201)',
      daysRemaining: diffDaysUtc(today, vatDue),
      description: 'VAT returns and reconciliations are due by the 28th of the month following your tax period.',
      dueDateLabel: `${vatDue.getUTCDate()} ${MONTH_SHORT[vatDue.getUTCMonth()]}`,
    },
    {
      id: 'quarter-close',
      kicker: 'QUARTERLY REPORTING',
      title: 'Quarter Book Close & MIS',
      daysRemaining: diffDaysUtc(today, quarterClose),
      description: 'Close ledgers, reconcile bank and AP/AR balances, and issue management cash-flow reports.',
      dueDateLabel: `${quarterClose.getUTCDate()} ${MONTH_SHORT[quarterClose.getUTCMonth()]}`,
    },
    {
      id: 'financial-year-end',
      kicker: 'CORPORATE TAX & AUDIT',
      title: 'Financial Year End',
      daysRemaining: diffDaysUtc(today, fyEnd),
      description: 'UAE Corporate Tax returns are due within nine months of your financial year-end close.',
      dueDateLabel: `${fyEnd.getUTCDate()} ${MONTH_SHORT[fyEnd.getUTCMonth()]}`,
    },
  ];
}

export interface SearchablePracticeItem {
  id: string;
  title: string;
  cardTags: string;
  summary: string;
  deliverables: string[];
}

export function filterPracticeAreas<T extends SearchablePracticeItem>(
  query: string,
  catalog: T[]
): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return catalog;
  }
  return catalog.filter(
    (item) =>
      item.title.toLowerCase().includes(normalized) ||
      item.cardTags.toLowerCase().includes(normalized) ||
      item.summary.toLowerCase().includes(normalized) ||
      item.deliverables.some((d) => d.toLowerCase().includes(normalized))
  );
}

export interface ConsultationValidationInput {
  name: string;
  phone: string;
  email: string;
  requireEmail?: boolean;
}

export interface ValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    phone?: string;
    email?: string;
  };
}

export function validateConsultationForm(input: ConsultationValidationInput): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  const trimmedName = input.name.trim();
  const digitsOnly = input.phone.replace(/\D/g, '');
  const trimmedEmail = input.email.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid UAE or international phone number (7–15 digits).';
  }

  if (input.requireEmail || trimmedEmail.length > 0) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = 'Enter a valid email address.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
