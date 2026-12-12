import { type ServicePageData } from './servicePageTypes';

export const TAX_SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'vat-registration-trn-setup',
    title: 'VAT Registration & TRN Setup',
    category: 'Tax & E-Invoicing',
    group: 'UAE VAT & Filings',
    authorityTag: 'Federal Tax Authority (FTA) · UAE VAT Law',
    heroHeadline: 'UAE VAT Registration & TRN Setup Done Right First Time.',
    heroLead:
      'Complete EmaraTax preparation, turnover threshold verification, and TRN activation for Dubai mainland and free zone businesses — avoiding the AED 10,000 late-registration penalty.',
    visualKey: 'corporateSeal',
    keyFacts: [
      {
        label: 'Mandatory Threshold',
        value: 'AED 375,000',
        note: 'Taxable supplies & imports over the past 12 months or next 30 days',
      },
      {
        label: 'Voluntary Threshold',
        value: 'AED 187,500',
        note: 'Available for growing entities wanting early input VAT recovery',
      },
      {
        label: 'Late Registration Fine',
        value: 'AED 10,000',
        note: 'Fixed FTA administrative penalty for missing the 30-day window',
      },
    ],
    overviewHeading: 'Clear eligibility checks before anything is submitted to the FTA.',
    overviewParagraphs: [
      'Registering for Value Added Tax in the UAE requires more than uploading a trade license on EmaraTax. Misstating your effective registration date, business activity codes, customs numbers, or bank IBAN routinely triggers FTA clarification delays or backdated tax assessments.',
      'Dadwal & Associate reviews your 12-month sales ledger, signed contracts, and Dubai Customs records before filing — ensuring your Tax Registration Number (TRN), VAT invoice templates, and ERP tax codes are ready on the exact day your registration takes effect.',
    ],
    whoNeedsThis: [
      'UAE mainland LLCs and commercial trading firms crossing AED 375,000 in taxable turnover',
      'Free zone entities supplying goods or services to UAE mainland customers',
      'Startups and importers crossing AED 187,500 in taxable expenses seeking voluntary TRN setup',
      'Multi-entity UAE groups evaluating VAT Tax Group registration for intercompany relief',
    ],
    complianceHighlights: [
      'Registration must be submitted within 30 days of crossing the AED 375,000 mandatory threshold.',
      'Designated Free Zones follow special VAT rules on goods — services remain subject to standard UAE VAT rules.',
      'Tax invoices must display your 15-digit TRN, AED VAT breakdown, and sequential numbering from day one.',
    ],
    deliverables: [
      {
        title: 'Threshold & Effective Date Verification',
        detail:
          'Month-by-month turnover and import analysis confirming mandatory or voluntary eligibility and the exact statutory effective date.',
      },
      {
        title: 'EmaraTax Portal Profile & Application',
        detail:
          'Accurate preparation of legal entity details, shareholder schedules, bank IBAN proof, and customs registration links.',
      },
      {
        title: 'Turnover Declaration Letter Drafting',
        detail:
          'Signed, letterhead-ready monthly revenue schedule aligned directly with your invoices and bank statements.',
      },
      {
        title: 'FTA Clarification Query Handling',
        detail:
          'Prompt, structured responses to any additional information requests raised by the Federal Tax Authority during review.',
      },
      {
        title: 'TRN Certificate & Tax Period Mapping',
        detail:
          'Verification of your issued TRN certificate and setup of your monthly or quarterly VAT201 filing calendar.',
      },
      {
        title: 'Tax Invoice & ERP Code Alignment',
        detail:
          'Review of your sales invoice layout and 5%, 0%, and exempt tax codes across Odoo, Zoho Books, Fact ERP, or Tally.',
      },
    ],
    processStages: [
      {
        stage: 'Assessment',
        title: 'Turnover & License Review',
        detail:
          'We verify your trade license activity, 12-month sales and imports, and whether standalone or VAT group registration fits best.',
      },
      {
        stage: 'Documentation',
        title: 'Declaration & Evidence Pack',
        detail:
          'We compile your turnover declaration, contract proofs, customs codes, and shareholder KYC into a clean FTA submission file.',
      },
      {
        stage: 'Submission',
        title: 'EmaraTax Filing & Follow-Up',
        detail:
          'Your application is reviewed with you before submission, and we track FTA status until your 15-digit TRN is approved.',
      },
      {
        stage: 'Activation',
        title: 'Invoice & Calendar Handover',
        detail:
          'We share compliant UAE tax invoice templates and map every upcoming VAT201 return deadline onto your compliance calendar.',
      },
    ],
    documentsRequired: [
      'Valid UAE Trade License (Mainland or Free Zone)',
      'Memorandum of Association (MOA) or Certificate of Incorporation',
      'Passport and Emirates ID copies of owners, partners, and authorised signatory',
      '12-month monthly sales summary supported by sample invoices or bank statements',
      'Company bank account IBAN letter & registered UAE office Ejari / lease copy',
      'Dubai Customs code / import-export registration certificate (if applicable)',
    ],
    faqs: [
      {
        question: 'When is VAT registration mandatory in the UAE?',
        answer:
          'Registration is mandatory once your taxable supplies and imports exceed AED 375,000 over the previous 12 months, or are expected to exceed AED 375,000 within the next 30 days. You must apply within 30 days of crossing the threshold.',
      },
      {
        question: 'Can a UAE Free Zone company register for VAT?',
        answer:
          'Yes. Free zone companies — including those in Designated Zones — are subject to UAE VAT registration rules whenever their taxable turnover exceeds the threshold, even if many of their exports are zero-rated at 0%.',
      },
      {
        question: 'How long does the FTA take to approve a TRN application?',
        answer:
          'Standard EmaraTax applications typically take between 5 and 20 business days when documentation is clean and consistent. Missing IBAN proofs or mismatched revenue schedules are the main cause of delays.',
      },
      {
        question: 'Should we register voluntarily before crossing AED 375,000?',
        answer:
          'If your taxable supplies or taxable expenses exceed AED 187,500 and you sell primarily to VAT-registered B2B clients or incur significant setup VAT, voluntary registration lets you recover input VAT legitimately.',
      },
    ],
    relatedSlugs: [
      'quarterly-vat201-return-filing',
      'vat-health-check-reconciliations',
      'uae-corporate-tax-registration',
      'dubai-customs-code-registration',
    ],
  },
  {
    slug: 'quarterly-vat201-return-filing',
    title: 'Quarterly VAT201 Return Filing',
    category: 'Tax & E-Invoicing',
    group: 'UAE VAT & Filings',
    authorityTag: 'Federal Tax Authority (FTA) · VAT201 Compliance',
    heroHeadline: 'Reconciled VAT201 Filings Approved Ahead of Every 28th Deadline.',
    heroLead:
      'Every sales invoice, purchase bill, and Dubai Customs reverse-charge entry verified against your general ledger before a single VAT201 box is submitted.',
    visualKey: 'taxVisual',
    showSoftwareStack: true,
    keyFacts: [
      {
        label: 'Statutory Filing Due',
        value: '28th of Month',
        note: 'Following the end of each quarterly or monthly VAT tax period',
      },
      {
        label: 'Standard UAE Rate',
        value: '5% / 0% / Exempt',
        note: 'Emirate-wise standard supplies, exports, and reverse-charge checks',
      },
      {
        label: 'Record Retention',
        value: '5 Years Minimum',
        note: 'Indexed tax invoices, credit notes, and customs exit certificates',
      },
    ],
    overviewHeading: 'Accurate VAT201 returns start with ledger reconciliation, not last-minute spreadsheets.',
    overviewParagraphs: [
      'Many VAT errors happen when returns are prepared solely from bank totals or unverified purchase sheets — missing Emirate-level reporting, claiming blocked entertainment or motor expenses, or overlooking automated Dubai Customs import VAT populated in Box 6.',
      'We reconcile your sales register, purchase ledger, credit notes, and FTA customs portal figures each cycle, walking you through the exact net VAT payable or refundable for written approval well ahead of the 28th.',
    ],
    whoNeedsThis: [
      'VAT-registered UAE trading, FMCG, and service companies filing quarterly or monthly',
      'Importers and exporters needing Dubai Customs reverse-charge and zero-rated export matching',
      'Businesses tired of rushing VAT calculations in the final 48 hours before the FTA deadline',
      'Multi-branch UAE companies requiring accurate Emirate-wise output VAT allocation',
    ],
    complianceHighlights: [
      'Late VAT201 submission triggers an immediate AED 1,000 penalty (AED 2,000 for repeat offences within 24 months).',
      'Input VAT cannot be recovered without a compliant tax invoice bearing the supplier TRN and valid tax breakdown.',
      'Zero-rated exports require official customs exit certificates and commercial transport proofs kept on file.',
    ],
    deliverables: [
      {
        title: 'Output VAT & Emirate-Wise Allocation',
        detail:
          'Verification of 5% standard supplies, 0% zero-rated exports, exempt income, and credit notes by Emirate.',
      },
      {
        title: 'Input VAT Eligibility Screening',
        detail:
          'Invoice-by-invoice review removing blocked expenses (entertainment, non-commercial vehicles, non-TRN bills).',
      },
      {
        title: 'Reverse-Charge & Dubai Customs Matching',
        detail:
          'Reconciliation of FTA auto-populated import declarations (Box 6) and overseas service reverse charges (Box 3).',
      },
      {
        title: 'General Ledger to VAT201 Reconciliation',
        detail:
          'Tie-out between trial balance VAT control accounts and every draft VAT201 box before submission.',
      },
      {
        title: 'Client Walkthrough & Filing Support',
        detail:
          'Plain-English summary of payable or refundable VAT for your approval, followed by timely EmaraTax filing support.',
      },
      {
        title: 'Indexed Period Archive Pack',
        detail:
          'Structured digital folder with VAT workings, filing acknowledgement, and payment receipt ready for any future FTA audit.',
      },
    ],
    processStages: [
      {
        stage: 'Collection',
        title: 'Early Period Cutoff',
        detail:
          'Within the first week after your tax period ends, we gather sales, purchases, credit notes, and customs reports.',
      },
      {
        stage: 'Verification',
        title: 'Invoice & Customs Reconciliation',
        detail:
          'We verify supplier TRNs, reverse-charge entries, and export proofs while reconciling totals directly to your books.',
      },
      {
        stage: 'Approval',
        title: 'Draft VAT201 Sign-Off',
        detail:
          'You receive a clear draft return and payable/refund summary well ahead of the 28th for formal sign-off.',
      },
      {
        stage: 'Filing',
        title: 'Submission & Archive',
        detail:
          'Once approved, the return is submitted on EmaraTax, payment guidance is shared, and all working papers are archived.',
      },
    ],
    documentsRequired: [
      'Sales register and issued tax invoices / credit notes for the tax period',
      'Purchase register with supplier tax invoices and expense receipts',
      'Bank statements covering the tax period',
      'Dubai Customs import declarations & export exit certificates',
      'Trial balance and VAT control ledger extract from your accounting software',
      'Prior period VAT201 return acknowledgement (for first-time onboarding)',
    ],
    faqs: [
      {
        question: 'When are UAE VAT201 returns and payments due?',
        answer:
          'Both the VAT201 return filing and payment of net VAT due must reach the Federal Tax Authority by the 28th day of the month following the end of your assigned tax period.',
      },
      {
        question: 'What happens if our supplier invoice does not show a valid TRN?',
        answer:
          'Under UAE VAT law, input VAT can only be recovered on compliant tax invoices containing the supplier’s valid TRN and required details. We flag non-compliant bills early so you can request corrected invoices before filing.',
      },
      {
        question: 'How do you handle imports shown automatically on EmaraTax?',
        answer:
          'We reconcile your Dubai Customs BOE declarations against Box 6 of the EmaraTax portal and make necessary Box 7 adjustments where customs records differ from actual business imports.',
      },
      {
        question: 'Do we review the VAT calculation before it is filed?',
        answer:
          'Always. We never file without your review. You receive a clear VAT summary and ledger reconciliation sheet for written approval ahead of every deadline.',
      },
    ],
    relatedSlugs: [
      'vat-health-check-reconciliations',
      'vat-refund-penalty-reconsideration',
      'monthly-bookkeeping-ledger-control',
      'api-integration-erp-solutions',
    ],
  },
  {
    slug: 'vat-health-check-reconciliations',
    title: 'VAT Health Check & Reconciliations',
    category: 'Tax & E-Invoicing',
    group: 'UAE VAT & Filings',
    authorityTag: 'FTA Audit Readiness · VAT Diagnostic Review',
    heroHeadline: 'Find and Fix VAT Discrepancies Before the FTA Finds Them.',
    heroLead:
      'A forensic period-by-period review matching your filed VAT201 returns against audited financials, bank inflows, and Dubai Customs records — with clear voluntary disclosure guidance where required.',
    visualKey: 'auditVisual',
    keyFacts: [
      {
        label: 'Lookback Scope',
        value: 'Up to 5 Years',
        note: 'Covers standard FTA statutory audit window across prior VAT periods',
      },
      {
        label: 'Disclosure Threshold',
        value: 'AED 10,000',
        note: 'Errors above AED 10,000 require formal Form VAT211 Voluntary Disclosure',
      },
      {
        label: 'Output Deliverable',
        value: 'Risk & Fix Report',
        note: 'Box-by-box variance schedule with prioritized remediation actions',
      },
    ],
    overviewHeading: 'Eliminate hidden compliance gaps built up across past quarters.',
    overviewParagraphs: [
      'When businesses switch accountants, grow rapidly, or migrate ERPs, small VAT mismatches quietly accumulate — unreconciled output VAT against financial statement revenue, unverified export zero-rating, or duplicated input claims.',
      'Our VAT Health Check simulates an FTA desk audit in a private, constructive setting. We pinpoint exact variances, quantify exposure, and guide clean Voluntary Disclosures or process fixes so your VAT control account ties to the dirham.',
    ],
    whoNeedsThis: [
      'Businesses preparing for an upcoming FTA VAT audit or VAT refund claim',
      'Companies onboarding after years of spreadsheet-based or fragmented bookkeeping',
      'Importers, exporters, and e-commerce firms with complex zero-rated or reverse-charge supplies',
      'Directors wanting confidence that prior VAT filings align with Corporate Tax financials',
    ],
    complianceHighlights: [
      'Voluntary Disclosures submitted before an FTA audit notification carry significantly lower penalties than post-audit assessments.',
      'Revenue declared in Corporate Tax returns is increasingly cross-checked against cumulative VAT201 filings.',
      'Reconciling VAT control accounts eliminates unexplained balance-sheet liabilities during external audits.',
    ],
    deliverables: [
      {
        title: 'VAT201 vs. Financial Statements Tie-Out',
        detail:
          'Annual reconciliation of total revenue and expenses in your trial balance against all filed VAT201 returns.',
      },
      {
        title: 'Sample Tax Invoice & Credit Note Audit',
        detail:
          'Verification of mandatory UAE invoice fields, sequential numbering, and AED currency conversion compliance.',
      },
      {
        title: 'Input VAT & Reverse-Charge Stress Test',
        detail:
          'Identification of blocked input claims, missing supplier TRNs, and unrecorded overseas service reverse charges.',
      },
      {
        title: 'Export & Customs Evidence Check',
        detail:
          'Confirmation that every zero-rated export is backed by valid customs exit certificates and shipping documents.',
      },
      {
        title: 'Voluntary Disclosure (VAT211) Preparation',
        detail:
          'Drafting of corrective schedules and supporting narrative letters whenever material prior-period errors are identified.',
      },
      {
        title: 'ERP Tax Mapping Remediation',
        detail:
          'Correcting tax codes and posting workflows inside your accounting software so errors do not recur.',
      },
    ],
    processStages: [
      {
        stage: 'Extraction',
        title: 'Historical Data Pull',
        detail:
          'We gather filed VAT201 returns, trial balances, sales/purchase ledgers, and EmaraTax customs records.',
      },
      {
        stage: 'Diagnostic',
        title: 'Variance & Sample Testing',
        detail:
          'We run full ledger-to-return reconciliations and test high-value invoices, credit notes, and export files.',
      },
      {
        stage: 'Briefing',
        title: 'Findings & Exposure Walkthrough',
        detail:
          'You receive a prioritized risk report separating minor procedural fixes from material variances.',
      },
      {
        stage: 'Remediation',
        title: 'Corrections & Controls',
        detail:
          'We assist with Voluntary Disclosure files where needed and lock down clean ERP tax rules going forward.',
      },
    ],
    documentsRequired: [
      'Copies of previously filed VAT201 returns and EmaraTax ledger statement',
      'Audited or management financial statements and trial balances for reviewed years',
      'Detailed sales, purchase, and credit-note registers in Excel/ERP export',
      'Sample customer tax invoices, supplier bills, and export exit certificates',
      'Dubai Customs BOE import summary reports',
    ],
    faqs: [
      {
        question: 'When should a business run a VAT Health Check?',
        answer:
          'Ideally once a year before finalizing Corporate Tax accounts, before submitting a VAT refund claim, after changing accountants, or before an expected FTA review.',
      },
      {
        question: 'What if the health check discovers an error in an old VAT return?',
        answer:
          'If the net tax impact is under AED 10,000, UAE rules generally allow correcting it in the next VAT201 return. Above AED 10,000, we help prepare a clean Voluntary Disclosure (VAT211) with full supporting schedules.',
      },
      {
        question: 'Will this disrupt our daily accounting team?',
        answer:
          'No. We work primarily from exported ledgers, prior returns, and sample PDFs, keeping interviews brief and focused.',
      },
      {
        question: 'Does the review cover Corporate Tax alignment too?',
        answer:
          'Yes — reconciling VAT turnover with your P&L revenue directly strengthens your UAE Corporate Tax working papers and prevents authority mismatch queries.',
      },
    ],
    relatedSlugs: [
      'quarterly-vat201-return-filing',
      'fta-tax-audit-defense-files',
      'vat-refund-penalty-reconsideration',
      'backlog-accounts-catch-up',
    ],
  },
  {
    slug: 'vat-refund-penalty-reconsideration',
    title: 'VAT Refund & Penalty Reconsideration',
    category: 'Tax & E-Invoicing',
    group: 'UAE VAT & Filings',
    authorityTag: 'Federal Tax Authority (FTA) · VAT311 & Reconsideration',
    heroHeadline: 'Recover Excess Input VAT & Challenge Avoidable Penalties Properly.',
    heroLead:
      'Structured Form VAT311 refund packs and well-evidenced FTA reconsideration requests built on reconciled invoices and clear legal grounds.',
    visualKey: 'corporateSeal',
    keyFacts: [
      {
        label: 'Refund Application',
        value: 'Form VAT311',
        note: 'Standard EmaraTax claim backed by top-value invoice & export schedules',
      },
      {
        label: 'Reconsideration Window',
        value: '40 Business Days',
        note: 'Statutory window from FTA penalty notification to submit reconsideration',
      },
      {
        label: 'FTA Review Cycle',
        value: '20–40 Business Days',
        note: 'Typical review timeframe once complete supporting packs are verified',
      },
    ],
    overviewHeading: 'Refund claims trigger scrutiny — thorough documentation wins approval.',
    overviewParagraphs: [
      'Exporters, zero-rated logistics firms, and capital-intensive startups frequently accumulate substantial excess input VAT credits. Submitting a VAT311 refund without pre-verifying your top invoices, payment proofs, and export exit documents often invites rejection or a full VAT audit.',
      'Similarly, challenging an FTA administrative penalty requires factual precision within strict statutory timelines. Dadwal & Associate compiles clean, indexed evidence bundles and formal reconsideration representations that give your application the strongest footing.',
    ],
    whoNeedsThis: [
      'UAE exporters and international shipping/trading firms holding large refundable VAT balances',
      'Businesses with significant setup, fit-out, or machinery input VAT credits',
      'Companies facing administrative penalties for late registration, filing, or technical EmaraTax errors',
      'Groups requiring structured follow-up on pending or previously rejected VAT311 claims',
    ],
    complianceHighlights: [
      'Before claiming a VAT refund, every underlying invoice and payment proof for the top transactions must be verified.',
      'FTA reconsideration requests must be filed in Arabic/English with formal legal reasoning within 40 business days.',
      'Bank IBAN validation letters stamped by your UAE bank are mandatory before FTA releases refund disbursements.',
    ],
    deliverables: [
      {
        title: 'Pre-Claim Refund Audit & Risk Check',
        detail:
          'Verification of refundable balances, supplier TRNs, and export evidence before triggering FTA review.',
      },
      {
        title: 'VAT311 Schedule & Invoice Pack Compilation',
        detail:
          'Formatting of the FTA-mandated Excel summary and PDF bundle of top sales, purchases, and payment proofs.',
      },
      {
        title: 'Bank IBAN & Settlement Verification',
        detail:
          'Checking stamped UAE bank validation letters so approved refunds transfer smoothly without bounce-backs.',
      },
      {
        title: 'FTA Penalty Reconsideration Dossier',
        detail:
          'Timeline reconstruction, documentary proof of genuine cause, and formal reconsideration submission support.',
      },
      {
        title: 'FTA Officer Query Management',
        detail:
          'Coordinated, fast turnaround on supplemental document requests raised during refund or penalty assessment.',
      },
      {
        title: 'Ledger Accounting for Refunds & Waivers',
        detail:
          'Clean journal entries posting approved refunds or penalty waivers back into your books.',
      },
    ],
    processStages: [
      {
        stage: 'Review',
        title: 'Balance & Grounds Audit',
        detail:
          'We verify your refundable VAT ledger or review the exact FTA penalty notice and statutory deadline window.',
      },
      {
        stage: 'Compilation',
        title: 'Evidence & Schedule Pack',
        detail:
          'We assemble invoice bundles, bank payment proofs, export exit certificates, and formal explanatory letters.',
      },
      {
        stage: 'Filing',
        title: 'EmaraTax Submission',
        detail:
          'After your review and sign-off, the VAT311 refund or reconsideration pack is filed cleanly on EmaraTax.',
      },
      {
        stage: 'Resolution',
        title: 'Query Follow-Up & Settlement',
        detail:
          'We monitor FTA queries until refund disbursement or formal penalty decision is issued and posted to your ledger.',
      },
    ],
    documentsRequired: [
      'EmaraTax VAT credit statement or official FTA penalty notification notice',
      'Top-value tax invoices (sales & purchases) with corresponding bank payment proofs',
      'Stamped UAE bank IBAN validation letter (for VAT refunds)',
      'Dubai Customs export exit certificates and bills of lading (for exporters)',
      'Chronological proof supporting reconsideration grounds (portal logs, license dates, correspondence)',
    ],
    faqs: [
      {
        question: 'Does applying for a VAT refund always trigger an FTA review?',
        answer:
          'Almost every VAT311 claim undergoes a targeted FTA verification of your top input invoices and zero-rated exports. Preparing a clean pre-audited evidence pack makes that review smooth and fast.',
      },
      {
        question: 'Can excess VAT credit be carried forward instead of refunded?',
        answer:
          'Yes. If you expect payable VAT in upcoming quarters, carrying the credit forward is simpler. If you are a regular exporter or hold a large trapped credit, a formal VAT311 refund unlocks cash flow.',
      },
      {
        question: 'What is the deadline to submit a penalty reconsideration request?',
        answer:
          'A reconsideration request must generally be filed within 40 business days from the date you were notified of the FTA decision or penalty.',
      },
      {
        question: 'Do you coordinate licensed representation if formal escalation is required?',
        answer:
          'Yes. We prepare the complete accounting and evidence pack, and where formal Tax Agent representation or TDRC escalation is needed, we coordinate with authorised licensed partners.',
      },
    ],
    relatedSlugs: [
      'vat-health-check-reconciliations',
      'fta-tax-audit-defense-files',
      'regulatory-penalty-appeal-support',
      'quarterly-vat201-return-filing',
    ],
  },
  {
    slug: 'vat-deregistration-closure',
    title: 'VAT Deregistration & Closure',
    category: 'Tax & E-Invoicing',
    group: 'UAE VAT & Filings',
    authorityTag: 'Federal Tax Authority (FTA) · TRN Closure',
    heroHeadline: 'Clean VAT Deregistration Without Lingering Monthly Penalties.',
    heroLead:
      'Timely TRN cancellation, final VAT201 return preparation, and deemed-supply asset checks for UAE businesses ceasing trade or falling below statutory thresholds.',
    visualKey: 'corporateSeal',
    keyFacts: [
      {
        label: 'Filing Window',
        value: '20 Business Days',
        note: 'Deadline to apply once trading ceases or deregistration trigger occurs',
      },
      {
        label: 'Late Closure Penalty',
        value: 'AED 1,000 / Month',
        note: 'Accrues monthly up to AED 10,000 for delayed VAT deregistration',
      },
      {
        label: 'Final Settlement',
        value: 'Final VAT201',
        note: 'Includes closing inventory & fixed-asset deemed supply checks',
      },
    ],
    overviewHeading: 'Cancelling your trade license does not automatically cancel your VAT obligations.',
    overviewParagraphs: [
      'One of the costliest surprises for exiting UAE business owners is discovering AED 10,000+ in accumulated fines months after cancelling a license because the TRN remained active on EmaraTax.',
      'Dadwal & Associate manages the complete VAT deregistration sequence — verifying cessation dates, valuing remaining stock or assets for deemed supplies, filing your final VAT201 return, and securing formal FTA closure confirmation.',
    ],
    whoNeedsThis: [
      'UAE mainland and free zone companies undergoing trade license cancellation or liquidation',
      'Businesses that have stopped making taxable supplies and do not expect to resume within 12 months',
      'Active entities whose 12-month taxable turnover has permanently fallen below AED 187,500',
      'Group companies exiting a VAT Tax Group following restructuring or sale',
    ],
    complianceHighlights: [
      'VAT deregistration must be submitted within 20 business days of the triggering event to avoid AED 1,000/month fines.',
      'Remaining inventory and fixed assets on hand where input VAT was previously reclaimed may trigger output VAT as deemed supplies.',
      'All pending VAT returns and administrative penalties must be settled before the FTA finalizes TRN cancellation.',
    ],
    deliverables: [
      {
        title: 'Eligibility & Cessation Date Audit',
        detail:
          'Confirming mandatory vs. voluntary deregistration rules and exact effective date to protect against late fines.',
      },
      {
        title: 'Closing Asset & Inventory Deemed-Supply Check',
        detail:
          'Review of unsold stock and fixed assets on the cancellation date to calculate accurate final VAT adjustments.',
      },
      {
        title: 'EmaraTax Deregistration Application',
        detail:
          'Submission of liquidation letters, board resolutions, and financial turnover statements on EmaraTax.',
      },
      {
        title: 'Final VAT201 Return & Liability Clearance',
        detail:
          'Preparation and filing support for your closing VAT return and settlement of any remaining FTA balance.',
      },
      {
        title: 'FTA Follow-Up & Closure Certificate',
        detail:
          'Responding to officer queries until formal pre-approval and final VAT deregistration certificate are issued.',
      },
      {
        title: 'Statutory 5-Year Closing Archive',
        detail:
          'Bundled archive of all historical VAT returns and closing working papers for mandatory UAE retention.',
      },
    ],
    processStages: [
      {
        stage: 'Assessment',
        title: 'Trigger & Liability Check',
        detail:
          'We verify your license cancellation or low-turnover proof and check EmaraTax for any open returns or balances.',
      },
      {
        stage: 'Application',
        title: 'Deregistration Filing',
        detail:
          'We prepare your financial declaration, board resolution, and supporting letters and file within the 20-day window.',
      },
      {
        stage: 'Final Return',
        title: 'Closing VAT201 Settlement',
        detail:
          'Once FTA grants pre-approval, we prepare your final tax period return including any deemed-supply adjustments.',
      },
      {
        stage: 'Closure',
        title: 'Certificate & Archive',
        detail:
          'We confirm zero EmaraTax balance, retrieve your official deregistration confirmation, and hand over the 5-year archive.',
      },
    ],
    documentsRequired: [
      'Trade license cancellation certificate or official liquidation letter (if closing)',
      'Board resolution approving company closure or VAT deregistration',
      'Signed monthly turnover report for the last 12 months',
      'Closing trial balance, fixed-asset register, and inventory schedule',
      'EmaraTax portal access and prior VAT return acknowledgements',
    ],
    faqs: [
      {
        question: 'How soon must we apply for VAT deregistration after closing our company?',
        answer:
          'You must submit your VAT deregistration application within 20 business days of ceasing taxable supplies or starting official license cancellation. Delays incur AED 1,000 per month up to AED 10,000.',
      },
      {
        question: 'Can we deregister if our business is still open but sales dropped?',
        answer:
          'Yes, if your taxable supplies and imports over the previous 12 months fell below AED 187,500 (voluntary threshold) and you expect the next 30 days to stay below it — provided at least 12 months have passed if you registered voluntarily.',
      },
      {
        question: 'Do we still need to file VAT returns while deregistration is being processed?',
        answer:
          'Yes. Until the FTA approves your deregistration and issues the final tax period, you must continue filing scheduled returns to prevent automatic late-filing fines.',
      },
      {
        question: 'What about Corporate Tax deregistration when closing a UAE entity?',
        answer:
          'Corporate Tax also requires a separate deregistration within 3 months of cessation. We can coordinate both VAT and Corporate Tax closures together cleanly.',
      },
    ],
    relatedSlugs: [
      'icv-readiness-liquidation-packs',
      'uae-corporate-tax-registration',
      'vat-health-check-reconciliations',
      'quarterly-vat201-return-filing',
    ],
  },
  {
    slug: 'uae-corporate-tax-registration',
    title: 'UAE Corporate Tax Registration',
    category: 'Tax & E-Invoicing',
    group: 'Corporate Tax & Digital Billing',
    authorityTag: 'Federal Decree-Law No. 47 · UAE Corporate Tax',
    heroHeadline: 'Mandatory UAE Corporate Tax Registration Across Mainland & Free Zones.',
    heroLead:
      'Accurate EmaraTax Corporate Tax registration, license-date deadline verification, and financial year mapping — protecting your business from the AED 10,000 late-registration penalty.',
    visualKey: 'taxVisual',
    keyFacts: [
      {
        label: 'Applies To',
        value: 'All UAE Entities',
        note: 'Mandatory for mainland LLCs, Free Zone companies, and qualifying branches',
      },
      {
        label: 'Late Penalty',
        value: 'AED 10,000',
        note: 'Fixed FTA penalty for missing your license-month or 3-month new-entity deadline',
      },
      {
        label: 'New Incorporations',
        value: 'Within 3 Months',
        note: 'Deadline from date of incorporation for newly formed UAE juridical persons',
      },
    ],
    overviewHeading: 'Every UAE company must register — even Free Zone entities and zero-revenue businesses.',
    overviewParagraphs: [
      'A widespread misconception in Dubai is that Free Zone companies, Small Business Relief claimants, or startups earning below AED 375,000 do not need a Corporate Tax Registration Number. Under Federal Decree-Law No. 47 and FTA Decision No. 3 of 2024, registration is mandatory regardless of profit level.',
      'Dadwal & Associate verifies your exact statutory deadline, aligns your financial year and ownership records on EmaraTax, and issues a clean Corporate Tax readiness roadmap for your first return.',
    ],
    whoNeedsThis: [
      'Newly incorporated Dubai mainland and free zone entities within their 3-month registration window',
      'Existing UAE companies that have not yet obtained their Corporate Tax TRN',
      'Free Zone companies seeking Qualifying Free Zone Person (QFZP) status planning',
      'Foreign entities with a UAE branch, permanent establishment, or UAE-sourced real estate income',
    ],
    complianceHighlights: [
      'Corporate Tax TRN is completely separate from your VAT TRN — holding a VAT number does not register you for Corporate Tax.',
      'Free Zone companies must register and file annual returns to preserve 0% Qualifying Income eligibility.',
      'Financial year dates entered during registration directly set your annual 9-month return deadline.',
    ],
    deliverables: [
      {
        title: 'Statutory Deadline & Entity Classification Check',
        detail:
          'Confirmation of exact registration due date based on license issuance date, legal form, and ownership.',
      },
      {
        title: 'EmaraTax Corporate Tax Application',
        detail:
          'Complete preparation of trade license, MOA ownership tree, signatory IDs, and financial year parameters.',
      },
      {
        title: 'Free Zone & Small Business Relief Pre-Assessment',
        detail:
          'Initial evaluation of whether your entity qualifies for 0% QFZP rates or Small Business Relief (revenue ≤ AED 3M).',
      },
      {
        title: 'FTA Clarification Management',
        detail:
          'Prompt resolution of any EmaraTax review questions regarding shareholder tiers or parent group links.',
      },
      {
        title: 'Corporate Tax TRN Certificate & Filing Calendar',
        detail:
          'Delivery of your official CT TRN alongside your exact 9-month return filing and payment schedule.',
      },
      {
        title: 'Penalty Waiver / Reconsideration Guidance',
        detail:
          'Practical guidance on current FTA late-registration waiver conditions when onboarding overdue entities.',
      },
    ],
    processStages: [
      {
        stage: 'Eligibility',
        title: 'License & Ownership Audit',
        detail:
          'We verify your earliest trade license issuance date, MOA shareholding, and statutory financial year-end.',
      },
      {
        stage: 'Preparation',
        title: 'EmaraTax Dossier Assembly',
        detail:
          'We organize trade licenses, branch records, Emirates IDs, and authorized signatory proofs into one clean file.',
      },
      {
        stage: 'Submission',
        title: 'Portal Filing & Approval',
        detail:
          'Your application is reviewed with you before filing and monitored until your Corporate Tax TRN is issued.',
      },
      {
        stage: 'Readiness',
        title: 'First-Year Compliance Map',
        detail:
          'We map your bookkeeping, IFRS financial statement, and 9-month Corporate Tax filing calendar.',
      },
    ],
    documentsRequired: [
      'Valid UAE Trade License (plus all active branch licenses if applicable)',
      'Memorandum of Association (MOA) / Articles of Association showing shareholding %',
      'Certificate of Incorporation / Share Certificate',
      'Passport and Emirates ID copies of all shareholders (≥25%) and authorised manager',
      'Company contact details, UAE registered address, and financial year-end confirmation',
    ],
    faqs: [
      {
        question: 'My company is in a Dubai Free Zone — do I still have to register for Corporate Tax?',
        answer:
          'Yes. All UAE juridical persons, including Free Zone companies eligible for the 0% Qualifying Income rate, are legally required to register for Corporate Tax and file an annual return.',
      },
      {
        question: 'We already have a VAT TRN. Are we automatically registered for Corporate Tax?',
        answer:
          'No. Corporate Tax requires a separate registration on EmaraTax and issues a distinct Corporate Tax TRN.',
      },
      {
        question: 'What is the deadline for newly formed UAE companies?',
        answer:
          'A newly incorporated UAE juridical person must submit its Corporate Tax registration application within 3 months of its date of incorporation.',
      },
      {
        question: 'What if we missed our registration deadline?',
        answer:
          'Register immediately to stop further compliance exposure. We also check eligibility for applicable FTA penalty waiver initiatives linked to timely first-period Corporate Tax filing.',
      },
    ],
    relatedSlugs: [
      'corporate-tax-computation-filing',
      'transfer-pricing-documentation',
      'ifrs-financial-statements-mis',
      'vat-registration-trn-setup',
    ],
  },
  {
    slug: 'corporate-tax-computation-filing',
    title: 'Corporate Tax Computation & Filing',
    category: 'Tax & E-Invoicing',
    group: 'Corporate Tax & Digital Billing',
    authorityTag: 'Federal Decree-Law No. 47 · Annual CT Return',
    heroHeadline: 'Audit-Ready UAE Corporate Tax Computations Built on Clean IFRS Books.',
    heroLead:
      'End-to-end taxable income calculations, Small Business Relief & Free Zone QFZP checks, book-to-tax adjustments, and annual return preparation within the 9-month filing window.',
    visualKey: 'taxVisual',
    showSoftwareStack: true,
    keyFacts: [
      {
        label: 'UAE Tax Brackets',
        value: '0% / 9%',
        note: '0% on taxable income up to AED 375,000; 9% above AED 375,000',
      },
      {
        label: 'Small Business Relief',
        value: '≤ AED 3M Revenue',
        note: 'Available for eligible resident businesses on tax periods ending on or before 31 Dec 2026',
      },
      {
        label: 'Filing & Payment Due',
        value: '9 Months Post FY',
        note: 'Single annual return and settlement due 9 months after financial year-end',
      },
    ],
    overviewHeading: 'Your Corporate Tax return is only as strong as the financial statements underneath it.',
    overviewParagraphs: [
      'UAE Corporate Tax starts with accounting net profit prepared under IFRS (or IFRS for SMEs), then applies strict statutory adjustments — disallowed entertainment (50%), administrative fines, non-arm’s-length owner drawings, unrealized gains elections, and interest deduction limits.',
      'Dadwal & Associate closes your year-end accounts cleanly, models every election (including Small Business Relief, Free Zone Qualifying Income, and transitional rules), and walks you through transparent working papers before filing.',
    ],
    whoNeedsThis: [
      'Mainland UAE companies completing their first or subsequent Corporate Tax financial years',
      'Free Zone companies verifying Qualifying vs. Non-Qualifying Income and de minimis thresholds',
      'Resident SMEs under AED 3M revenue electing Small Business Relief properly on EmaraTax',
      'Owner-managed firms needing clear treatment of director remuneration and related-party balances',
    ],
    complianceHighlights: [
      'Even when electing Small Business Relief (0% tax), you MUST file your annual Corporate Tax return within 9 months.',
      'Audited financial statements are mandatory for businesses with revenue exceeding AED 50M and for all Qualifying Free Zone Persons.',
      'Corporate Tax working papers and supporting ledgers must be retained for 7 years following the end of the tax period.',
    ],
    deliverables: [
      {
        title: 'Year-End Financial Statement & Trial Balance Review',
        detail:
          'Verification that revenue, accruals, depreciation, and provisions follow IFRS / IFRS for SMEs standards.',
      },
      {
        title: 'Book-to-Tax Computation Schedule',
        detail:
          'Line-by-line calculation of add-backs (fines, 50% entertainment, personal expenses) and exempt income.',
      },
      {
        title: 'Small Business Relief & Free Zone QFZP Analysis',
        detail:
          'Evaluation of optimal statutory elections, qualifying activity tests, and 5% / AED 5M de minimis checks.',
      },
      {
        title: 'Connected Persons & Related-Party Schedule',
        detail:
          'Review of director salaries, shareholder loans, and intercompany charges for arm’s-length compliance.',
      },
      {
        title: 'Annual CT Return Preparation & Filing Support',
        detail:
          'Complete EmaraTax return drafting, management walkthrough, sign-off, and timely filing support.',
      },
      {
        title: '7-Year Indexed Tax Working Paper File',
        detail:
          'Comprehensive tax computation binder archived cleanly to answer any future FTA desk inquiry.',
      },
    ],
    processStages: [
      {
        stage: 'Close',
        title: 'Year-End Accounts Tie-Out',
        detail:
          'We verify your trial balance, reconciliations, and IFRS financial statements as the clean base for tax computation.',
      },
      {
        stage: 'Compute',
        title: 'Adjustments & Elections',
        detail:
          'We compute taxable income, test Small Business Relief or Free Zone QFZP rules, and review related-party disclosures.',
      },
      {
        stage: 'Review',
        title: 'Director Walkthrough & Sign-Off',
        detail:
          'You review the exact tax computation, payable amount, and elections in plain English before any filing.',
      },
      {
        stage: 'Submit',
        title: 'Filing & 7-Year Archival',
        detail:
          'We support EmaraTax return filing, confirm payment settlement, and hand over your complete statutory working file.',
      },
    ],
    documentsRequired: [
      'Corporate Tax TRN certificate and Trade License copy',
      'Final or audited IFRS financial statements and detailed trial balance',
      'General ledger extracts for entertainment, fines, donations, and owner/related-party accounts',
      'Fixed-asset register and depreciation schedule',
      'Copies of filed VAT201 returns for annual revenue reconciliation',
      'Details of related-party transactions, loans, and Free Zone qualifying contracts (if applicable)',
    ],
    faqs: [
      {
        question: 'If our annual profit is below AED 375,000, do we still have to file a return?',
        answer:
          'Yes. Every registered UAE taxable person must file an annual Corporate Tax return within 9 months of their financial year-end — even if tax payable is AED 0.',
      },
      {
        question: 'Can we claim Small Business Relief automatically?',
        answer:
          'No — it must be explicitly elected when filing your Corporate Tax return, and your revenue must not exceed AED 3,000,000 in the current and prior relevant tax periods. Note that Free Zone QFZPs cannot elect SBR.',
      },
      {
        question: 'Are owner salaries deductible for UAE Corporate Tax?',
        answer:
          'Yes, provided the payment to a Connected Person reflects arm’s-length market value for the services actually performed and is documented cleanly in payroll/agreements.',
      },
      {
        question: 'Do we need audited financials to file UAE Corporate Tax?',
        answer:
          'Audited financial statements are mandatory if your revenue exceeds AED 50 million or if you are claiming Qualifying Free Zone Person (0%) status. Even below that threshold, IFRS-aligned statements are required.',
      },
    ],
    relatedSlugs: [
      'uae-corporate-tax-registration',
      'transfer-pricing-documentation',
      'ifrs-financial-statements-mis',
      'external-audit-readiness-schedules',
    ],
  },
  {
    slug: 'api-integration-erp-solutions',
    title: 'API Integration & ERP Solutions',
    category: 'Tax & E-Invoicing',
    group: 'Corporate Tax & Digital Billing',
    authorityTag: 'UAE E-Invoicing · Accredited ASP & Multi-ERP Integration',
    heroHeadline: 'Seamless ERP Setup, API Integration & UAE E-Invoicing Readiness.',
    heroLead:
      'Connecting Fact ERP, Odoo ERP, Zoho Books, SAP, Tally Prime, QuickBooks, and Oracle with your operational apps and UAE accredited ASP providers — eliminating manual billing friction.',
    visualKey: 'einvoicePrism',
    showSoftwareStack: true,
    keyFacts: [
      {
        label: 'ERP Stack Supported',
        value: '7 Core Platforms',
        note: 'Fact ERP, Odoo ERP, Zoho Books, SAP, Tally Prime, QuickBooks & Oracle',
      },
      {
        label: 'E-Invoicing Architecture',
        value: 'DCTCE / Accredited ASP',
        note: 'Structured XML / PINT AE invoice data aligned with UAE Ministry of Finance rules',
      },
      {
        label: 'Ledger Integrity',
        value: 'Zero Re-Entry',
        note: 'Automated synchronization across billing, ERP ledgers, and monthly VAT201',
      },
    ],
    overviewHeading: 'Where technical ERP execution meets real UAE accounting and VAT discipline.',
    overviewParagraphs: [
      'Most ERP and API integrations fail because developers do not understand UAE VAT tax grids, credit-note linking, or IFRS chart-of-accounts structure — while traditional accountants cannot configure webhooks, field mappings, or Accredited Service Provider (ASP) pipelines.',
      'Dadwal & Associate bridges both sides. We configure your ERP chart of accounts and tax rules, connect sales/POS/CRM systems via clean APIs, coordinate UAE e-invoicing readiness with your chosen accredited ASP, and train your billing team for smooth daily operations.',
    ],
    whoNeedsThis: [
      'UAE trading, FMCG, and service firms preparing for mandatory UAE E-Invoicing phases',
      'Businesses running Fact ERP, Odoo, Zoho Books, SAP, Tally Prime, QuickBooks, or Oracle needing live API sync',
      'Companies wasting hours manually re-keying invoices between operations apps and accounting software',
      'Multi-branch or multi-currency UAE groups unifying billing, inventory, and VAT201 reporting',
    ],
    complianceHighlights: [
      'UAE E-Invoicing moves tax invoicing from static PDFs to structured electronic data exchanged via Accredited Service Providers (ASPs).',
      'Master data cleanliness — verified 15-digit TRNs, UAE Emirate codes, and credit-note original invoice references — is essential before API go-live.',
      'Automated ASP dispatch logs tie straight into monthly VAT201 reconciliations, cutting error and audit risk.',
    ],
    deliverables: [
      {
        title: 'ERP Configuration & UAE Tax Grid Design',
        detail:
          'IFRS-aligned chart of accounts, 5%/0%/exempt VAT codes, and clean opening balance tie-outs.',
      },
      {
        title: 'Business App & ERP API Integration',
        detail:
          'Automated data sync between Fact ERP, Odoo, Zoho Books, e-commerce, POS, logistics, and reporting tools.',
      },
      {
        title: 'UAE E-Invoicing Readiness & Field Mapping',
        detail:
          'Mapping mandatory seller/buyer TRNs, tax breakdown logic, and credit-note linking for structured e-invoicing.',
      },
      {
        title: 'Accredited ASP Coordination & Testing',
        detail:
          'End-to-end sandbox validation, exception-handling setup, and cutover coordination with your chosen UAE ASP.',
      },
      {
        title: 'Automated VAT201 & MIS Data Sync',
        detail:
          'Ensuring every dispatched electronic invoice reconciles cleanly into monthly VAT returns and P&L dashboards.',
      },
      {
        title: 'Billing-Team Training & SOP Handover',
        detail:
          'Practical walkthroughs for issuing compliant invoices, handling credit notes, and resolving sync alerts.',
      },
    ],
    processStages: [
      {
        stage: 'Discovery',
        title: 'ERP & Data Readiness Audit',
        detail:
          'We inspect your current ERP, customer/vendor TRN master data, invoice workflows, and external app touchpoints.',
      },
      {
        stage: 'Architecture',
        title: 'Tax Grids & API Mapping',
        detail:
          'We configure UAE VAT grids, structured invoice fields, and API endpoints linking operational tools to accounting.',
      },
      {
        stage: 'Validation',
        title: 'ASP Sandbox & UAT Testing',
        detail:
          'We run end-to-end test invoices, credit notes, and multi-currency postings to confirm zero validation rejections.',
      },
      {
        stage: 'Go-Live',
        title: 'Launch, Training & Support',
        detail:
          'Your team goes live with documented SOPs, exception monitoring, and seamless monthly VAT201 tie-out.',
      },
    ],
    documentsRequired: [
      'Current ERP / accounting platform details (Fact ERP, Odoo, Zoho Books, SAP, Tally, QuickBooks, Oracle)',
      'Sample customer tax invoices, credit notes, and multi-currency billing workflows',
      'Customer & supplier master list (with existing 15-digit UAE TRNs)',
      'List of third-party apps (POS, CRM, WMS, e-commerce) requiring API sync',
      'Current chart of accounts and VAT201 return mapping',
    ],
    faqs: [
      {
        question: 'Which ERP and accounting systems do you integrate?',
        answer:
          'Our team works hands-on across Fact ERP, Odoo ERP, Zoho Books, SAP, Tally Prime, QuickBooks, and Oracle — covering setup, API integration, data sync, and e-invoicing readiness.',
      },
      {
        question: 'Do you act as the Accredited Service Provider (ASP) directly?',
        answer:
          'Accredited Service Providers are separately accredited by UAE authorities. We prepare your ERP, clean your master data, map API payloads, and manage technical & accounting coordination directly with your chosen accredited ASP.',
      },
      {
        question: 'Will migrating or integrating APIs disrupt our daily billing?',
        answer:
          'No. All field mappings, API webhooks, and test invoices are validated in a staging/sandbox environment first, with a controlled cutover scheduled outside peak invoicing hours.',
      },
      {
        question: 'Can you also clean up our chart of accounts before connecting APIs?',
        answer:
          'Yes — and we strongly recommend it. Clean tax grids and verified TRN master data prevent automated errors from multiplying inside your ledger.',
      },
    ],
    relatedSlugs: [
      'fact-erp-odoo-zoho-books-setup',
      'quarterly-vat201-return-filing',
      'monthly-bookkeeping-ledger-control',
      'corporate-tax-computation-filing',
    ],
  },
  {
    slug: 'transfer-pricing-documentation',
    title: 'Transfer Pricing Documentation',
    category: 'Tax & E-Invoicing',
    group: 'Corporate Tax & Digital Billing',
    authorityTag: 'UAE Corporate Tax · OECD Arm’s-Length Standards',
    heroHeadline: 'Defensible UAE Transfer Pricing Files for Related-Party Transactions.',
    heroLead:
      'Arm’s-length benchmarking, Corporate Tax TP disclosure forms, and OECD-aligned Local & Master Files for UAE groups, Free Zone entities, and owner-managed companies.',
    visualKey: 'advisoryVisual',
    keyFacts: [
      {
        label: 'Core Standard',
        value: 'Arm’s-Length Principle',
        note: 'Applies to domestic & cross-border related parties and Connected Persons',
      },
      {
        label: 'Local / Master File',
        value: 'AED 200M+ Revenue',
        note: 'Mandatory statutory threshold (or AED 3.15B MNE consolidated revenue)',
      },
      {
        label: 'Disclosure Form',
        value: 'Filed With CT Return',
        note: 'Related-party & Connected Person schedules submitted alongside annual CT',
      },
    ],
    overviewHeading: 'Transfer Pricing in the UAE applies to domestic groups and owner salaries — not just multinationals.',
    overviewParagraphs: [
      'Under UAE Corporate Tax law, transactions between related mainland and Free Zone entities, intercompany management fees, shareholder loans, and salaries paid to owners (Connected Persons) must reflect arm’s-length market terms.',
      'Even below the AED 200M mandatory Local File threshold, the FTA can request evidence justifying related-party pricing within 30 days. Dadwal & Associate maps your related-party flows, prepares clean TP Disclosure schedules, and builds practical benchmarking files that stand up to scrutiny.',
    ],
    whoNeedsThis: [
      'UAE groups operating both Mainland and Free Zone entities with intercompany billing',
      'Companies paying management fees, royalties, or shared-service charges to overseas parent firms',
      'Qualifying Free Zone Persons (QFZPs) who must satisfy arm’s-length rules to retain 0% tax status',
      'Owner-managed UAE companies paying substantial director compensation or shareholder loan interest',
    ],
    complianceHighlights: [
      'Qualifying Free Zone Persons must meet full arm’s-length and TP documentation requirements to keep their 0% rate.',
      'Transfer Pricing Disclosure Forms are submitted directly as part of your annual Corporate Tax return.',
      'FTA can adjust non-arm’s-length deductions upwards, creating unexpected Corporate Tax liabilities and penalties.',
    ],
    deliverables: [
      {
        title: 'Related-Party & Connected Person Mapping',
        detail:
          'Complete inventory of intercompany sales, management fees, loans, IP charges, and owner remuneration.',
      },
      {
        title: 'Functional, Asset & Risk (FAR) Analysis',
        detail:
          'Structured documentation of each group entity’s operational role, assets deployed, and commercial risks.',
      },
      {
        title: 'Arm’s-Length Benchmarking Study',
        detail:
          'Selection and testing of the appropriate OECD method (CUP, Resale Price, Cost Plus, or TNMM).',
      },
      {
        title: 'Corporate Tax TP Disclosure Form Prep',
        detail:
          'Accurate completion of mandatory related-party and Connected Person tables tied to your trial balance.',
      },
      {
        title: 'Local File & Master File Compilation',
        detail:
          'OECD-aligned statutory documentation packs prepared cleanly for entities exceeding UAE thresholds.',
      },
      {
        title: 'Intercompany Agreement Alignment',
        detail:
          'Reviewing commercial clauses in intercompany contracts so legal terms match actual accounting flows.',
      },
    ],
    processStages: [
      {
        stage: 'Mapping',
        title: 'Group & Flow Discovery',
        detail:
          'We map shareholding structures, related entities, and all domestic or cross-border related-party balances.',
      },
      {
        stage: 'Analysis',
        title: 'FAR & Benchmarking Review',
        detail:
          'We evaluate pricing methodologies and market comparables for services, trading margins, loans, and owner pay.',
      },
      {
        stage: 'Drafting',
        title: 'Disclosure & File Preparation',
        detail:
          'We compile your TP Disclosure schedules, policy memo, and Local/Master File documentation where applicable.',
      },
      {
        stage: 'Alignment',
        title: 'CT Return Integration',
        detail:
          'Final schedules are reconciled straight into your Corporate Tax computation and archived for 30-day FTA readiness.',
      },
    ],
    documentsRequired: [
      'Group ownership chart and trade licenses of all UAE and foreign related entities',
      'Trial balances and intercompany ledger reconciliations for the tax period',
      'Existing intercompany service, distribution, loan, or royalty agreements',
      'Details of compensation and benefits paid to shareholders, directors, and connected persons',
      'Audited financial statements of the UAE entity and parent group (where applicable)',
    ],
    faqs: [
      {
        question: 'Does UAE Transfer Pricing apply to transactions between two UAE companies?',
        answer:
          'Yes. Unlike some jurisdictions, UAE Transfer Pricing rules cover both cross-border AND domestic transactions between related parties (for example, between a Mainland LLC and a Free Zone sister company).',
      },
      {
        question: 'Do SMEs below AED 200M revenue need Transfer Pricing documentation?',
        answer:
          'While a full Local and Master File is mandatory only above AED 200M revenue (or MNE AED 3.15B threshold), ALL businesses must follow the arm’s-length principle and be able to substantiate related-party pricing if asked by the FTA.',
      },
      {
        question: 'Why are Connected Persons important for owner-managed businesses?',
        answer:
          'Payments to shareholders, directors, or their relatives are deductible for Corporate Tax only to the extent they reflect fair market value and are incurred wholly for business purposes.',
      },
      {
        question: 'How does Transfer Pricing affect Free Zone 0% tax eligibility?',
        answer:
          'Compliance with UAE Transfer Pricing rules and maintaining proper documentation is one of the mandatory legal conditions to remain a Qualifying Free Zone Person.',
      },
    ],
    relatedSlugs: [
      'corporate-tax-computation-filing',
      'cross-border-structuring-support',
      'economic-substance-esr-assessment-filing',
      'ifrs-financial-statements-mis',
    ],
  },
  {
    slug: 'tax-residency-certificate-support',
    title: 'Tax Residency Certificate Support',
    category: 'Tax & E-Invoicing',
    group: 'Corporate Tax & Digital Billing',
    authorityTag: 'Federal Tax Authority (FTA) · Double Taxation Treaties',
    heroHeadline: 'UAE Tax Residency Certificates (TRC) for Treaty Relief & Global Operations.',
    heroLead:
      'Complete EmaraTax TRC preparation for UAE companies and resident individuals — ensuring audited financials, residency proofs, and treaty forms clear FTA review smoothly.',
    visualKey: 'corporateSeal',
    keyFacts: [
      {
        label: 'UAE Treaty Network',
        value: '130+ Countries',
        note: 'Double Taxation Avoidance Agreements active across global markets',
      },
      {
        label: 'Corporate Tenure',
        value: '12+ Months Active',
        note: 'UAE company must generally be established for at least one full year',
      },
      {
        label: 'Individual Stay',
        value: '183+ Days Rule',
        note: 'Or qualifying 90-day UAE residency criteria with permanent home/income',
      },
    ],
    overviewHeading: 'Unlock double taxation treaty benefits without procedural rejections.',
    overviewParagraphs: [
      'A UAE Tax Residency Certificate (also called a Tax Domicile Certificate) enables UAE companies and residents to claim reduced withholding tax rates or avoid double taxation in over 130 treaty partner countries — including India, the UK, Europe, and Singapore.',
      'Because the FTA strictly verifies certified bank statements, audited financial statements, Ejari/tenancy contracts, and ICP entry/exit reports, incomplete applications are routinely returned. Dadwal & Associate prepares and reconciles every requirement before submission.',
    ],
    whoNeedsThis: [
      'UAE mainland and free zone companies receiving dividends, royalties, or service fees from abroad',
      'Exporters and international consultancies facing foreign withholding taxes from overseas clients',
      'UAE-resident directors, investors, and entrepreneurs claiming personal treaty residency abroad',
      'Entities requiring domestic UAE Tax Residency Certificates for local commercial or banking proof',
    ],
    complianceHighlights: [
      'Offshore entities (such as JAFZA Offshore or RAK ICC) are generally NOT eligible for standard treaty TRCs; mainland and operating free zone entities are.',
      'Corporate TRC applications require audited financial statements certified by an accredited UAE audit firm.',
      'Foreign country-specific treaty forms (e.g., Form 10F / foreign tax authority forms) can be submitted for FTA endorsement alongside the TRC.',
    ],
    deliverables: [
      {
        title: 'Treaty & Domestic TRC Eligibility Review',
        detail:
          'Verification of 12-month establishment, physical presence, or 183/90-day individual residency tests.',
      },
      {
        title: 'Audited Financials & Bank Proof Coordination',
        detail:
          'Preparation of audit schedules (and licensed auditor coordination) plus 6-month stamped bank statement checks.',
      },
      {
        title: 'EmaraTax TRC Application Filing',
        detail:
          'Complete portal preparation selecting the exact treaty country, tax period, and legal entity parameters.',
      },
      {
        title: 'Foreign Tax Form Attestation Support',
        detail:
          'Coordinating FTA stamp/endorsement on country-specific double taxation relief forms where required.',
      },
      {
        title: 'FTA Clarification & Follow-Up',
        detail:
          'Responding promptly to authority questions on lease validity, bank activity, or ICP travel records.',
      },
      {
        title: 'Digital & Printed TRC Certificate Delivery',
        detail:
          'Downloading your verified EmaraTax certificate and guiding hard-copy courier delivery if required abroad.',
      },
    ],
    processStages: [
      {
        stage: 'Eligibility',
        title: 'Treaty & Presence Verification',
        detail:
          'We confirm corporate tenure or ICP entry/exit days and identify the exact treaty requirements of the target country.',
      },
      {
        stage: 'Documentation',
        title: 'Financial & Tenancy Pack',
        detail:
          'We verify your audited financial statements, certified 6-month UAE bank statements, and registered Ejari/lease.',
      },
      {
        stage: 'Submission',
        title: 'EmaraTax TRC Filing',
        detail:
          'We prepare and submit your application cleanly on the EmaraTax TRC portal with all indexed PDFs.',
      },
      {
        stage: 'Issuance',
        title: 'Approval & Certificate Handover',
        detail:
          'We handle any FTA queries until official TRC issuance and assist with foreign tax-authority form endorsements.',
      },
    ],
    documentsRequired: [
      'Valid UAE Trade License & MOA (for companies) or Passport, Residence Visa & Emirates ID (for individuals)',
      'Audited financial statements for the relevant year (for corporate applicants)',
      'Validated 6-month UAE bank statements stamped by the bank',
      'Certified Ejari / UAE tenancy contract or title deed valid for the period',
      'ICP Entry & Exit report from GDRFA/ICP (for individual TRC applications)',
      'Source of income proof / salary certificate (for individuals) or Corporate Tax TRN (for companies)',
    ],
    faqs: [
      {
        question: 'Can a newly incorporated UAE company apply for a Tax Residency Certificate?',
        answer:
          'For treaty-purpose corporate TRCs, the UAE entity generally needs to have been established for at least 12 months with audited financial statements covering the requested period.',
      },
      {
        question: 'Are Free Zone companies eligible for a UAE Tax Residency Certificate?',
        answer:
          'Yes, active UAE Free Zone companies (such as DMCC, IFZA, JAFZA, RAKEZ, DIFC) with valid leases and audited financials are eligible for TRCs. Offshore companies without physical presence are excluded.',
      },
      {
        question: 'How long does the FTA take to issue a Tax Residency Certificate?',
        answer:
          'Standard EmaraTax processing typically takes 5 to 15 business days once complete, properly stamped supporting documents are submitted.',
      },
      {
        question: 'Is a TRC valid permanently or for a specific year?',
        answer:
          'Each UAE Tax Residency Certificate is issued for one specific 12-month financial or calendar year and must be renewed annually if ongoing treaty relief is needed.',
      },
    ],
    relatedSlugs: [
      'cross-border-structuring-support',
      'corporate-tax-computation-filing',
      'external-audit-readiness-schedules',
      'economic-substance-esr-assessment-filing',
    ],
  },
];
