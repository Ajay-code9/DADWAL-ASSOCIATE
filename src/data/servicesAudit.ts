import { type ServicePageData } from './servicePageTypes';

export const AUDIT_SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'external-audit-readiness-schedules',
    title: 'External Audit Readiness & Schedules',
    category: 'Audit & Compliance',
    group: 'Audit & Assurance Prep',
    authorityTag: 'IFRS Audit Preparation · Licensed Partner Coordination',
    heroHeadline: 'Turn Annual External Audits Into a Smooth, Predictable Sign-Off.',
    heroLead:
      'Complete trial-balance clean-up, IFRS financial statement drafting, indexed lead schedules, and active query management — coordinated seamlessly with licensed UAE statutory auditors.',
    visualKey: 'auditVisual',
    keyFacts: [
      {
        label: 'Mandatory For',
        value: 'QFZPs & >AED 50M',
        note: 'Required for Qualifying Free Zone Persons, AED 50M+ revenue & key Free Zones',
      },
      {
        label: 'Deliverable',
        value: 'Full Audit Binder',
        note: 'Reconciled lead schedules, IFRS disclosures & voucher index before audit starts',
      },
      {
        label: 'Audit Independence',
        value: 'Partner Coordinated',
        note: 'Statutory audit opinions issued independently by licensed UAE audit firms',
      },
    ],
    overviewHeading: 'Most audit delays happen because books are handed to auditors before schedules are tied out.',
    overviewParagraphs: [
      'Handing an unadjusted trial balance to an external auditor leads to weeks of back-and-forth queries, costly audit overruns, late Free Zone license renewals, and unnecessary audit qualifications.',
      'Dadwal & Associate prepares your entire audit readiness pack upfront — reconciling every balance-sheet account, drafting IFRS financial statements and footnotes, organizing supporting vouchers, and managing auditor queries end to end while coordinating with licensed statutory audit partners where independent sign-off is required.',
    ],
    whoNeedsThis: [
      'UAE Free Zone companies facing annual mandatory audited financial statement deadlines',
      'Qualifying Free Zone Persons (QFZPs) and >AED 50M entities needing audited statements for Corporate Tax',
      'Mainland LLCs preparing audited accounts for UAE corporate bank facilities or major tenders',
      'Finance teams wanting an experienced senior team to handle technical IFRS schedules and auditor Q&A',
    ],
    complianceHighlights: [
      'In line with UAE statutory independence rules, regulated external audit opinions are issued strictly by licensed independent audit partners.',
      'Pre-reconciled audit lead schedules typically cut external audit turnaround time by 50% or more.',
      'Clean audited statements directly reinforce bank credit standing and UAE Corporate Tax credibility.',
    ],
    deliverables: [
      {
        title: 'Year-End Trial Balance & Cut-Off Review',
        detail:
          'Verifying revenue recognition, accrued expenses, prepayments, and closing FX revaluations.',
      },
      {
        title: 'Complete Balance-Sheet Lead Schedules',
        detail:
          'Reconciled sub-schedules for fixed assets, inventory, AR/AP aging, bank confirmations, loans, and EOSB.',
      },
      {
        title: 'Draft IFRS Financial Statements & Notes',
        detail:
          'Formatted four-statement IFRS package with accounting policies and statutory footnote disclosures.',
      },
      {
        title: 'Indexed Voucher & Contract Audit Folder',
        detail:
          'Organized digital PBC (Prepared By Client) folder linking sample invoices, leases, and bank statements.',
      },
      {
        title: 'Licensed Statutory Auditor Coordination',
        detail:
          'Acting as your single point of contact to answer technical auditor questions swiftly and accurately.',
      },
      {
        title: 'Post-Audit Adjustment Posting & Lock',
        detail:
          'Posting agreed final audit journals cleanly into your ERP and locking the audited financial year.',
      },
    ],
    processStages: [
      {
        stage: 'Close',
        title: 'Pre-Audit Trial Balance Tie-Out',
        detail:
          'We clear suspense balances, reconcile banks and sub-ledgers, and check IFRS accruals and gratuity.',
      },
      {
        stage: 'Compile',
        title: 'PBC Pack & Draft Financials',
        detail:
          'We prepare all audit lead schedules, voucher folders, and draft IFRS financial statements.',
      },
      {
        stage: 'Coordinate',
        title: 'Auditor Fieldwork & Q&A',
        detail:
          'We interface directly with the licensed external auditor, resolving testing samples without pulling founders off work.',
      },
      {
        stage: 'Finalize',
        title: 'Signed Report & ERP Lock',
        detail:
          'Final adjustments are synced to your ledger, signed reports delivered, and Corporate Tax numbers locked.',
      },
    ],
    documentsRequired: [
      'Year-end trial balance and detailed general ledger export',
      'Full year bank statements and year-end bank balance confirmation details',
      'Fixed-asset register, closing stock valuation, and aged AR/AP statements',
      'Trade license, MOA, active lease contracts, loan agreements, and payroll/EOSB schedule',
      'Prior year signed audited financial statements (if not first year)',
    ],
    faqs: [
      {
        question: 'Does Dadwal & Associate sign the statutory external audit report directly?',
        answer:
          'We prepare your complete audit-ready books, IFRS statements, and PBC schedules, and coordinate regulated statutory audit opinions through licensed, authority-approved independent UAE audit partners — preserving strict statutory independence.',
      },
      {
        question: 'How early should we start preparing before our Free Zone audit deadline?',
        answer:
          'Starting 60 to 90 days before your Free Zone or Corporate Tax filing deadline ensures smooth reconciliation, bank confirmation clearance, and zero rush fees.',
      },
      {
        question: 'What if our prior year accounts were never properly reconciled?',
        answer:
          'We pair Backlog Accounts Catch-Up with External Audit Readiness so opening balances and comparative figures are verified cleanly before auditors begin.',
      },
      {
        question: 'Will audited financials automatically satisfy UAE Corporate Tax requirements?',
        answer:
          'Yes — IFRS audited financial statements provide the exact verified accounting net profit base required for Corporate Tax filing and QFZP 0% compliance.',
      },
    ],
    relatedSlugs: [
      'free-zone-audit-coordination-dmcc-difc-jafza',
      'ifrs-financial-statements-mis',
      'corporate-tax-computation-filing',
      'backlog-accounts-catch-up',
    ],
  },
  {
    slug: 'internal-controls-risk-review',
    title: 'Internal Controls & Risk Review',
    category: 'Audit & Compliance',
    group: 'Audit & Assurance Prep',
    authorityTag: 'Internal Assurance · Fraud & Leakage Prevention',
    heroHeadline: 'Spot Operational Leakage, Inventory Gaps & Control Weaknesses Early.',
    heroLead:
      'Independent review of procurement, cash handling, inventory movement, payroll, and ERP access controls — delivering practical fixes that safeguard margins across UAE operations.',
    visualKey: 'auditVisual',
    keyFacts: [
      {
        label: 'Focus Cycles',
        value: '5 Core Processes',
        note: 'Order-to-Cash, Procure-to-Pay, Inventory, Payroll & Treasury controls',
      },
      {
        label: 'Risk Scoring',
        value: 'High / Med / Low',
        note: 'Prioritized action matrix with practical owner assignments & timelines',
      },
      {
        label: 'Output',
        value: 'Executive Risk Report',
        note: 'Clear operational findings without academic jargon or bloated paperwork',
      },
    ],
    overviewHeading: 'Revenue growth hides control leakage until margins quietly evaporate.',
    overviewParagraphs: [
      'In busy Dubai trading, logistics, hospitality, and contracting firms, weak internal controls quietly bleed profit through unverified vendor price increases, stock shrinkage, unauthorized credit notes, duplicate payments, or unchecked petty cash.',
      'Dadwal & Associate performs focused, independent Internal Controls & Risk Reviews — testing real transactions across your core operational cycles and delivering concrete, easy-to-implement control upgrades that protect cash and assets.',
    ],
    whoNeedsThis: [
      'Multi-branch trading, retail, FMCG, and warehousing businesses guarding inventory & cash',
      'Absentee or busy shareholders wanting independent verification of day-to-day branch controls',
      'Rapidly scaling SMEs experiencing unexplained margin erosion or recurring ledger adjustments',
      'Boards strengthening operational governance ahead of bank financing or investor scrutiny',
    ],
    complianceHighlights: [
      'Testing real transaction samples (POs, GRNs, credit notes, bank transfers) exposes gaps that written policies miss.',
      'ERP user-access reviews eliminate dangerous single-person control over vendor setup and payment release.',
      'Periodic internal reviews reinforce external audit readiness and reduce statutory compliance surprises.',
    ],
    deliverables: [
      {
        title: 'Procure-to-Pay & Vendor Integrity Testing',
        detail:
          'Checking 3-way matching (PO, GRN, Invoice), competitive quoting, and duplicate or unauthorized vendor setups.',
      },
      {
        title: 'Order-to-Cash & Credit-Note Audit',
        detail:
          'Reviewing customer discounts, manual credit notes, overdue collections, and revenue leakage points.',
      },
      {
        title: 'Inventory & Warehouse Control Review',
        detail:
          'Evaluating stock counts, damaged-goods write-offs, perpetual ERP inventory vs. physical reality.',
      },
      {
        title: 'Payroll, Overtime & Petty Cash Check',
        detail:
          'Verifying active staff against payroll registers, overtime approvals, and cash-float reconciliations.',
      },
      {
        title: 'ERP Permissions & Banking Control Matrix',
        detail:
          'Identifying excessive admin rights, unlocked prior periods, and weak maker-checker payment rules.',
      },
      {
        title: 'Prioritized Remediation Roadmap',
        detail:
          'Clear risk-ranked report detailing exact control fixes, responsible owners, and 30/60/90-day milestones.',
      },
    ],
    processStages: [
      {
        stage: 'Scope',
        title: 'High-Risk Cycle Selection',
        detail:
          'We align with directors on the highest-exposure operational areas (cash, stock, purchasing, billing).',
      },
      {
        stage: 'Walkthrough',
        title: 'Process & ERP Inspection',
        detail:
          'We trace end-to-end workflows and inspect real user roles and approval trails inside your systems.',
      },
      {
        stage: 'Testing',
        title: 'Sample & Exception Audit',
        detail:
          'We test real invoices, stock adjustments, credit notes, and bank disbursements for control breakdowns.',
      },
      {
        stage: 'Remediate',
        title: 'Executive Report & Follow-Up',
        detail:
          'We present practical fixes to leadership and follow up 60 days later to verify control adoption.',
      },
    ],
    documentsRequired: [
      'Organization chart, key process overview, and ERP user-access listing',
      'Sample sales invoices, credit notes, purchase orders, GRNs, and vendor master list',
      'Inventory movement reports and latest physical stock-count sheets',
      'Bank signatory mandate, petty cash logs, and recent payroll registers',
    ],
    faqs: [
      {
        question: 'Can we focus the review on just one area like inventory or purchasing?',
        answer:
          'Yes. Many Dubai clients start with a focused 2-week diagnostic on Procurement & Inventory or Order-to-Cash before expanding to an annual internal control cycle.',
      },
      {
        question: 'Will our operational team feel policed during the review?',
        answer:
          'We conduct every review constructively and professionally — framing improvements around clearer workflows and risk protection rather than fault-finding.',
      },
      {
        question: 'How often should a growing SME conduct an internal controls review?',
        answer:
          'An annual or semi-annual review — or immediately after major expansion, branch opening, or ERP migration — keeps controls sharp without heavy overhead.',
      },
      {
        question: 'Do you help implement the recommended fixes afterward?',
        answer:
          'Yes. We can pair findings directly with our Corporate Governance & Accounting Supervision services to install clean SOPs and ERP approval rules.',
      },
    ],
    relatedSlugs: [
      'corporate-governance-frameworks',
      'accounting-supervision-review',
      'external-audit-readiness-schedules',
      'aml-risk-assessment-kyc-policies',
    ],
  },
  {
    slug: 'free-zone-audit-coordination-dmcc-difc-jafza',
    title: 'Free Zone Audit Coordination (DMCC, DIFC, JAFZA)',
    category: 'Audit & Compliance',
    group: 'Audit & Assurance Prep',
    authorityTag: 'UAE Free Zone Compliance · DMCC · DIFC · JAFZA · IFZA',
    heroHeadline: 'Seamless Annual Audit Preparation for Dubai & UAE Free Zone Entities.',
    heroLead:
      'Tailored IFRS financial preparation, Free Zone portal submission support, and coordination with authority-approved auditors across DMCC, DIFC, JAFZA, DAFZA, IFZA, DSO, and RAKEZ.',
    visualKey: 'heroOffice',
    keyFacts: [
      {
        label: 'Free Zones Covered',
        value: 'DMCC · DIFC · JAFZA+',
        note: 'Including DAFZA, DSO, Dubai South, IFZA, Meydan, ADGM & RAKEZ',
      },
      {
        label: 'Typical Window',
        value: '3–6 Months Post FY',
        note: 'Portal submission deadlines enforced strictly for annual license renewal',
      },
      {
        label: 'QFZP Synergy',
        value: '0% CT Alignment',
        note: 'Satisfies both Free Zone portal rules and Corporate Tax QFZP audit mandate',
      },
    ],
    overviewHeading: 'Every UAE Free Zone has its own approved-auditor roster, template, and renewal cutoff.',
    overviewParagraphs: [
      'Free Zone authorities such as DMCC, JAFZA, DIFC, DAFZA, and Dubai South enforce strict annual audited financial statement submission rules — and missing portal deadlines or submitting statements signed by a non-listed auditor triggers fines and license-renewal blocks.',
      'Dadwal & Associate prepares your reconciled IFRS accounts and authority-specific summary sheets cleanly, coordinates directly with an approved auditor on your Free Zone’s official panel, and tracks portal submission through final confirmation.',
    ],
    whoNeedsThis: [
      'DMCC, JAFZA, DAFZA, DSO, and Dubai South companies facing mandatory annual audit uploads',
      'DIFC and ADGM entities preparing IFRS financial statements for registrar & DFSA/FSRA compliance',
      'Qualifying Free Zone Persons across IFZA, Meydan, or RAKEZ needing audited financials for 0% Corporate Tax',
      'First-year Free Zone entities navigating their initial long/short statutory financial period',
    ],
    complianceHighlights: [
      'DMCC requires uploading both the Audited Financial Statements and the Auditor’s Summary Sheet via the DMCC Member Portal within 180 days of FY-end.',
      'JAFZA and DAFZA tie annual audited financials directly to smooth license renewal and good-standing certificates.',
      'Only auditors registered on the specific Free Zone’s Approved Auditor List may issue the statutory sign-off — we coordinate strictly with approved panel partners.',
    ],
    deliverables: [
      {
        title: 'Free Zone Portal Requirement & Deadline Map',
        detail:
          'Confirming exact authority deadlines, financial period dates, and mandatory portal forms.',
      },
      {
        title: 'Full Ledger Clean-Up & IFRS Financial Prep',
        detail:
          'Reconciling trial balances, bank statements, related-party accounts, and IFRS disclosures.',
      },
      {
        title: 'Approved Panel Auditor Coordination',
        detail:
          'Connecting cleanly with an authority-listed independent statutory audit partner for your specific Free Zone.',
      },
      {
        title: 'Audit Query & Confirmation Management',
        detail:
          'Handling PBC document requests, bank/AR confirmations, and technical adjustments end to end.',
      },
      {
        title: 'Free Zone Summary Sheet & Portal Upload Support',
        detail:
          'Verifying authority-specific summary forms (such as DMCC AFS summary) prior to portal submission.',
      },
      {
        title: 'Corporate Tax QFZP Audit Alignment',
        detail:
          'Ensuring your signed Free Zone audited statements support 0% Qualifying Income Corporate Tax filing.',
      },
    ],
    processStages: [
      {
        stage: 'Check',
        title: 'Authority & Period Audit',
        detail:
          'We verify your Free Zone rules, financial year-end date, and exact portal upload deadline.',
      },
      {
        stage: 'Prepare',
        title: 'Books & IFRS Pack Ready',
        detail:
          'We close your books, compile lead schedules, and draft IFRS statements ready for panel review.',
      },
      {
        stage: 'Coordinate',
        title: 'Panel Auditor Sign-Off',
        detail:
          'We coordinate fieldwork and resolve queries directly with your Free Zone-approved independent auditor.',
      },
      {
        stage: 'Submit',
        title: 'Portal Filing & Renewal Clear',
        detail:
          'We assist with authority portal submission and confirm your compliance status is clear for license renewal.',
      },
    ],
    documentsRequired: [
      'Free Zone Trade License, Certificate of Incorporation, and Share Certificate / MOA',
      'Full year trial balance, general ledger, and bank statements',
      'Active Free Zone office/warehouse lease agreement and employee visa summary',
      'Sales/purchase invoices, fixed-asset register, and prior audited report (if applicable)',
      'Free Zone member portal access details for deadline verification',
    ],
    faqs: [
      {
        question: 'Can any UAE auditor sign a DMCC or JAFZA audit report?',
        answer:
          'No. Major Free Zones such as DMCC, JAFZA, DAFZA, and DIFC maintain strict Approved Auditor Lists. We prepare your complete financial package and coordinate exclusively with approved independent panel auditors.',
      },
      {
        question: 'My IFZA / Meydan Free Zone does not force portal upload — do I still need an audit?',
        answer:
          'If you wish to claim the 0% Qualifying Free Zone Person Corporate Tax rate, UAE Ministerial Decision No. 82 mandates maintaining audited financial statements regardless of whether your Free Zone portal collects them.',
      },
      {
        question: 'What if our company was inactive with zero revenue this year?',
        answer:
          'Many Free Zones (including DMCC and JAFZA) still require a dormant or minimal-activity audited financial statement every year to renew your license without penalties.',
      },
      {
        question: 'Can you help if we already missed our Free Zone audit submission deadline?',
        answer:
          'Yes. We fast-track backlog reconciliation and approved-auditor coordination to clear compliance holds quickly.',
      },
    ],
    relatedSlugs: [
      'external-audit-readiness-schedules',
      'corporate-tax-computation-filing',
      'backlog-accounts-catch-up',
      'ifrs-financial-statements-mis',
    ],
  },
  {
    slug: 'icv-readiness-liquidation-packs',
    title: 'ICV Readiness & Liquidation Packs',
    category: 'Audit & Compliance',
    group: 'Audit & Assurance Prep',
    authorityTag: 'UAE National ICV Program · Company Closure Accounts',
    heroHeadline: 'Boost Your UAE ICV Score — Or Execute Clean Company Liquidation.',
    heroLead:
      'Dual specialist financial preparation: maximizing National In-Country Value (ICV) tender scores ahead of certifier review, and compiling clean closing accounts for compliant UAE company liquidation.',
    visualKey: 'corporateSeal',
    keyFacts: [
      {
        label: 'ICV Validity',
        value: '14 Months',
        note: 'Based on latest IFRS audited financial statements (≤2 years old)',
      },
      {
        label: 'ICV Formula',
        value: 'Local Spend + Emirati',
        note: 'Scores UAE manufacturing, local suppliers, fixed assets & local headcount',
      },
      {
        label: 'Liquidation Closure',
        value: 'Final Audit + Tax',
        note: 'Zero-balance closing statements synced with VAT & CT deregistration',
      },
    ],
    overviewHeading: 'Precision schedules make the difference in both major UAE tenders and smooth exits.',
    overviewParagraphs: [
      'Winning contracts with ADNOC, Aldar, Mubadala, Etisalat, or UAE federal entities increasingly requires a strong National ICV Certificate — yet companies routinely lose 10 to 20 valuable score points simply because local supplier invoices, UAE asset values, and Emirati/expat payroll splits are not mapped properly in their audited accounts.',
      'Similarly, closing a UAE mainland or free zone company requires a clean closing trial balance, settlement of liabilities, licensed liquidator report coordination, and synchronized VAT and Corporate Tax deregistration so directors exit with zero lingering fines.',
    ],
    whoNeedsThis: [
      'UAE suppliers, contractors, and maritime/trading firms bidding on ADNOC or government tenders',
      'Existing ICV certificate holders looking to improve their score before annual renewal',
      'Shareholders formally winding up a UAE Mainland LLC or Free Zone entity cleanly',
      'Groups retiring redundant or dormant subsidiaries following corporate restructuring',
    ],
    complianceHighlights: [
      'Official National ICV certificates are issued by MoIAT-empaneled certifying bodies based on IFRS audited financial statements — our pre-certification pack optimizes your score before submission.',
      'For liquidations, statutory liquidator reports are coordinated with licensed UAE auditors alongside mandatory 20-day VAT and 3-month CT deregistration.',
      'Zero unresolved employee WPS/EOSB balances and closed bank confirmations are verified before final license cancellation.',
    ],
    deliverables: [
      {
        title: 'ICV Score Pre-Assessment & Simulation',
        detail:
          'Modelling your projected National ICV percentage across goods, third-party spend, investment, and Emiratisation.',
      },
      {
        title: 'ICV Template & Supplier Mapping Pack',
        detail:
          'Categorizing UAE vs. overseas spend, collecting supplier ICV certificates, and tying schedules to audited financials.',
      },
      {
        title: 'MoIAT Certifying Body Coordination',
        detail:
          'Managing technical queries with your selected accredited ICV certifier until certificate issuance.',
      },
      {
        title: 'Liquidation Closing Balance Sheet Prep',
        detail:
          'Clearing receivables, settling payables/gratuity, disposing assets, and bringing closing accounts cleanly to zero.',
      },
      {
        title: 'Licensed Liquidator Report Coordination',
        detail:
          'Preparing full working papers for the statutory liquidator’s acceptance letter and final liquidation report.',
      },
      {
        title: 'Synchronized VAT & Corporate Tax Closure',
        detail:
          'Sequencing tax deregistration, bank closure, and authority clearances so no post-closure penalties accrue.',
      },
    ],
    processStages: [
      {
        stage: 'Review',
        title: 'ICV Audit or Closure Check',
        detail:
          'We review your audited financials for ICV optimization potential — or check open balances for liquidation.',
      },
      {
        stage: 'Compile',
        title: 'Structured Schedules',
        detail:
          'We build exact MoIAT ICV template workbooks or zero-balance closing liquidation statements.',
      },
      {
        stage: 'Coordinate',
        title: 'Certifier / Liquidator Review',
        detail:
          'We manage queries directly with the accredited ICV certifier or licensed UAE liquidator.',
      },
      {
        stage: 'Complete',
        title: 'Certificate or Clean Exit',
        detail:
          'You receive your verified ICV score pack — or full liquidation clearance synced with tax deregistration.',
      },
    ],
    documentsRequired: [
      'Latest audited IFRS financial statements and detailed general ledger (for ICV)',
      'Supplier spend listing with vendor ICV certificates and WPS payroll breakdown (for ICV)',
      'Board resolution for liquidation, Trade License, MOA, and closing trial balance (for Liquidation)',
      'Bank account closure confirmation, VAT TRN, and Corporate Tax TRN details (for Liquidation)',
    ],
    faqs: [
      {
        question: 'Can a newly established UAE company (<10 months old) apply for an ICV Certificate?',
        answer:
          'Yes. Companies under 10 months old without audited financials can apply using IFRS-compliant management accounts (generally valid for 9 months) prepared cleanly by our desk.',
      },
      {
        question: 'How can we legally improve our UAE ICV score?',
        answer:
          'Properly documenting UAE-based suppliers who hold their own ICV certificates, accurately reflecting UAE fixed assets, and ensuring payroll/training figures match WPS records often unlocks immediate score gains.',
      },
      {
        question: 'How long does a UAE company liquidation take?',
        answer:
          'Depending on Mainland (DED) vs. Free Zone notice periods (typically 45 days newspaper/authority notice for Mainland LLCs), full financial and tax closure generally takes 6 to 12 weeks.',
      },
      {
        question: 'Why must VAT and Corporate Tax deregistration be coordinated with liquidation?',
        answer:
          'Because cancelling your trade license without submitting timely VAT (20 business days) and Corporate Tax (3 months) deregistrations triggers up to AED 10,000+ in automatic FTA fines.',
      },
    ],
    relatedSlugs: [
      'vat-deregistration-closure',
      'external-audit-readiness-schedules',
      'business-restructuring-turnaround',
      'free-zone-audit-coordination-dmcc-difc-jafza',
    ],
  },
  {
    slug: 'fta-tax-audit-defense-files',
    title: 'FTA Tax Audit Defense Files',
    category: 'Audit & Compliance',
    group: 'Audit & Assurance Prep',
    authorityTag: 'Federal Tax Authority (FTA) · Tax Audit Support',
    heroHeadline: 'Structured, Audit-Ready Defense Files for UAE FTA Tax Inspections.',
    heroLead:
      'Preparing FTA-compliant FAF files, ledger-to-return reconciliations, invoice evidence binders, and prompt technical query responses when the Federal Tax Authority reviews your VAT or Corporate Tax filings.',
    visualKey: 'auditVisual',
    keyFacts: [
      {
        label: 'FTA Notice Window',
        value: '5–10 Business Days',
        note: 'Typical short notice given by FTA to produce structured records & FAF data',
      },
      {
        label: 'Required Export',
        value: 'FTA Audit File (FAF)',
        note: 'Standardized CSV/Excel format detailing company, ledger & invoice records',
      },
      {
        label: 'Scope Covered',
        value: 'VAT & Corporate Tax',
        note: 'Full tie-out across VAT201 returns, customs BOEs, bank inflows & CT books',
      },
    ],
    overviewHeading: 'Speed, organization, and reconciled evidence decide the outcome of an FTA tax audit.',
    overviewParagraphs: [
      'When the Federal Tax Authority issues a Tax Audit notification, businesses typically have only days to submit reconciled sales/purchase registers, FTA Audit Files (FAF), bank reconciliations, export proofs, and explanations for every box variance.',
      'Disorganized PDFs or contradictory spreadsheets invite extended audits and steep assessments. Dadwal & Associate compiles clean, cross-referenced defense packs, reconciles every variance upfront, and coordinates licensed Tax Agent representation whenever formal FTA advocacy is required.',
    ],
    whoNeedsThis: [
      'UAE businesses that have received an FTA Tax Audit notification or desk-review query',
      'High-volume trading, FMCG, and import-export companies preparing proactively before a notice arrives',
      'Businesses undergoing post-refund VAT311 verification or Voluntary Disclosure review',
      'Directors needing calm, structured technical management of FTA officer correspondence',
    ],
    complianceHighlights: [
      'Failing to provide requested accounting records in Arabic/accepted format during an FTA audit carries substantial administrative penalties.',
      'Every zero-rated export, reverse-charge import, and credit note must match official supporting proofs down to the invoice number.',
      'Where formal registered Tax Agent appearance is required, we coordinate seamlessly with licensed UAE Tax Agent partners.',
    ],
    deliverables: [
      {
        title: 'FTA Audit File (FAF) Extraction & Verification',
        detail:
          'Generating and validating the exact FTA-mandated data file from your ERP or accounting ledger.',
      },
      {
        title: 'Multi-Period VAT201 & Ledger Tie-Out',
        detail:
          'Reconciling every audited tax period against trial balances, financial statements, and bank deposits.',
      },
      {
        title: 'Sample Invoice & Export Evidence Binder',
        detail:
          'Indexing top tax invoices, supplier TRNs, bank payment proofs, and Dubai Customs exit certificates.',
      },
      {
        title: 'Variance Explanation Memos',
        detail:
          'Clear, factual technical schedules explaining timing differences, credit notes, or customs adjustments.',
      },
      {
        title: 'FTA Officer Query & Meeting Support',
        detail:
          'Fast, accurate turnaround on follow-up questions raised during desk or on-site inspections.',
      },
      {
        title: 'Post-Audit Assessment & Reconsideration Support',
        detail:
          'Reviewing draft FTA findings and preparing reconsideration dossiers if any assessment is contested.',
      },
    ],
    processStages: [
      {
        stage: 'Triage',
        title: 'Notice & Scope Assessment',
        detail:
          'We immediately analyze the FTA notification, tax periods under review, and exact submission deadline.',
      },
      {
        stage: 'Reconcile',
        title: 'FAF & Variance Tie-Out',
        detail:
          'We reconcile all returns, ledgers, customs declarations, and bank statements to spot issues first.',
      },
      {
        stage: 'Assemble',
        title: 'Indexed Defense Pack',
        detail:
          'We compile clean, clearly numbered digital binders matching every line item requested by the FTA.',
      },
      {
        stage: 'Respond',
        title: 'Submission & Follow-Through',
        detail:
          'We manage officer queries calmly until the audit closes and update internal controls for the future.',
      },
    ],
    documentsRequired: [
      'Official FTA Tax Audit notification / query letter showing periods and deadline',
      'Filed VAT201 / Corporate Tax returns and EmaraTax account statement',
      'Accounting software access, trial balances, and detailed sales/purchase ledgers',
      'Bank statements, sample tax invoices, supplier bills, and Dubai Customs BOE / exit files',
      'Audited financial statements for the reviewed tax years',
    ],
    faqs: [
      {
        question: 'We just received an FTA audit notice with a 5-day deadline — can you help urgently?',
        answer:
          'Yes. Contact our Dubai desk immediately by phone or WhatsApp. We prioritize active FTA audit timelines and can begin ledger tie-outs and document indexing the same day.',
      },
      {
        question: 'What is an FTA Audit File (FAF)?',
        answer:
          'The FAF is a standardized data file specified by the Federal Tax Authority containing company details, general ledger summary, customer/supplier masters, and line-level sales and purchase tax transactions.',
      },
      {
        question: 'What if we find an honest mistake while preparing for the audit?',
        answer:
          'Addressing discrepancies transparently with clean reconciliations and sound technical documentation results in a far smoother outcome than leaving gaps unexplained.',
      },
      {
        question: 'Can you run a mock FTA tax audit before we ever receive a notice?',
        answer:
          'Yes — our VAT Health Check & Audit Readiness review simulates an FTA audit privately so you can fix gaps early with zero stress.',
      },
    ],
    relatedSlugs: [
      'vat-health-check-reconciliations',
      'vat-refund-penalty-reconsideration',
      'regulatory-penalty-appeal-support',
      'quarterly-vat201-return-filing',
    ],
  },
  {
    slug: 'economic-substance-esr-assessment-filing',
    title: 'Economic Substance (ESR) Assessment & Filing',
    category: 'Audit & Compliance',
    group: 'UAE Statutory Compliance',
    authorityTag: 'UAE Ministry of Finance · ESR Compliance & Archival',
    heroHeadline: 'Accurate UAE Economic Substance (ESR) Applicability & Substance Reviews.',
    heroLead:
      'Reviewing historical ESR compliance periods, assessing UAE operational substance for Free Zone 0% Corporate Tax alignment, and resolving any open ESR notices or penalty appeals.',
    visualKey: 'corporateSeal',
    keyFacts: [
      {
        label: 'Statutory Shift',
        value: 'FY 2023+ Update',
        note: 'Cabinet Decision No. 98 of 2024 aligned ongoing substance with Corporate Tax',
      },
      {
        label: 'Prior Periods',
        value: 'FY 2019–2022 Open',
        note: 'Historical ESR obligations, audits & penalty waivers remain actively reviewed',
      },
      {
        label: 'Free Zone Link',
        value: 'QFZP Substance',
        note: 'Adequate UAE staff, assets & expenditure remain mandatory for 0% FZ tax',
      },
    ],
    overviewHeading: 'Stay clear on both historical ESR obligations and ongoing Free Zone substance tests.',
    overviewParagraphs: [
      'Following UAE Cabinet Decision No. 98 of 2024, standalone ESR filings were streamlined for financial years ending after 31 December 2022 — yet businesses still face active FTA reviews on earlier ESR periods (2019–2022), pending administrative penalty reconciliations, and strict ongoing "adequate substance" tests required to claim the 0% Qualifying Free Zone Person Corporate Tax rate.',
      'Dadwal & Associate reviews your historical ESR compliance record across all 9 Relevant Activities, clears open compliance questions, and documents real UAE Core Income-Generating Activities (CIGA) so your Free Zone 0% tax standing stays rock-solid.',
    ],
    whoNeedsThis: [
      'UAE companies with open or unverified historical ESR periods (2019–2022) or pending FTA inquiries',
      'Free Zone entities conducting Distribution, Headquarters, Holding, Shipping, or Service Centre activities',
      'Qualifying Free Zone Persons (QFZPs) needing formal UAE Substance documentation for Corporate Tax',
      'Groups facing legacy ESR penalty notices seeking structured waiver or appeal support',
    ],
    complianceHighlights: [
      'Under Cabinet Decision No. 98 of 2024, ESR filings apply to financial years from 1 Jan 2019 to 31 Dec 2022, while ongoing substance is enforced under UAE Corporate Tax.',
      'Qualifying Free Zone Persons must demonstrate adequate UAE employees, physical assets, and operating expenditure commensurate with their Core Income-Generating Activities.',
      'Maintaining board minutes, UAE employment records, and local expenditure schedules protects against retroactive 9% Corporate Tax reclassification.',
    ],
    deliverables: [
      {
        title: 'Relevant Activity & Historical ESR Review',
        detail:
          'Checking all 9 statutory activities across prior financial years to confirm zero unresolved MoF/FTA gaps.',
      },
      {
        title: 'Free Zone QFZP Substance Assessment',
        detail:
          'Evaluating UAE full-time staff, office premises, local opex, and CIGA execution under Corporate Tax.',
      },
      {
        title: 'Substance Documentation & Board Governance Pack',
        detail:
          'Compiling UAE board meeting templates, outsourcing oversight logs, and operational proof binders.',
      },
      {
        title: 'Historical ESR Penalty Review & Appeal Support',
        detail:
          'Checking eligibility for statutory penalty waivers/refunds under Cabinet Decision No. 98 of 2024.',
      },
      {
        title: 'FTA Substance Inquiry Management',
        detail:
          'Structured responses to authority queries on directed-and-managed tests or outsourced CIGA controls.',
      },
      {
        title: 'Annual Substance Alignment With Corporate Tax',
        detail:
          'Integrating substance verification seamlessly into your annual Corporate Tax working papers.',
      },
    ],
    processStages: [
      {
        stage: 'Review',
        title: 'Activity & History Audit',
        detail:
          'We inspect your trade license, revenue streams, and prior Ministry of Finance ESR portal history.',
      },
      {
        stage: 'Assess',
        title: 'Substance Gap Testing',
        detail:
          'We benchmark your UAE headcount, leases, operating spend, and local management control against statutory rules.',
      },
      {
        stage: 'Document',
        title: 'Substance Evidence Pack',
        detail:
          'We build a clean CIGA & substance dossier backing both historical records and ongoing Free Zone 0% CT.',
      },
      {
        stage: 'Resolve',
        title: 'Notice & Appeal Follow-Up',
        detail:
          'We help resolve any legacy ESR portal notices or penalty refund/waiver steps cleanly.',
      },
    ],
    documentsRequired: [
      'UAE Trade License, MOA, and description of actual business & group revenue streams',
      'Prior Ministry of Finance ESR notification / report confirmations (for FY 2019–2022)',
      'Financial statements, UAE office lease/Ejari, and UAE employee roster',
      'Board meeting minutes and agreements with any outsourced UAE service providers',
    ],
    faqs: [
      {
        question: 'Do UAE companies still need to file annual ESR reports for 2024 and 2025?',
        answer:
          'Under UAE Cabinet Decision No. 98 of 2024, standalone ESR Notification and Report filings are no longer required for financial years ending after 31 December 2022. However, adequate UAE economic substance remains a strict legal requirement for Free Zone companies claiming the 0% Corporate Tax rate.',
      },
      {
        question: 'What if we received an old ESR penalty for a prior year?',
        answer:
          'Cabinet Decision No. 98 of 2024 introduced relief provisions cancelling certain penalties for financial years ending after 31 December 2022. We review your exact FTA/MoF notice to confirm current liability or waiver/refund eligibility.',
      },
      {
        question: 'How does Economic Substance affect our Free Zone 0% Corporate Tax status?',
        answer:
          'To qualify as a QFZP under UAE Corporate Tax, you must perform Core Income-Generating Activities in a Free Zone with adequate assets, qualified employees, and operating expenditure — documented clearly each year.',
      },
      {
        question: 'Can outsourced UAE service providers count toward economic substance?',
        answer:
          'Yes, provided the outsourced activity is carried out within a UAE Free Zone and your company exercises documented supervision and control over those outsourced functions.',
      },
    ],
    relatedSlugs: [
      'corporate-tax-computation-filing',
      'transfer-pricing-documentation',
      'free-zone-audit-coordination-dmcc-difc-jafza',
      'regulatory-penalty-appeal-support',
    ],
  },
  {
    slug: 'goaml-registration-reporting',
    title: 'goAML Registration & Reporting',
    category: 'Audit & Compliance',
    group: 'UAE Statutory Compliance',
    authorityTag: 'UAE Financial Intelligence Unit (FIU) · DNFBP Compliance',
    heroHeadline: 'Mandatory UAE goAML Registration & Suspicious Transaction Compliance.',
    heroLead:
      'Complete UAE FIU goAML portal onboarding, Compliance Officer appointment, EOCN Sanction List registration, and ongoing reporting workflows for Dubai DNFBP sectors.',
    visualKey: 'corporateSeal',
    keyFacts: [
      {
        label: 'Regulated Sectors',
        value: 'DNFBPs in UAE',
        note: 'Real Estate brokers, Gold/Precious Metals dealers, Auditors, CSPs & Legal',
      },
      {
        label: 'Penalty Exposure',
        value: 'AED 50K–5M+',
        note: 'Severe Ministry of Economy / Free Zone fines for non-registration or lapses',
      },
      {
        label: 'Core Portals',
        value: 'goAML + EOCN',
        note: 'Dual mandatory enrollment on UAE FIU goAML and Targeted Financial Sanctions',
      },
    ],
    overviewHeading: 'Non-registration on goAML is an automatic compliance breach for UAE DNFBP businesses.',
    overviewParagraphs: [
      'Real estate brokers and developers, dealers in precious metals and gemstones (DPMS), corporate service providers (CSPs), and accounting/auditing firms in the UAE are classified as Designated Non-Financial Businesses and Professions (DNFBPs) under Federal Decree-Law No. 20 of 2018.',
      'Ministry of Economy and Free Zone (DMCC/DIFC) inspectors conduct active compliance audits checking goAML activation, EOCN automatic sanction alerts, DPMSR / REAR reporting, and Compliance Officer readiness. Dadwal & Associate gets your portals live and your reporting workflows clean.',
    ],
    whoNeedsThis: [
      'Dubai real estate brokerages, property agencies, and developers (subject to REAR reporting)',
      'Gold, bullion, diamond, and jewellery traders in Dubai Gold Souk and DMCC (DPMSR reporting)',
      'Corporate Service Providers (CSPs) and business setup consultancies across the UAE',
      'Auditors, accountants, and regulated professionals completing mandatory FIU enrollment',
    ],
    complianceHighlights: [
      'DNFBPs must register on BOTH the UAE FIU goAML portal AND the Executive Office for Control & Non-Proliferation (EOCN) sanction alert system.',
      'Real estate transactions (cash/virtual assets ≥ AED 55,000) and precious-metal cash/wire deals (≥ AED 55,000) carry mandatory FIU reporting rules (REAR / DPMSR).',
      'A qualified AML Compliance Officer must be formally appointed and documented in company records.',
    ],
    deliverables: [
      {
        title: 'DNFBP Classification & Scope Check',
        detail:
          'Confirming exact Ministry of Economy or Free Zone supervisory obligations for your trade license.',
      },
      {
        title: 'UAE FIU goAML Portal Registration',
        detail:
          'End-to-end SACM pre-registration, Google Authenticator setup, and full goAML Organization ID activation.',
      },
      {
        title: 'EOCN Automatic Sanction List Enrollment',
        detail:
          'Registering your Compliance Officer on the UAE EOCN portal for immediate Targeted Financial Sanctions (TFS) alerts.',
      },
      {
        title: 'Compliance Officer Appointment Pack',
        detail:
          'Drafting the formal authorization letter, board resolution, and role charter required by regulators.',
      },
      {
        title: 'STR, DPMSR & REAR Reporting Guidance',
        detail:
          'Clear operational triggers and submission workflows for Suspicious Transaction, Gold/Gemstone, and Real Estate reports.',
      },
      {
        title: 'Ministry of Economy Inspection Readiness Check',
        detail:
          'Confirming portal proofs, logs, and mandatory AML records are ready for unannounced regulatory reviews.',
      },
    ],
    processStages: [
      {
        stage: 'Classify',
        title: 'License & Supervisory Audit',
        detail:
          'We verify your exact DNFBP category, supervisory authority (MoE, DMCC, etc.), and portal requirements.',
      },
      {
        stage: 'Compile',
        title: 'Authorization & KYC Pack',
        detail:
          'We prepare the official Compliance Officer appointment letter, trade license, and passport/EID files.',
      },
      {
        stage: 'Activate',
        title: 'goAML & EOCN Onboarding',
        detail:
          'We complete SACM pre-registration, goAML portal activation, and EOCN sanction alert enrollment.',
      },
      {
        stage: 'Train',
        title: 'Reporting & Screening SOPs',
        detail:
          'We train your Compliance Officer on screening procedures and timely FIU reporting workflows.',
      },
    ],
    documentsRequired: [
      'Valid UAE Trade License and Memorandum of Association (MOA)',
      'Signed Authorization Letter appointing the Compliance Officer (on company letterhead)',
      'Passport, UAE Residence Visa, and Emirates ID copy of the appointed Compliance Officer',
      'Company contact details, supervisory authority details, and active email for EOCN alerts',
    ],
    faqs: [
      {
        question: 'Which UAE businesses are legally required to register on goAML?',
        answer:
          'All UAE DNFBPs — including real estate brokers/developers, dealers in precious metals and gemstones, corporate service providers, auditors/accountants, and relevant legal professionals — plus financial institutions.',
      },
      {
        question: 'Is registering on goAML alone enough to pass a Ministry of Economy AML inspection?',
        answer:
          'No. goAML registration is step one. Regulators also inspect your EOCN enrollment, written AML/CFT Policy, Enterprise-Wide Risk Assessment (EWRA), customer KYC/sanction screening logs, and staff training records.',
      },
      {
        question: 'When are DPMSR or REAR reports required on goAML?',
        answer:
          'Dealers in Precious Metals & Stones must file DPMSR reports for cash or international wire transactions ≥ AED 55,000, and Real Estate brokers/developers must file REAR reports for qualifying cash or virtual-asset property transactions ≥ AED 55,000.',
      },
      {
        question: 'How long does UAE goAML approval take?',
        answer:
          'With clean authorization letters and matching SACM details, goAML Organization ID activation typically completes within 5 to 10 business days.',
      },
    ],
    relatedSlugs: [
      'aml-risk-assessment-kyc-policies',
      'ubo-statutory-register-maintenance',
      'internal-controls-risk-review',
      'regulatory-penalty-appeal-support',
    ],
  },
  {
    slug: 'aml-risk-assessment-kyc-policies',
    title: 'AML Risk Assessment & KYC Policies',
    category: 'Audit & Compliance',
    group: 'UAE Statutory Compliance',
    authorityTag: 'UAE Ministry of Economy · AML / CFT Framework',
    heroHeadline: 'Inspection-Ready UAE AML Policies, EWRA & Customer KYC Frameworks.',
    heroLead:
      'Tailored Enterprise-Wide Risk Assessments (EWRA), AML/CFT Policy Manuals, Customer Due Diligence (CDD/EDD) templates, and staff training logs built for UAE regulatory inspections.',
    visualKey: 'auditVisual',
    keyFacts: [
      {
        label: 'Core Mandate',
        value: 'EWRA + AML Manual',
        note: 'Customized to your exact products, geographies, client types & payment channels',
      },
      {
        label: 'Client Screening',
        value: 'CDD / EDD / TFS',
        note: 'Structured KYC onboarding & UN/UAE sanction screening prior to deal closure',
      },
      {
        label: 'Record Keeping',
        value: '5 Years Minimum',
        note: 'Mandatory retention of customer KYC, screening hits & transaction files',
      },
    ],
    overviewHeading: 'Generic copy-pasted AML manuals fail Ministry of Economy inspections immediately.',
    overviewParagraphs: [
      'UAE regulators specifically check whether your Enterprise-Wide Risk Assessment (EWRA) and AML/CFT Policy reflect your actual business model — your real client nationalities, cash vs. wire payment ratios, high-risk corridors, and escalation protocols.',
      'Dadwal & Associate drafts tailored, plain-English AML/CFT frameworks, client KYC onboarding forms, Enhanced Due Diligence (EDD) checklists for PEPs/high-risk clients, and documented annual staff training records so your compliance file stands up to any supervisor inspection.',
    ],
    whoNeedsThis: [
      'Dubai real estate agencies, bullion/jewellery dealers, CSPs, and regulated DNFBPs',
      'Businesses preparing for a scheduled or upcoming Ministry of Economy or DMCC AML inspection',
      'Companies whose existing AML policy is outdated or copied from a generic template',
      'Growing UAE firms onboarding higher-value international clients requiring structured KYC screening',
    ],
    complianceHighlights: [
      'Inspectors review four pillars: EWRA risk scoring, customized AML Policy, real customer KYC/sanction screening proofs, and annual staff training.',
      'Every client and Ultimate Beneficial Owner must be screened against UN & UAE Local Terrorist Lists BEFORE onboarding or receiving funds.',
      'High-risk clients and Politically Exposed Persons (PEPs) require documented Enhanced Due Diligence (EDD) and senior management sign-off.',
    ],
    deliverables: [
      {
        title: 'Enterprise-Wide Risk Assessment (EWRA)',
        detail:
          'Quantitative inherent and residual risk scoring across customers, geographies, products, and delivery channels.',
      },
      {
        title: 'Customized UAE AML / CFT Policy & Procedures Manual',
        detail:
          'Practical, law-aligned manual tailored directly to your sector, team roles, and transaction thresholds.',
      },
      {
        title: 'CDD, EDD & Source-of-Funds KYC Templates',
        detail:
          'Ready-to-use individual and corporate client onboarding forms with UBO & PEP verification sections.',
      },
      {
        title: 'Sanctions & Screening Workflow SOP',
        detail:
          'Clear step-by-step protocol for UN/UAE TFS screening, false-positive documentation, and freezing obligations.',
      },
      {
        title: 'Annual Staff AML Training & Attendance Pack',
        detail:
          'Practical red-flag training deck, quiz, and signed attendance certificates for regulatory inspection files.',
      },
      {
        title: 'Pre-Inspection AML Compliance Health Check',
        detail:
          'Mock inspection reviewing sample client files to fix missing KYC or screening logs ahead of audits.',
      },
    ],
    processStages: [
      {
        stage: 'Assess',
        title: 'Business & Risk Discovery',
        detail:
          'We evaluate your transaction types, client jurisdictions, payment channels, and existing KYC habits.',
      },
      {
        stage: 'Draft',
        title: 'EWRA & AML Manual Build',
        detail:
          'We author your customized EWRA scoring workbook, AML/CFT policy manual, and KYC/EDD forms.',
      },
      {
        stage: 'Embed',
        title: 'Screening & File Setup',
        detail:
          'We set up clean 5-year client KYC folders, sanction-check logs, and senior approval workflows.',
      },
      {
        stage: 'Train',
        title: 'Team Training & Mock Check',
        detail:
          'We train your staff on sector red flags and verify your compliance binder is inspection-ready.',
      },
    ],
    documentsRequired: [
      'Trade License, MOA, and overview of services/products and average transaction values',
      'Summary of client types (individuals vs. corporates) and key customer geographies',
      'Payment methods accepted (bank transfer, cash, cheques, virtual assets)',
      'Existing goAML / EOCN registration proofs and staff list for training logs',
    ],
    faqs: [
      {
        question: 'How often must our Enterprise-Wide Risk Assessment (EWRA) and AML Policy be updated?',
        answer:
          'At least annually, or immediately whenever you launch a new service, enter higher-risk markets, or UAE AML regulations are updated.',
      },
      {
        question: 'Do we need specialized screening software to check sanctions lists?',
        answer:
          'While automated screening tools save time for high-volume firms, smaller DNFBPs can start with structured manual/API screening against UAE EOCN and UN lists — provided every check is timestamped and archived cleanly.',
      },
      {
        question: 'What happens if a Ministry of Economy inspector asks for customer KYC files we didn’t collect?',
        answer:
          'Running a pre-inspection health check lets you remediate active client files proactively, update UBO/sanction logs, and demonstrate strong ongoing remediation discipline.',
      },
      {
        question: 'Can you support ongoing quarterly AML compliance reviews too?',
        answer:
          'Yes. We offer periodic compliance file sampling and annual policy/EWRA refresh retainers so your Compliance Officer stays fully supported.',
      },
    ],
    relatedSlugs: [
      'goaml-registration-reporting',
      'ubo-statutory-register-maintenance',
      'corporate-governance-frameworks',
      'internal-controls-risk-review',
    ],
  },
  {
    slug: 'ubo-statutory-register-maintenance',
    title: 'UBO & Statutory Register Maintenance',
    category: 'Audit & Compliance',
    group: 'UAE Statutory Compliance',
    authorityTag: 'UAE Cabinet Decision No. 109 of 2023 · Beneficial Ownership',
    heroHeadline: 'Accurate UAE UBO, Partner & Nominee Registers — Maintained & Filed.',
    heroLead:
      'Compiling and updating Ultimate Beneficial Ownership (UBO) declarations, Register of Partners/Shareholders, and Registrar submissions across Dubai Mainland (DET) and UAE Free Zones.',
    visualKey: 'corporateSeal',
    keyFacts: [
      {
        label: 'UBO Threshold',
        value: '25%+ Ownership',
        note: 'Any natural person owning/controlling ≥25% shares, votes, or senior control',
      },
      {
        label: 'Update Window',
        value: '15 Days Max',
        note: 'Mandatory deadline to notify your Registrar after any ownership/UBO change',
      },
      {
        label: 'Penalty Risk',
        value: 'Up to AED 100K',
        note: 'Administrative fines under Cabinet Decision No. 132 of 2023 for non-compliance',
      },
    ],
    overviewHeading: 'Multi-layered corporate ownership still requires tracing all the way to real individuals.',
    overviewParagraphs: [
      'Under UAE Cabinet Decision No. 109 of 2023, every Mainland and commercial Free Zone company must maintain an internal Real Beneficiary (UBO) Register, a Register of Partners or Shareholders, and a Nominee Director Register — and report any ownership or address change within 15 days.',
      'For companies owned through foreign holding entities, trusts, or multi-tier structures, identifying the exact Ultimate Beneficial Owner(s) and keeping Registrar portals, bank KYC, and Corporate Tax ownership trees identical prevents heavy administrative fines and bank freezes.',
    ],
    whoNeedsThis: [
      'Newly licensed Dubai Mainland and Free Zone entities establishing statutory registers within 60 days',
      'Companies undergoing share transfers, partner exits, or capital changes (15-day update rule)',
      'UAE subsidiaries owned by foreign holding companies or multi-layered corporate groups',
      'Businesses refreshing UBO declarations for UAE corporate bank KYC and license renewals',
    ],
    complianceHighlights: [
      'If no individual holds 25% or more directly or indirectly, the natural person exercising ultimate control — or the Senior Managing Official — must be recorded.',
      'UBO records submitted to your Registrar, your corporate bank, and your EmaraTax Corporate Tax profile must stay 100% consistent.',
      'Registers must be kept up to date at your registered UAE office and produced promptly on Registrar request.',
    ],
    deliverables: [
      {
        title: 'Multi-Tier Ownership & UBO Trace Analysis',
        detail:
          'Mapping direct and indirect shareholding percentages through parent entities down to natural persons.',
      },
      {
        title: 'Statutory UBO & Partners Register Preparation',
        detail:
          'Compliant internal registers containing full legal names, nationalities, passport/EID details, and ownership dates.',
      },
      {
        title: 'Nominee Director & Senior Official Disclosures',
        detail:
          'Accurate recording of any nominee arrangements or Senior Management Official fallbacks where applicable.',
      },
      {
        title: 'DET / Free Zone Registrar Filing Support',
        detail:
          'Preparing clean UBO declaration forms for Dubai Mainland (DET) or your specific Free Zone portal.',
      },
      {
        title: '15-Day Change Management Updates',
        detail:
          'Promptly updating registers and authority portals following share transfers, passport renewals, or address changes.',
      },
      {
        title: 'Bank & EmaraTax Consistency Verification',
        detail:
          'Ensuring your UBO ownership chart matches bank KYC files and Corporate Tax registration records seamlessly.',
      },
    ],
    processStages: [
      {
        stage: 'Trace',
        title: 'Ownership Tree Mapping',
        detail:
          'We examine MOAs, share certificates, and parent-company registries to identify every 25%+ UBO accurately.',
      },
      {
        stage: 'Compile',
        title: 'Statutory Registers Drafting',
        detail:
          'We produce formatted UBO, Partner/Shareholder, and Nominee registers ready for company archival.',
      },
      {
        stage: 'File',
        title: 'Registrar Portal Submission',
        detail:
          'We support declaration filing with Dubai DET or your Free Zone Registrar ahead of statutory deadlines.',
      },
      {
        stage: 'Maintain',
        title: 'Ongoing Change Tracking',
        detail:
          'We keep your statutory binder synced whenever shareholdings, IDs, or licenses renew.',
      },
    ],
    documentsRequired: [
      'Current UAE Trade License, MOA / AOA, and Share Certificates',
      'Parent company incorporation & shareholder registries (if corporate shareholders exist)',
      'Passport, Emirates ID, residential address, and contact details of all UBOs and managers',
      'Details of any nominee director agreements or recent share-transfer amendments',
    ],
    faqs: [
      {
        question: 'When must a new UAE company file its initial UBO declaration?',
        answer:
          'Under UAE regulations, companies must create their UBO and Partner registers and submit UBO data to their licensing Registrar within 60 days of license issuance (or immediately at incorporation in many Free Zones).',
      },
      {
        question: 'What if a foreign company owns 100% of our Dubai entity?',
        answer:
          'A company itself cannot be the Ultimate Beneficial Owner. You must trace ownership upward through the foreign parent company to identify every natural person holding ≥25% effective ownership or control.',
      },
      {
        question: 'Do we have to update UBO records if a shareholder renews their passport or changes address?',
        answer:
          'Yes. Any change to UBO particulars or shareholding must be updated in your internal registers and notified to the Registrar within 15 days.',
      },
      {
        question: 'Are UBO registers public in the UAE?',
        answer:
          'No. UAE UBO filings are confidential and accessible strictly to licensing Registrars and authorized regulatory authorities — not published on a public searchable database.',
      },
    ],
    relatedSlugs: [
      'aml-risk-assessment-kyc-policies',
      'goaml-registration-reporting',
      'corporate-governance-frameworks',
      'banking-accounting-onboarding',
    ],
  },
  {
    slug: 'regulatory-penalty-appeal-support',
    title: 'Regulatory Penalty Appeal Support',
    category: 'Audit & Compliance',
    group: 'UAE Statutory Compliance',
    authorityTag: 'FTA Reconsideration · Regulatory Waiver & Relief Packs',
    heroHeadline: 'Calm, Evidence-Backed Appeals Against UAE Tax & Regulatory Penalties.',
    heroLead:
      'Structured case reconstruction, documentary proof bundles, and formal reconsideration or waiver submissions for UAE VAT, Corporate Tax, ESR, and administrative compliance fines.',
    visualKey: 'corporateSeal',
    keyFacts: [
      {
        label: 'FTA Reconsideration',
        value: '40 Business Days',
        note: 'Strict statutory window from official penalty notice to challenge an FTA decision',
      },
      {
        label: 'Core Approach',
        value: 'Facts + Law + Proof',
        note: 'Chronological timeline, portal logs, license records & statutory grounds',
      },
      {
        label: 'Scope Covered',
        value: 'VAT · CT · ESR · Admin',
        note: 'Registration, filing, voluntary disclosure & regulatory waiver applications',
      },
    ],
    overviewHeading: 'Emotional appeals fail — precise dates, documentary proof, and statutory grounds succeed.',
    overviewParagraphs: [
      'Unexpected UAE administrative fines — whether an AED 10,000 late Corporate Tax or VAT registration penalty, late-deregistration charges, or Voluntary Disclosure penalties — can strain SME cash flow severely.',
      'Dadwal & Associate audits the exact legal timeline behind the penalty, verifies eligibility for current FTA waiver initiatives or statutory grounds for relief, and compiles a disciplined, evidence-backed reconsideration pack (coordinating licensed representation where formal escalation is required).',
    ],
    whoNeedsThis: [
      'UAE businesses hit with AED 10,000 late Corporate Tax or VAT registration penalties',
      'Entities facing late VAT deregistration, late filing, or incorrect-return FTA fines',
      'Companies checking eligibility for FTA penalty waiver programs or installment relief',
      'Businesses responding to legacy ESR or administrative compliance fine notices',
    ],
    complianceHighlights: [
      'Missing the 40-business-day FTA reconsideration window permanently closes standard administrative appeal routes.',
      'FTA penalty waiver initiatives (such as Corporate Tax late-registration relief linked to timely first-period filing) carry strict qualification windows that must be verified carefully.',
      'All formal FTA reconsideration submissions require clean supporting evidence and Arabic/English alignment.',
    ],
    deliverables: [
      {
        title: 'Penalty Notice & Statutory Deadline Audit',
        detail:
          'Immediate review of the exact notice date, legal basis, appeal deadline, and chance of relief.',
      },
      {
        title: 'Chronological Fact & Evidence Reconstruction',
        detail:
          'Gathering portal timestamps, trade license dates, bank proofs, and authority correspondence.',
      },
      {
        title: 'FTA Waiver & Relief Eligibility Check',
        detail:
          'Evaluating active Cabinet/FTA penalty waiver programs, redetermination rules, or installment options.',
      },
      {
        title: 'Formal Reconsideration / Appeal Dossier',
        detail:
          'Drafting concise, legally grounded explanatory letters backed by cleanly indexed exhibits.',
      },
      {
        title: 'Submission & Officer Follow-Up Support',
        detail:
          'Tracking your EmaraTax reconsideration or regulatory appeal status and responding to follow-up queries.',
      },
      {
        title: 'Preventive Compliance Calendar Lock',
        detail:
          'Fixing the underlying filing or registration process so similar penalties never recur.',
      },
    ],
    processStages: [
      {
        stage: 'Review',
        title: 'Notice & Merits Assessment',
        detail:
          'We inspect the penalty notice and underlying compliance facts to give you honest feedback on appeal viability.',
      },
      {
        stage: 'Build',
        title: 'Evidence & Grounds Pack',
        detail:
          'We assemble chronological proofs, portal screenshots, reconciled ledgers, and formal submission letters.',
      },
      {
        stage: 'Submit',
        title: 'Reconsideration Filing',
        detail:
          'After your review and sign-off, the dossier is submitted within the statutory deadline (with licensed coordination where needed).',
      },
      {
        stage: 'Track',
        title: 'Decision & Ledger Update',
        detail:
          'We follow up through formal FTA/regulator decision and post any approved waiver or adjustment to your books.',
      },
    ],
    documentsRequired: [
      'Official FTA or regulatory penalty notification PDF and EmaraTax ledger statement',
      'Trade license(s), MOA, and historical registration / deregistration applications',
      'Chronological supporting evidence (portal submission logs, error tickets, medical/force-majeure proofs, etc.)',
      'Copies of relevant filed VAT201 or Corporate Tax returns',
    ],
    faqs: [
      {
        question: 'Can the AED 10,000 UAE Corporate Tax late-registration penalty be waived?',
        answer:
          'The UAE FTA announced a targeted waiver initiative for eligible taxable persons who missed registration provided they file their first Corporate Tax return (or annual declaration) within 7 months of the end of their first tax period. We verify your exact eligibility and timeline.',
      },
      {
        question: 'How long does the FTA take to decide on a reconsideration request?',
        answer:
          'The Federal Tax Authority typically reviews and issues a formal decision within 40 business days from receiving a complete reconsideration request.',
      },
      {
        question: 'Do we have to pay the penalty before submitting a reconsideration?',
        answer:
          'You do not need to pay the contested penalty upfront to submit an initial FTA Reconsideration request — though paying or resolving underlying undisputed tax principal stops ongoing late-payment penalties.',
      },
      {
        question: 'What if our initial reconsideration request is rejected?',
        answer:
          'If strong factual and legal grounds remain, the next statutory step is escalation to the Tax Dispute Resolution Committee (TDRC) within 40 business days, which we coordinate alongside licensed tax/legal specialists.',
      },
    ],
    relatedSlugs: [
      'vat-refund-penalty-reconsideration',
      'fta-tax-audit-defense-files',
      'economic-substance-esr-assessment-filing',
      'uae-corporate-tax-registration',
    ],
  },
];
