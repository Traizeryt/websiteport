// Writes txt blocks for builds already on the site with a new score/status, text kept as it is.
const fs = require('fs');
const s = fs.readFileSync('builds.js', 'utf8');
const j = JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1));
const changes = {
  'DexNom': { score: 47, status: 'In-Game' },
  'Whiplash': { score: 50, status: 'Private' },
  'hyphen': { score: 40, status: 'In-Game' },
  'Kelvaroq': { score: 44, status: 'In-Game' },
};
const when = '2026-11-29 16:23 UTC';
let out = '';
for (const p of j.projects) {
  const c = changes[p.name]; if (!c) continue;
  const m = p.metrics;
  out += [`name: ${p.name}`, `repo: ${p.url === '#' ? 'private' : p.url}`, `author: ${p.author}`,
    `status: ${c.status}`, `score: ${c.score}`, `vendor: ${Array.isArray(p.vendor) ? p.vendor.join(', ') : p.vendor}`, 'verified: no', `updated: ${when}`,
    `fps: ${m.fps}`, `stability: ${m.stability}`, `graphics: ${m.graphics}`, `story: ${m.story}`,
    `desc: ${p.desc}`, `details: ${p.details}`,
    p.url === '#' ? `image: ${p.avatar}` : null,
    'works:', ...p.pros.map((x) => `- ${x}`), 'blocking:', ...p.cons.map((x) => `- ${x}`), ''].filter((x) => x !== null).join('\n') + '\n';
}
fs.writeFileSync('updates/2026-11-29-existing.txt', out);
