/**
 * Turn four spreadsheet columns (ID, job, due date, completion date) into
 * Markdown checklist lines. Pass dates as YYYY-MM-DD text. Blank rows are skipped.
 * @customfunction
 */
function DELIVERY_NOTE(rows) {
  if (!Array.isArray(rows)) throw new Error('Select the four columns from the register.');
  const seen = new Set();
  const lines = [];
  function iso(value) {
    const text = String(value);
    const date = new Date(text + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text) || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== text) {
      throw new Error('Pass dates as YYYY-MM-DD text, using TEXT for date cells.');
    }
    return text;
  }
  for (const row of rows) {
    if (row.every(value => value === '')) continue;
    if (row.length !== 4) throw new Error('Select four columns.');
    const [id, title, due, finished] = row;
    if (!/^[A-Z][A-Z0-9-]{1,29}$/.test(id) || seen.has(id)) throw new Error('Give every job its own ID.');
    if (typeof title !== 'string' || !title.trim() || /[\r\n]/.test(title)) throw new Error('Use a one-line job title.');
    seen.add(id);
    const label = title.trim().replace(/[\\[\]*_`<>#|~]/g, '\\$&');
    lines.push('- [' + (finished === '' ? ' ' : 'x') + '] ' + id + ' · ' + label + ' 📅 ' + iso(due) + (finished === '' ? '' : ' ✅ ' + iso(finished)));
  }
  return lines.join('\n');
}
