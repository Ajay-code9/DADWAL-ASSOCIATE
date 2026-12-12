export interface MenuServiceItem {
  title: string;
  category:
    | 'Tax & E-Invoicing'
    | 'Bookkeeping & MIS'
    | 'Advisory & Setup'
    | 'Audit & Compliance';
  group: string;
  summary: string;
  deliverables: string[];
  targetSection?: string;
}

export interface MegaMenuColumn {
  heading: string;
  items: string[];
}

export interface TopNavCategory {
  id: string;
  label: string;
  href?: string;
  tagline?: string;
  highlightNote?: string;
  columns?: MegaMenuColumn[];
  aboutLinks?: Array<{ label: string; href: string; detail: string }>;
}

export const HEADER_MENU_STRUCTURE: TopNavCategory[] = [
  {
    id: 'tax-einvoicing',
    label: 'Tax & E-Invoicing',
    tagline: 'UAE VAT201 filings, Corporate Tax computations, and Odoo e-invoicing readiness.',
    highlightNote: 'Every return is reconciled against your ledger and approved by you before filing.',
    columns: [
      {
        heading: 'UAE VAT & Filings',
        items: [
          'VAT Registration & TRN Setup',
          'Quarterly VAT201 Return Filing',
          'VAT Health Check & Reconciliations',
          'VAT Refund & Penalty Reconsideration',
          'VAT Deregistration & Closure',
        ],
      },
      {
        heading: 'Corporate Tax & Digital Billing',
        items: [
          'UAE Corporate Tax Registration',
          'Corporate Tax Computation & Filing',
          'API Integration & ERP Solutions',
          'Transfer Pricing Documentation',
          'Tax Residency Certificate Support',
        ],
      },
    ],
  },
  {
    id: 'bookkeeping-mis',
    label: 'Bookkeeping & MIS',
    tagline: 'Clean general ledgers, monthly reconciliations, payroll, and IFRS reporting.',
    highlightNote: 'Structured monthly retainers, quarterly reviews, or full backlog catch-up.',
    columns: [
      {
        heading: 'Ongoing Ledger & Reporting',
        items: [
          'Monthly Bookkeeping & Ledger Control',
          'Outsourced Finance Desk',
          'IFRS Financial Statements & MIS',
          'Accounting Supervision & Review',
        ],
      },
      {
        heading: 'Cleanup, Banking & Payroll',
        items: [
          'Backlog Accounts Catch-Up',
          'Bank & Multi-Currency Reconciliation',
          'WPS Payroll & Gratuity Management',
          'Fact ERP, Odoo & Zoho Books Setup',
        ],
      },
    ],
  },
  {
    id: 'advisory-setup',
    label: 'Advisory & Setup',
    tagline: 'Commercial finance guidance, budgeting, customs, and UAE entity readiness.',
    highlightNote: 'Built for Dubai trading, import-export, maritime, and growing SME groups.',
    columns: [
      {
        heading: 'Commercial & CFO Advisory',
        items: [
          'Cash Flow & Working Capital Planning',
          'Financial Feasibility & Projections',
          'Business Restructuring & Turnaround',
          'Corporate Governance Frameworks',
          'Financial Due Diligence Support',
        ],
      },
      {
        heading: 'UAE Setup & Trade Support',
        items: [
          'Mainland & Free Zone Setup Readiness',
          'Dubai Customs Code Registration',
          'Banking & Accounting Onboarding',
          'Cross-Border Structuring Support',
        ],
      },
    ],
  },
  {
    id: 'audit-compliance',
    label: 'Audit & Compliance',
    tagline: 'Audit schedules, internal controls, ESR filings, and AML compliance packs.',
    highlightNote: 'Regulated statutory audit sign-offs are coordinated with licensed audit partners.',
    columns: [
      {
        heading: 'Audit & Assurance Prep',
        items: [
          'External Audit Readiness & Schedules',
          'Internal Controls & Risk Review',
          'Free Zone Audit Coordination (DMCC, DIFC, JAFZA)',
          'ICV Readiness & Liquidation Packs',
          'FTA Tax Audit Defense Files',
        ],
      },
      {
        heading: 'UAE Statutory Compliance',
        items: [
          'Economic Substance (ESR) Assessment & Filing',
          'goAML Registration & Reporting',
          'AML Risk Assessment & KYC Policies',
          'UBO & Statutory Register Maintenance',
          'Regulatory Penalty Appeal Support',
        ],
      },
    ],
  },
  {
    id: 'our-firm',
    label: 'Our Firm',
    tagline: '15 years of accounting experience in Dubai — firm profile, sectors, and UAE insights.',
    aboutLinks: [
      {
        label: 'About Dadwal & Associate',
        href: '/about',
        detail: '15 years of experience, mission, values, and leadership in Dubai',
      },
      {
        label: 'UAE Tax & Accounting Insights',
        href: '/insights',
        detail: '12 practical guides on VAT, Corporate Tax, bookkeeping & e-invoicing',
      },
      {
        label: 'How We Work & Industries',
        href: '/how-we-work',
        detail: 'Structured 6-step process across seven core UAE operating sectors',
      },
      {
        label: 'API Integration & Scope Desk',
        href: '/api-scope-desk',
        detail: 'Readiness check, UAE statutory calendar, and scope estimator',
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact',
    href: '/contact',
  },
];

function buildServiceCatalog(): MenuServiceItem[] {
  const entries: MenuServiceItem[] = [];

  for (const cat of HEADER_MENU_STRUCTURE) {
    if (!cat.columns) continue;
    const categoryName = cat.label as MenuServiceItem['category'];

    for (const col of cat.columns) {
      for (const title of col.items) {
        let summary = `Structured ${title} support delivered by Dadwal & Associate in Dubai with reconciled records, agreed checklists, and clear written scope.`;
        let deliverables = [
          'Initial scope & document checklist review',
          'Structured preparation aligned with UAE requirements',
          'Management walkthrough and formal client approval',
          'Indexed working papers archived for statutory retention',
        ];
        let targetSection: string | undefined = '#services';

        if (
          title === 'API Integration & ERP Solutions' ||
          title === 'Fact ERP, Odoo & Zoho Books Setup'
        ) {
          summary =
            'End-to-end API integration, accounting workflow automation, and UAE e-invoicing coordination across Fact ERP, Odoo ERP, Zoho Books, SAP, Tally Prime, QuickBooks, and Oracle.';
          deliverables = [
            'API integration between Fact ERP, Odoo, Zoho Books, and business applications',
            'Accounting and invoicing workflow automation',
            'E-invoicing integration coordination with accredited ASP providers',
            'Data synchronisation between ERP, accounting, and reporting systems',
            'ERP implementation, configuration, and ongoing support',
          ];
          targetSection = '#digital-finance';
        } else if (categoryName === 'Tax & E-Invoicing') {
          summary = `Practical UAE ${title.toLowerCase()} guidance grounded in reconciled ledgers so filings, adjustments, and FTA records stay accurate and on time.`;
          deliverables = [
            'Tax-period ledger & invoice compliance review',
            'Reconciled VAT201 or Corporate Tax working papers',
            'Draft filing walkthrough for formal client sign-off',
            'Statutory deadline tracking and supporting record archival',
          ];
        } else if (categoryName === 'Bookkeeping & MIS') {
          summary = `Disciplined ${title.toLowerCase()} workflows built for UAE mainland and free zone companies seeking accurate monthly ledgers and timely MIS.`;
          deliverables = [
            'General ledger maintenance & monthly bank reconciliations',
            'Accounts payable, receivable, and expense verification',
            'IFRS-aligned management reporting (P&L, balance sheet, cash flow)',
            'Clean opening balances and year-end audit readiness',
          ];
        } else if (categoryName === 'Advisory & Setup') {
          summary = `Commercial ${title.toLowerCase()} advisory helping Dubai founders and directors structure governance, cash flow, customs, and UAE setup smoothly.`;
          deliverables = [
            'Commercial & financial baseline diagnostics',
            'Structured financial modelling or setup documentation pack',
            'Director-level review with practical execution roadmap',
            'Ongoing implementation support within agreed scope',
          ];
        } else if (categoryName === 'Audit & Compliance') {
          summary = `Comprehensive ${title} preparation and statutory documentation support in the UAE — organizing trial balances, risk files, and partner coordination cleanly.`;
          deliverables = [
            'Trial balance clean-up, audit schedules, or applicability review',
            'Internal control, ESR, or AML documentation indexing',
            'Query management and supporting commercial voucher files',
            'Coordination with licensed statutory auditors where required',
          ];
        }

        entries.push({
          title,
          category: categoryName,
          group: col.heading,
          summary,
          deliverables,
          targetSection,
        });
      }
    }
  }

  return entries;
}

export const ALL_CATALOG_SERVICES: MenuServiceItem[] = buildServiceCatalog();

export function findCatalogService(title: string): MenuServiceItem {
  const exact = ALL_CATALOG_SERVICES.find(
    (item) => item.title.toLowerCase() === title.toLowerCase()
  );
  if (exact) return exact;
  return {
    title,
    category: 'Advisory & Setup',
    group: 'Tailored UAE Engagement',
    summary: `Tailored ${title} support delivered by Dadwal & Associate in Dubai with a clear written scope before work begins.`,
    deliverables: [
      'Direct consultation with our Dubai desk',
      'Written deliverables, fees, and timeline proposal',
      'Dedicated record checklists and monthly follow-through',
    ],
  };
}
