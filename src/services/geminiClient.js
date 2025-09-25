const axios = require('axios');

const API_KEY = process.env.GOOGLE_API_KEY;
const MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-flash'; 

if (!API_KEY) {
  console.warn('Warning: GOOGLE_API_KEY not set — Gemini calls will fail.');
}

async function generateIntent(prompt) {
  if (!API_KEY) {
    return { intent: 'Low', explain: 'No API key configured; defaulting to Low (dev mode).' };
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1/models/${MODEL}:generateContent?key=${API_KEY}`;

    const body = {
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        temperature: 0.2,
        candidateCount: 1
      }
    };

    const resp = await axios.post(url, body, { timeout: 20000 });

    const data = resp.data;
    let text = '';

    if (data.candidates && data.candidates.length) {
      const parts = data.candidates[0].content.parts;
      text = parts && parts.length ? parts[0].text : '';
    }

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          parsed = JSON.parse(jsonMatch[0]);
        } catch {
          parsed = null;
        }
      }
    }

    if (parsed && parsed.intent) {
      return { intent: parsed.intent, explain: parsed.explain || '' };
    } else {
      const m = text.match(/\b(High|Medium|Low)\b/i);
      const intent = m ? (m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase()) : 'Low';
      const explain = text.slice(0, 300);
      return { intent, explain };
    }
  } catch (err) {
    console.error('Gemini API error:', err.message || err);
    return { intent: 'Low', explain: 'AI call failed, defaulting to Low' };
  }
}

module.exports = { generateIntent };
