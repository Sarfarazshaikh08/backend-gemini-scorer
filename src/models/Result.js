const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
  lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
  name: String,
  role: String,
  company: String,
  intent: String,
  score: Number,
  reasoning: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Result', ResultSchema);
