const express = require('express');
const router = express.Router();
const Offer = require('../models/Offer');

/**
 * POST /offer
 * Save or update current offer (for simplicity we store latest)
 */
router.post('/', async (req, res) => {
  try {
    const { name, value_props, ideal_use_cases } = req.body;
    if (!name) return res.status(400).json({ error: 'name required' });

    // simple: create new offer
    const offer = new Offer({ name, value_props, ideal_use_cases });
    await offer.save();
    res.json({ ok: true, offer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
});

module.exports = router;
