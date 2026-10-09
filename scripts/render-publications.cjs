const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = JSON.parse(fs.readFileSync(path.join(root, 'publications/bibliography.json'), 'utf8'));
const target = path.join(root, 'publications/index.html');
const escape = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const entries = source.publications;
const seen = new Set();

for (const item of entries) {
  if (!item.titleHtml || !item.authors.length || !item.journal || !Number.isInteger(item.year)) throw new Error('Incomplete citation');
  if (/<\/?(?!sub\b|sup\b|i\b|em\b)[a-z]|<(?:sub|sup|i|em)\s/i.test(item.titleHtml)) throw new Error(`Unsupported title markup: ${item.doi}`);
  if (item.doi && (!/^10\.\d{4,9}\/\S+$/.test(item.doi) || seen.has(item.doi.toLowerCase()))) throw new Error(`Invalid or duplicate DOI: ${item.doi}`);
  if (item.doi) seen.add(item.doi.toLowerCase());
}

function render(item) {
  const id = item.doi ? `pub-${item.doi.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : `pub-jics-${item.year}-${item.pages.split('-')[0]}`;
  const url = item.doi ? `https://doi.org/${item.doi}` : '';
  const details = [`<em>${escape(item.journal)}</em> <strong>${item.year}</strong>`];
  if (item.volume) details.push(`<em>${escape(item.volume)}</em>${item.issue ? ` (${escape(item.issue)})` : ''}`);
  else if (item.issue) throw new Error(`Issue without volume: ${id}`);
  if (item.pages) details.push(escape(item.pages.replace(/-/g, '\u2013')));
  else if (item.articleNumber) details.push(`Article ${escape(item.articleNumber)}`);
  if (item.kind === 'preprint') details.push('Preprint');
  else if (!item.volume) details.push('Advance online publication');
  const title = url ? `<a href="${escape(url)}" target="_blank" rel="noreferrer noopener">${item.titleHtml}</a>` : item.titleHtml;
  const authors = item.authors.map(escape).join('; ');
  const link = url ? `\n                  <p class="publication-doi">DOI: <a href="${escape(url)}" target="_blank" rel="noreferrer noopener">${escape(item.doi)}</a></p>` : '';
  return `                <li class="publication-entry" id="${id}" data-year="${item.year}">\n                  <h3 class="publication-title">${title}</h3>\n                  <p class="publication-authors">${authors}${/[.!?]$/.test(authors) ? '' : '.'}</p>\n                  <p class="publication-reference">${details.join(', ')}.</p>${link}\n                </li>`;
}

const original = fs.readFileSync(target, 'utf8');
const eol = original.includes('\r\n') ? '\r\n' : '\n';
let updated = original.replace(/\r\n/g, '\n');
for (const kind of ['journal', 'preprint']) {
  const start = `<!-- START: ${kind} bibliography -->`;
  const end = `<!-- END: ${kind} bibliography -->`;
  if (!updated.includes(start) || !updated.includes(end)) throw new Error(`Missing ${kind} source markers`);
  const body = entries.filter(item => item.kind === kind).map(render).join('\n\n');
  const begin = updated.indexOf(start) + start.length;
  const finish = updated.indexOf(end, begin);
  updated = updated.slice(0, begin) + '\n\n' + body + '\n\n                ' + updated.slice(finish);
}
updated = updated.replace(/\n/g, eol);
if (process.argv.includes('--check')) {
  if (updated !== original) throw new Error('Publication HTML is out of date; run node scripts/render-publications.cjs');
  console.log(`Verified ${entries.length} static citations match bibliography.json`);
} else {
  fs.writeFileSync(target, updated);
  console.log(`Rendered ${entries.length} static citations`);
}
