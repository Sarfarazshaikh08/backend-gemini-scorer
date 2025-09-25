const { parse } = require('csv-parse/sync');

module.exports = async function parseCsv(text) {
  const records = parse(text, {
    columns: true,
    skip_empty_lines: true,
    trim: true
  });

  // normalize header keys to lowercase underscores
  return records.map(r => {
    const out = {};
    for (const k of Object.keys(r)) {
      const nk = k.toLowerCase().replace(/\s+/g, '_');
      out[nk] = r[k];
    }
    return out;
  });
};
