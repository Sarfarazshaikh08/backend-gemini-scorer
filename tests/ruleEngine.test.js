// tests/ruleEngine.test.js
const { roleScore, industryScore, completenessScore, computeRuleScore } = require('../src/services/ruleEngine');

describe('Rule Engine - roleScore', () => {
  test('detects decision makers', () => {
    expect(roleScore('CEO')).toBe(20);
    expect(roleScore('Co-Founder & CTO')).toBe(20);
    expect(roleScore('Head of Growth')).toBe(20);
  });

  test('detects influencers', () => {
    expect(roleScore('Engineering Manager')).toBe(10);
    expect(roleScore('Senior Product Lead')).toBe(10);
    expect(roleScore('Principal Developer')).toBe(10);
  });

  test('returns 0 for irrelevant roles', () => {
    expect(roleScore('Intern')).toBe(0);
    expect(roleScore('Student')).toBe(0);
    expect(roleScore('')).toBe(0);
  });
});

describe('Rule Engine - industryScore', () => {
  const offer = { ideal_use_cases: ['B2B SaaS mid-market', 'ecommerce'] };

  test('exact industry match yields 20', () => {
    expect(industryScore('B2B SaaS mid-market', offer)).toBe(20);
  });

  test('adjacent or partial match yields 10', () => {
    expect(industryScore('b2b saas', offer)).toBe(10);
    expect(industryScore('ecommerce retail', offer)).toBe(10);
    expect(industryScore('SaaS', offer)).toBe(10);
  });

  test('no match yields 0', () => {
    expect(industryScore('healthcare', offer)).toBe(0);
  });

  test('no ICP provided yields 0', () => {
    expect(industryScore('b2b saas', {})).toBe(0);
  });
});

describe('Rule Engine - completenessScore', () => {
  test('returns 10 when all fields present', () => {
    const lead = {
      name: 'John Doe',
      role: 'CEO',
      company: 'Acme',
      industry: 'SaaS',
      location: 'India',
      linkedin_bio: 'Experienced founder'
    };
    expect(completenessScore(lead)).toBe(10);
  });

  test('returns 0 when fields missing or empty', () => {
    const lead = { name: 'Jane' }; // missing many fields
    expect(completenessScore(lead)).toBe(0);

    const lead2 = {
      name: 'A',
      role: '',
      company: 'X',
      industry: 'Y',
      location: 'Z',
      linkedin_bio: ''
    };
    expect(completenessScore(lead2)).toBe(0);
  });
});

describe('Rule Engine - computeRuleScore', () => {
  const offer = { ideal_use_cases: ['B2B SaaS mid-market'] };
  test('computes total correctly', () => {
    const lead = {
      name: 'Ava',
      role: 'Head of Growth',
      company: 'Flow',
      industry: 'B2B SaaS mid-market',
      location: 'India',
      linkedin_bio: 'Growth leader'
    };
    const out = computeRuleScore(lead, offer);
    expect(out.role).toBeGreaterThan(0);
    expect(out.industry).toBeGreaterThan(0);
    expect(out.completeness).toBe(10);
    expect(out.total).toBeLessThanOrEqual(50);
  });
});
