import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPLIANCE_QUESTIONS,
  evaluateComplianceCheck,
  calculateScopeGuide,
  computeFilingDeadlines,
  filterPracticeAreas,
  validateConsultationForm,
} from './businessLogic';

test('evaluateComplianceCheck computes score and status tiers accurately', () => {
  const allYes = Object.fromEntries(COMPLIANCE_QUESTIONS.map((q) => [q.id, 'yes' as const]));
  const fullReport = evaluateComplianceCheck(allYes);
  assert.equal(fullReport.scorePercent, 100);
  assert.equal(fullReport.status, 'Well Prepared');
  assert.equal(fullReport.unresolvedItems.length, 0);

  const partial = evaluateComplianceCheck({
    corporate_tax: 'yes',
    vat_filing: 'yes',
    bookkeeping_records: 'yes',
    einvoicing_erp: 'no',
    payroll_mis: 'unsure',
    audit_documentation: 'no',
  });
  assert.equal(partial.scorePercent, 50);
  assert.equal(partial.status, 'Needs Attention');
  assert.equal(partial.unresolvedItems.length, 3);

  const urgent = evaluateComplianceCheck({
    corporate_tax: 'no',
    vat_filing: 'no',
  });
  assert.equal(urgent.status, 'Priority Review');
  assert.equal(urgent.resolvedCount, 0);
});

test('calculateScopeGuide handles monthly, quarterly, and catch-up scopes with add-ons', () => {
  const monthly = calculateScopeGuide({
    cadence: 'monthly',
    volumeBand: '101_to_350',
    includeVatSupport: true,
    includeCorporateTax: true,
    includePayrollWps: true,
    includeOdooEinvoice: true,
  });

  // Base 2600..3900 + VAT 450..700 + Payroll 500..850 = 3550..5450
  assert.equal(monthly.monthlyGuideMinAed, 3550);
  assert.equal(monthly.monthlyGuideMaxAed, 5450);
  // One-time: Corporate Tax 2400 + Odoo E-Invoice 3800 = 6200
  assert.equal(monthly.oneTimeProjectAed, 6200);
  assert.equal(monthly.lineItems.length, 5);

  const catchup = calculateScopeGuide({
    cadence: 'catchup',
    volumeBand: 'up_to_100',
    includeVatSupport: true,
    includeCorporateTax: false,
    includePayrollWps: false,
    includeOdooEinvoice: false,
  });
  assert.equal(catchup.monthlyGuideMinAed, 0);
  assert.equal(catchup.monthlyGuideMaxAed, 0);
  assert.equal(catchup.oneTimeProjectAed, 5000);
});

test('computeFilingDeadlines rolls VAT due date past the 28th cleanly', () => {
  const before28 = computeFilingDeadlines(new Date('2026-04-12T10:00:00Z'));
  assert.equal(before28[0].dueDateLabel, '28 Apr');
  assert.equal(before28[0].daysRemaining, 16);
  assert.equal(before28[1].dueDateLabel, '30 Jun');

  const after28 = computeFilingDeadlines(new Date('2026-12-30T10:00:00Z'));
  assert.equal(after28[0].dueDateLabel, '28 Jan');
  assert.equal(after28[0].daysRemaining, 29);
  assert.equal(after28[2].dueDateLabel, '31 Dec');
  assert.equal(after28[2].daysRemaining, 1);
});

test('filterPracticeAreas matches titles, tags, and deliverable keywords like Odoo', () => {
  const catalog = [
    {
      id: 'einvoice',
      title: 'E-Invoicing & API Integration',
      cardTags: 'E-Invoice · Digital Finance',
      summary: 'Accredited ASP integration.',
      deliverables: ['Odoo and accounting-system configuration', 'API integration support'],
    },
    {
      id: 'vat',
      title: 'VAT Services & Filing',
      cardTags: 'VAT Filing',
      summary: 'VAT201 returns.',
      deliverables: ['Input and output VAT review'],
    },
  ];

  assert.equal(filterPracticeAreas('', catalog).length, 2);
  assert.equal(filterPracticeAreas('odoo', catalog).length, 1);
  assert.equal(filterPracticeAreas('odoo', catalog)[0].id, 'einvoice');
  assert.equal(filterPracticeAreas('vat201', catalog)[0].id, 'vat');
});

test('validateConsultationForm rejects invalid fields and accepts clean UAE submissions', () => {
  const invalid = validateConsultationForm({
    name: 'A',
    phone: '123',
    email: 'not-an-email',
    requireEmail: true,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);

  const valid = validateConsultationForm({
    name: 'Tariq Al Mansoori',
    phone: '+971 54 761 8820',
    email: 'tariq@company.ae',
    requireEmail: true,
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
