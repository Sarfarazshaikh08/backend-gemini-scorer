const express = require('express');
const router = express.Router();
const multer = require('multer');
const parseCsv = require('../utils/csvParser');
const Lead = require('../models/Lead');

const upload = multer({ storage: multer.memoryStorage() });

/**
 * POST /leads/upload
 * accepts a CSV file (as 'file' form field)
 */
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'CSV file required in field "file"' });

    const text = req.file.buffer.toString('utf8');
    const rows = await parseCsv(text); // returns array of objects

    const saved = [];
    for (const r of rows) {
      // expected columns: name,role,company,industry,location,linkedin_bio
      const lead = new Lead({
        name: r.name || '',
        role: r.role || '',
        company: r.company || '',
        industry: r.industry || '',
        location: r.location || '',
        linkedin_bio: r.linkedin_bio || '',
        raw: r
      });
      await lead.save();
      saved.push(lead);
    }

    res.json({ ok: true, uploaded: saved.length });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'upload error' });
  }
});

module.exports = router;
