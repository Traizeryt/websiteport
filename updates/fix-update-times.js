// Sets each build's "updated" to the real UTC time its entry last changed (from the git history),
// replacing times that had been written in the future. Writes builds.js as the update tool does.
const fs = require('fs');
const src = fs.readFileSync('builds.js', 'utf8');
const head = src.slice(0, src.indexOf('window.BUILDWATCH_DATA'));
const data = JSON.parse(src.slice(src.indexOf('{', src.indexOf('BUILDWATCH_DATA')), src.lastIndexOf('}') + 1));
const times = {
  'Vesper': '2026-11-29T16:23:00Z', 'Whiplash': '2026-11-29T16:23:00Z', 'DexNom': '2026-11-29T16:23:00Z',
  'Miranda': '2026-11-29T17:36:00Z', 'hyphen': '2026-11-29T17:36:00Z', 'VIctory-NVIDIA': '2026-11-29T17:36:00Z',
  'Kelvaroq': '2026-11-29T18:38:00Z',
};
for (const p of data.projects) if (times[p.name]) { console.log(`${p.name}: ${p.updated} -> ${times[p.name]}`); p.updated = times[p.name]; }
data.updated = data.projects.map((p) => p.updated).filter(Boolean).sort().pop() || null;
fs.writeFileSync('builds.js', head + 'window.BUILDWATCH_DATA = ' + JSON.stringify(data, null, 2) + ';\n');
console.log('site updated:', data.updated);
