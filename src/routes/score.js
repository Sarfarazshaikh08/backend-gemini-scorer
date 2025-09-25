const express = require('express');
const router = express.Router();
const Offer = require('../models/Offer');
const Lead = require('../models/Lead');
const Result = require('../models/Result');
const scorer = require('../services/scorer');

/**
 * POST /score
 * Run scoring for all leads and persist results
 */
router.post('/', async (req, res) => {
  try {
    const offer = await Offer.findOne({}, {}, { sort: { createdAt: -1 }});
    if (!offer) return res.status(400).json({ error: 'No offer found. POST /offer first.' });

    const leads = await Lead.find({});
    const results = [];

    for (const lead of leads) {
      const out = await scorer.scoreLead(lead, offer);
      // persist result
      let saved = new Result({
        lead: lead._id,
        name: lead.name,
        role: lead.role,
        company: lead.company,
        intent: out.intent,
        score: out.score,
        reasoning: out.reasoning
      });
      await saved.save();
      results.push(saved);
    }

    res.json({ ok: true, count: results.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'scoring error' });
  }
});

/**
 * GET /score/results
 * Return latest results
 */
router.get('/results', async (req, res) => {
  try {
    const results = await Result.find({}).sort({ createdAt: -1 }).limit(500);
    res.json(results.map(r => ({
      name: r.name,
      role: r.role,
      company: r.company,
      intent: r.intent,
      score: r.score,
      reasoning: r.reasoning
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'error fetching results' });
  }
});

/**
 * Optional: GET /score/export
 * Export results as CSV
 */
router.get('/export', async (req, res) => {
  try {
    const results = await Result.find({}).sort({ createdAt: -1 });
    const header = 'name,role,company,intent,score,reasoning\n';
    const rows = results.map(r => {
      const safe = (s='') => `"${String(s).replace(/"/g, '""')}"`;
      return [safe(r.name), safe(r.role), safe(r.company), safe(r.intent), r.score, safe(r.reasoning)].join(',');
    }).join('\n');
    res.setHeader('Content-disposition', 'attachment; filename=results.csv');
    res.setHeader('Content-Type', 'text/csv');
    res.send(header + rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'export error' });
  }
});

module.exports = router;
