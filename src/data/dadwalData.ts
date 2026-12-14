import heroOfficeImg from '../assets/images/hero_dubai_office_1796804101367.webp';
import auditVisualImg from '../assets/images/service_auditing_visual_1796804102487.webp';
import taxVisualImg from '../assets/images/service_tax_visual_1796804103392.webp';
import advisoryVisualImg from '../assets/images/service_advisory_visual_1796804104057.webp';
import ledgerSculptureImg from '../assets/images/dadwal_ledger_sculpture_1796815201550.webp';
import einvoicePrismImg from '../assets/images/dadwal_einvoice_prism_1796815202081.webp';
import corporateSealImg from '../assets/images/dadwal_corporate_seal_1796815203305.webp';
import directorAvatarImg from '../assets/images/ajay_dadwal_director.webp';

export const FIRM_CONTACT = {
  brandName: 'DADWAL & ASSOCIATE',
  descriptor: 'Accounting · Bookkeeping · Compliance',
  tagline: 'Empowering Business Growth Through Digital Finance.',
  slogan: 'Accurate Records · Compliant Business · Sustainable Growth',
  directorName: 'AJAY Kr. DADWAL',
  directorTitle: 'Director',
  directorHeadline:
    'Senior Finance Professional | 15+ Years | SAP FICO | QuickBooks | Tally ERP | UAE VAT & Corporate Tax | Financial Reporting | Cost Control',
  directorPhoto: directorAvatarImg,
  directorQuote: 'Your trust. Our commitment. Let’s grow together.',
  phoneDisplay: '+971 54 761 8820',
  phoneHref: 'tel:+971547618820',
  whatsappHref:
    'https://wa.me/971547618820?text=Hello%20Dadwal%20%26%20Associate%2C%20I%20would%20like%20to%20discuss%20your%20services.',
  email: 'dadwalassociate@gmail.com',
  emailHref: 'mailto:dadwalassociate@gmail.com',
  location: 'Dubai, United Arab Emirates',
  experienceHeadline: '15 Years of Experience',
  logoLightPath: '/assets/brand/da-logo-light.webp',
  logoDarkPath: '/assets/brand/da-logo-dark.webp',
} as const;

export const MEDIA_ASSETS = {
  heroOffice: heroOfficeImg,
  auditVisual: auditVisualImg,
  taxVisual: taxVisualImg,
  advisoryVisual: advisoryVisualImg,
  ledgerSculpture: ledgerSculptureImg,
  einvoicePrism: einvoicePrismImg,
  corporateSeal: corporateSealImg,
} as const;

export const CARD_PILLARS = [
  {
    index: '01',
    title: 'Accuracy You Can Trust',
    detail:
      'Books closed cleanly every cycle, bank accounts reconciled, and financial records always ready for review.',
  },
  {
    index: '02',
    title: 'Compliance You Can Rely On',
    detail:
      'UAE VAT, Corporate Tax, and statutory filings tracked well ahead of every Federal Tax Authority deadline.',
  },
  {
    index: '03',
    title: 'Dedication You Deserve',
    detail:
      'You speak directly with the specialist managing your accounts — clear written scope upfront, no surprise billing.',
  },
  {
    index: '04',
    title: 'Growth We Deliver',
    detail:
      'Odoo ERP workflows, UAE e-invoicing readiness, and plain-English monthly reports that make decisions easier.',
  },
] as const;

export const CARD_CAPABILITIES_INDEX = [
  'Accounting',
  'Book Keeping',
  'VAT Filing',
  'Corporate Tax Filings',
  'E-Invoice',
  'Tax Audit',
  'Compliance',
  'Business Advisory',
] as const;

export interface PracticeArea {
  id: string;
  serviceSlug: string;
  number: string;
  title: string;
  tagline: string;
  cardTags: string;
  summary: string;
  cadence: string;
  deliverables: string[];
  outcomeNote: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'accounting-bookkeeping',
    serviceSlug: 'monthly-bookkeeping-ledger-control',
    number: '01',
    title: 'Accounting & Bookkeeping',
    tagline: 'Your numbers, reconciled and in order.',
    cardTags: 'Accounting · Book Keeping',
    summary:
      'Dependable monthly, quarterly, or backlog bookkeeping that keeps your general ledger balanced, bank statements matched, and year-end accounts completely stress-free.',
    cadence: 'Monthly, quarterly, or backlog catch-up',
    deliverables: [
      'Monthly, quarterly, or catch-up bookkeeping',
      'General ledger maintenance & monthly closings',
      'Accounts payable and receivable tracking',
      'Bank, card, and multi-currency reconciliations',
      'Expense recording and supporting voucher indexing',
      'Inventory and cost-of-sales schedules',
      'IFRS-aligned financial statement preparation',
    ],
    outcomeNote:
      'Ideal for Dubai startups, trading firms, and growing SMEs that want clean monthly numbers without the overhead of building an in-house accounting department.',
    image: ledgerSculptureImg,
    imageAlt: 'Sculptural floating ivory accounting sheets above an open royal navy ledger',
    featured: true,
  },
  {
    id: 'einvoicing-api',
    serviceSlug: 'api-integration-erp-solutions',
    number: '02',
    title: 'API Integration & ERP Solutions',
    tagline: 'Fact ERP, Odoo & Zoho Books wired for UAE digital rules.',
    cardTags: 'API Integration · ERP · E-Invoice',
    summary:
      'End-to-end API integration, workflow automation, and UAE e-invoicing readiness across Fact ERP, Odoo ERP, Zoho Books, SAP, Tally Prime, QuickBooks, and Oracle — keeping billing and reporting in sync.',
    cadence: 'Implementation project & ongoing support',
    deliverables: [
      'API integration between Fact ERP, Odoo, Zoho Books, and business apps',
      'Accounting and invoicing workflow automation',
      'E-invoicing integration coordination with accredited ASP providers',
      'Data synchronisation between ERP, accounting, and reporting systems',
      'ERP implementation, configuration, and ongoing support',
      'Exception handling and billing-team training',
    ],
    outcomeNote:
      'Connects accounting accuracy with technical execution across Fact ERP, Odoo, Zoho Books, SAP, Tally Prime, QuickBooks, and Oracle so daily billing runs without friction.',
    image: einvoicePrismImg,
    imageAlt: 'Frosted optical glass prism and brushed antique gold architectural arches on royal navy slate',
    featured: true,
  },
  {
    id: 'vat-services',
    serviceSlug: 'quarterly-vat201-return-filing',
    number: '03',
    title: 'VAT Services & Filing',
    tagline: 'Pay only what is owed, filed on time.',
    cardTags: 'VAT Filing · Compliance',
    summary:
      'Clear, practical UAE VAT support covering registration, invoice reviews, reconciled VAT201 returns, refund claims, and straightforward FTA query assistance.',
    cadence: 'Monthly or quarterly tax periods',
    deliverables: [
      'VAT registration, TRN setup, and deregistration',
      'VAT201 return preparation and filing support',
      'Input and output tax invoice verification',
      'Sales, Dubai Customs, and ledger VAT reconciliations',
      'VAT refund claims and voluntary disclosures',
      'Fine & penalty reconsideration documentation',
      'Federal Tax Authority correspondence support',
    ],
    outcomeNote:
      'Every draft return and reconciliation sheet is shared with you for clear review and sign-off well ahead of the 28th deadline.',
    image: corporateSealImg,
    imageAlt: 'Precision brushed gold brass seal and dark navy ruler on archival cotton paper',
  },
  {
    id: 'corporate-tax',
    serviceSlug: 'corporate-tax-computation-filing',
    number: '04',
    title: 'Corporate Tax Filings',
    tagline: 'Annual tax filings built on clean books.',
    cardTags: 'Corporate Tax Filings · Compliance',
    summary:
      'End-to-end UAE Corporate Tax registration, taxable income calculations, and Small Business Relief checks grounded in accurate financial statements — no year-end scramble.',
    cadence: 'Registration & annual tax-period filing',
    deliverables: [
      'UAE Corporate Tax registration assistance',
      'Year-end financial data & schedule preparation',
      'Taxable income computations and adjustments',
      'Annual Corporate Tax return preparation support',
      'Book-to-tax reconciliations & working papers',
      'Small Business Relief & Free Zone eligibility checks',
      'Statutory tax record-keeping and archiving',
    ],
    outcomeNote:
      'Organised working papers keep your accounts aligned with Federal Decree-Law No. 47 well before the nine-month filing window closes.',
    image: taxVisualImg,
    imageAlt: 'UAE Corporate Tax analysis and financial statement review',
  },
  {
    id: 'payroll-mis',
    serviceSlug: 'wps-payroll-gratuity-management',
    number: '05',
    title: 'Payroll & Management Reporting',
    tagline: 'On-time WPS payroll and clear monthly MIS.',
    cardTags: 'Accounting · Business Advisory',
    summary:
      'Accurate monthly payroll schedules and WPS files paired with straightforward profit, cash-flow, and cost reports that founders can read and act on in minutes.',
    cadence: 'Monthly operational cycle',
    deliverables: [
      'Monthly payroll calculations and salary registers',
      'UAE WPS (Wage Protection System) file preparation',
      'End-of-service gratuity & leave accrual tracking',
      'Monthly Management Information Systems (MIS)',
      'Cash-flow forecasts and liquidity summaries',
      'Departmental margin and budget-vs-actual reports',
    ],
    outcomeNote:
      'Turns raw monthly transactions into clear leadership snapshots showing exactly where cash is coming in and where margins can improve.',
    image: advisoryVisualImg,
    imageAlt: 'Precision silver compass resting on financial blueprints',
  },
  {
    id: 'erp-audit-advisory',
    serviceSlug: 'fact-erp-odoo-zoho-books-setup',
    number: '06',
    title: 'ERP, Tax Audit & Business Support',
    tagline: 'Clean systems and audit-ready records.',
    cardTags: 'Tax Audit · Business Advisory · Compliance',
    summary:
      'Hands-on Fact ERP, Odoo, and Zoho Books setup, smooth accounting software migration, audit-ready working papers, and practical financial guidance tailored to your UAE sector.',
    cadence: 'Advisory retainer or scoped project',
    deliverables: [
      'Fact ERP, Odoo, and Zoho Books setup & configuration',
      'Clean migration from spreadsheets or legacy tools',
      'Chart-of-accounts design for trading & service firms',
      'Opening balance verification and ledger clean-up',
      'External & FTA tax audit schedule preparation',
      'Internal controls, ESR, and goAML documentation',
    ],
    outcomeNote:
      'Gives you an organised system and indexed audit files so bank reviews, free zone renewals, and tax inspections run without disruption.',
    image: auditVisualImg,
    imageAlt: 'Architectural magnifying glass inspecting structured financial sheets',
  },
];

export const SOFTWARE_EXPERTISE = [
  'Fact ERP',
  'Odoo ERP',
  'Zoho Books',
  'SAP',
  'Tally Prime',
  'QuickBooks',
  'Oracle',
] as const;

export interface DigitalFinanceStage {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  highlights: Array<{
    label: string;
    detail: string;
  }>;
  outcome: string;
}

export const DIGITAL_FINANCE_STAGES: DigitalFinanceStage[] = [
  {
    id: 'odoo-ledger',
    kicker: 'Foundation',
    title: 'ERP & Cloud Setup',
    summary:
      'Clean chart of accounts, UAE VAT tax grids, and automated invoicing inside your ERP before any API goes live.',
    highlights: [
      {
        label: 'UAE Tax Structure',
        detail: 'IFRS chart of accounts and VAT grids configured cleanly.',
      },
      {
        label: 'Workflow Automation',
        detail: 'Streamlined billing, approvals, and recurring invoices.',
      },
      {
        label: 'Verified Master Data',
        detail: '15-digit UAE TRNs and opening balances tied out.',
      },
    ],
    outcome: 'A clean ERP ledger ready for automation and UAE e-invoicing.',
  },
  {
    id: 'tax-invoice',
    kicker: 'Compliance',
    title: 'UAE Tax Invoice Rules',
    summary:
      'Every tax invoice and credit note aligned with FTA rules so documents clear validation on the first pass.',
    highlights: [
      {
        label: 'Mandatory Fields',
        detail: 'Seller/buyer TRNs, supply dates, and sequence checks.',
      },
      {
        label: 'Credit-Note Linking',
        detail: 'Automatic reference back to the original tax invoice.',
      },
      {
        label: 'AED Tax Accuracy',
        detail: '5% VAT math and Central Bank AED equivalents verified.',
      },
    ],
    outcome: 'Zero avoidable invoice rejections during busy billing cycles.',
  },
  {
    id: 'asp-register',
    kicker: 'Connectivity',
    title: 'API & Accredited ASP',
    summary:
      'Direct API integration between Fact ERP, Odoo, Zoho Books, business apps, and your chosen UAE accredited ASP.',
    highlights: [
      {
        label: 'ERP & App APIs',
        detail: 'Seamless sync across sales, accounting, and reporting.',
      },
      {
        label: 'ASP Coordination',
        detail: 'End-to-end e-invoicing setup with your accredited ASP.',
      },
      {
        label: 'Audit-Ready Trail',
        detail: 'Timestamped dispatch logs and clear exception handling.',
      },
    ],
    outcome: 'Automatic invoice sync with zero manual re-entry across systems.',
  },
  {
    id: 'vat201-sync',
    kicker: 'Go-Live',
    title: 'VAT201 Sync & Handover',
    summary:
      'Dispatched e-invoices reconciled straight into your monthly VAT201 filings, backed by simple team training.',
    highlights: [
      {
        label: 'ASP-to-VAT201 Match',
        detail: 'Every issued e-invoice ties cleanly to monthly returns.',
      },
      {
        label: 'Billing Team Training',
        detail: 'Practical walkthroughs for invoices and credit notes.',
      },
      {
        label: 'Indexed Archive',
        detail: 'Digital records organised and ready for FTA review.',
      },
    ],
    outcome: 'Confident daily invoicing backed by clean VAT and Corporate Tax records.',
  },
];

export const WORK_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Initial Discussion',
    subtitle: 'Understand your business',
    description:
      'We understand the nature of your UAE business, existing accounting arrangements, software setup, and priority compliance needs.',
  },
  {
    step: '02',
    title: 'Requirement Assessment',
    subtitle: 'Fixed scope in writing',
    description:
      'We review available information and confirm the exact scope, deliverables, timelines, and fees in writing before work begins.',
  },
  {
    step: '03',
    title: 'Client Onboarding',
    subtitle: 'Organised record setup',
    description:
      'We collect necessary information, opening balances, and supporting documents through agreed secure communication channels.',
  },
  {
    step: '04',
    title: 'Service Delivery',
    subtitle: 'Disciplined execution',
    description:
      'Our Dubai team carries out your agreed monthly bookkeeping, reconciliations, payroll, MIS reporting, or tax preparation work.',
  },
  {
    step: '05',
    title: 'Review & Communication',
    subtitle: 'Your sign-off first',
    description:
      'We walk you through draft management reports, VAT201 workings, and Corporate Tax schedules for formal approval before filing.',
  },
  {
    step: '06',
    title: 'Ongoing Support',
    subtitle: 'Year-round compliance',
    description:
      'We track your reporting cycles, statutory deadlines, and digital accounting follow-ups with one dedicated team you can call directly.',
  },
] as const;

export interface IndustrySector {
  number: string;
  name: string;
  focus: string;
  description: string;
  accountingNeeds: string;
}

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    number: '01',
    name: 'FMCG (Fast-Moving Consumer Goods)',
    focus: 'Supply, Distribution & Retail Trading',
    description:
      'Practical support for fast-moving consumer goods, wholesale distribution, sourcing, and retail supply chains operating across the UAE.',
    accountingNeeds:
      'High-volume invoice reconciliation, SKU inventory costing, credit-note controls, and distributor receivables tracking.',
  },
  {
    number: '02',
    name: 'Import & Export',
    focus: 'International Trade & Cross-Border Operations',
    description:
      'Tailored accounting for international trading companies handling global procurement, customs clearances, and multi-currency settlements.',
    accountingNeeds:
      'Dubai Customs and reverse-charge VAT verification, multi-currency bank reconciliations, and accurate landed-cost accounting.',
  },
  {
    number: '03',
    name: 'Banking & Financial Services',
    focus: 'Operational & Documentation Support',
    description:
      'Disciplined bookkeeping, financial documentation, and administrative coordination for finance-adjacent service firms in Dubai.',
    accountingNeeds:
      'Clean audit trails, IFRS-ready financial statements, statutory compliance schedules, and organised record retention.',
  },
  {
    number: '04',
    name: 'Shipping & Maritime Services',
    focus: 'Vessel Coordination & Marine Logistics',
    description:
      'Commercial finance support for shipping agencies, freight logistics, port disbursements, and marine service operators across UAE ports.',
    accountingNeeds:
      'Job-level disbursement accounting, zero-rated international transport VAT checks, and clear voyage profitability reporting.',
  },
  {
    number: '05',
    name: 'Ship Repair & Maintenance',
    focus: 'Technical Workforce & Yard Operations',
    description:
      'Project-driven accounting for vessel repair teams, technical contractors, spare-parts inventory, and dry-dock yard operations.',
    accountingNeeds:
      'Job cost tracking, subcontractor billing controls, spare-parts valuation, and timesheet-linked payroll schedules.',
  },
  {
    number: '06',
    name: 'Manpower Services',
    focus: 'Staffing & Workforce Management',
    description:
      'Structured payroll and billing alignment for recruitment, workforce supply, and staffing companies managing large active teams.',
    accountingNeeds:
      'Accurate monthly salary registers, WPS file preparation, end-of-service gratuity accruals, and client invoicing reconciliation.',
  },
  {
    number: '07',
    name: 'Integrated Business Services',
    focus: 'Multi-Sector Operational Platforms',
    description:
      'Unified financial management for multi-activity UAE groups combining trading, logistics, procurement, and commercial services.',
    accountingNeeds:
      'Consolidated multi-division MIS, unified Odoo ERP chart of accounts, and coordinated VAT and Corporate Tax filings.',
  },
];

export const MISSION_POINTS = [
  'Replace scattered spreadsheets with clean, automated digital accounting.',
  'Make UAE VAT and Corporate Tax filings straightforward and deadline-safe.',
  'Connect Fact ERP, Odoo, and Zoho Books with practical UAE E-Invoicing readiness.',
  'Deliver clear monthly numbers founders can understand without jargon.',
  'Support startups, SMEs, and established groups with honest, lasting advice.',
] as const;

export const WHY_WORK_WITH_US = [
  {
    title: '15 Years of Experience',
    description:
      'Fifteen years of practical accounting, bookkeeping, taxation, and financial management experience supporting startups, SMEs, and established UAE firms.',
  },
  {
    title: 'Business-Focused Solutions',
    description:
      'Every engagement is tailored around your exact licence structure, transaction volume, and operating goals — with fixed scope agreed in writing upfront.',
  },
  {
    title: 'Organised Financial Records',
    description:
      'Clean monthly closings, reconciled bank and supplier ledgers, and audit-indexed supporting vouchers that keep your records dependable year-round.',
  },
  {
    title: 'Compliance-Oriented Approach',
    description:
      'Structured preparation for UAE VAT201, Corporate Tax, WPS payroll, ESR, and goAML obligations well ahead of statutory deadlines.',
  },
  {
    title: 'Digital Accounting Support',
    description:
      'Hands-on workflows across Fact ERP, Odoo ERP, Zoho Books, SAP, Tally Prime, QuickBooks, and Oracle — ready for API and UAE e-invoicing coordination.',
  },
  {
    title: 'Ongoing Client Support',
    description:
      'Direct specialist communication without call centres or hand-offs — clear monthly updates and practical guidance whenever decisions arise.',
  },
] as const;

export const FIRM_VALUES = [
  'Accuracy and attention to detail',
  'Professional integrity',
  'Client-focused service',
  'Confidentiality and responsibility',
  'Continuous improvement',
  'Commitment to business growth',
] as const;

export const UAE_BUSINESS_LOCATIONS = [
  'Dubai — Mainland',
  'Dubai — Free Zone (DMCC, DIFC, JAFZA, IFZA, etc.)',
  'Abu Dhabi (Mainland / ADGM / Free Zone)',
  'Sharjah & Northern Emirates',
  'New UAE Business / Pre-Incorporation',
] as const;

export const BUSINESSES_WE_SUPPORT = [
  'Startups and new businesses setting up clean books from day one',
  'Trading, distribution, FMCG, and import-export companies across the UAE',
  'Retail and e-commerce businesses needing sales & gateway reconciliations',
  'Professional service and consulting firms seeking clear MIS reporting',
  'SMEs, mainland, and Free Zone companies using Fact ERP, Odoo, Zoho Books, SAP, or Tally Prime',
] as const;

export const UAE_COMPLIANCE_DISCIPLINES = [
  {
    title: 'Issue Valid E-Invoices',
    detail: 'Structured tax invoices and credit notes with verified TRNs and line totals.',
  },
  {
    title: 'Apply VAT Correctly',
    detail: 'Accurate treatment across 5% standard, 0% zero-rated, and exempt supplies.',
  },
  {
    title: 'Maintain Records',
    detail: 'Audit-indexed ledgers, supporting vouchers, and statutory files kept in order.',
  },
  {
    title: 'File Returns on Time',
    detail: 'Reconciled VAT201 and Corporate Tax drafts approved ahead of every FTA due date.',
  },
  {
    title: 'Avoid Penalties',
    detail: 'Proactive compliance calendars and pre-filing reviews that prevent avoidable fines.',
  },
] as const;

export const UAE_TAX_PILLARS = [
  'Stay Compliant',
  'Build Trust',
  'Grow Sustainably',
] as const;

export const ENGAGEMENT_NOTICE =
  'Each engagement begins with an agreed written proposal defining the services, deliverables, fees, timelines, and client responsibilities. Tax return preparation and filing support is provided based on information and approvals supplied by the client. Representation as a Tax Agent, statutory audit services, and other regulated activities are undertaken only where the relevant authorisation and licensing requirements are met. E-invoicing connectivity is subject to the selected accredited service provider and applicable UAE requirements.';

export const FIRM_FAQS = [
  {
    question: 'How do we get started, and do you confirm fees upfront?',
    answer:
      'Every engagement starts with a quick conversation by phone, WhatsApp, or email to understand your activity, licence type, and monthly volume. Before any work begins, we send a clear written proposal covering exact deliverables, timelines, and agreed fees — so there are no billing surprises.',
  },
  {
    question: 'Why outsource accounting instead of hiring a full-time in-house accountant?',
    answer:
      'Outsourcing gives you structured bookkeeping, UAE VAT and Corporate Tax fluency, payroll schedules, and management reporting for a fraction of the cost of salary, visa, and software overhead — with senior review built in every cycle.',
  },
  {
    question: 'Can you handle monthly bookkeeping together with UAE VAT and Corporate Tax?',
    answer:
      'Yes. Most clients prefer one connected scope where monthly or quarterly bookkeeping feeds directly into reconciled VAT201 returns, annual Corporate Tax working papers, and monthly MIS — eliminating year-end clean-up stress.',
  },
  {
    question: 'How do you make sure we never miss a UAE filing deadline?',
    answer:
      'We map your exact VAT quarters, Corporate Tax financial year, and compliance dates into an active calendar on day one. We collect documents early and send draft returns for your review and approval well before the statutory due date.',
  },
  {
    question: 'Which ERP and accounting platforms do you support for API & UAE E-Invoicing?',
    answer:
      'We work across Fact ERP, Odoo ERP, Zoho Books, SAP, Tally Prime, QuickBooks, and Oracle. We handle ERP configuration, API integration with business applications, data synchronisation, accredited ASP coordination, and billing-team training.',
  },
  {
    question: 'What if we already have an accountant or need backlog catch-up first?',
    answer:
      'Switching or catching up is very common. Whether you need a clean handover from a previous provider, opening balance verification, or several months of backlog bookkeeping reconciled, we manage the transition checklist step by step without disrupting your daily business.',
  },
] as const;
