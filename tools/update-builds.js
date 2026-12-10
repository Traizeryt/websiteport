#!/usr/bin/env node
/*
 * BuildWatch VI: add or update builds on the site from a .txt file.
 *
 *   node tools/update-builds.js build.txt            add/update builds in builds.js
 *   node tools/update-builds.js build.txt --dry-run  only show what would change
 *
 * The .txt holds one or more builds, each starting with a "name:" line and
 * carrying all of that build's data (see build.example.txt).
 *
 *  - If the build's repo link is already on the site, that build is updated.
 *  - If it isn't, the build is added.
 *  - Builds that aren't in the .txt are left exactly as they are.
 *
 * The image is the repo owner's avatar, pulled live from GitHub, or from a
 * Gitea/Forgejo host listed in FORGE_HOSTS (an "image:" line wins there). A
 * build with no public repo ("repo: private") is matched by name instead, and
 * may set "image:".
 * "updated:" is when that build's status/score was last updated; if it's
 * missing, the .txt file's last-modified time is used.
 * "verified: yes" means the build was run through our own test; "verified: no"
 * marks it as estimated. Only verified builds move the main readiness bar.
 * "releases:" optionally sets a separate user-facing release link; "repo:"
 * remains the repository URL used for GitHub monitoring.
 * "mirror:" optionally sets a mirror download link, shown on the build's
 * Mirror button (disabled until one is set). "mirror amd:" optionally sets a
 * separate AMD download: the card then shows "Mirror NVIDIA" and "Mirror AMD".
 * "images:" is an optional list of screenshots ("- path | caption"), shown
 * behind the build's Images button. Leave it out to keep the build's current
 * images; write "images: none" to remove them.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'builds.js');
const INDEX = path.join(ROOT, 'index.html');
// Gitea/Forgejo hosts: /user/avatar/<owner>/<size> always serves the owner's current avatar.
const FORGE_HOSTS = ['git.gtahub.st', 'codeberg.org'];

// field name in the .txt -> key in builds.js
const FIELDS = {
    name: 'name',
    repo: 'url', repository: 'url', link: 'url', url: 'url',
    releases: 'releasesUrl', 'release url': 'releasesUrl', 'releases url': 'releasesUrl',
    mirror: 'mirrorUrl', 'mirror url': 'mirrorUrl',
    'mirror amd': 'mirrorAmdUrl', 'amd mirror': 'mirrorAmdUrl',
    author: 'author', by: 'author',
    status: 'status',
    score: 'score',
    vendor: 'vendor', gpu: 'vendor',
    os: 'os', platform: 'os',
    fps: 'fps', stability: 'stability', graphics: 'graphics', story: 'story',
    desc: 'desc', description: 'desc', summary: 'desc',
    details: 'details', 'technical summary': 'details',
    image: 'avatar', avatar: 'avatar',
    verified: 'verified', tested: 'verified',
    updated: 'updated', 'last updated': 'updated', 'last status update': 'updated',
};
const LISTS = {
    works: 'pros', 'what works': 'pros', pros: 'pros',
    blocking: 'cons', "what's blocking": 'cons', 'whats blocking': 'cons', cons: 'cons',
    images: 'images', screenshots: 'images', pictures: 'images',
};
const IMAGE_EXT = /\.(png|jpe?g|webp|gif|avif)$/i;
const REQUIRED = ['url', 'status', 'score', 'vendor', 'verified', 'fps', 'stability', 'graphics', 'story', 'desc', 'details'];
const REQUIRED_LISTS = ['pros', 'cons'];
const STATUSES = ['Playable', 'In-Game', 'Private', 'Boots', 'Menus', 'Not Booting'];
const LABEL = { url: 'repo', pros: 'works', cons: 'blocking' };
const NO_REPO = /^(none|private|-|#)$/i;

function main() {
    const args = process.argv.slice(2);
    const dryRun = args.includes('--dry-run');
    const file = args.find((a) => !a.startsWith('--'));
    if (!file) {
        console.error('Usage: node tools/update-builds.js <build.txt> [--dry-run]');
        process.exit(1);
    }
    if (!fs.existsSync(file)) fail(`File not found: ${file}`);

    const fileTime = fs.statSync(file).mtime.toISOString();
    const { builds, removals, errors, warnings } = parse(fs.readFileSync(file, 'utf8'), fileTime);
    if (errors.length) fail(`${file} has problems, nothing was changed:\n  ` + errors.join('\n  '));

    const data = loadCurrent();
    const report = [];
    removals.forEach((name) => {
        const index = data.projects.findIndex((project) => project.name.trim().toLowerCase() === name.trim().toLowerCase());
        if (index < 0) fail(`Cannot remove "${name}": no matching build exists.`);
        const [removed] = data.projects.splice(index, 1);
        report.push(['removed', removed.name, 'replaced by this update']);
    });
    builds.forEach((b) => {
        const i = findExisting(data.projects, b);
        if (i < 0) {
            data.projects.push(b);
            report.push(['added', b.name, describe(b)]);
        } else {
            const old = data.projects[i];
            if (!b.avatar && old.avatar) b.avatar = old.avatar; // private build without "image:"
            if (!b.images && old.images) b.images = old.images; // no "images:" section: keep them
            if (!b.releasesUrl && old.releasesUrl) b.releasesUrl = old.releasesUrl;
            if (!b.mirrorUrl && old.mirrorUrl) b.mirrorUrl = old.mirrorUrl;
            if (!b.mirrorAmdUrl && old.mirrorAmdUrl) b.mirrorAmdUrl = old.mirrorAmdUrl;
            if (old.repoDisabled && normUrl(b.url) === normUrl(old.url)) b.repoDisabled = true; // repo gone: greyed out, mirror only
            if (b.images && !b.images.length) delete b.images; // "images: none"
            data.projects[i] = b;
            report.push(['updated', b.name, diff(old, b)]);
        }
    });
    data.projects.sort((a, b) => b.score - a.score);
    data.updated = data.projects.map((p) => p.updated).filter(Boolean).sort().pop() || null;
    delete data.archived;

    report.forEach(([what, name, info]) => console.log(`${what.padEnd(8)} ${name}: ${info}`));
    warnings.forEach((w) => console.warn(`Warning: ${w}`));
    console.log('\nRanking now:');
    data.projects.forEach((p, i) => console.log(`  ${i + 1}. ${p.name} - ${p.score}% (${p.status}, ${p.verified ? 'verified' : 'estimated'})`));

    if (dryRun) {
        console.log('\nDry run: builds.js was not changed.');
        return;
    }
    const serialized = JSON.stringify(data, null, 2);
    const version = crypto.createHash('sha256').update(serialized).digest('hex').slice(0, 12);
    const html = fs.readFileSync(INDEX, 'utf8');
    const scriptTag = /<script src="builds\.js(?:\?v=[^"]*)?"><\/script>/;
    if (!scriptTag.test(html)) fail('Could not locate the builds.js script in index.html to update its cache version.');
    fs.writeFileSync(OUT,
        '// Build data for BuildWatch VI. Generated by tools/update-builds.js.\n' +
        '// To add or update a build:  node tools/update-builds.js build.txt\n' +
        'window.BUILDWATCH_DATA = ' + serialized + ';\n');
    fs.writeFileSync(INDEX, html.replace(scriptTag, `<script src="builds.js?v=${version}"></script>`));
    console.log(`\nWrote builds.js (${data.projects.length} builds).`);
}

function parse(text, fileTime) {
    const errors = [];
    const warnings = [];
    const raw = [];
    const removals = [];
    let cur = null;
    let listKey = null;

    text.split(/\r?\n/).forEach((rawLine, i) => {
        const n = i + 1;
        const line = rawLine.trim();
        if (!line || line.startsWith('#') || line.startsWith('//') || /^[=\-_*]{3,}$/.test(line)) return;

        let m = line.match(/^[-*•]\s*(.+)$/);
        if (m) {
            if (!cur || !listKey) { errors.push(`line ${n}: list item outside a "works:" / "blocking:" / "images:" section`); return; }
            cur.lists[listKey].push(m[1].trim());
            return;
        }

        m = line.match(/^([A-Za-z][A-Za-z'’ ]*?)\s*:\s*(.*)$/);
        if (!m) { errors.push(`line ${n}: don't understand "${line}"`); return; }
        const key = m[1].toLowerCase().replace(/’/g, "'").replace(/\s+/g, ' ');
        const val = m[2].trim();

        if (key === 'remove' && !cur) {
            if (!val) errors.push(`line ${n}: "remove:" needs a build name`);
            else removals.push(val);
            return;
        }

        if (key === 'name') {
            cur = { line: n, fields: { name: val }, lists: {} };
            raw.push(cur);
            listKey = null;
            if (!val) errors.push(`line ${n}: "name:" is empty`);
            return;
        }
        if (!cur) { errors.push(`line ${n}: "${m[1]}" comes before the first "name:" line`); return; }
        if (LISTS[key]) {
            listKey = LISTS[key];
            cur.lists[listKey] = cur.lists[listKey] || [];
            if (listKey === 'images' && /^none$/i.test(val)) { cur.lists.images = []; listKey = null; return; }
            if (val) cur.lists[listKey].push(val);
            return;
        }
        if (FIELDS[key]) {
            cur.fields[FIELDS[key]] = val;
            listKey = null;
            return;
        }
        errors.push(`line ${n}: unknown field "${m[1]}"`);
    });

    if (!raw.length) errors.push('no builds found (each build starts with a "name:" line)');

    const builds = raw.map((b) => {
        const f = b.fields;
        const where = `"${f.name}" (line ${b.line})`;
        const isPrivate = /^private$/i.test(f.status || '');
        REQUIRED.forEach((k) => {
            if (k === 'url' && isPrivate && !f.url) return;
            if (!f[k]) errors.push(`${where}: missing "${LABEL[k] || k}:"`);
        });
        REQUIRED_LISTS.forEach((k) => {
            if (!b.lists[k] || !b.lists[k].length) errors.push(`${where}: missing "${LABEL[k]}:" list (one "- " line per item)`);
        });

        const url = f.url && !NO_REPO.test(f.url) ? f.url.replace(/\/+$/, '').replace(/\.git$/, '') : '#';
        const releasesUrl = f.releasesUrl ? f.releasesUrl.replace(/\/+$/, '') : null;
        if (releasesUrl && !/^https:\/\/[^\s]+$/i.test(releasesUrl)) {
            errors.push(`${where}: releases should be an https:// link`);
        }
        const mirrorUrl = f.mirrorUrl ? f.mirrorUrl.trim() : null;
        if (mirrorUrl && !/^https:\/\/[^\s]+$/i.test(mirrorUrl)) {
            errors.push(`${where}: mirror should be an https:// link`);
        }
        const mirrorAmdUrl = f.mirrorAmdUrl ? f.mirrorAmdUrl.trim() : null;
        if (mirrorAmdUrl && !/^https:\/\/[^\s]+$/i.test(mirrorAmdUrl)) {
            errors.push(`${where}: mirror amd should be an https:// link`);
        }
        // A GitHub repo (its owner gives the avatar), or any other https link (anonymous hosts,
        // Codeberg...): then "author:" is needed and "image:" gives the avatar.
        const isGitHub = /^https:\/\/github\.com\/[^/\s]+\/[^/\s]+$/i.test(url);
        if (url !== '#' && !isGitHub && !/^https:\/\/[^\s]+$/i.test(url)) {
            errors.push(`${where}: repo should look like https://github.com/owner/repo or another https:// link`);
        }
        const owner = isGitHub ? url.split('/')[3] : null;
        const forge = !owner && url !== '#' ? url.match(/^https:\/\/([^/\s]+)\/([^/\s]+)\/[^/\s]+/i) : null;
        const forgeOwner = forge && FORGE_HOSTS.includes(forge[1].toLowerCase()) ? forge[2] : null;
        const forgeAvatar = forgeOwner
            ? `https://${forge[1].toLowerCase()}/user/avatar/${forge[2]}/88` : '';
        if (!owner && !forgeOwner && !f.author) errors.push(`${where}: missing "author:" (needed when there's no public repo)`);

        let status = f.status;
        const known = STATUSES.find((s) => s.toLowerCase() === String(status || '').toLowerCase());
        if (known) status = known;
        else if (status) warnings.push(`${where}: unusual status "${status}"`);

        const score = Number(String(f.score || '').replace('%', '').trim());
        if (f.score && (!Number.isFinite(score) || score < 0 || score > 100)) {
            errors.push(`${where}: score "${f.score}" must be a number from 0 to 100`);
        }

        const vendorValues = String(f.vendor || '').toLowerCase().split(',').map((value) => value.trim());
        const vendorSet = new Set(vendorValues);
        if (f.vendor && (
            vendorValues.some((value) => !['nvidia', 'amd'].includes(value))
            || vendorSet.size !== vendorValues.length
        )) {
            errors.push(`${where}: vendor must be nvidia, amd, or a comma-separated combination of both`);
        }
        const vendor = vendorValues.length === 1 ? vendorValues[0] : vendorValues;

        const os = String(f.os || 'windows').toLowerCase();
        if (!['windows', 'linux'].includes(os)) errors.push(`${where}: os must be windows or linux`);

        let verified = null;
        if (f.verified) {
            if (/^(yes|y|true|verified|tested)$/i.test(f.verified)) verified = true;
            else if (/^(no|n|false|estimated|untested)$/i.test(f.verified)) verified = false;
            else errors.push(`${where}: verified must be yes or no`);
        }

        let updated = fileTime;
        if (f.updated) {
            const d = parseDate(f.updated);
            if (!d) errors.push(`${where}: can't read updated "${f.updated}" (use e.g. 2026-11-29 18:30 UTC)`);
            else updated = d;
        } else {
            warnings.push(`${where}: no "updated:", using the file's last-modified time`);
        }

        const avatar = owner ? `https://github.com/${owner}.png?size=88` : f.avatar || forgeAvatar;
        if (owner && f.avatar) warnings.push(`${where}: "image:" ignored, the GitHub owner's avatar is used`);

        let images;
        if (b.lists.images) {
            images = b.lists.images.map((item) => {
                const [src, ...rest] = item.split('|');
                const img = { src: src.trim().replace(/\\/g, '/').replace(/^\.?\//, '') };
                const caption = rest.join('|').trim();
                if (caption) img.caption = caption;
                if (/^https?:\/\//i.test(img.src)) {
                    if (!/^https:\/\//i.test(img.src)) errors.push(`${where}: image "${img.src}" must use https://`);
                } else if (!IMAGE_EXT.test(img.src)) {
                    errors.push(`${where}: image "${img.src}" should be a .png, .jpg, .webp, .gif or .avif file`);
                } else if (!fs.existsSync(path.join(ROOT, img.src))) {
                    errors.push(`${where}: image file "${img.src}" not found in the project folder`);
                }
                return img;
            });
            if (images.length && verified === false) warnings.push(`${where}: images are only shown for verified builds`);
        }

        return {
            name: f.name,
            author: f.author || owner || forgeOwner || '',
            avatar,
            score,
            status,
            vendor,
            os,
            verified,
            url,
            ...(releasesUrl ? { releasesUrl } : {}),
            ...(mirrorUrl ? { mirrorUrl } : {}),
            ...(mirrorAmdUrl ? { mirrorAmdUrl } : {}),
            updated: updated.replace(/\.\d+Z$/, 'Z'),
            desc: f.desc,
            details: f.details,
            metrics: { story: f.story, stability: f.stability, graphics: f.graphics, fps: f.fps },
            pros: b.lists.pros || [],
            cons: b.lists.cons || [],
            ...(images ? { images } : {}),
        };
    });

    // The same build twice in one file is almost certainly a mistake.
    builds.forEach((b, i) => {
        if (findExisting(builds.slice(0, i), b) >= 0) errors.push(`"${b.name}" appears twice in the file`);
    });
    return { builds, removals, errors, warnings };
}

const normUrl = (u) => String(u || '').trim().toLowerCase().replace(/\.git$/, '').replace(/\/+$/, '');

// Match on repo link; builds without a public repo match on name.
function findExisting(list, b) {
    if (b.url !== '#') return list.findIndex((p) => p.url !== '#' && normUrl(p.url) === normUrl(b.url));
    return list.findIndex((p) => (!p.url || p.url === '#') && p.name.trim().toLowerCase() === b.name.trim().toLowerCase());
}

function parseDate(val) {
    const v = val.trim();
    const m = v.match(/^(\d{4}-\d{2}-\d{2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?\s*(UTC|Z|GMT)?$/i);
    if (m) {
        const hh = String(m[2] || '0').padStart(2, '0');
        const d = new Date(`${m[1]}T${hh}:${m[3] || '00'}:${m[4] || '00'}Z`);
        return isNaN(d) ? null : d.toISOString();
    }
    const d = new Date(v);
    return isNaN(d) ? null : d.toISOString();
}

function describe(b) {
    const vendors = (Array.isArray(b.vendor) ? b.vendor : [b.vendor]).map((value) => value.toUpperCase()).join(' + ');
    return `${b.score}%, ${b.status}, ${vendors}, ${b.verified ? 'verified' : 'estimated'}, ${b.cons.length} blocking`;
}

function diff(old, b) {
    const out = [];
    const cmp = (label, a, c) => { if (JSON.stringify(a) !== JSON.stringify(c)) out.push(label); };
    if (old.score !== b.score) out.push(`score ${old.score}% -> ${b.score}%`);
    if (old.status !== b.status) out.push(`status ${old.status} -> ${b.status}`);
    cmp('name', old.name, b.name);
    cmp('vendor', old.vendor, b.vendor);
    if ((old.os || 'windows') !== b.os) out.push(`os ${old.os || 'windows'} -> ${b.os}`);
    if (Boolean(old.verified) !== b.verified) out.push(b.verified ? 'now verified' : 'now estimated');
    cmp('author', old.author, b.author);
    cmp('release link', old.releasesUrl, b.releasesUrl);
    cmp('mirror link', old.mirrorUrl, b.mirrorUrl);
    cmp('AMD mirror link', old.mirrorAmdUrl, b.mirrorAmdUrl);
    cmp('description', old.desc, b.desc);
    cmp('details', old.details, b.details);
    ['fps', 'stability', 'graphics', 'story'].forEach((k) => {
        const a = (old.metrics || {})[k];
        if (a !== b.metrics[k]) out.push(`${k} ${a} -> ${b.metrics[k]}`);
    });
    cmp('works list', old.pros, b.pros);
    cmp('blocking list', old.cons, b.cons);
    cmp('image', old.avatar, b.avatar);
    cmp('images', old.images || [], b.images || []);
    return out.length ? out.join(', ') : 'no changes besides the update time';
}

function loadCurrent() {
    if (!fs.existsSync(OUT)) return { updated: null, projects: [] };
    const src = fs.readFileSync(OUT, 'utf8');
    const start = src.indexOf('{', src.indexOf('BUILDWATCH_DATA'));
    const end = src.lastIndexOf('}');
    try {
        const data = JSON.parse(src.slice(start, end + 1));
        data.projects = (data.projects || []).map((p) => { const c = { ...p }; delete c.rank; return c; });
        return data;
    } catch (e) {
        fail(`builds.js isn't valid data any more (${e.message}). Restore it with git before re-running.`);
    }
}

function fail(msg) { console.error(`Error: ${msg}`); process.exit(1); }

main();
