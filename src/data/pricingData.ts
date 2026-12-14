export interface WebsitePricingSummaryItem {
  section: 'Accounting' | 'E-Invoicing' | 'Tax';
  offering: string;
  priceAed: number;
  displayWording: string;
  detail: string;
}

export type PriceCategoryId =
  | 'monthly-accounting'
  | 'vat-corporate-tax'
  | 'payroll-wps'
  | 'einvoicing-excel-api'
  | 'other-accounting';

export interface PriceListRow {
  category: string;
  categoryId: PriceCategoryId;
  service: string;
  billingBasis: 'Monthly' | 'One-time' | 'Per return' | 'Annual' | 'Per assignment' | 'From' | 'Per employee/month';
  feeAed: number;
  description: string;
  notes?: string;
}

export interface CommercialTermItem {
  title: string;
  detail: string;
}

export const PRICING_HEADER = {
  title: 'DADWAL & ASSOCIATE | UAE COMMERCIAL PRICE LIST',
  subtitle: 'Minimum launch pricing | AED | All prices exclude 5% UAE VAT',
} as const;

export const WEBSITE_PRICING_SUMMARY: WebsitePricingSummaryItem[] = [
  {
    section: 'Accounting',
    offering: 'Basic Accounting',
    priceAed: 500,
    displayWording: 'From AED 500/month',
    detail: 'Up to 50 transactions; one bank reconciliation; basic P&L; AR/AP tracking',
  },
  {
    section: 'Accounting',
    offering: 'Standard Accounting',
    priceAed: 850,
    displayWording: 'From AED 850/month',
    detail:
      'Up to 150 transactions; up to 2 bank accounts; monthly P&L and Balance Sheet; AR/AP ageing; accounting reports',
  },
  {
    section: 'Accounting',
    offering: 'Complete Accounting',
    priceAed: 1250,
    displayWording: 'From AED 1,250/month',
    detail:
      'Up to 250 transactions; bank reconciliation; MIS; inventory reconciliation; cash flow; payroll/WPS up to 5 employees',
  },
  {
    section: 'E-Invoicing',
    offering: 'Excel-to-E-Invoice setup',
    priceAed: 500,
    displayWording: 'From AED 500 one-time',
    detail: 'Excel-based onboarding and setup; ASP charges excluded',
  },
  {
    section: 'E-Invoicing',
    offering: 'API integration',
    priceAed: 1000,
    displayWording: 'From AED 1,000',
    detail: 'QuickBooks, Zoho, TallyPrime, ERP, or SAP/Oracle integration subject to API availability',
  },
  {
    section: 'E-Invoicing',
    offering: 'Monthly technical support',
    priceAed: 100,
    displayWording: 'From AED 100/month',
    detail: 'Support scope and response times to be agreed',
  },
  {
    section: 'Tax',
    offering: 'VAT return filing',
    priceAed: 350,
    displayWording: 'From AED 350/return',
    detail: 'Quarterly filing; subject to complete and timely records',
  },
  {
    section: 'Tax',
    offering: 'Corporate Tax return filing',
    priceAed: 750,
    displayWording: 'From AED 750/year',
    detail: 'Professional fee; subject to review of records and scope',
  },
];

export const PRICE_CATEGORIES: Array<{ id: PriceCategoryId; label: string }> = [
  { id: 'monthly-accounting', label: 'Monthly Accounting' },
  { id: 'vat-corporate-tax', label: 'VAT & Corporate Tax' },
  { id: 'payroll-wps', label: 'Payroll & WPS' },
  { id: 'einvoicing-excel-api', label: 'E-Invoicing – Excel & API' },
  { id: 'other-accounting', label: 'Other Accounting Services' },
];

export const UAE_COMMERCIAL_PRICE_LIST: PriceListRow[] = [
  // Monthly Accounting
  {
    category: 'Monthly Accounting',
    categoryId: 'monthly-accounting',
    service: 'Basic Accounting',
    billingBasis: 'Monthly',
    feeAed: 500,
    description: 'Up to 50 transactions; one bank reconciliation; basic P&L; AR/AP tracking',
  },
  {
    category: 'Monthly Accounting',
    categoryId: 'monthly-accounting',
    service: 'Standard Accounting',
    billingBasis: 'Monthly',
    feeAed: 850,
    description:
      'Up to 150 transactions; up to 2 bank accounts; monthly P&L and Balance Sheet; AR/AP ageing; accounting reports',
  },
  {
    category: 'Monthly Accounting',
    categoryId: 'monthly-accounting',
    service: 'Complete Accounting',
    billingBasis: 'Monthly',
    feeAed: 1250,
    description:
      'Up to 250 transactions; bank reconciliation; MIS; inventory reconciliation; cash flow; payroll/WPS up to 5 employees',
  },

  // VAT & Corporate Tax
  {
    category: 'VAT & Corporate Tax',
    categoryId: 'vat-corporate-tax',
    service: 'VAT registration',
    billingBasis: 'One-time',
    feeAed: 500,
    description: 'Professional fee; government/third-party charges excluded',
  },
  {
    category: 'VAT & Corporate Tax',
    categoryId: 'vat-corporate-tax',
    service: 'VAT return filing',
    billingBasis: 'Per return',
    feeAed: 500,
    description: 'Quarterly filing; subject to complete and timely records',
  },
  {
    category: 'VAT & Corporate Tax',
    categoryId: 'vat-corporate-tax',
    service: 'VAT deregistration',
    billingBasis: 'One-time',
    feeAed: 500,
    description: 'Professional fee; government/third-party charges excluded',
  },
  {
    category: 'VAT & Corporate Tax',
    categoryId: 'vat-corporate-tax',
    service: 'Corporate Tax registration',
    billingBasis: 'One-time',
    feeAed: 500,
    description: 'Professional fee; government/third-party charges excluded',
  },
  {
    category: 'VAT & Corporate Tax',
    categoryId: 'vat-corporate-tax',
    service: 'Corporate Tax return filing',
    billingBasis: 'Annual',
    feeAed: 500,
    description: 'Professional fee; subject to review of records and scope',
  },
  {
    category: 'VAT & Corporate Tax',
    categoryId: 'vat-corporate-tax',
    service: 'VAT review',
    billingBasis: 'Per assignment',
    feeAed: 500,
    description: 'Scope confirmed after reviewing records',
  },
  {
    category: 'VAT & Corporate Tax',
    categoryId: 'vat-corporate-tax',
    service: 'VAT voluntary disclosure',
    billingBasis: 'From',
    feeAed: 500,
    description: 'Final fee depends on complexity and records',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
  {
    category: 'VAT & Corporate Tax',
    categoryId: 'vat-corporate-tax',
    service: 'Annual financial statements',
    billingBasis: 'From',
    feeAed: 1000,
    description: 'Final fee depends on entity size and records',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
  {
    category: 'VAT & Corporate Tax',
    categoryId: 'vat-corporate-tax',
    service: 'Audit coordination',
    billingBasis: 'From',
    feeAed: 500,
    description: 'Audit firm fees excluded',
    notes: 'Starting fee; confirm final scope in written quotation',
  },

  // Payroll & WPS
  {
    category: 'Payroll & WPS',
    categoryId: 'payroll-wps',
    service: 'Up to 5 employees',
    billingBasis: 'Monthly',
    feeAed: 200,
    description: 'Payroll and WPS processing',
  },
  {
    category: 'Payroll & WPS',
    categoryId: 'payroll-wps',
    service: '6–15 employees',
    billingBasis: 'Monthly',
    feeAed: 350,
    description: 'Payroll and WPS processing',
  },
  {
    category: 'Payroll & WPS',
    categoryId: 'payroll-wps',
    service: '16–30 employees',
    billingBasis: 'Monthly',
    feeAed: 500,
    description: 'Payroll and WPS processing',
  },
  {
    category: 'Payroll & WPS',
    categoryId: 'payroll-wps',
    service: 'Additional employee',
    billingBasis: 'Per employee/month',
    feeAed: 25,
    description: 'Additional to applicable payroll package',
  },

  // E-Invoicing – Excel & API
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'Excel-to-E-Invoice setup',
    billingBasis: 'One-time',
    feeAed: 500,
    description: 'Excel-based onboarding and setup; ASP charges excluded',
  },
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'Excel template preparation',
    billingBasis: 'One-time',
    feeAed: 200,
    description: 'Template preparation',
  },
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'Invoice data mapping',
    billingBasis: 'One-time',
    feeAed: 200,
    description: 'Mapping of client invoice fields',
  },
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'Basic testing and validation',
    billingBasis: 'One-time',
    feeAed: 150,
    description: 'Test preparation and validation support',
  },
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'QuickBooks / Zoho API integration',
    billingBasis: 'From',
    feeAed: 1000,
    description: 'Subject to API availability and technical feasibility',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'TallyPrime API integration',
    billingBasis: 'From',
    feeAed: 1000,
    description: 'Subject to API availability and technical feasibility',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'ERP API integration',
    billingBasis: 'From',
    feeAed: 1500,
    description: 'Subject to API availability and technical feasibility',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'SAP / Oracle integration',
    billingBasis: 'From',
    feeAed: 3000,
    description: 'Subject to API availability and technical feasibility',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'Monthly technical support',
    billingBasis: 'Monthly',
    feeAed: 100,
    description: 'Support scope and response times to be agreed',
  },
  {
    category: 'E-Invoicing – Excel & API',
    categoryId: 'einvoicing-excel-api',
    service: 'Additional Excel processing',
    billingBasis: 'From',
    feeAed: 150,
    description: 'Depends on invoice volume and data quality',
    notes: 'Starting fee; confirm final scope in written quotation',
  },

  // Other Accounting Services
  {
    category: 'Other Accounting Services',
    categoryId: 'other-accounting',
    service: 'Historical accounts cleanup',
    billingBasis: 'From',
    feeAed: 1000,
    description: 'Final fee depends on backlog, records and complexity',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
  {
    category: 'Other Accounting Services',
    categoryId: 'other-accounting',
    service: 'Bank reconciliation only',
    billingBasis: 'Monthly',
    feeAed: 200,
    description: 'Scope and number of accounts to be agreed',
  },
  {
    category: 'Other Accounting Services',
    categoryId: 'other-accounting',
    service: 'AR/AP management',
    billingBasis: 'Monthly',
    feeAed: 350,
    description: 'Scope and transaction volume to be agreed',
  },
  {
    category: 'Other Accounting Services',
    categoryId: 'other-accounting',
    service: 'Inventory reconciliation',
    billingBasis: 'From',
    feeAed: 350,
    description: 'Depends on SKU volume and records',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
  {
    category: 'Other Accounting Services',
    categoryId: 'other-accounting',
    service: 'MIS reporting',
    billingBasis: 'Monthly',
    feeAed: 350,
    description: 'Report format and frequency to be agreed',
  },
  {
    category: 'Other Accounting Services',
    categoryId: 'other-accounting',
    service: 'Budget and cash flow preparation',
    billingBasis: 'From',
    feeAed: 500,
    description: 'Based on information supplied by client',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
  {
    category: 'Other Accounting Services',
    categoryId: 'other-accounting',
    service: 'Accounting software migration',
    billingBasis: 'From',
    feeAed: 750,
    description: 'Subject to source/target software compatibility',
    notes: 'Starting fee; confirm final scope in written quotation',
  },
];

export const COMMERCIAL_TERMS: CommercialTermItem[] = [
  {
    title: 'Currency and VAT',
    detail: 'All prices are in AED and exclusive of 5% UAE VAT.',
  },
  {
    title: 'Transaction limits',
    detail: 'Monthly accounting packages are subject to the transaction limits stated in the price list.',
  },
  {
    title: 'Payment terms',
    detail: 'Monthly fees are payable in advance.',
  },
  {
    title: 'Additional work',
    detail: 'Additional transactions, bank accounts, branches, entities and out-of-scope services are charged separately.',
  },
  {
    title: 'Third-party charges',
    detail:
      'Government fees, ASP subscriptions, invoice credits, software licences and third-party charges are excluded unless expressly stated.',
  },
  {
    title: 'E-invoicing scope',
    detail:
      'Excel conversion and API integration are subject to data quality, software/API availability and the selected ASP’s capabilities.',
  },
  {
    title: 'Final quotation',
    detail: 'Final fees are confirmed after reviewing business activity, transaction volume, software and service scope.',
  },
  {
    title: 'Engagement',
    detail: 'Services commence after written scope confirmation and acceptance of the engagement terms.',
  },
  {
    title: 'Compliance',
    detail:
      'E-invoice transmission and regulatory reporting must be handled through an appropriately accredited UAE ASP. Do not represent professional service fees as ASP or government fees.',
  },
];
