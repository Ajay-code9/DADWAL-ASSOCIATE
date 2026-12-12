export type ServiceCategoryName =
  | 'Tax & E-Invoicing'
  | 'Bookkeeping & MIS'
  | 'Advisory & Setup'
  | 'Audit & Compliance';

export type ServiceVisualKey =
  | 'taxVisual'
  | 'einvoicePrism'
  | 'corporateSeal'
  | 'ledgerSculpture'
  | 'advisoryVisual'
  | 'auditVisual'
  | 'heroOffice';

export interface ServiceKeyFact {
  label: string;
  value: string;
  note: string;
}

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceProcessStage {
  stage: string;
  title: string;
  detail: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  title: string;
  category: ServiceCategoryName;
  group: string;
  authorityTag: string;
  heroHeadline: string;
  heroLead: string;
  visualKey: ServiceVisualKey;
  showSoftwareStack?: boolean;
  keyFacts: [ServiceKeyFact, ServiceKeyFact, ServiceKeyFact];
  overviewHeading: string;
  overviewParagraphs: [string, string];
  whoNeedsThis: string[];
  complianceHighlights: string[];
  deliverables: ServiceDeliverable[];
  processStages: [
    ServiceProcessStage,
    ServiceProcessStage,
    ServiceProcessStage,
    ServiceProcessStage,
  ];
  documentsRequired: string[];
  faqs: ServiceFaqItem[];
  relatedSlugs: string[];
}
