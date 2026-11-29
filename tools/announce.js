#!/usr/bin/env node
// Publish an announcement on BuildWatch VI.
//
//   node tools/announce.js <who> "Your announcement text"
//   node tools/announce.js <who> --file message.txt
//
// <who> is one of the people in AUTHORS below (case doesn't matter).
// Add --dry-run to preview without saving. The site shows only the newest
// announcement; older ones stay in announcements.js as history.
// Works with Node 16+ or Bun, no install needed.

const fs = require('fs');
const path = require('path');

// People allowed to post. The key is what you type as <who>; "github" is the
// GitHub username the profile picture comes from.
const AUTHORS = {
  tlafinas: { name: 'tlafinas', github: 'tlafinas', role: 'Co-owner' },
  traizeryt: { name: 'Traizeryt', github: 'Traizeryt', role: 'Owner' },
};

const OUT = path.join(__dirname, '..', 'announcements.js');
const KEEP = 50;

function fail(msg) {
  console.error(`Error: ${msg}`);
  console.error('Usage: node tools/announce.js <who> "text"   or   node tools/announce.js <who> --file message.txt');
  console.error(`<who> can be: ${Object.keys(AUTHORS).join(', ')}`);
  process.exit(1);
}

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const rest = args.filter((a) => a !== '--dry-run');
const who = (rest.shift() || '').toLowerCase();
if (!who) fail('say who is posting.');
const author = AUTHORS[who];
if (!author) fail(`"${who}" is not a known author.`);

let text;
if (rest[0] === '--file') {
  if (!rest[1]) fail('--file needs a file name.');
  text = fs.readFileSync(rest[1], 'utf8');
} else {
  text = rest.join(' ');
}
text = text.replace(/\r\n/g, '\n').trim();
if (!text) fail('the announcement text is empty.');
if (text.length > 1000) fail(`the announcement is ${text.length} characters; keep it under 1000.`);

let data = { posts: [] };
if (fs.existsSync(OUT)) {
  const sandbox = { window: {} };
  new Function('window', fs.readFileSync(OUT, 'utf8'))(sandbox.window);
  data = sandbox.window.BUILDWATCH_ANNOUNCEMENTS || data;
}

const post = {
  author: author.name,
  avatar: `https://github.com/${author.github}.png?size=88`,
  role: author.role,
  time: new Date().toISOString(),
  text,
};
data.posts = [post, ...(data.posts || [])].slice(0, KEEP);

const out = `// Announcements for BuildWatch VI. Newest first; the site shows only the first one.
// To post:  node tools/announce.js <who> "text"   (see ANNOUNCEMENTS.md)
window.BUILDWATCH_ANNOUNCEMENTS = ${JSON.stringify(data, null, 2)};
`;

console.log(`${dryRun ? '[dry run] Would post' : 'Posted'} as ${author.name} (${author.role}) at ${post.time}:\n`);
console.log(text.split('\n').map((l) => `  ${l}`).join('\n'));
if (!dryRun) {
  fs.writeFileSync(OUT, out);
  console.log(`\nSaved to announcements.js (${data.posts.length} in history). Upload/commit that file to publish it.`);
}
