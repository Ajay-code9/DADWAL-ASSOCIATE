import { type ServicePageData } from './servicePageTypes';

export interface ServiceScopeTier {
  name: string;
  idealFor: string;
  volumeNote: string;
  highlights: [string, string, string];
  featured?: boolean;
}

export interface ServiceQuickBrief {
  inSimpleTerms: string;
  uaeAlertLabel: string;
  uaeAlertText: string;
  comparisonTitle?: string;
  tiers: [ServiceScopeTier, ServiceScopeTier, ServiceScopeTier];
  relatedInsightSlug?: string;
}

/**
 * Bespoke, plain-English 30-second briefs & competitor-benchmarked engagement tiers
 * (inspired by Vigor Accounting, AM Accounting, Tax Advisors UAE & PTG Consultant).
 * Keeps Dadwal & Associate's strict written-proposal policy (no unverified hard-coded prices).
 */
const EXPLICIT_SERVICE_BRIEFS: Record<string, ServiceQuickBrief> = {
  'monthly-bookkeeping-ledger-control': {
    inSimpleTerms:
      'We record your sales, bills, expenses, and bank statements every month inside your software so your Profit & Loss, Balance Sheet, and VAT figures stay accurate all year — with zero year-end panic.',
    uaeAlertLabel: 'UAE Record-Keeping Rule',
    uaeAlertText:
      'FTA imposes AED 10,000+ penalties for failing to keep proper accounting records (5–7 years mandatory retention under UAE VAT & Corporate Tax laws).',
    comparisonTitle: 'Choose Your Monthly Bookkeeping Tier',
    tiers: [
      {
        name: 'Starter',
        idealFor: 'New SMEs, consultancies & holding companies',
        volumeNote: 'Up to 50 monthly entries',
        highlights: [
          'Monthly ledger posting & expense coding',
          '1 AED bank account reconciliation',
          'Quarterly P&L, Balance Sheet & VAT check',
        ],
      },
      {
        name: 'Growth',
        idealFor: 'Active Dubai trading & service businesses',
        volumeNote: '51–200 monthly entries',
        highlights: [
          'Full monthly bookkeeping, AP/AR & inventory',
          'Multi-bank & corporate card reconciliations',
          'Monthly MIS pack + VAT201 & CT-ready ledger',
        ],
        featured: true,
      },
      {
        name: 'Full-Scale',
        idealFor: 'High-volume, multi-currency & multi-branch firms',
        volumeNote: '200+ monthly entries',
        highlights: [
          'Weekly transaction posting & cost-centre tracking',
          'Multi-currency, PDC & payment gateway tie-outs',
          'Dedicated senior review & audit-ready schedules',
        ],
      },
    ],
    relatedInsightSlug: 'monthly-bookkeeping-checklist-small-businesses',
  },

  'outsourced-finance-desk': {
    inSimpleTerms:
      'Instead of hiring a full-time accountant (salary + visa + medical + gratuity), our Dubai team runs your entire finance desk — bookkeeping, vendor payment batches, WPS payroll, VAT, and monthly director reports.',
    uaeAlertLabel: 'Cost & Continuity Advantage',
    uaeAlertText:
      'Saves 40–60% vs an in-house finance hire while eliminating leave gaps, turnover risk, and single-person control weaknesses.',
    comparisonTitle: 'Outsourced Finance Desk Packages',
    tiers: [
      {
        name: 'Core Finance Desk',
        idealFor: 'Founder-led SMEs scaling off spreadsheets',
        volumeNote: 'Monthly cadence',
        highlights: [
          'Monthly bookkeeping & bank reconciliations',
          'Quarterly VAT201 & annual CT preparation',
          'Monthly founder P&L and cash summary',
        ],
      },
      {
        name: 'Complete Operations Desk',
        idealFor: 'Growing trading, maritime & service firms',
        volumeNote: 'Weekly execution',
        highlights: [
          'Weekly AP/AR tracking & supplier payment runs',
          'Monthly WPS payroll, SIF files & gratuity',
          'Monthly executive MIS + 90-day cash forecast',
        ],
        featured: true,
      },
      {
        name: 'Multi-Entity Group Desk',
        idealFor: 'Mainland + Free Zone groups & subsidiaries',
        volumeNote: 'Dedicated multi-tier team',
        highlights: [
          'Multi-license bookkeeping & intercompany tie-outs',
          'Consolidated group IFRS & board reporting',
          'Full VAT, Corporate Tax, ESR & audit management',
        ],
      },
    ],
    relatedInsightSlug: 'why-smes-should-consider-outsourced-accounting',
  },

  'ifrs-financial-statements-mis': {
    inSimpleTerms:
      'We convert raw accounting records into clean IFRS financial statements required by UAE banks, auditors, and Corporate Tax — plus a plain-English monthly MIS report showing your true margins and cash.',
    uaeAlertLabel: 'UAE Corporate Tax Accounting Rule',
    uaeAlertText:
      'Under Ministerial Decision No. 114, IFRS for SMEs applies up to AED 50M revenue (Full IFRS above AED 50M; cash basis allowed only up to AED 3M).',
    comparisonTitle: 'Reporting & MIS Engagement Options',
    tiers: [
      {
        name: 'Annual IFRS Pack',
        idealFor: 'Corporate Tax filing & bank renewals',
        volumeNote: 'Annual compilation',
        highlights: [
          '4 primary IFRS statements + disclosure notes',
          'Accruals, depreciation & EOSB adjustments',
          'Audit-ready trial balance & lead schedules',
        ],
      },
      {
        name: 'Monthly MIS + Annual IFRS',
        idealFor: 'Founders tracking margins & cash monthly',
        volumeNote: 'Monthly + Year-end',
        highlights: [
          'Monthly P&L, margin & budget-vs-actual pack',
          'Department / project profitability tracking',
          'Full year-end IFRS statements for CT & banks',
        ],
        featured: true,
      },
      {
        name: 'Group Consolidation',
        idealFor: 'Multi-company UAE holding groups',
        volumeNote: 'Multi-entity reporting',
        highlights: [
          'Unified chart-of-accounts mapping across entities',
          'Intercompany & FX elimination schedules',
          'Board-ready consolidated IFRS & investor pack',
        ],
      },
    ],
    relatedInsightSlug: 'understanding-profit-loss-balance-sheet-cash-flow',
  },

  'accounting-supervision-review': {
    inSimpleTerms:
      'Keep your in-house accountant handling daily invoicing and entries — while our senior Dubai specialist checks their reconciliations, VAT coding, and monthly close so mistakes never reach the FTA or your auditor.',
    uaeAlertLabel: 'Why Supervision Prevents Penalties',
    uaeAlertText:
      'Most UAE VAT & Corporate Tax errors come from junior misclassifications caught too late. Monthly senior sign-off fixes issues before filing.',
    comparisonTitle: 'Supervision Cadence Options',
    tiers: [
      {
        name: 'Quarterly Review',
        idealFor: 'Low-volume firms with 1 internal bookkeeper',
        volumeNote: 'Aligned with VAT201',
        highlights: [
          'Quarterly trial balance & bank tie-out check',
          'Pre-filing VAT201 coding verification',
          'Written issue log & adjusting journal memo',
        ],
      },
      {
        name: 'Monthly Controller Review',
        idealFor: 'Active SMEs with 1–3 internal accountants',
        volumeNote: 'Every month-end close',
        highlights: [
          'Monthly bank, AP/AR & inventory review',
          'Month-end close SOPs & live staff coaching',
          'Director executive summary & risk flags',
        ],
        featured: true,
      },
      {
        name: 'Controller + Audit Prep',
        idealFor: 'Growing groups preparing for statutory audit',
        volumeNote: 'Monthly + Year-end',
        highlights: [
          'Full monthly supervision & control testing',
          'IFRS technical journals & Corporate Tax checks',
          'Direct coordination with external auditors',
        ],
      },
    ],
    relatedInsightSlug: 'common-bookkeeping-mistakes-how-to-avoid-them',
  },

  'backlog-accounts-catch-up': {
    inSimpleTerms:
      'Behind on bookkeeping by 6 months or 3 years? No stress — we rebuild your accounts chronologically from bank statements and invoices into a clean, reconciled ledger ready for VAT, Corporate Tax, and audits.',
    uaeAlertLabel: 'Urgent Corporate Tax & Audit Risk',
    uaeAlertText:
      'Unreconciled prior years distort your opening balances for UAE Corporate Tax and trigger Free Zone license renewal delays or audit qualifications.',
    comparisonTitle: 'Backlog Reconstruction Scope',
    tiers: [
      {
        name: 'Short Catch-Up',
        idealFor: '3–6 months of unposted transactions',
        volumeNote: 'Typically 1–2 weeks',
        highlights: [
          'Bank, sales & expense reconstruction',
          'VAT control tie-out to filed returns',
          'Clean opening balances for monthly handover',
        ],
      },
      {
        name: 'Full Financial Year',
        idealFor: '12 months overdue before CT or Free Zone audit',
        volumeNote: 'Typically 2–4 weeks',
        highlights: [
          'Full 12-month posting & monthly bank tie-out',
          'Customer, supplier & owner account cleanup',
          'Audit-ready P&L, Balance Sheet & trial balance',
        ],
        featured: true,
      },
      {
        name: 'Multi-Year Cleanup',
        idealFor: '2–3+ years historical reconstruction',
        volumeNote: 'Milestone project plan',
        highlights: [
          'Multi-year ledger rebuild & missing-doc log',
          'Historical VAT reconciliation & gap review',
          'Fresh ERP cutover + ongoing monthly transition',
        ],
      },
    ],
    relatedInsightSlug: 'what-financial-documents-uae-business-must-maintain',
  },

  'bank-multi-currency-reconciliation': {
    inSimpleTerms:
      'We match every line of your AED, USD, EUR, and GBP bank statements, POS payouts, payment gateways (Stripe/Network/Telr), and Post-Dated Cheques (PDCs) so your cash balance is 100% accurate to the dirham.',
    uaeAlertLabel: 'UAE FX & VAT Compliance',
    uaeAlertText:
      'Foreign-currency tax invoices must convert VAT to AED using official UAE Central Bank (CBUAE) rates, and balances require IAS 21 FX revaluation.',
    comparisonTitle: 'Reconciliation Coverage Options',
    tiers: [
      {
        name: 'Standard Bank Tie-Out',
        idealFor: '1–2 UAE bank accounts (AED / USD)',
        volumeNote: 'Monthly reconciliation',
        highlights: [
          'Line-by-line bank & corporate card matching',
          'Unallocated deposit & bank-fee cleanup',
          'Signed monthly Bank Reconciliation Statement',
        ],
      },
      {
        name: 'Multi-Currency & Gateway',
        idealFor: 'Import-export, retail & e-commerce firms',
        volumeNote: 'Banks + POS / Stripe / Noon',
        highlights: [
          'Gross-to-net gateway, commission & refund match',
          'CBUAE FX rates + realized/unrealized FX journals',
          'PDC register & supplier wire verification',
        ],
        featured: true,
      },
      {
        name: 'Backlog Bank Cleanup',
        idealFor: 'Clearing multi-month bank suspense before audit',
        volumeNote: 'One-time clean-up project',
        highlights: [
          'Multi-period historical bank & cash tie-out',
          'Intercompany & trade finance (LC/TR) matching',
          'Audit-ready reconciliation schedules',
        ],
      },
    ],
    relatedInsightSlug: 'monthly-bookkeeping-checklist-small-businesses',
  },

  'wps-payroll-gratuity-management': {
    inSimpleTerms:
      'We calculate monthly salaries, overtime, and deductions, prepare your MOHRE-compliant WPS SIF file for bank upload, issue confidential digital payslips, and track UAE Labour Law gratuity every month.',
    uaeAlertLabel: 'MOHRE WPS & Gratuity Mandate',
    uaeAlertText:
      'Late or non-compliant WPS salary transfers trigger MOHRE work-permit quota freezes and fines. Gratuity accrues at 21 days/yr (years 1–5) and 30 days/yr (5+ yrs).',
    comparisonTitle: 'Monthly Payroll & WPS Tiers',
    tiers: [
      {
        name: 'Small Team Payroll',
        idealFor: 'Startups & lean Dubai offices',
        volumeNote: '1–15 employees',
        highlights: [
          'Monthly payroll register & variance check',
          'Bank-ready MOHRE WPS SIF file',
          'Confidential digital payslips + EOSB tracking',
        ],
      },
      {
        name: 'Growing Workforce',
        idealFor: 'Trading, contracting & service SMEs',
        volumeNote: '16–50 employees',
        highlights: [
          'Overtime, commissions, loans & leave tracking',
          'WPS SIF generation + final settlement packs',
          'Monthly ledger payroll & gratuity accrual journals',
        ],
        featured: true,
      },
      {
        name: 'Large / Multi-Site Payroll',
        idealFor: 'Manpower, maritime & multi-license groups',
        volumeNote: '50+ employees',
        highlights: [
          'Department / site-wise cost allocation',
          'Segregated confidential executive payroll',
          'Mainland WPS + Free Zone / DIFC DEWS support',
        ],
      },
    ],
    relatedInsightSlug: 'what-financial-documents-uae-business-must-maintain',
  },

  'fact-erp-odoo-zoho-books-setup': {
    inSimpleTerms:
      'We set up or migrate your business onto Fact ERP, Odoo ERP, Zoho Books, Tally Prime, QuickBooks, SAP, or Oracle — with UAE VAT tax grids, clean opening balances, compliant invoice templates, and staff training.',
    uaeAlertLabel: 'Day-One UAE Tax & E-Invoicing Readiness',
    uaeAlertText:
      'Default software setups miss Emirate-wise VAT201 boxes, Dubai Customs reverse-charge codes, and 15-digit TRN fields needed for UAE E-Invoicing.',
    comparisonTitle: 'ERP Setup & Migration Options',
    tiers: [
      {
        name: 'Cloud Quick-Start',
        idealFor: 'New SMEs launching Zoho Books or QuickBooks',
        volumeNote: '1–2 week go-live',
        highlights: [
          'UAE IFRS chart of accounts & VAT tax codes',
          'TRN-compliant AED invoice & credit note templates',
          '1-on-1 team walkthrough & SOP handover',
        ],
      },
      {
        name: 'Full Migration & Cutover',
        idealFor: 'Moving off Excel or legacy desktop tools',
        volumeNote: '2–4 week implementation',
        highlights: [
          '100% tied-out opening balances, AP/AR & stock',
          'Customer/vendor TRN master data cleanup',
          'Approval workflows, period locks & staff training',
        ],
        featured: true,
      },
      {
        name: 'ERP + API & E-Invoicing',
        idealFor: 'Trading & multi-branch firms on Fact / Odoo / SAP',
        volumeNote: 'Custom architecture',
        highlights: [
          'Inventory, multi-currency & multi-branch modules',
          'API sync with POS, CRM, e-commerce & reporting',
          'Accredited ASP coordination for UAE E-Invoicing',
        ],
      },
    ],
    relatedInsightSlug: 'odoo-accounting-support-business-financial-management',
  },
};

function getFallbackInsightSlug(page: ServicePageData): string {
  const s = page.slug;
  if (s.includes('vat')) return 'vat-registration-uae-mandatory-voluntary-thresholds';
  if (s.includes('corporate-tax-computation')) return 'how-to-prepare-business-corporate-tax-filing';
  if (s.includes('corporate-tax') || s.includes('transfer-pricing') || s.includes('tax-residency')) {
    return 'uae-corporate-tax-startups-smes-guide';
  }
  if (s.includes('api-integration') || s.includes('einvoic')) {
    return 'uae-einvoicing-implementation-requirements-important-dates';
  }
  if (
    s.includes('audit') ||
    s.includes('icv') ||
    s.includes('control') ||
    s.includes('esr') ||
    s.includes('goaml') ||
    s.includes('aml') ||
    s.includes('ubo')
  ) {
    return 'what-financial-documents-uae-business-must-maintain';
  }
  if (s.includes('cash-flow') || s.includes('feasibility') || s.includes('restructuring')) {
    return 'understanding-profit-loss-balance-sheet-cash-flow';
  }
  return 'accounting-services-dubai-what-businesses-should-look-for';
}

function getCategoryDefaultTiers(page: ServicePageData): [
  ServiceScopeTier,
  ServiceScopeTier,
  ServiceScopeTier,
] {
  if (page.category === 'Tax & E-Invoicing') {
    return [
      {
        name: 'Single Filing / Setup',
        idealFor: 'One-time registration, computation, or return',
        volumeNote: 'Fixed project scope',
        highlights: [
          'Document & ledger eligibility review',
          'Reconciled FTA working papers & draft check',
          'Client sign-off walkthrough & submission guide',
        ],
      },
      {
        name: 'Ongoing Compliance',
        idealFor: 'Active VAT & Corporate Tax businesses',
        volumeNote: 'Quarterly / Annual cycle',
        highlights: [
          'Full reconciliation against general ledger & customs',
          'Deadline tracking well ahead of FTA cutoffs',
          'Indexed 5–7 year statutory audit trail archive',
        ],
        featured: true,
      },
      {
        name: 'Complex / Group Tax',
        idealFor: 'Multi-entity groups, Free Zones & ERP automation',
        volumeNote: 'Tailored advisory scope',
        highlights: [
          'Free Zone QFZP / Transfer Pricing / ASP review',
          'Multi-license tax group & ERP tax-grid sync',
          'Direct senior advisor support for FTA queries',
        ],
      },
    ];
  }

  if (page.category === 'Audit & Compliance') {
    return [
      {
        name: 'Readiness Diagnostic',
        idealFor: 'Pre-audit health check & gap list',
        volumeNote: 'Fast 1-week review',
        highlights: [
          'Trial balance & statutory register review',
          'Clear risk & missing-document checklist',
          'Action roadmap ahead of regulatory deadlines',
        ],
      },
      {
        name: 'Full File Preparation',
        idealFor: 'Complete audit schedules, ESR, or AML pack',
        volumeNote: 'End-to-end preparation',
        highlights: [
          'Reconciled lead schedules & indexed vouchers',
          'Written compliance policies & filing drafts',
          'Direct query resolution with auditors / partners',
        ],
        featured: true,
      },
      {
        name: 'Ongoing Governance',
        idealFor: 'Regulated DNFBPs, Free Zones & multi-entity firms',
        volumeNote: 'Annual / quarterly oversight',
        highlights: [
          'Continuous internal control & KYC monitoring',
          'Annual Free Zone audit partner coordination',
          'Dedicated defence files for FTA or authority reviews',
        ],
      },
    ];
  }

  // Advisory & Setup
  return [
    {
      name: 'Focused Diagnostic',
      idealFor: 'Single business decision, setup, or customs code',
      volumeNote: 'Fixed advisory sprint',
      highlights: [
        'Baseline commercial & financial review',
        'Clear UAE regulatory & cost checklist',
        'Director walkthrough with practical next steps',
      ],
    },
    {
      name: 'Full Execution Pack',
      idealFor: 'Feasibility models, cash planning, or onboarding',
      volumeNote: 'End-to-end deliverable',
      highlights: [
        'Bank- & investor-ready financial models / files',
        'Hands-on setup coordination across UAE authorities',
        'Clean integration straight into your accounting ERP',
      ],
      featured: true,
    },
    {
      name: 'Ongoing CFO Advisory',
      idealFor: 'Scaling UAE groups & cross-border structures',
      volumeNote: 'Monthly director counsel',
      highlights: [
        'Monthly cash-flow, margin & governance reviews',
        'Bank facility, restructuring, or M&A diligence support',
        'Direct access to senior Dubai leadership desk',
      ],
    },
  ];
}

/**
 * Returns a crisp, plain-English quick-brief + competitor-benchmarked scope tiers
 * for any of the 37 Dadwal & Associate service pages.
 */
export function getServiceQuickBrief(page: ServicePageData): ServiceQuickBrief {
  const explicit = EXPLICIT_SERVICE_BRIEFS[page.slug];
  if (explicit) {
    return explicit;
  }

  return {
    inSimpleTerms: page.overviewParagraphs[0],
    uaeAlertLabel: 'Key UAE Rule to Know',
    uaeAlertText: page.complianceHighlights[0],
    comparisonTitle: `Engagement Options for ${page.title}`,
    tiers: getCategoryDefaultTiers(page),
    relatedInsightSlug: getFallbackInsightSlug(page),
  };
}
