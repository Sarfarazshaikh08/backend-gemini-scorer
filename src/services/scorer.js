// src/services/scorer.js
const gemini = require('./geminiClient');
const { roleScore, industryScore, completenessScore } = require('./ruleEngine');

/**
 * AI Layer: Ask Gemini to classify lead intent
 */
async function aiLayer(lead, offer) {
  const prompt = `
Offer:
Name: ${offer.name}
Value props: ${(offer.value_props || []).join('; ')}
Ideal use cases: ${(offer.ideal_use_cases || []).join('; ')}

Prospect:
Name: ${lead.name}
Role: ${lead.role}
Company: ${lead.company}
Industry: ${lead.industry}
Location: ${lead.location}
LinkedIn bio: ${lead.linkedin_bio || ''}

Task:
Classify intent as High, Medium, or Low and explain in 1–2 sentences.
Respond only in JSON: {"intent":"High","explain":"..."}
  `.trim();

  // geminiClient.generateIntent returns { intent, explain }
  const ai = await gemini.generateIntent(prompt);

  const map = { High: 50, Medium: 30, Low: 10 };
  const intent = ai.intent || 'Low';
  const aiPoints = map[intent] || 10;

  return { intent, aiPoints, explanation: ai.explain || '' };
}

/**
 * Score a single lead using rule layer + AI layer
 */
async function scoreLead(lead, offer) {
  // --- Rule Layer ---
  const rRole = roleScore(lead.role);
  const rIndustry = industryScore(lead.industry, offer);
  const rComplete = completenessScore(lead);
  const ruleScore = rRole + rIndustry + rComplete; // max 50

  // --- AI Layer ---
  const { intent, aiPoints, explanation } = await aiLayer(lead, offer);

  const finalScore = Math.min(100, ruleScore + aiPoints);

  const reasoning = `${explanation} RuleBreakdown: role=${rRole}, industry=${rIndustry}, completeness=${rComplete}.`;

  return {
    score: finalScore,
    intent,
    reasoning
  };
}

module.exports = { scoreLead };
