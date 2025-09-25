// src/services/ruleEngine.js
/**
 * Rule engine for scoring leads (unit-testable)
 */

function roleScore(role = '') {
  if (!role) return 0;
  const r = role.toLowerCase();
  const decisionMaker = ['ceo','founder','co-founder','cto','cxo','head of','vp','vice president','director','owner','president'];
  const influencer = ['manager','lead','principal','senior','associate','specialist','analyst'];

  if (decisionMaker.some(d => r.includes(d))) return 20;
  if (influencer.some(i => r.includes(i))) return 10;
  return 0;
}

function industryScore(leadIndustry = '', offer = {}) {
  if (!leadIndustry) return 0;
  const industry = leadIndustry.toLowerCase();
  const icp = (offer.ideal_use_cases || []).map(s => s.toLowerCase());

  // If no ICP provided, no points
  if (!icp.length) return 0;

  for (const i of icp) {
    // exact match
    if (industry === i) return 20;
    // exact token match (e.g., "b2b saas" vs "b2b saas mid-market")
    if (industry.includes(i) || i.includes(industry)) return 10;
    // fuzzy adjacency: share a word
    const iWords = i.split(/\W+/).filter(Boolean);
    if (iWords.some(w => industry.includes(w))) return 10;
  }
  return 0;
}

function completenessScore(lead = {}) {
  const fields = ['name','role','company','industry','location','linkedin_bio'];
  return fields.every(f => (lead[f] && String(lead[f]).trim() !== '')) ? 10 : 0;
}

/**
 * Compute full rule score (sum of role + industry + completeness)
 * Returns object for easier assertions in tests.
 */
function computeRuleScore(lead = {}, offer = {}) {
  const rRole = roleScore(lead.role);
  const rIndustry = industryScore(lead.industry, offer);
  const rComplete = completenessScore(lead);
  const total = rRole + rIndustry + rComplete; // max 50
  return { role: rRole, industry: rIndustry, completeness: rComplete, total };
}

module.exports = {
  roleScore,
  industryScore,
  completenessScore,
  computeRuleScore
};
