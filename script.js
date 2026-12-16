// BuildWatch VI — static site script.
const icons = () => {};
const GITHUB_SVG = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>';

function initBuildwatch() {

        // Build data lives in builds.js (generated from a rankings .txt by tools/update-builds.js)
        const DATA = window.BUILDWATCH_DATA || { updated: null, projects: [] };
        const projects = DATA.projects;

        const VENDORS = { nvidia: { label: 'NVIDIA', cls: 'tag-nvidia' }, amd: { label: 'AMD', cls: 'tag-amd' } };
        const projectVendors = (project) => Array.isArray(project.vendor) ? project.vendor : [project.vendor];
        const vendorTag = (vendor) => (Array.isArray(vendor) ? vendor : [vendor])
            .map((value) => VENDORS[value] ? `<span class="tag border ${VENDORS[value].cls}">${VENDORS[value].label}</span>` : '')
            .join('');
        // Operating system the build runs on ("os" in builds.js; windows when missing).
        const OS = {
            windows: {
                label: 'Windows', cls: 'tag-windows',
                icon: '<svg class="os-icon" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M0 0h7.5v7.5H0zM8.5 0H16v7.5H8.5zM0 8.5h7.5V16H0zM8.5 8.5H16V16H8.5z"/></svg>',
            },
            linux: {
                label: 'Linux', cls: 'tag-linux',
                // Simple penguin: dark body, white belly, orange beak and feet.
                icon: '<svg class="os-icon" viewBox="0 0 16 16" aria-hidden="true"><ellipse cx="8" cy="9" rx="5" ry="6" fill="#18181b"/><circle cx="8" cy="4.2" r="3.4" fill="#18181b"/><ellipse cx="8" cy="10" rx="3.2" ry="4.2" fill="#fafafa"/><circle cx="6.7" cy="3.8" r=".8" fill="#fafafa"/><circle cx="9.3" cy="3.8" r=".8" fill="#fafafa"/><path d="M6.6 5.4h2.8L8 7z" fill="currentColor"/><ellipse cx="5.6" cy="15" rx="2" ry=".9" fill="currentColor"/><ellipse cx="10.4" cy="15" rx="2" ry=".9" fill="currentColor"/></svg>',
            },
        };
        const osTag = (p) => {
            const os = OS[p.os || 'windows'];
            return os ? `<span class="tag border tag-os ${os.cls}">${os.icon}${os.label}</span>` : '';
        };
        const verifyTag = (p) => p.verified
            ? `<span class="tag border tag-verified" title="${escapeHtml('Tested by us on the BuildWatch test PC')}">✓ Verified</span>`
            : `<span class="tag border tag-estimated" title="${escapeHtml('Not tested by us yet: score is an estimate and does not move the main progress bar')}">~ Estimated</span>`;
        const benchmarkTag = (p) => p.benchmark
            ? `<span class="tag border tag-benchmark" title="${escapeHtml('Has recorded benchmark telemetry')}">Benchmarked</span>`
            : '';
        const comingSoonTag = (p) => p.comingSoon
            ? `<span class="tag border tag-coming-soon" title="${escapeHtml('Upcoming build — not yet in the race')}">Coming Soon</span>`
            : '';
        let vendorFilter = 'all';
        // Leaderboard order is by score. The "Low-end" tab instead lists only
        // the builds in "lowEndRanking" (builds.js), in that order (#1 first),
        // each with its low-end score. Those builds get a "Low-end" tag in
        // every tab.
        const lowEndRanking = (window.BUILDWATCH_DATA && window.BUILDWATCH_DATA.lowEndRanking) || [];
        const lowEndEntry = (p) => lowEndRanking.find((e) => e.url === p.url);
        const isLowEnd = (p) => !!lowEndEntry(p);
        const lowEndPlace = (p) => { const i = lowEndRanking.findIndex((e) => e.url === p.url); return i < 0 ? Infinity : i; };
        const lowEndView = (p) => { const e = lowEndEntry(p); return e && typeof e.score === 'number' ? { ...p, score: e.score } : p; };
        const lowEndTag = () => '';
        const vendorScore = (p, vendor) => (vendor && p.vendorScores && typeof p.vendorScores[vendor] === 'number')
            ? p.vendorScores[vendor]
            : p.score;
        const vendorView = (vendor) => (p) => {
            const s = vendorScore(p, vendor);
            return s === p.score ? p : { ...p, score: s };
        };
        const TABS = {
            all: { match: () => true },
            nvidia: { match: (p) => projectVendors(p).includes('nvidia'), view: vendorView('nvidia') },
            amd: { match: (p) => projectVendors(p).includes('amd'), view: vendorView('amd') },
        };
        const byScore = (a, b) => b.score - a.score;
        const compareRanks = byScore;
        const publicBuilds = (tab = 'all') => projects
            .map((p, index) => ({ p: (TABS[tab] && TABS[tab].view) ? TABS[tab].view(p) : p, index }))
            .filter(({ p }) => !p.comingSoon)
            .sort((a, b) => (TABS[tab] && TABS[tab].order ? TABS[tab].order(a.p, b.p) : byScore(a.p, b.p)));

        const timeAgo = (iso) => {
            const when = iso ? new Date(iso) : null;
            if (!when || isNaN(when)) return '';
            const mins = Math.max(0, Math.round((Date.now() - when.getTime()) / 60000));
            return mins < 1 ? 'just now'
                : mins < 60 ? `${mins}m ago`
                : mins < 60 * 24 ? `${Math.floor(mins / 60)}h ago`
                : `${Math.floor(mins / 1440)}d ago`;
        };
        const activityTimeAgo = (iso) => {
            const when = iso ? new Date(iso) : null;
            if (!when || isNaN(when)) return '';
            const mins = Math.max(0, Math.round((Date.now() - when.getTime()) / 60000));
            const hours = Math.floor(mins / 60);
            const days = Math.floor(hours / 24);
            return mins < 1 ? 'just now'
                : mins < 60 ? `${mins} min ago`
                : hours < 24 ? `${hours} hr ago`
                : `${days} day${days === 1 ? '' : 's'} ago`;
        };
        const fullDate = (iso) => iso ? new Date(iso).toLocaleString('en', { dateStyle: 'medium', timeStyle: 'short' }) : '';

        function renderPrivate() {
            const section = document.getElementById('private-builds');
            const index = projects.findIndex((p) => p.status === 'Private');
            if (!section) return;
            section.hidden = index < 0;
            if (index < 0) return;
            const p = projects[index];
            const img = document.getElementById('pv-avatar');
            if (p.avatar) img.src = p.avatar;
            img.alt = p.name;
            document.getElementById('pv-name').textContent = p.name;
            document.getElementById('pv-vendor').innerHTML = vendorTag(p.vendor) + osTag(p) + verifyTag(p);
            document.getElementById('pv-pct').textContent = `${p.score}%`;
            document.getElementById('pv-fill').style.width = `${p.score}%`;
            document.getElementById('pv-btn').onclick = () => showProjectDetails(index);
        }

        // One readiness bar per vendor = that vendor's highest-scoring VERIFIED
        // build. Estimated builds are listed but never move a bar. The
        // "What this means" popup uses the best verified build overall.
        const readinessRows = () => [...document.querySelectorAll('.hero-ready-row[data-vendor]')];
        const topVerified = (list) => {
            const scores = list.filter((p) => p.verified).map((p) => Number(p.score)).filter(Number.isFinite);
            return scores.length ? Math.max(...scores) : null;
        };
        function renderReadiness() {
            readinessRows().forEach((row) => {
                const top = topVerified(projects.filter((p) => projectVendors(p).includes(row.dataset.vendor)).map(vendorView(row.dataset.vendor)));
                row.dataset.target = top === null ? '0' : String(top);
                // The inline initial-page script already started the counters.
                if (row.dataset.readinessStarted === 'true') return;
                const fill = row.querySelector('.hero-progress-fill');
                const label = row.querySelector('.hero-pct');
                const value = top || 0;
                fill.style.width = `${value}%`;
                label.textContent = `${value}%`;
            });
            const best = topVerified(projects);
            // Big number: how ready the best verified build is. Sentence: how
            // far away that still is ("We are 16% away" at 84%).
            const pct = document.getElementById('meaning-pct');
            if (pct) pct.textContent = best === null ? '--' : `${best}%`;
            const away = document.getElementById('meaning-pct-text');
            if (away) away.textContent = best === null ? '--' : `${Math.max(0, 100 - best)}%`;
        }

        // Announcements: only the newest post is shown.
        const escapeHtml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        const detailsHtml = (details) => {
            const linkPattern = /<a href="(https:\/\/[^"]+)" target="_blank" rel="noopener noreferrer">([\s\S]*?)<\/a>/;
            const text = String(details);
            const link = text.match(linkPattern);
            if (!link) return escapeHtml(text);
            const before = text.slice(0, link.index);
            const after = text.slice(link.index + link[0].length);
            return `${escapeHtml(before)}<a href="${escapeHtml(link[1])}" target="_blank" rel="noopener noreferrer">${escapeHtml(link[2])}</a>${escapeHtml(after)}`;
        };
        function renderAnnouncement() {
            const box = document.getElementById('announcements');
            const post = ((window.BUILDWATCH_ANNOUNCEMENTS || {}).posts || [])[0];
            if (!box || !post || !post.text) return;
            document.getElementById('announce-text').innerHTML = escapeHtml(post.text)
                .replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)]/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
            const img = document.getElementById('announce-avatar');
            if (post.avatar) img.src = post.avatar; else img.remove();
            document.getElementById('announce-name').textContent = post.author || '';
            document.getElementById('announce-role').textContent = post.role || '';
            const time = document.getElementById('announce-time');
            time.dataset.ago = post.time;
            time.title = fullDate(post.time);
            time.textContent = timeAgo(post.time);
            box.hidden = false;
        }

        const ACTIVITY_FEED_URL = 'https://traizeryt.github.io/websiteport/activity.json';
        const ACTIVITY_REFRESH_MS = 5 * 60 * 1000;
        const ACTIVITY_CACHE_KEY = 'buildwatch_live_activity_v6';
        const ACTIVITY_CACHE_TTL_MS = 4 * 60 * 1000;

        function getTrackedGithubRepos() {
            const repos = new Map();
            projects.forEach((p) => {
                if (!p) return;
                [p.url, p.releasesUrl].forEach((rawUrl) => {
                    if (!rawUrl || rawUrl === '#') return;
                    try {
                        const u = new URL(rawUrl);
                        if (u.protocol !== 'https:' || u.hostname.toLowerCase() !== 'github.com') return;
                        const parts = u.pathname.split('/').filter(Boolean);
                        if (parts.length < 2) return;
                        const slug = `${decodeURIComponent(parts[0])}/${decodeURIComponent(parts[1].replace(/\.git$/i, ''))}`;
                        if (!repos.has(slug.toLowerCase())) {
                            repos.set(slug.toLowerCase(), slug);
                        }
                    } catch {
                        // ignore non-URL values
                    }
                });
            });
            return [...repos.values()];
        }

        function renderLiveActivity() {
            const announcement = document.querySelector('.server-announce');
            if (!announcement) return;

            const section = document.createElement('section');
            section.id = 'live-activity';
            section.className = 'live-activity glass';
            section.setAttribute('aria-labelledby', 'live-activity-title');
            section.innerHTML = `
                <div class="live-activity-header">
                    <div>
                        <div class="live-activity-kicker">Live monitoring</div>
                        <h2 id="live-activity-title" class="live-activity-title">Latest repository updates</h2>
                    </div>
                    <span class="live-activity-refresh">Checks all repos every 5m</span>
                </div>
                <p class="live-activity-status" role="status">Fetching latest updates from all tracked repositories…</p>
                <ol class="live-activity-list" aria-label="Recent repository updates" hidden></ol>`;
            announcement.insertAdjacentElement('afterend', section);

            const status = section.querySelector('.live-activity-status');
            const list = section.querySelector('.live-activity-list');
            let loading = false;

            const renderEvents = (events) => {
                list.replaceChildren();
                events.forEach((event) => {
                    if (!event || !event.repo || !event.createdAt) return;
                    const item = document.createElement('li');
                    item.className = 'live-activity-item';
                    const isRepoUpdate = event.type === 'push' || event.type === 'commit';
                    const repoParts = typeof event.repo === 'string' ? event.repo.split('/') : [];
                    const repoUrl = repoParts.length === 2 && repoParts.every((part) => /^[A-Za-z0-9_.-]+$/.test(part))
                        ? `https://github.com/${repoParts[0]}/${repoParts[1]}`
                        : null;

                    const kind = document.createElement('span');
                    kind.className = `live-activity-kind live-activity-kind-${event.type || 'other'}`;
                    kind.textContent = isRepoUpdate ? 'Update' : event.type || 'activity';
                    item.appendChild(kind);

                    const details = document.createElement('div');
                    details.className = 'live-activity-details';
                    const description = document.createElement('p');
                    description.className = 'live-activity-description';

                    const eventUrl = (() => {
                        try {
                            const url = new URL(event.url);
                            return url.protocol === 'https:' && url.hostname === 'github.com' ? url.href : null;
                        } catch {
                            return null;
                        }
                    })();

                    if (isRepoUpdate && !event.title) {
                        description.append(document.createTextNode(`${event.actor || 'Someone'} updated their repo `));
                        if (repoUrl) {
                            const link = document.createElement('a');
                            link.href = repoUrl;
                            link.target = '_blank';
                            link.rel = 'noopener noreferrer';
                            link.setAttribute('aria-label', `Open this repository on GitHub: ${event.repo}`);
                            link.textContent = event.repo;
                            description.appendChild(link);
                        } else {
                            description.append(document.createTextNode(event.repo));
                        }
                    } else {
                        const eventTitle = event.title || event.message || 'Repository activity';
                        if (eventUrl) {
                            const link = document.createElement('a');
                            link.href = eventUrl;
                            link.target = '_blank';
                            link.rel = 'noopener noreferrer';
                            link.textContent = eventTitle;
                            description.appendChild(link);
                        } else {
                            description.textContent = eventTitle;
                        }
                    }
                    details.appendChild(description);

                    if (!isRepoUpdate || event.title) {
                        if (repoUrl) {
                            const repo = document.createElement('a');
                            repo.className = 'live-activity-repo';
                            repo.href = repoUrl;
                            repo.target = '_blank';
                            repo.rel = 'noopener noreferrer';
                            repo.textContent = event.repo;
                            details.appendChild(repo);
                        }
                        if (event.actor) {
                            const actor = document.createElement('span');
                            actor.className = 'live-activity-actor';
                            actor.textContent = ` by ${event.actor}`;
                            details.appendChild(actor);
                        }
                    }
                    item.appendChild(details);

                    const timestamp = new Date(event.createdAt);
                    const time = document.createElement('time');
                    time.className = 'live-activity-time';
                    time.dateTime = event.createdAt;
                    time.dataset.timestamp = event.createdAt;
                    time.dataset.timestampKind = event.timestampKind || '';
                    time.title = event.timestampKind === 'first-seen'
                        ? `Tag creation time unavailable; first observed by BuildWatch: ${fullDate(event.createdAt)}`
                        : fullDate(event.createdAt);
                    time.textContent = event.timestampKind === 'tag-created'
                        ? `tagged ${activityTimeAgo(event.createdAt)}`
                        : activityTimeAgo(event.createdAt);
                    if (!Number.isNaN(timestamp.getTime())) item.appendChild(time);
                    list.appendChild(item);
                });
                list.hidden = list.children.length === 0;
            };

            const parseRepoEvents = (repo, rawEvents) => {
                const out = [];
                for (const ev of rawEvents) {
                    if (!ev || !ev.created_at) continue;
                    const actor = (ev.actor && ev.actor.login) || repo.split('/')[0];
                    if (ev.type === 'PushEvent') {
                        const commits = (ev.payload && Array.isArray(ev.payload.commits)) ? ev.payload.commits : [];
                        const latestCommit = commits.length ? commits[commits.length - 1] : null;
                        const msg = (latestCommit && typeof latestCommit.message === 'string' && latestCommit.message.split('\n')[0].trim())
                            || `Pushed to ${(ev.payload && ev.payload.ref || '').replace('refs/heads/', '') || 'repository'}`;
                        const sha = (latestCommit && latestCommit.sha) || (ev.payload && ev.payload.head) || ev.id;
                        out.push({
                            id: `push:${repo}:${sha}`,
                            type: 'push',
                            repo,
                            actor,
                            title: msg,
                            url: latestCommit && latestCommit.sha ? `https://github.com/${repo}/commit/${latestCommit.sha}` : `https://github.com/${repo}`,
                            createdAt: ev.created_at
                        });
                    } else if (ev.type === 'ReleaseEvent' && ev.payload && ev.payload.release) {
                        const rel = ev.payload.release;
                        out.push({
                            id: `release:${repo}:${rel.id || ev.id}`,
                            type: 'release',
                            repo,
                            actor,
                            title: rel.name || rel.tag_name || 'New release',
                            url: rel.html_url || `https://github.com/${repo}/releases`,
                            createdAt: rel.published_at || ev.created_at
                        });
                    } else if (ev.type === 'CreateEvent' && ev.payload && ev.payload.ref_type === 'tag') {
                        out.push({
                            id: `tag:${repo}:${ev.payload.ref || ev.id}`,
                            type: 'tag',
                            repo,
                            actor,
                            title: `Tag ${ev.payload.ref}`,
                            url: `https://github.com/${repo}/releases/tag/${encodeURIComponent(ev.payload.ref || '')}`,
                            createdAt: ev.created_at
                        });
                    }
                    if (out.length >= 2) break;
                }
                return out;
            };

            const fetchRepoLatest = async (repo) => {
                const encoded = repo.split('/').map(encodeURIComponent).join('/');
                const results = [];
                try {
                    const evRes = await fetch(`https://api.github.com/repos/${encoded}/events?per_page=10`, {
                        headers: { Accept: 'application/vnd.github+json' },
                        cache: 'no-cache'
                    });
                    if (evRes.ok) {
                        const rawEvents = await evRes.json();
                        if (Array.isArray(rawEvents)) results.push(...parseRepoEvents(repo, rawEvents));
                    } else if (evRes.status === 403 || evRes.status === 429) {
                        return results;
                    }
                } catch {
                    // ignore and check releases/commits
                }
                if (!results.some((e) => e.type === 'release')) {
                    try {
                        const relRes = await fetch(`https://api.github.com/repos/${encoded}/releases?per_page=2`, {
                            headers: { Accept: 'application/vnd.github+json' },
                            cache: 'no-cache'
                        });
                        if (relRes.ok) {
                            const releases = await relRes.json();
                            if (Array.isArray(releases)) {
                                releases.forEach((rel) => {
                                    if (!rel || rel.draft) return;
                                    const createdAt = rel.published_at || rel.created_at || '';
                                    if (!createdAt) return;
                                    results.push({
                                        id: `release:${repo}:${rel.id || rel.tag_name}`,
                                        type: 'release',
                                        repo,
                                        actor: (rel.author && rel.author.login) || repo.split('/')[0],
                                        title: rel.name || rel.tag_name || 'New release',
                                        url: rel.html_url || `https://github.com/${repo}/releases`,
                                        createdAt
                                    });
                                });
                            }
                        }
                    } catch {
                        // ignore
                    }
                }
                if (!results.length) {
                    try {
                        const res = await fetch(`https://api.github.com/repos/${encoded}/commits?per_page=2`, {
                            headers: { Accept: 'application/vnd.github+json' },
                            cache: 'no-cache'
                        });
                        if (res.ok) {
                            const commits = await res.json();
                            if (Array.isArray(commits)) {
                                commits.forEach((c) => {
                                    const msg = c && c.commit && typeof c.commit.message === 'string'
                                        ? c.commit.message.split('\n')[0].trim()
                                        : 'Repository commit';
                                    const createdAt = (c && c.commit && c.commit.author && c.commit.author.date)
                                        || (c && c.commit && c.commit.committer && c.commit.committer.date)
                                        || '';
                                    const actor = (c && c.author && c.author.login)
                                        || (c && c.commit && c.commit.author && c.commit.author.name)
                                        || repo.split('/')[0];
                                    if (createdAt) {
                                        results.push({
                                            id: `commit:${repo}:${c.sha}`,
                                            type: 'commit',
                                            repo,
                                            actor,
                                            title: msg,
                                            url: c.html_url || `https://github.com/${repo}`,
                                            createdAt
                                        });
                                    }
                                });
                            }
                        }
                    } catch {
                        // ignore
                    }
                }
                return results;
            };

            const load = async (forceRefresh = false) => {
                if (loading) return;
                loading = true;
                try {
                    const trackedRepos = getTrackedGithubRepos();
                    let allEvents = [];

                    // Use short-lived cache to avoid burning GitHub unauthenticated rate limits on reload
                    let usedCache = false;
                    if (!forceRefresh) try {
                        const cachedRaw = window.localStorage.getItem(ACTIVITY_CACHE_KEY);
                        if (cachedRaw) {
                            const cached = JSON.parse(cachedRaw);
                            if (cached && Array.isArray(cached.events) && (Date.now() - Number(cached.savedAt || 0)) < ACTIVITY_CACHE_TTL_MS) {
                                allEvents = cached.events;
                                usedCache = true;
                            }
                        }
                    } catch {
                        // ignore localStorage errors
                    }

                    if (!usedCache) {
                        const remoteFeedUrl = `${ACTIVITY_FEED_URL}?t=${Date.now()}`;
                        const feedResult = await fetch(`activity.json?t=${Date.now()}`, { cache: 'no-store' })
                            .then((r) => (r.ok ? r.json() : null))
                            .catch(() => null)
                            .then((localFeed) => localFeed || fetch(remoteFeedUrl, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).catch(() => null));

                        const feedEvents = (feedResult && feedResult.schemaVersion === 1 && Array.isArray(feedResult.events))
                            ? feedResult.events
                            : [];
                        const feedRepos = new Set(feedEvents.map((e) => String(e && e.repo || '').toLowerCase()).filter(Boolean));
                        const feedUpdatedMs = feedResult && feedResult.updatedAt ? Date.parse(feedResult.updatedAt) : NaN;
                        const feedIsFresh = feedEvents.length > 0
                            && feedRepos.size >= 2
                            && Number.isFinite(feedUpdatedMs)
                            && (Date.now() - feedUpdatedMs) < (60 * 60 * 1000);

                        let liveEvents = [];
                        if (!feedIsFresh) {
                            const repoResults = await Promise.allSettled(trackedRepos.map((repo) => fetchRepoLatest(repo)));
                            repoResults.forEach((res) => {
                                if (res.status === 'fulfilled' && Array.isArray(res.value)) {
                                    liveEvents.push(...res.value);
                                }
                            });
                        }

                        if (liveEvents.length) {
                            allEvents.push(...liveEvents);
                        }
                        if (feedEvents.length) {
                            allEvents.push(...feedEvents);
                        }

                        if (allEvents.length) {
                            try {
                                window.localStorage.setItem(ACTIVITY_CACHE_KEY, JSON.stringify({
                                    savedAt: Date.now(),
                                    events: allEvents
                                }));
                            } catch {
                                // ignore localStorage quota errors
                            }
                        }
                    }

                    const deduped = new Map();
                    allEvents
                        .filter((event) => event && typeof event.createdAt === 'string' && Number.isFinite(Date.parse(event.createdAt)))
                        .filter((event) => ['push', 'commit', 'release', 'tag'].includes(event.type))
                        .forEach((event) => {
                            const key = event.id || `${event.repo}|${event.type}|${event.createdAt}|${event.title || ''}`;
                            if (!deduped.has(key)) deduped.set(key, event);
                        });

                    const sortedEvents = [...deduped.values()]
                        .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

                    const distinctRepos = new Set(sortedEvents.map((e) => String(e.repo || '').toLowerCase()).filter(Boolean));
                    let displayEvents;
                    if (distinctRepos.size > 1) {
                        // Guarantee the latest update/release from EVERY tracked GitHub repo appears first
                        const seenRepo = new Set();
                        const chosen = [];
                        const chosenKeys = new Set();
                        for (const ev of sortedEvents) {
                            const rk = String(ev.repo || '').toLowerCase();
                            if (!rk || seenRepo.has(rk)) continue;
                            seenRepo.add(rk);
                            chosen.push(ev);
                            chosenKeys.add(ev.id || `${ev.repo}|${ev.type}|${ev.createdAt}`);
                        }
                        for (const ev of sortedEvents) {
                            if (chosen.length >= Math.max(14, distinctRepos.size * 2)) break;
                            const k = ev.id || `${ev.repo}|${ev.type}|${ev.createdAt}`;
                            if (chosenKeys.has(k)) continue;
                            chosen.push(ev);
                            chosenKeys.add(k);
                        }
                        displayEvents = chosen.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
                    } else {
                        displayEvents = sortedEvents.slice(0, 14);
                    }

                    const repoSet = new Set(displayEvents.map((e) => String(e.repo || '').toLowerCase()).filter(Boolean));
                    renderEvents(displayEvents);
                    status.textContent = displayEvents.length
                        ? `Showing the latest ${new Intl.NumberFormat('en').format(displayEvents.length)} updates across ${repoSet.size} repositories.`
                        : 'No repository updates have been recorded yet.';
                    status.classList.toggle('is-empty', displayEvents.length === 0);
                } catch (error) {
                    console.error('Unable to load BuildWatch activity feed:', error);
                    status.textContent = 'Live activity is temporarily unavailable.';
                    list.hidden = true;
                } finally {
                    loading = false;
                }
            };

            load(false);
            window.setInterval(() => load(true), ACTIVITY_REFRESH_MS);
            window.setInterval(() => {
                list.querySelectorAll('time[data-timestamp]').forEach((time) => {
                    const ago = activityTimeAgo(time.dataset.timestamp);
                    time.textContent = time.dataset.timestampKind === 'tag-created' ? `tagged ${ago}` : ago;
                    time.title = time.dataset.timestampKind === 'first-seen'
                        ? `Tag creation time unavailable; first observed by BuildWatch: ${fullDate(time.dataset.timestamp)}`
                        : fullDate(time.dataset.timestamp);
                });
            }, 60000);
        }

        function renderUpdated() {
            const el = document.getElementById('scores-updated');
            if (!el) return;
            const latest = projects.map((p) => p.updated).filter(Boolean).sort().pop() || DATA.updated;
            el.textContent = latest ? `Updated ${timeAgo(latest)}` : '';
            el.title = latest ? `Latest score update: ${fullDate(latest)}` : '';
            document.querySelectorAll('[data-ago]').forEach((n) => { n.textContent = timeAgo(n.dataset.ago); });
            document.querySelectorAll('[data-updated]').forEach((n) => { n.textContent = `upd. ${timeAgo(n.dataset.updated)}`; });
        }

        function createBuildCard(p, index, { rank = null, upcoming = false } = {}) {
            const card = document.createElement('div');
            card.className = 'race-card glass reveal'
                + (p.featuredBorder === 'orange' ? ' race-card-orange' : '')
                + (upcoming ? ' upcoming-card' : '');
            card.dataset.build = p.name;
            const delayIndex = rank ? rank - 1 : 0;
            card.style.setProperty('--reveal-delay', `${Math.min(delayIndex, 3) * 60}ms`);
            const metric = (label, value) => `
                <div class="rc-metric">
                    <div class="rc-metric-label">${label}</div>
                    <div class="rc-metric-value" title="${value}">${value}</div>
                </div>`;
            const isWebsite = !p.releasesUrl && p.url && p.url !== '#' && !/github\.com|git\.gtahub\.st/i.test(p.url);
            const hasImagesBtn = p.verified || (upcoming && buildImages(p).length > 0);
            card.innerHTML = `
                <div class="rc-top">
                    <div class="rc-avatar-wrap"><img src="${p.avatar}" alt="${p.author}" width="56" height="56" loading="eager" decoding="async" class="rc-avatar">${rank ? `<span class="rc-rank">#${rank}</span>` : ''}</div>
                    <div class="rc-id">
                        <h3 class="race-name${p.name.length > 10 ? ' long' : ''}" title="${p.name}">${p.name}</h3>
                        <div class="rc-author">by ${p.author}</div><div class="rc-tags">${comingSoonTag(p)}${benchmarkTag(p)}${vendorTag(p.vendor)}${osTag(p)}${verifyTag(p)}${lowEndTag(p)}</div>
                    </div>
                    <div class="rc-score-col">
                        <div class="rc-score vi-gradient-text">${p.score}%</div>
                        <div class="rc-updated">${upcoming ? 'COMING SOON' : 'PLAYABLE'}</div>
                    </div>
                </div>
                <div class="progress-bar-container"><div class="progress-bar-fill" style="width:${p.score}%"></div></div>
                ${p.desc ? `<p class="rc-desc">${escapeHtml(p.desc)}</p>` : ''}
                <div class="rc-metrics">
                    ${metric('Avg FPS', Number.isFinite(Number(p.metrics.fps)) ? String(Math.round(Number(p.metrics.fps))) : p.metrics.fps)}${metric('Stability', p.metrics.stability)}${metric('Graphics', p.metrics.graphics)}${metric('Story', p.metrics.story)}
                </div>
                <div class="rc-actions${hasImagesBtn && p.url && p.url !== '#' ? ' has-images' : ''}${projectVideos(p).length ? ' has-video' : ''}">
                    <button onclick="showProjectDetails(${index})" class="rc-btn rc-btn-ghost">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg> ${p.benchmark ? 'Benchmark' : 'Details'}
                    </button>
                    ${videoButton(p, index)}
                    ${hasImagesBtn ? imagesButton(p, index) : ''}
                    ${p.url && p.url !== '#' ? (p.repoDisabled
                        ? `<button class="rc-btn rc-btn-ghost" disabled title="Repository no longer available">${GITHUB_SVG} Repo</button>`
                        : p.gimzzyPopup
                            ? `<button type="button" onclick="toggleGimzzyDownloadModal()" class="rc-btn" style="background:rgba(16,185,129,0.18);color:#34d399;border:1px solid rgba(52,211,153,0.45);">${DOWNLOAD_SVG} Download Now</button>`
                        : p.repoPopup
                            ? `<button type="button" onclick="toggleDiscordDownloadModal()" class="rc-btn" style="background:rgba(16,185,129,0.18);color:#34d399;border:1px solid rgba(52,211,153,0.45);">${DOWNLOAD_SVG} Download Here</button>`
                            : (p.websiteUrl || isWebsite)
                                ? `<a href="${escapeHtml(p.websiteUrl || p.url)}" target="_blank" rel="noopener noreferrer" class="rc-btn rc-btn-solid">${GLOBE_SVG} Website</a>`
                            : p.applyUrl
                                ? `<button type="button" onclick="window.open('${p.applyUrl}', '_blank', 'noopener,noreferrer')" class="rc-btn rc-btn-solid cursor-pointer" style="background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;border:1px solid rgba(251,146,60,0.55);box-shadow:0 4px 14px rgba(249,115,22,0.28);"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> Apply to Playtest</button>`
                                : `<a href="${p.releasesUrl || p.url}" target="_blank" rel="noopener" class="rc-btn rc-btn-solid">${GITHUB_SVG} ${p.releasesUrl ? 'Releases' : 'Repo'}</a>`) : ''}
                </div>
            `;
            return card;
        }
        function renderUpcoming() {
            const section = document.getElementById('upcoming-builds');
            const container = document.getElementById('upcoming-container');
            if (!section || !container) return;
            const upcoming = projects
                .map((p, index) => ({ p, index }))
                .filter(({ p }) => p.comingSoon)
                .sort((a, b) => byScore(a.p, b.p));
            container.innerHTML = '';
            section.hidden = upcoming.length === 0;
            upcoming.forEach(({ p, index }) => {
                container.appendChild(createBuildCard(p, index, { upcoming: true }));
            });
        }
        function renderProjects() {
            const container = document.getElementById('project-container');
            container.innerHTML = '';

            const tabOf = (v) => TABS[v] || TABS.all;
            document.querySelectorAll('.race-tab').forEach((tab) => {
                const v = tab.dataset.vendor;
                const on = v === vendorFilter;
                tab.classList.toggle('active', on);
                tab.setAttribute('aria-selected', on ? 'true' : 'false');
                tab.querySelector('.race-tab-count').textContent = projects.filter((p) => !p.comingSoon && tabOf(v).match(p)).length;
            });
            const shown = publicBuilds(vendorFilter).filter(({ p }) => tabOf(vendorFilter).match(p));
            if (!shown.length) {
                const label = tabOf(vendorFilter).label || (VENDORS[vendorFilter] ? VENDORS[vendorFilter].label : '');
                const emptyMessage = vendorFilter === 'all' ? 'No builds tracked yet' : `No ${label} builds tracked yet`;
                container.innerHTML = `<div class="race-empty glass">${escapeHtml(emptyMessage)}</div>`;
                return;
            }

            let rank = 1;
            shown.forEach(({ p, index }) => {
                container.appendChild(createBuildCard(p, index, { rank: rank++ }));
            });
            icons();
        }

        const DOWNLOAD_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>';
        const VIDEO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>';
        const safeVideo = (u) => (typeof u === 'string' && /^https:\/\/\S+$/i.test(u) ? u : '');
        function projectVideos(p) {
            if (Array.isArray(p.videoUrls) && p.videoUrls.length) {
                return p.videoUrls
                    .map((v, i) => (typeof v === 'string' ? { label: `Video Option ${i + 1}`, url: safeVideo(v) } : { label: (v && v.label) || `Video Option ${i + 1}`, url: safeVideo(v && v.url) }))
                    .filter((v) => v.url);
            }
            const u = safeVideo(p.videoUrl);
            return u ? [{ label: 'Watch Video', url: u }] : [];
        }
        function videoButton(p, index) {
            const vids = projectVideos(p);
            if (!vids.length) return '';
            if (vids.length === 1) {
                return `<a href="${escapeHtml(vids[0].url)}" target="_blank" rel="noopener noreferrer" class="rc-btn rc-btn-video" title="${escapeHtml(`Watch ${p.name} video`)}">${VIDEO_SVG} Video</a>`;
            }
            return `<button type="button" onclick="showVideoOptions(${index})" class="rc-btn rc-btn-video" title="${escapeHtml(`Watch ${p.name} videos`)}">${VIDEO_SVG} Video <span class="rc-count">${vids.length}</span></button>`;
        }

        // Build images: verified builds get an "Images" button that opens a
        // gallery. Images come from the build's "images" list in builds.js.
        const IMAGE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"></path></svg>';
        const buildImages = (p) => (Array.isArray(p.images) ? p.images : [])
            .map((img) => (typeof img === 'string' ? { src: img } : img))
            .filter((img) => img && img.src);
        const GLOBE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>';
        function imagesButton(p, index) {
            const n = buildImages(p).length;
            const lbl = escapeHtml(p.photosLabel || 'Images');
            return n
                ? `<button onclick="showBuildImages(${index})" class="rc-btn rc-btn-ghost">${IMAGE_SVG} ${lbl} <span class="rc-count">${n}</span></button>`
                : `<button class="rc-btn rc-btn-ghost" disabled title="${escapeHtml('No images uploaded yet')}">${IMAGE_SVG} ${lbl}</button>`;
        }
        const gallery = { images: [], i: 0, name: '' };
        const imageLabel = (index) => `Image ${index}`;
        function renderGallery() {
            const img = gallery.images[gallery.i];
            if (!img) return;
            const el = document.getElementById('gallery-img');
            el.src = img.src;
            el.alt = img.caption || `${gallery.name} image ${gallery.i + 1}`;
            document.getElementById('gallery-link').href = img.src;
            document.getElementById('gallery-title').textContent = gallery.name;
            document.getElementById('gallery-count').textContent = `${gallery.i + 1} / ${gallery.images.length}`;
            document.getElementById('gallery-caption').textContent = img.caption || '';
            const multi = gallery.images.length > 1;
            document.querySelectorAll('#gallery-modal .gallery-nav').forEach((b) => { b.hidden = !multi; });
            const thumbs = document.getElementById('gallery-thumbs');
            thumbs.hidden = !multi;
            thumbs.innerHTML = multi ? gallery.images.map((t, k) =>
                `<button class="gallery-thumb${k === gallery.i ? ' active' : ''}" aria-label="${imageLabel(k + 1)}" onclick="galleryGo(${k})"><img src="${t.src}" alt="" loading="lazy"></button>`).join('') : '';
        }
        function showBuildImages(index, start = 0) {
            const p = projects[index];
            gallery.images = buildImages(p);
            if (!gallery.images.length) return;
            gallery.name = p.name;
            gallery.i = Math.min(start, gallery.images.length - 1);
            renderGallery();
            setModalOpen('gallery-modal', true);
        }
        function galleryGo(k) { gallery.i = k; renderGallery(); }
        function galleryStep(d) {
            const n = gallery.images.length;
            if (n) { gallery.i = (gallery.i + d + n) % n; renderGallery(); }
        }
        function toggleGalleryModal() { setModalOpen('gallery-modal'); }
        document.querySelector('#gallery-modal .gallery-nav.prev')?.addEventListener('click', (e) => {
            e.preventDefault(); e.stopPropagation(); galleryStep(-1);
        });
        document.querySelector('#gallery-modal .gallery-nav.next')?.addEventListener('click', (e) => {
            e.preventDefault(); e.stopPropagation(); galleryStep(1);
        });
        document.addEventListener('keydown', (e) => {
            if (!document.getElementById('gallery-modal').classList.contains('active')) return;
            if (e.key === 'ArrowLeft') galleryStep(-1);
            if (e.key === 'ArrowRight') galleryStep(1);
        });

        const markerBuilds = (vendor) => projects.filter((p) => !p.comingSoon && projectVendors(p).includes(vendor)).map(vendorView(vendor)).sort((a, b) => a.score - b.score || projects.indexOf(b) - projects.indexOf(a));

        const markerLabel = (p) => {
            const priv = p.status === 'Private';
            const rank = publicBuilds().findIndex(({ p: build }) => build.name === p.name) + 1;
            return `${rank ? '#' + rank + ' ' : ''}${p.name}${priv ? ' (Private)' : ''} · ${p.score}%${p.verified ? ' · Verified' : ' · Estimated'}`;
        };


        function jumpToRaceBuild(buildName) {
            if (!buildName) return;
            const findCard = () => [...document.querySelectorAll('#project-container .race-card')]
                .find((c) => (c.dataset.build || '').toLowerCase() === buildName.toLowerCase());
            let card = findCard();
            if (!card) {
                const allTab = document.querySelector('.race-tab[data-vendor="all"]');
                if (allTab) allTab.click();
                card = findCard();
            }
            if (!card) return;
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.classList.remove('race-card-highlight');
            void card.offsetWidth;
            card.classList.add('race-card-highlight');
            setTimeout(() => card.classList.remove('race-card-highlight'), 1600);
        }

        function markerBuildName(marker) {
            if (marker.dataset.build) return marker.dataset.build;
            const lbl = marker.getAttribute('aria-label') || '';
            const firstPart = lbl.split(' · ')[0] || '';
            return firstPart.replace(/^#\d+\s+/, '').replace(/\s*\(Private\)$/, '').trim();
        }

        const heroBarsEl = document.querySelector('.hero-bars');
        if (heroBarsEl) {
            heroBarsEl.addEventListener('click', (e) => {
                const marker = e.target.closest('.hero-marker');
                if (!marker) return;
                jumpToRaceBuild(markerBuildName(marker));
            });
            heroBarsEl.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                const marker = e.target.closest('.hero-marker');
                if (!marker) return;
                e.preventDefault();
                jumpToRaceBuild(markerBuildName(marker));
            });
        }

        function renderMarkers() {
            readinessRows().forEach((row) => {
                // index.html ships pre-rendered markers. Reuse them only while they
                // still match builds.js (same builds, scores and order); otherwise
                // they show old positions, so rebuild them from the data.
                const initial = [...row.querySelectorAll('.initial-marker')];
                const fresh = initial.length
                    && initial.map((el) => el.getAttribute('aria-label')).join('\n') === markerBuilds(row.dataset.vendor).map(markerLabel).join('\n');
                if (fresh && typeof window.__bwLayoutMarkers === 'function') {
                    window.__bwLayoutMarkers(row);
                    return;
                }
                const wrap = row.querySelector('.hero-markers');
                wrap.innerHTML = markerBuilds(row.dataset.vendor).map((p) => {
                    const priv = p.status === 'Private';
                    const label = markerLabel(p);
                    return `<div class="hero-marker${priv ? ' private' : ''}${p.verified ? '' : ' estimated'}" data-build="${escapeHtml(p.name)}" data-score="${p.score}" data-private="${priv}" data-verified="${Boolean(p.verified)}" tabindex="0" aria-label="${escapeHtml(label)}">
                    <span class="hero-marker-tip">${escapeHtml(label)}</span>
                    <img src="${p.avatar}" alt="" width="24" height="24" loading="eager" fetchpriority="high" decoding="async">
                    <span class="hero-marker-pct">${p.score}%</span>
                </div>`;
                }).join('');
                const track = wrap.parentElement;
                if (!track.querySelector('.hero-leaders')) {
                    track.insertAdjacentHTML('beforeend', '<svg class="hero-leaders" aria-hidden="true"></svg>');
                }
                const relayout = () => { layoutMarkers(row); placeHelp(); };
                relayout();
                if ('ResizeObserver' in window) new ResizeObserver(relayout).observe(track);
                else window.addEventListener('resize', relayout);
            });
        }

        // Keep the "?" button level with the middle point between the two bars.
        function placeHelp() {
            const box = document.querySelector('.hero-bars');
            const btn = box && box.querySelector('.hero-help');
            const bars = box ? [...box.querySelectorAll('.hero-progress-container')] : [];
            if (!btn || !bars.length) return;
            const top = box.getBoundingClientRect().top;
            const mids = bars.map((b) => { const r = b.getBoundingClientRect(); return r.top + r.height / 2 - top; });
            const mid = (Math.min(...mids) + Math.max(...mids)) / 2;
            btn.style.top = `${mid - btn.offsetHeight / 2}px`;
        }

        // Spread markers that would overlap into side-by-side groups centred on
        // their real positions, then draw a leader line from each avatar to a
        // tick at the build's exact % on the bar.
        function layoutMarkers(row) {
            const wrap = row.querySelector('.hero-markers');
            const track = wrap.parentElement;
            const svg = track.querySelector('.hero-leaders');
            const W = wrap.clientWidth;
            if (!W || !svg) return;
            const builds = markerBuilds(row.dataset.vendor);
            const els = [...wrap.querySelectorAll('.hero-marker')];
            const STEP = 36;
            const capacity = Math.max(1, Math.floor(W / STEP));
            const rows = Math.max(1, Math.ceil(builds.length / capacity));
            track.style.paddingTop = `${rows * 48 + 10}px`;
            const target = builds.map((p) => (p.score / 100) * W);

            let groups = target.map((t, i) => ({ items: [i] }));
            const centre = (g) => g.items.reduce((sum, i) => sum + target[i], 0) / g.items.length;
            const span = (g) => (g.items.length - 1) * STEP / 2;
            let merged = true;
            while (merged) {
                merged = false;
                for (let i = 0; i < groups.length - 1; i++) {
                    const a = groups[i], b = groups[i + 1];
                    if ((centre(b) - span(b)) - (centre(a) + span(a)) < STEP) {
                        groups.splice(i, 2, { items: a.items.concat(b.items) });
                        merged = true;
                        break;
                    }
                }
            }
            const pos = [];
            groups.forEach((g) => {
                let start = centre(g) - span(g);
                start = Math.max(10, Math.min(start, W - 10 - span(g) * 2)); // keep inside the bar
                g.items.forEach((i, k) => { pos[i] = start + k * STEP; });
            });

            if (rows > 1) builds.forEach((p, i) => {
                const rowStart = Math.floor(i / capacity) * capacity;
                const count = Math.min(capacity, builds.length - rowStart);
                pos[i] = (W - (count - 1) * STEP) / 2 + (i - rowStart) * STEP;
            });
            const barTop = track.clientHeight - track.querySelector('.hero-progress-container').offsetHeight;
            const barBottom = track.clientHeight;
            let paths = '';
            builds.forEach((p, i) => {
                const r = rows > 1 ? Math.floor(i / capacity) : 0;
                els[i].style.top = `${r * 52}px`;
                els[i].style.left = `${pos[i]}px`;
                const y1 = r * 48 + 40;
                const bend = Math.max(y1 + 4, barTop - 6);
                const cls = (p.status === 'Private' ? ' private' : '') + (p.verified ? '' : ' estimated');
                paths += `<path data-i="${i}" class="leader${cls}" d="M${pos[i]},${y1} L${pos[i]},${y1 + 3} L${target[i]},${bend} L${target[i]},${barTop}"/>`;
                paths += `<path class="tick${cls}" d="M${target[i]},${barTop} L${target[i]},${barBottom}"/>`;
            });
            svg.innerHTML = paths;
            els.forEach((el, i) => {
                const line = () => svg.querySelector(`.leader[data-i="${i}"]`);
                el.onmouseenter = el.onfocus = () => line() && line().classList.add('hot');
                el.onmouseleave = el.onblur = () => line() && line().classList.remove('hot');
            });
        }

        const EST_GPUS = [
            // NVIDIA GeForce (Low -> High, minimum 8 GB VRAM)
            { id: 'rtx2060s', name: 'NVIDIA RTX 2060 Super', vendor: 'nvidia', perf: 0.49, defaultVram: 8 },
            { id: 'rtx2070s', name: 'NVIDIA RTX 2070 Super', vendor: 'nvidia', perf: 0.58, defaultVram: 8 },
            { id: 'rtx2080ti', name: 'NVIDIA RTX 2080 Ti', vendor: 'nvidia', perf: 0.76, defaultVram: 11 },
            { id: 'rtx3050', name: 'NVIDIA RTX 3050', vendor: 'nvidia', perf: 0.42, defaultVram: 8 },
            { id: 'rtx3060', name: 'NVIDIA RTX 3060', vendor: 'nvidia', perf: 0.56, defaultVram: 12 },
            { id: 'rtx3060ti', name: 'NVIDIA RTX 3060 Ti', vendor: 'nvidia', perf: 0.72, defaultVram: 8 },
            { id: 'rtx3070', name: 'NVIDIA RTX 3070', vendor: 'nvidia', perf: 0.80, defaultVram: 8 },
            { id: 'rtx3070ti', name: 'NVIDIA RTX 3070 Ti', vendor: 'nvidia', perf: 0.86, defaultVram: 8 },
            { id: 'rtx3080', name: 'NVIDIA RTX 3080', vendor: 'nvidia', perf: 1.06, defaultVram: 10 },
            { id: 'rtx3080ti', name: 'NVIDIA RTX 3080 Ti', vendor: 'nvidia', perf: 1.18, defaultVram: 12 },
            { id: 'rtx3090', name: 'NVIDIA RTX 3090', vendor: 'nvidia', perf: 1.22, defaultVram: 24 },
            { id: 'rtx4060', name: 'NVIDIA RTX 4060', vendor: 'nvidia', perf: 0.66, defaultVram: 8 },
            { id: 'rtx4060ti', name: 'NVIDIA RTX 4060 Ti', vendor: 'nvidia', perf: 0.84, defaultVram: 8 },
            { id: 'rtx4070', name: 'NVIDIA RTX 4070', vendor: 'nvidia', perf: 1.04, defaultVram: 12 },
            { id: 'rtx4070s', name: 'NVIDIA RTX 4070 Super', vendor: 'nvidia', perf: 1.20, defaultVram: 12 },
            { id: 'rtx4070tis', name: 'NVIDIA RTX 4070 Ti', vendor: 'nvidia', perf: 1.40, defaultVram: 16 },
            { id: 'rtx4080', name: 'NVIDIA RTX 4080', vendor: 'nvidia', perf: 1.64, defaultVram: 16 },
            { id: 'rtx4080s', name: 'NVIDIA RTX 4080 Super', vendor: 'nvidia', perf: 1.68, defaultVram: 16 },
            { id: 'rtx4090', name: 'NVIDIA RTX 4090', vendor: 'nvidia', perf: 2.10, defaultVram: 24 },
            { id: 'rtx5050', name: 'NVIDIA RTX 5050', vendor: 'nvidia', perf: 0.62, defaultVram: 8 },
            { id: 'rtx5060', name: 'NVIDIA RTX 5060', vendor: 'nvidia', perf: 0.78, defaultVram: 8 },
            { id: 'rtx5060ti', name: 'NVIDIA RTX 5060 Ti', vendor: 'nvidia', perf: 1.00, defaultVram: 16 },
            { id: 'rtx5070', name: 'NVIDIA RTX 5070', vendor: 'nvidia', perf: 1.24, defaultVram: 12 },
            { id: 'rtx5070ti', name: 'NVIDIA RTX 5070 Ti', vendor: 'nvidia', perf: 1.50, defaultVram: 16 },
            { id: 'rtx5080', name: 'NVIDIA RTX 5080', vendor: 'nvidia', perf: 1.75, defaultVram: 16 },
            { id: 'rtx5090', name: 'NVIDIA RTX 5090', vendor: 'nvidia', perf: 2.75, defaultVram: 32 },
            // AMD Radeon (Low -> High, minimum 8 GB VRAM)
            { id: 'rx6600', name: 'AMD RX 6600', vendor: 'amd', perf: 0.52, defaultVram: 8 },
            { id: 'rx6600xt', name: 'AMD RX 6600 XT', vendor: 'amd', perf: 0.60, defaultVram: 8 },
            { id: 'rx6700xt', name: 'AMD RX 6700 XT', vendor: 'amd', perf: 0.76, defaultVram: 12 },
            { id: 'rx6800', name: 'AMD RX 6800', vendor: 'amd', perf: 0.90, defaultVram: 16 },
            { id: 'rx6800xt', name: 'AMD RX 6800 XT', vendor: 'amd', perf: 1.02, defaultVram: 16 },
            { id: 'rx6950xt', name: 'AMD RX 6950 XT', vendor: 'amd', perf: 1.18, defaultVram: 16 },
            { id: 'rx7600', name: 'AMD RX 7600', vendor: 'amd', perf: 0.62, defaultVram: 8 },
            { id: 'rx7600xt', name: 'AMD RX 7600 XT', vendor: 'amd', perf: 0.65, defaultVram: 16 },
            { id: 'rx7700xt', name: 'AMD RX 7700 XT', vendor: 'amd', perf: 0.92, defaultVram: 12 },
            { id: 'rx7800xt', name: 'AMD RX 7800 XT', vendor: 'amd', perf: 1.08, defaultVram: 16 },
            { id: 'rx7900gre', name: 'AMD RX 7900 GRE', vendor: 'amd', perf: 1.22, defaultVram: 16 },
            { id: 'rx7900xt', name: 'AMD RX 7900 XT', vendor: 'amd', perf: 1.46, defaultVram: 20 },
            { id: 'rx7900xtx', name: 'AMD RX 7900 XTX', vendor: 'amd', perf: 1.72, defaultVram: 24 },
            { id: 'rx9060xt', name: 'AMD RX 9060 XT', vendor: 'amd', perf: 0.96, defaultVram: 16 },
            { id: 'rx9070', name: 'AMD RX 9070', vendor: 'amd', perf: 1.32, defaultVram: 16 },
            { id: 'rx9070xt', name: 'AMD RX 9070 XT', vendor: 'amd', perf: 1.58, defaultVram: 16 },
            // Intel Arc
        ];

        const EST_CPUS = [
            // AMD Ryzen
            { id: '2600', name: 'AMD Ryzen 5 2600', group: 'AMD Ryzen', perf: 0.52 },
            { id: '3600', name: 'AMD Ryzen 5 3600', group: 'AMD Ryzen', perf: 0.64 },
            { id: '3700x', name: 'AMD Ryzen 7 3700X', group: 'AMD Ryzen', perf: 0.68 },
            { id: '3800x', name: 'AMD Ryzen 7 3800X', group: 'AMD Ryzen', perf: 0.69 },
            { id: '3900x', name: 'AMD Ryzen 9 3900X', group: 'AMD Ryzen', perf: 0.72 },
            { id: '5500', name: 'AMD Ryzen 5 5500', group: 'AMD Ryzen', perf: 0.70 },
            { id: '5600x', name: 'AMD Ryzen 5 5600 / 5600X', group: 'AMD Ryzen', perf: 0.78 },
            { id: '5600x3d', name: 'AMD Ryzen 5 5600X3D', group: 'AMD Ryzen', perf: 0.88 },
            { id: '5700x', name: 'AMD Ryzen 7 5700X', group: 'AMD Ryzen', perf: 0.82 },
            { id: '5700x3d', name: 'AMD Ryzen 7 5700X3D', group: 'AMD Ryzen', perf: 0.91 },
            { id: '5800x', name: 'AMD Ryzen 7 5800X', group: 'AMD Ryzen', perf: 0.84 },
            { id: '5800x3d', name: 'AMD Ryzen 7 5800X3D', group: 'AMD Ryzen', perf: 0.95 },
            { id: '5900x', name: 'AMD Ryzen 9 5900X', group: 'AMD Ryzen', perf: 0.86 },
            { id: '5950x', name: 'AMD Ryzen 9 5950X', group: 'AMD Ryzen', perf: 0.88 },
            { id: '7600x', name: 'AMD Ryzen 5 7500F / 7600X', group: 'AMD Ryzen', perf: 0.96 },
            { id: '7600x3d', name: 'AMD Ryzen 5 7600X3D', group: 'AMD Ryzen', perf: 1.07 },
            { id: '7700x', name: 'AMD Ryzen 7 7700X', group: 'AMD Ryzen', perf: 1.00 },
            { id: '7800x3d', name: 'AMD Ryzen 7 7800X3D', group: 'AMD Ryzen', perf: 1.16 },
            { id: '7900x', name: 'AMD Ryzen 9 7900X', group: 'AMD Ryzen', perf: 1.03 },
            { id: '7900x3d', name: 'AMD Ryzen 9 7900X3D', group: 'AMD Ryzen', perf: 1.12 },
            { id: '7950x', name: 'AMD Ryzen 9 7950X', group: 'AMD Ryzen', perf: 1.06 },
            { id: '7950x3d', name: 'AMD Ryzen 9 7950X3D', group: 'AMD Ryzen', perf: 1.17 },
            { id: '9600x', name: 'AMD Ryzen 5 9600X', group: 'AMD Ryzen', perf: 1.03 },
            { id: '9700x', name: 'AMD Ryzen 7 9700X', group: 'AMD Ryzen', perf: 1.08 },
            { id: '9800x3d', name: 'AMD Ryzen 7 9800X3D', group: 'AMD Ryzen', perf: 1.24 },
            { id: '9900x', name: 'AMD Ryzen 9 9900X', group: 'AMD Ryzen', perf: 1.11 },
            { id: '9950x', name: 'AMD Ryzen 9 9950X', group: 'AMD Ryzen', perf: 1.14 },
            { id: '9950x3d', name: 'AMD Ryzen 9 9950X3D', group: 'AMD Ryzen', perf: 1.25 },
            // Intel Core
            { id: '10400f', name: 'Intel Core i5-10400F', group: 'Intel Core', perf: 0.58 },
            { id: '10600k', name: 'Intel Core i5-10600K', group: 'Intel Core', perf: 0.63 },
            { id: '10700k', name: 'Intel Core i7-10700K', group: 'Intel Core', perf: 0.68 },
            { id: '10900k', name: 'Intel Core i9-10900K', group: 'Intel Core', perf: 0.72 },
            { id: '11400f', name: 'Intel Core i5-11400F', group: 'Intel Core', perf: 0.65 },
            { id: '11600k', name: 'Intel Core i5-11600K', group: 'Intel Core', perf: 0.69 },
            { id: '11700k', name: 'Intel Core i7-11700K', group: 'Intel Core', perf: 0.72 },
            { id: '11900k', name: 'Intel Core i9-11900K', group: 'Intel Core', perf: 0.75 },
            { id: '12100f', name: 'Intel Core i3-12100F', group: 'Intel Core', perf: 0.66 },
            { id: '12400f', name: 'Intel Core i5-12400F', group: 'Intel Core', perf: 0.76 },
            { id: '12600k', name: 'Intel Core i5-12600K', group: 'Intel Core', perf: 0.82 },
            { id: '12700f', name: 'Intel Core i7-12700F', group: 'Intel Core', perf: 0.84 },
            { id: '12700k', name: 'Intel Core i7-12700K', group: 'Intel Core', perf: 0.87 },
            { id: '12900k', name: 'Intel Core i9-12900K', group: 'Intel Core', perf: 0.91 },
            { id: '13100f', name: 'Intel Core i3-13100F', group: 'Intel Core', perf: 0.71 },
            { id: '13400f', name: 'Intel Core i5-13400F', group: 'Intel Core', perf: 0.80 },
            { id: '13600k', name: 'Intel Core i5-13600K', group: 'Intel Core', perf: 0.91 },
            { id: '13700k', name: 'Intel Core i7-13700K', group: 'Intel Core', perf: 0.96 },
            { id: '13700kf', name: 'Intel Core i7-13700KF', group: 'Intel Core', perf: 0.96 },
            { id: '13900kf', name: 'Intel Core i9-13900KF', group: 'Intel Core', perf: 1.00 },
            { id: '14400f', name: 'Intel Core i5-14400F', group: 'Intel Core', perf: 0.83 },
            { id: '14600k', name: 'Intel Core i5-14600K', group: 'Intel Core', perf: 0.94 },
            { id: '14700k', name: 'Intel Core i7-14700K', group: 'Intel Core', perf: 1.02 },
            { id: '14700kf', name: 'Intel Core i7-14700KF', group: 'Intel Core', perf: 1.02 },
            { id: '14900k', name: 'Intel Core i9-14900K', group: 'Intel Core', perf: 1.06 },
            { id: '14900ks', name: 'Intel Core i9-14900KS', group: 'Intel Core', perf: 1.08 },
            { id: '245k', name: 'Intel Core Ultra 5 245K', group: 'Intel Core', perf: 0.97 },
            { id: '265k', name: 'Intel Core Ultra 7 265K', group: 'Intel Core', perf: 1.05 },
            { id: '285k', name: 'Intel Core Ultra 9 285K', group: 'Intel Core', perf: 1.12 }
        ];

        let activeBenchmarkBuild = null;

        function toggleSpecEstimator() {
            const panel = document.getElementById('bm-est-panel');
            if (panel) panel.hidden = !panel.hidden;
        }

        function syncGpuDefaultVram() {
            const gpuSel = document.getElementById('est-gpu');
            const vramSel = document.getElementById('est-vram');
            if (!gpuSel || !vramSel) return;
            const gpu = EST_GPUS.find(g => g.id === gpuSel.value);
            if (!gpu) return;
            const opts = [...vramSel.options].map(o => Number(o.value));
            const best = opts.reduce((a, b) => Math.abs(b - gpu.defaultVram) < Math.abs(a - gpu.defaultVram) ? b : a, opts[0]);
            vramSel.value = String(best);
        }

        function computeSpecEstimate(buildName) {
            const gpu = EST_GPUS.find(g => g.id === document.getElementById('est-gpu').value) || (EST_GPUS.find(g => g.id === 'rtx5060ti') || EST_GPUS[0]);
            const gpuVram = gpu.defaultVram;
            const cpu = EST_CPUS.find(c => c.id === document.getElementById('est-cpu').value) || (EST_CPUS.find(c => c.id === '13900kf') || EST_CPUS[0]);
            const ramGb = Number(document.getElementById('est-ram').value) || 32;
            const storage = document.getElementById('est-storage').value;
            const profile = document.getElementById('est-profile').value;
            const res = document.getElementById('est-res').value;
            const upscale = document.getElementById('est-upscale').value;
            const fg = document.getElementById('est-fg').value === 'on';

            const bKey = String(buildName || '').toLowerCase();
            const baselines = {
                darner:   { avg: 17.1, low: 8.5, peak: 26.2, gpuPerf: 1.00, cpuPerf: 1.00, cpuW: 0.58, gpuW: 0.42, vramNeed: 13.0, ramNeed: 22, amdPenalty: 0.92 },
                foxhound: { avg: 15.6, low: 4.7, peak: 24.0, gpuPerf: 2.10, cpuPerf: 1.00, cpuW: 0.58, gpuW: 0.42, vramNeed: 21.5, ramNeed: 38, amdPenalty: 1.00 },
                jaxe:     { avg: 13.2, low: 4.3, peak: 25.0, gpuPerf: 1.50, cpuPerf: 0.72, cpuW: 0.68, gpuW: 0.32, vramNeed: 12.9, ramNeed: 29, amdPenalty: 1.00 }
            };
            const base = baselines[bKey] || baselines.darner;

            const gpuRatio = gpu.perf / base.gpuPerf;
            const cpuRatio = cpu.perf / base.cpuPerf;
            const hwFactor = Math.pow(gpuRatio, base.gpuW) * Math.pow(cpuRatio, base.cpuW);

            const resMult = res === '1080p' ? 1.24 : res === '4k' ? 0.68 : 1.00;
            const upMult = upscale === 'native' ? 0.78 : upscale === 'quality' ? 1.00 : upscale === 'balanced' ? 1.12 : upscale === 'performance' ? 1.22 : 1.30;
            const profileMult = profile === 'series-s' ? 1.24 : 1.00;

            const vramDemand = +(base.vramNeed * (profile === 'series-s' ? 0.74 : 1.00) * (res === '4k' ? 1.18 : res === '1080p' ? 0.86 : 1.00) * (upscale === 'native' ? 1.08 : 1.00)).toFixed(1);
            const vramOverflow = Math.max(0, vramDemand - gpuVram);
            const vramPenalty = vramOverflow > 0 ? Math.max(0.40, 1 - vramOverflow * 0.058) : 1.00;

            const ramPenalty = ramGb <= 8 ? 0.48 : ramGb < 16 ? 0.65 : ramGb < base.ramNeed ? Math.max(0.76, 1 - (base.ramNeed - ramGb) * 0.012) : 1.00;
            const storageMult = storage === 'hdd' ? 0.82 : storage === 'sata' ? 0.94 : 1.00;
            const vendorPenalty = gpu.vendor === 'amd' ? base.amdPenalty : gpu.vendor === 'intel' ? 0.86 : 1.00;

            let estAvg = base.avg * hwFactor * resMult * upMult * profileMult * vramPenalty * ramPenalty * storageMult * vendorPenalty;
            let estLow = base.low * Math.pow(cpuRatio, 0.72) * Math.pow(gpuRatio, 0.24) * resMult * upMult * profileMult * Math.pow(vramPenalty, 1.35) * Math.pow(ramPenalty, 1.35) * (storage === 'hdd' ? 0.65 : storage === 'sata' ? 0.88 : 1.0) * vendorPenalty;
            let estPeak = base.peak * hwFactor * resMult * upMult * profileMult * Math.sqrt(vramPenalty) * vendorPenalty;

            if (fg) {
                const fgGain = estAvg >= 15 ? 1.62 : 1.38;
                estAvg *= fgGain;
                estPeak *= fgGain;
                estLow *= 1.15;
            }

            estAvg = Math.max(1.5, Math.min(95, estAvg));
            estLow = Math.max(0.5, Math.min(estAvg * 0.78, estLow));
            estPeak = Math.max(estAvg * 1.15, Math.min(120, estPeak));
            const est01Low = Math.max(0.3, +(estLow * 0.64).toFixed(1));
            const estMedMs = +(1000 / Math.max(1.5, estAvg * 1.06)).toFixed(1);

            let stability = Math.round(74 * Math.min(1.15, cpuRatio) * vramPenalty * ramPenalty * (storage === 'hdd' ? 0.75 : 1.0) * (profile === 'series-s' ? 1.05 : 1.0));
            stability = Math.max(20, Math.min(96, stability));

            let bottleneck = 'Balanced CPU/GPU load';
            if (vramOverflow > 1.5) bottleneck = `VRAM Overflow (~${vramOverflow.toFixed(1)} GB over ${gpuVram} GB)`;
            else if (ramGb < base.ramNeed) bottleneck = `System RAM Pressure (${ramGb} GB vs ~${base.ramNeed} GB target)`;
            else if (storage === 'hdd') bottleneck = 'HDD Asset Streaming Bottleneck';
            else if (bKey === 'jaxe' || cpuRatio < 0.90 || gpuRatio > cpuRatio * 1.3) bottleneck = 'CPU Translation Bound';
            else if (gpuRatio < 0.85) bottleneck = 'GPU Rasterization Bound';

            const stutterRisk = (vramOverflow > 2 || ramGb <= 16 || storage === 'hdd') ? 'High' : (vramOverflow > 0 || cpuRatio < 0.85) ? 'Moderate' : 'Low–Moderate';
            const estRamFootprint = Math.min(ramGb, Math.round(base.ramNeed * (profile === 'series-s' ? 0.82 : 1.0)));

            let verdict = 'Unplayable';
            let verdictCls = 'bm-bad';
            if (estAvg >= 30 && estLow >= 18) { verdict = 'Playable'; verdictCls = 'bm-good'; }
            else if (estAvg >= 22) { verdict = 'Almost Playable'; verdictCls = 'bm-med'; }
            else if (estAvg >= 14) { verdict = 'Experimental – Playable with drops'; verdictCls = 'bm-med'; }

            const notes = [];
            if (ramGb < base.ramNeed) notes.push(`${ramGb} GB system RAM will experience page-file pressure during shader compilation.`);
            if (storage === 'hdd') notes.push('Running on an HDD will cause severe DirectStorage streaming hitches.');
            if (bKey === 'darner' && gpu.vendor === 'amd') notes.push('Darner targets NVIDIA/DLSS first; AMD cards rely on FSR/generic fallback.');
            if (estAvg < 22 && profile === 'series-x') notes.push('Tip: Switching Console Profile to Xbox Series S or Upscaling to Balanced/Performance can gain ~20–25% FPS.');

            return {
                avg: estAvg.toFixed(1),
                low: estLow.toFixed(1),
                low01: est01Low.toFixed(1),
                peak: estPeak.toFixed(1),
                medMs: estMedMs,
                vramDemand,
                gpuVram,
                estRamFootprint,
                ramGb,
                stutterRisk,
                stability,
                bottleneck,
                verdict,
                verdictCls,
                summary: notes.join(' ')
            };
        }

        function runSpecEstimator() {
            const runBtn = document.getElementById('bm-est-run');
            const loading = document.getElementById('bm-est-loading');
            const result = document.getElementById('bm-est-result');
            const fill = document.getElementById('bm-est-fill');
            const msg = document.getElementById('bm-est-msg');
            const pctEl = document.getElementById('bm-est-pct');
            if (!runBtn || !loading || !result) return;

            runBtn.disabled = true;
            result.hidden = true;
            loading.hidden = false;

            const steps = [
                [18, 'Analyzing GPU compute headroom...'],
                [46, 'Modeling CPU translation & thread overhead...'],
                [74, 'Simulating RAM pressure, storage & frame-time spikes...'],
                [95, 'Synthesizing AI benchmark projection...']
            ];
            let stepIdx = 0;
            const applyStep = () => {
                const [p, text] = steps[stepIdx];
                fill.style.width = p + '%';
                msg.textContent = text;
                pctEl.textContent = p + '%';
            };
            applyStep();

            const iv = setInterval(() => {
                stepIdx++;
                if (stepIdx < steps.length) {
                    applyStep();
                } else {
                    clearInterval(iv);
                    fill.style.width = '100%';
                    pctEl.textContent = '100%';
                    setTimeout(() => {
                        const res = computeSpecEstimate(activeBenchmarkBuild || 'Darner');
                        const avgCls = Number(res.avg) >= 24 ? 'bm-good' : Number(res.avg) >= 14 ? 'bm-med' : 'bm-bad';
                        const lowCls = Number(res.low) >= 15 ? 'bm-good' : Number(res.low) >= 8 ? 'bm-med' : 'bm-bad';
                        const stabCls = res.stability >= 75 ? 'bm-good' : res.stability >= 55 ? 'bm-med' : 'bm-bad';
                        const riskCls = res.stutterRisk === 'High' ? 'bm-bad' : res.stutterRisk === 'Moderate' ? 'bm-med' : 'bm-good';
                        const barW = (v) => Math.min(100, Math.max(3, (Number(v) / 30) * 100)).toFixed(1);
                        const barCol = (v) => Number(v) >= 24 ? 'rgba(52,211,153,0.85)' : Number(v) >= 14 ? 'rgba(251,191,36,0.85)' : 'rgba(251,113,133,0.85)';

                        result.innerHTML = `
                            <div class="bm-card-head">
                                <h5 class="bm-card-title">AI Projected Benchmark</h5>
                                <span class="bm-verdict ${res.verdictCls}">${escapeHtml(res.verdict)}</span>
                            </div>
                            <div class="bm-est-kpis">
                                <div class="bm-ft-tile"><div class="bm-ft-k">Est. Avg FPS</div><div class="bm-ft-v ${avgCls}">${res.avg} FPS</div></div>
                                <div class="bm-ft-tile"><div class="bm-ft-k">Est. 1% Low</div><div class="bm-ft-v ${lowCls}">${res.low} FPS</div></div>
                                <div class="bm-ft-tile"><div class="bm-ft-k">Est. Peak FPS</div><div class="bm-ft-v">${res.peak} FPS</div></div>
                                <div class="bm-ft-tile"><div class="bm-ft-k">Stability Score</div><div class="bm-ft-v ${stabCls}">${res.stability}%</div></div>
                            </div>
                            <div class="bm-est-split">
                                <div class="bm-est-box">
                                    <div class="bm-card-head"><h5 class="bm-card-title">Projected FPS (vs 30)</h5></div>
                                    <div class="bm-est-bars">
                                        <div class="bm-est-brow"><span class="bm-bar-label">Peak</span><div class="bm-est-btrack"><div class="bm-est-bfill" style="width:${barW(res.peak)}%;background:${barCol(res.peak)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.peak}</span></div>
                                        <div class="bm-est-brow"><span class="bm-bar-label">Average</span><div class="bm-est-btrack"><div class="bm-est-bfill" style="width:${barW(res.avg)}%;background:${barCol(res.avg)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.avg}</span></div>
                                        <div class="bm-est-brow"><span class="bm-bar-label">1% Low</span><div class="bm-est-btrack"><div class="bm-est-bfill" style="width:${barW(res.low)}%;background:${barCol(res.low)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.low}</span></div>
                                        <div class="bm-est-brow"><span class="bm-bar-label">0.1% Low</span><div class="bm-est-btrack"><div class="bm-est-bfill" style="width:${barW(res.low01)}%;background:${barCol(res.low01)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.low01}</span></div>
                                    </div>
                                </div>
                                <div class="bm-est-box">
                                    <div class="bm-card-head"><h5 class="bm-card-title">System Telemetry</h5></div>
                                    <div class="bm-kv-list">
                                        <div class="bm-kv"><span>Median Frame Time</span><strong>${res.medMs} ms</strong></div>
                                        <div class="bm-kv"><span>Est. RAM Usage</span><strong>~${res.estRamFootprint} / ${res.ramGb} GB</strong></div>
                                        <div class="bm-kv"><span>Stutter Risk</span><strong class="${riskCls}">${escapeHtml(res.stutterRisk)}</strong></div>
                                        <div class="bm-kv"><span>Primary Bottleneck</span><strong>${escapeHtml(res.bottleneck)}</strong></div>
                                    </div>
                                </div>
                            </div>
                            <div class="bm-est-summary">${escapeHtml(res.summary)}</div>
                        `;
                        loading.hidden = true;
                        result.hidden = false;
                        runBtn.disabled = false;
                    }, 350);
                }
            }, 950);
        }


        function renderVramGrowthSvg(vg) {
            if (!vg || !Array.isArray(vg.points) || !vg.points.length) return '';
            const pts = vg.points;
            const minY = Number(vg.minY ?? 8);
            const maxY = Number(vg.maxY ?? 24);
            const W = 560, H = 176;
            const padL = 46, padR = 24, padT = 18, padB = 28;
            const plotW = W - padL - padR;
            const plotH = H - padT - padB;
            const xAt = (i) => padL + (pts.length > 1 ? (i / (pts.length - 1)) * plotW : plotW / 2);
            const yAt = (v) => padT + (1 - Math.min(1, Math.max(0, (v - minY) / (maxY - minY)))) * plotH;

            const ticks = 4;
            let gridHtml = '';
            for (let t = 0; t <= ticks; t++) {
                const val = minY + ((maxY - minY) * t) / ticks;
                const y = yAt(val).toFixed(1);
                gridHtml += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 3"/>`;
                gridHtml += `<text x="${padL - 8}" y="${Number(y) + 3}" text-anchor="end" fill="#94949e" font-size="10" font-weight="600">${Math.round(val)} GB</text>`;
            }

            let budgetHtml = '';
            if (vg.budgetGb) {
                const by = yAt(vg.budgetGb).toFixed(1);
                budgetHtml = `<line x1="${padL}" y1="${by}" x2="${W - padR}" y2="${by}" stroke="rgba(52,211,153,0.45)" stroke-dasharray="4 3"/><text x="${W - padR}" y="${Number(by) - 4}" text-anchor="end" fill="#34d399" font-size="9" font-weight="700">Budget ${vg.budgetGb} GB</text>`;
            }

            const coords = pts.map((p, i) => ({ x: xAt(i), y: yAt(p.gb), label: p.label, gb: p.gb }));
            const poly = coords.map(c => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
            const area = `${padL},${padT + plotH} ${poly} ${coords[coords.length - 1].x.toFixed(1)},${padT + plotH}`;

            const dotsHtml = coords.map(c => `
                <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4" fill="#3b82f6" stroke="#0f172a" stroke-width="1.5"/>
                <text x="${c.x.toFixed(1)}" y="${(c.y - 8).toFixed(1)}" text-anchor="middle" fill="#e4e4e7" font-size="9.5" font-weight="700">${c.gb.toFixed(2)}</text>
                <text x="${c.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="#94949e" font-size="10" font-weight="600">${escapeHtml(c.label)}</text>
            `).join('');

            return `
                <div class="bm-card">
                    <div class="bm-card-head">
                        <h5 class="bm-card-title">Dedicated GPU Memory Growth</h5>
                        <span class="bm-card-sub">${escapeHtml(vg.subtitle || '')}</span>
                    </div>
                    <svg class="bm-growth-svg" viewBox="0 0 ${W} ${H}" aria-label="Dedicated GPU memory growth">
                        <defs>
                            <linearGradient id="bmGrowthFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.25"/>
                                <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.0"/>
                            </linearGradient>
                        </defs>
                        ${gridHtml}
                        ${budgetHtml}
                        <polygon points="${area}" fill="url(#bmGrowthFill)"/>
                        <polyline points="${poly}" fill="none" stroke="#3b82f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
                        ${dotsHtml}
                    </svg>
                </div>
            `;
        }

        let activeBenchmarkData = null;
        function renderBenchmarkBody(bm) {
            if (!bm) return '';
            if (bm.imageOnly) {
                return `<div class="bm-image-wrap" style="margin-top:8px;"><img src="${escapeHtml(bm.imageOnly)}" alt="${escapeHtml(bm.title || 'Benchmark')}" style="width:100%;height:auto;border-radius:12px;border:1px solid rgba(255,255,255,0.1);display:block;"></div>`;
            }
            const perf = bm.performance || {};
            const ft = bm.frameTime || {};
            const specs = bm.specs || {};
            const targetFps = Number(perf.targetFps) || 30;

            const fpsColor = (v) => (v >= 24 ? 'rgba(52, 211, 153, 0.85)' : v >= 12 ? 'rgba(251, 191, 36, 0.85)' : 'rgba(251, 113, 133, 0.85)');
            const barH = (v) => Math.max(3, Math.round((Math.min(targetFps, Math.max(0, Number(v))) / targetFps) * 86));
            const targetY = 104 - 86;

            const bars = Array.isArray(perf.bars) ? perf.bars : [
                { label: 'Max', value: Number(perf.maxFps) || 0 },
                { label: 'Median', value: Number(perf.medianFps) || 0 },
                { label: 'Average', value: Number(perf.avgFps) || 0 },
                { label: 'Min', value: Number(perf.minFps) || 0 }
            ];
            const xs = [26, 94, 162, 230];
            const barsSvg = bars.slice(0, 4).map((b, i) => {
                const x = xs[i];
                const h = barH(b.value);
                const y = 104 - h;
                return `
                    <rect x="${x}" y="${y}" width="42" height="${h}" rx="${h > 6 ? 6 : 3}" fill="${fpsColor(b.value)}"/>
                    <text x="${x + 21}" y="${y - 6}" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="800">${b.value}</text>
                    <text x="${x + 21}" y="120" text-anchor="middle" fill="#a1a1aa" font-size="10" font-weight="700">${escapeHtml(b.label)}</text>
                `;
            }).join('');

            const specItems = [
                ['Console Profile', specs.consoleProfile || 'Xbox Series X'],
                ['GPU', specs.gpu || 'N/A'],
                ['Resolution', specs.resolution || '2560 × 1440 output'],
                ['Upscaling', specs.upscaling || 'DLSS Quality'],
                ['Frame Generation', specs.frameGen || 'Disabled'],
                ['Ray Tracing', specs.rayTracing || 'Off']
            ];

            const total = Number(ft.totalFrames) || 1;
            const over50 = Number(ft.over50Ms) || 0;
            const over100 = Number(ft.over100Ms) || 0;
            const mid50to100 = Math.max(0, over50 - over100);
            const under50 = Math.max(0, total - over50);
            const pctOk = ((under50 / total) * 100).toFixed(1);
            const pctWarn = ((mid50to100 / total) * 100).toFixed(1);
            const pctBad = ((over100 / total) * 100).toFixed(1);

            const ftSubtitle = ft.subtitle || `${total.toLocaleString()} frames · ${ft.windows} windows`;
            const ftTiles = [
                { k: 'Median Frame Time', v: `${ft.medianMs} ms`, cls: Number(ft.medianMs) <= 40 ? 'bm-good' : 'bm-med' },
                { k: 'Frames > 50 ms', v: over50.toLocaleString(), cls: 'bm-med' },
                { k: 'Frames > 100 ms', v: over100.toLocaleString(), cls: 'bm-bad' },
                { k: 'Longest Spike', v: `${Number(ft.longestMs).toLocaleString()} ms`, cls: 'bm-bad' }
            ];
            if (ft.p90Ms !== undefined) {
                ftTiles.push({ k: '90th / 95th %ile', v: `${ft.p90Ms} / ${ft.p95Ms} ms`, cls: 'bm-med' });
                ftTiles.push({ k: '99th Percentile', v: `${ft.p99Ms} ms`, cls: 'bm-bad' });
            } else if (ft.p95Ms !== undefined) {
                ftTiles.push({ k: '95th Percentile', v: `${ft.p95Ms} ms`, cls: Number(ft.p95Ms) <= 40 ? 'bm-good' : 'bm-med' });
                ftTiles.push({ k: '99th Percentile', v: `${ft.p99Ms} ms`, cls: Number(ft.p99Ms) <= 40 ? 'bm-good' : 'bm-bad' });
            }

            return `
                <div class="bm-specs">
                    ${specItems.map(([k, v]) => `<div class="bm-spec"><div class="bm-spec-k">${escapeHtml(k)}</div><div class="bm-spec-v">${escapeHtml(v || 'N/A')}</div></div>`).join('')}
                </div>
                <div class="bm-grid">
                    <div class="bm-card">
                        <div class="bm-card-head">
                            <h5 class="bm-card-title">Performance (FPS Graph)</h5>
                            <span class="bm-card-sub">Target: ${targetFps} FPS</span>
                        </div>
                        <svg class="bm-fps-svg" viewBox="0 0 300 128" aria-label="FPS Graph">
                            <line x1="8" y1="${targetY}" x2="292" y2="${targetY}" stroke="#34d399" stroke-opacity="0.45" stroke-dasharray="4 3" stroke-width="1"/>
                            <text x="290" y="${targetY - 4}" text-anchor="end" fill="#34d399" font-size="9" font-weight="800">${targetFps} FPS</text>
                            <line x1="8" y1="104" x2="292" y2="104" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
                            ${barsSvg}
                        </svg>
                        <div class="bm-card-foot">
                            <span>${escapeHtml(perf.footerLeft || ((perf.activeReadings || '') + ' active FPS readings'))}</span>
                            <span>${escapeHtml(perf.footerRight || perf.duration || '')}</span>
                        </div>
                    </div>
                    <div class="bm-card">
                        <div class="bm-card-head">
                            <h5 class="bm-card-title">Frame-Time Stability</h5>
                            <span class="bm-card-sub">${escapeHtml(ftSubtitle)}</span>
                        </div>
                        <div class="bm-stacked">
                            <div class="bm-seg-good" style="width:${pctOk}%"></div>
                            <div class="bm-seg-med" style="width:${pctWarn}%"></div>
                            <div class="bm-seg-bad" style="width:${pctBad}%"></div>
                        </div>
                        <div class="bm-legend">
                            <span class="bm-legend-item"><span class="bm-dot bm-seg-good"></span>≤50 ms (${pctOk}%)</span>
                            <span class="bm-legend-item"><span class="bm-dot bm-seg-med"></span>50–100 ms (${pctWarn}%)</span>
                            <span class="bm-legend-item"><span class="bm-dot bm-seg-bad"></span>&gt;100 ms (${pctBad}%)</span>
                        </div>
                        <div class="bm-ft-tiles">
                            ${ftTiles.map(t => `<div class="bm-ft-tile"><div class="bm-ft-k">${escapeHtml(t.k)}</div><div class="bm-ft-v ${t.cls}">${escapeHtml(t.v)}</div></div>`).join('')}
                        </div>
                    </div>
                </div>
                ${renderVramGrowthSvg(bm.vramGrowth)}
                ${bm.note ? `<div class="bm-note"><strong>Note:</strong> ${escapeHtml(bm.note)}</div>` : ''}
            `;
        }

        function getBenchmarkVersions(cmp) {
            if (!cmp) return [];
            if (Array.isArray(cmp.versions) && cmp.versions.length) {
                return cmp.versions.map((v, i) => ({ ...v, _key: String(v.id || v.label || i) }));
            }
            const list = [];
            if (cmp.before) list.push({ ...cmp.before, _key: 'before' });
            if (cmp.after) list.push({ ...cmp.after, _key: 'after' });
            return list;
        }

        function switchBenchmarkVersion(side) {
            if (!activeBenchmarkData || !activeBenchmarkData.comparison) return;
            const cmp = activeBenchmarkData.comparison;
            const versions = getBenchmarkVersions(cmp);
            const view = versions.find(v => v._key === String(side))
                || (side === 'before' ? cmp.before : side === 'after' ? cmp.after : null);
            if (!view) return;
            const slot = document.getElementById('bm-body-slot');
            if (slot) { slot.innerHTML = renderBenchmarkBody(view); triggerSwapAnimation(slot); }
            const titleEl = document.getElementById('bm-active-title');
            if (titleEl) titleEl.textContent = view.title || 'Benchmark Telemetry';
            const verdictEl = document.getElementById('bm-active-verdict');
            if (verdictEl && view.verdict) verdictEl.textContent = 'Final Verdict: ' + view.verdict;
            const tagEl = document.getElementById('bm-compare-tag');
            if (tagEl && view.tag) tagEl.textContent = view.tag;
            document.querySelectorAll('.bm-toggle-btn').forEach(btn => {
                const isMatch = btn.getAttribute('data-side') === String(side);
                btn.classList.toggle('active', isMatch);
                btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
            });
        }
        window.switchBenchmarkVersion = switchBenchmarkVersion;

        function renderBenchmarkHtml(bm) {
            if (!bm) return '';
            activeBenchmarkData = bm;
            const cmp = bm.comparison || null;
            const versions = getBenchmarkVersions(cmp);
            const defaultKey = (cmp && cmp.defaultVersion) ? String(cmp.defaultVersion) : (versions.length ? versions[versions.length - 1]._key : '');
            const initialView = versions.find(v => v._key === defaultKey) || (cmp && cmp.after) || bm;
            const compareHtml = cmp ? `
                <div class="bm-compare-bar">
                    <div class="bm-compare-left">
                        <span class="bm-compare-label">Version Comparison</span>
                        <span class="bm-compare-tag" id="bm-compare-tag">${escapeHtml(initialView.tag || '')}</span>
                    </div>
                    <div class="bm-toggle-group" role="group" aria-label="Benchmark Version Comparison">
                        ${versions.map(v => {
                            const isActive = v._key === initialView._key;
                            return `<button type="button" class="bm-toggle-btn${isActive ? ' active' : ''}" data-side="${escapeHtml(v._key)}" aria-pressed="${isActive ? 'true' : 'false'}" onclick="switchBenchmarkVersion('${escapeHtml(v._key)}')">${escapeHtml(v.label || v._key)}</button>`;
                        }).join('')}
                    </div>
                </div>
                ${Array.isArray(cmp.deltas) && cmp.deltas.length ? `
                    <div class="bm-delta-strip">
                        ${cmp.deltas.map(d => `<div class="bm-delta-card"><div class="bm-delta-k">${escapeHtml(d.k)}</div><div class="bm-delta-v ${escapeHtml(d.cls || '')}">${escapeHtml(d.v)}</div></div>`).join('')}
                    </div>
                ` : ''}
            ` : '';

            return `
                <div class="bm-wrap">
                    <div class="bm-header">
                        <h4 class="bm-title" id="bm-active-title">${escapeHtml(initialView.title || 'Benchmark Telemetry')}</h4>
                        <div class="bm-head-right">
                            ${initialView.verdict ? `<span class="bm-verdict" id="bm-active-verdict">Final Verdict: ${escapeHtml(initialView.verdict)}</span>` : ''}
                        </div>
                    </div>
                    ${compareHtml}
                    <div class="bm-est-panel" id="bm-est-panel" hidden>
                        <div class="bm-card-head">
                            <h5 class="bm-card-title">AI Hardware Benchmark Estimator</h5>
                            <span class="bm-card-sub">NVIDIA &amp; AMD · Anchored to measured telemetry</span>
                        </div>
                        <div class="bm-est-grid">
                            <div class="bm-est-field">
                                <label for="est-gpu">GPU</label>
                                <select id="est-gpu" class="bm-est-select" onchange="syncGpuDefaultVram()">
                                    <optgroup label="NVIDIA GeForce">${EST_GPUS.filter(g => g.vendor === 'nvidia').map(g => `<option value="${g.id}" ${g.id === 'rtx5060ti' ? 'selected' : ''}>${escapeHtml(g.name)}</option>`).join('')}</optgroup>
                                    <optgroup label="AMD Radeon">${EST_GPUS.filter(g => g.vendor === 'amd').map(g => `<option value="${g.id}">${escapeHtml(g.name)}</option>`).join('')}</optgroup>
                                </select>
                            </div>
                            <div class="bm-est-field">
                                <label for="est-cpu">CPU</label>
                                <select id="est-cpu" class="bm-est-select">
                                    <optgroup label="AMD Ryzen">${EST_CPUS.filter(c => c.group === 'AMD Ryzen').map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}</optgroup>
                                    <optgroup label="Intel Core">${EST_CPUS.filter(c => c.group === 'Intel Core').map(c => `<option value="${c.id}" ${c.id === '13900kf' ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}</optgroup>
                                </select>
                            </div>
                            <div class="bm-est-field">
                                <label for="est-vram">VRAM</label>
                                <select id="est-vram" class="bm-est-select">
                                    <option value="8">8 GB</option>
                                    <option value="10">10 GB</option>
                                    <option value="12">12 GB</option>
                                    <option value="16" selected>16 GB</option>
                                    <option value="24">24 GB</option>
                                    <option value="32">32 GB</option>
                                </select>
                            </div>
                            <div class="bm-est-field">
                                <label for="est-ram">System RAM</label>
                                <select id="est-ram" class="bm-est-select">
                                    <option value="16">16 GB</option>
                                    <option value="32" selected>32 GB</option>
                                    <option value="64">64 GB</option>
                                </select>
                            </div>
                            <div class="bm-est-field">
                                <label for="est-res">Resolution</label>
                                <select id="est-res" class="bm-est-select">
                                    <option value="1080p">1080p</option>
                                    <option value="1440p" selected>1440p</option>
                                    <option value="4k">4K (2160p)</option>
                                </select>
                            </div>
                            <div class="bm-est-field">
                                <label for="est-fg">Frame Gen</label>
                                <select id="est-fg" class="bm-est-select">
                                    <option value="off" selected>Disabled</option>
                                    <option value="on">Enabled (2x)</option>
                                </select>
                            </div>
                        </div>
                        <div class="bm-est-actions">
                            <span class="bm-card-sub">Calculates CPU/GPU split, VRAM overflow &amp; RAM paging</span>
                            <button type="button" id="bm-est-run" class="bm-est-run" onclick="runSpecEstimator()">Run AI Analysis</button>
                        </div>
                        <div class="bm-est-loading" id="bm-est-loading" hidden>
                            <div class="bm-est-status"><span id="bm-est-msg">Initializing AI analysis...</span><span id="bm-est-pct">0%</span></div>
                            <div class="bm-bar-track"><div class="bm-bar-fill" id="bm-est-fill" style="width:0%;background:linear-gradient(90deg, rgb(147,51,234), rgb(219,39,119), rgb(249,115,22));transition:width 0.45s ease"></div></div>
                        </div>
                        <div class="bm-est-result" id="bm-est-result" hidden></div>
                    </div>
                    <div id="bm-body-slot" class="bm-body-slot">
                        ${renderBenchmarkBody(initialView)}
                    </div>
                </div>
            `;
        }

        let lastModalTrigger = null;
        function syncModalBodyState() {
            const hasOpen = Boolean(document.querySelector('.modal.active, .modal.open'));
            document.body.classList.toggle('modal-open', hasOpen);
            if (!hasOpen && lastModalTrigger && typeof lastModalTrigger.focus === 'function' && document.contains(lastModalTrigger)) {
                const target = lastModalTrigger;
                lastModalTrigger = null;
                try { target.focus({ preventScroll: true }); } catch { target.focus(); }
            }
        }
        function setModalOpen(modalOrId, open) {
            const modal = typeof modalOrId === 'string' ? document.getElementById(modalOrId) : modalOrId;
            if (!modal) return;
            const isOpen = modal.classList.contains('active') || modal.classList.contains('open');
            const next = open === undefined ? !isOpen : Boolean(open);
            if (next && !document.querySelector('.modal.active, .modal.open')) {
                lastModalTrigger = document.activeElement;
            }
            modal.classList.toggle('active', next);
            modal.classList.toggle('open', next);
            syncModalBodyState();
            if (next) {
                const closeBtn = modal.querySelector('button[aria-label="Close"], .gallery-close');
                if (closeBtn && typeof closeBtn.focus === 'function') {
                    requestAnimationFrame(() => {
                        try { closeBtn.focus({ preventScroll: true }); } catch { closeBtn.focus(); }
                    });
                }
            }
        }
        function triggerSwapAnimation(el) {
            if (!el) return;
            el.classList.add('is-swapping');
            void el.offsetWidth;
            requestAnimationFrame(() => el.classList.remove('is-swapping'));
        }

        function showProjectDetails(index) {
            if (projects[index] && projects[index].openBenchmarkDirect && projects[index].benchmarkPageUrl) { window.location.href = projects[index].benchmarkPageUrl; return; }
            const p = projects[index];
            activeBenchmarkBuild = p.name;
            const modal = document.getElementById('project-details-modal');
            const content = document.getElementById('project-modal-content');
            
            content.innerHTML = `
                <div class="flex items-center gap-6 mb-10">
                    <div class="relative">
                        <img src="${p.avatar}" class="w-20 h-20 rounded-2xl border border-white/10" alt="${p.author}">
                        ${p.status === 'Private' ? `
                            <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center border-4 border-[#0a0510]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lock w-4 h-4 text-black" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                            </div>
                        ` : ''}
                    </div>
                    <div>
                        <h2 class="text-4xl font-black italic uppercase tracking-tighter vi-gradient-text">${p.name}</h2>
                        <p class="text-xs font-bold text-zinc-500 uppercase tracking-[0.3em]">${p.author}</p>
                        <div class="flex items-center gap-2 mt-2">${vendorTag(p.vendor)}${osTag(p)}${verifyTag(p)}${lowEndTag(p)}${p.updated ? `<span class="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Updated ${fullDate(p.updated)}</span>` : ''}</div>
                    </div>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                    <div class="glass p-3 rounded-xl border border-white/5 text-center">
                        <div class="text-[8px] font-bold text-zinc-600 uppercase mb-0.5">Score</div>
                        <div class="text-lg font-black italic">${p.score}${typeof p.score === 'number' ? '%' : ''}</div>
                    </div>
                    <div class="glass p-3 rounded-xl border border-white/5 text-center">
                        <div class="text-[8px] font-bold text-zinc-600 uppercase mb-0.5">Avg FPS</div>
                        <div class="text-lg font-black italic">${Number.isFinite(Number(p.metrics.fps)) ? Math.round(Number(p.metrics.fps)) : p.metrics.fps}</div>
                    </div>
                    <div class="glass p-3 rounded-xl border border-white/5 text-center">
                        <div class="text-[8px] font-bold text-zinc-600 uppercase mb-0.5">Stability</div>
                        <div class="text-lg font-black italic">${p.metrics.stability}</div>
                    </div>
                    <div class="glass p-3 rounded-xl border border-white/5 text-center">
                        <div class="text-[8px] font-bold text-zinc-600 uppercase mb-0.5">Graphics</div>
                        <div class="text-lg font-black italic">${p.metrics.graphics}</div>
                    </div>
                </div>
                
                ${p.compactPopup ? '' : renderBenchmarkHtml(p.benchmark)}
                <div class="grid md:grid-cols-2 gap-8 mb-10">
                    <div>
                        <h4 class="text-[11px] font-black uppercase tracking-widest text-emerald-500 mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle w-4 h-4" aria-hidden="true"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path>                            </svg> WHAT WORKS
                        </h4>
                        <ul class="space-y-3">
                            ${p.pros.map(pro => `
                                <li class="flex items-start gap-3 text-[11px] text-zinc-400 leading-relaxed">
                                    <span class="text-emerald-500 mt-1">✓</span>
                                    ${escapeHtml(pro)}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    <div>
                        <h4 class="text-[11px] font-black uppercase tracking-widest text-rose-500 mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-alert-circle w-4 h-4" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line>                            </svg> WHAT'S BLOCKING
                        </h4>
                        <ul class="space-y-3">
                            ${p.cons.map(con => `
                                <li class="flex items-start gap-3 text-[11px] text-zinc-400 leading-relaxed">
                                    <span class="text-rose-500 mt-1">−</span>
                                    ${escapeHtml(con)}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>

                <div class="text-sm text-zinc-300 leading-relaxed space-y-6">
                    <h4 class="text-[11px] font-black uppercase tracking-widest text-white border-b border-white/10 pb-2">Technical Summary</h4>
                    <p class="text-xs text-zinc-400 leading-relaxed">${detailsHtml(p.details)}</p>
                </div>
                ${p.compactPopup ? `
                <div class="flex flex-wrap justify-center gap-4" style="margin-top:32px;padding-bottom:8px">
                    <a href="${escapeHtml(p.benchmarkPageUrl)}" class="flex items-center justify-center gap-2 text-xs sm:text-sm font-black vi-gradient-bg text-white px-8 py-4 rounded-full hover:brightness-110 transition-all uppercase tracking-widest shadow-lg shadow-purple-500/25">Benchmarks</a>
                    <button type="button" onclick="window.open('${p.applyUrl}', '_blank', 'noopener,noreferrer')" class="flex items-center justify-center gap-2 text-xs sm:text-sm font-black bg-orange-500 text-white px-8 py-4 rounded-full hover:bg-orange-400 transition-all uppercase tracking-widest cursor-pointer shadow-lg shadow-orange-500/25">Apply to Playtest</button>
                </div>` : `
                <div class="mt-12 flex flex-wrap justify-end gap-3">
                    ${projectVideos(p).map((v, i, arr) => `
                        <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="rc-btn-video flex items-center gap-2 text-xs font-black px-8 py-4 rounded-full uppercase tracking-widest">
                            ${VIDEO_SVG.replace('<svg ', '<svg class="w-4 h-4" ')} ${arr.length > 1 ? escapeHtml(v.label) : 'Video'}
                        </a>`).join('')}
                    ${p.url !== '#' && p.repoDisabled ? '' : p.url !== '#' ? (p.gimzzyPopup ? `
                        <button type="button" onclick="toggleGimzzyDownloadModal()" class="flex items-center gap-2 text-xs font-black bg-emerald-500 text-black px-10 py-4 rounded-full hover:bg-emerald-400 transition-all uppercase tracking-widest">
                            ${DOWNLOAD_SVG.replace('<svg ', '<svg class="w-4 h-4" ')} Download Now
                        </button>
                    ` : p.repoPopup ? `
                        <button type="button" onclick="toggleDiscordDownloadModal()" class="flex items-center gap-2 text-xs font-black bg-emerald-500 text-black px-10 py-4 rounded-full hover:bg-emerald-400 transition-all uppercase tracking-widest">
                            ${DOWNLOAD_SVG.replace('<svg ', '<svg class="w-4 h-4" ')} Download Here
                        </button>
                    ` : p.benchmarkPageUrl ? `
                        <a href="${escapeHtml(p.benchmarkPageUrl)}" class="flex items-center justify-center gap-2 text-xs sm:text-sm font-black vi-gradient-bg text-white px-9 py-4 rounded-full hover:brightness-110 transition-all uppercase tracking-widest shadow-lg shadow-purple-500/25">
                            Benchmarks
                        </a>
                        ${p.applyUrl ? `<button type="button" onclick="window.open('${p.applyUrl}', '_blank', 'noopener,noreferrer')" class="flex items-center justify-center gap-2 text-xs sm:text-sm font-black bg-orange-500 text-white px-9 py-4 rounded-full hover:bg-orange-400 transition-all uppercase tracking-widest cursor-pointer shadow-lg shadow-orange-500/25">Apply to Playtest</button>` : ''}
                    ` : p.applyUrl ? `
                        <button type="button" onclick="window.open('${p.applyUrl}', '_blank', 'noopener,noreferrer')" class="flex items-center gap-2 text-xs font-black bg-orange-500 text-white px-8 py-4 rounded-full hover:bg-orange-400 transition-all uppercase tracking-widest cursor-pointer shadow-lg shadow-orange-500/25">
                            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> Apply to Playtest
                        </button>
                        <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="text-xs font-black bg-white text-black px-8 py-4 rounded-full hover:bg-zinc-200 transition-all uppercase tracking-widest">
                            Visit Website
                        </a>
                    ` : `
                        <a href="${p.releasesUrl || p.url}" target="_blank" rel="noopener noreferrer" class="text-xs font-black bg-white text-black px-10 py-4 rounded-full hover:bg-zinc-200 transition-all uppercase tracking-widest">
                            ${p.releasesUrl ? 'Visit Releases' : 'Visit Repository'}
                        </a>
                    `) : `
                        <div class="text-[10px] font-black text-orange-500 uppercase tracking-widest bg-orange-500/10 px-6 py-3 rounded-xl border border-orange-500/20">
                            MOSTLY PRIVATE BUILD • I REALLY HAVE NO CLUE WHAT THESE PEOPLE ARE DOING TBH
                        </div>
                    `}
                </div>`}
            `;
            
            setModalOpen(modal, true);
            icons();
        }

        function toggleProjectModal() {
            setModalOpen('project-details-modal');
        }
        function toggleScoringModal() {
            setModalOpen('scoring-modal');
        }

        function toggleModal() {
            setModalOpen('details-modal');
        }

        function toggleSubmitModal() {
            setModalOpen('submit-modal');
        }

        function toggleDiscordDownloadModal() {
            setModalOpen('discord-download-modal');
        }

        function toggleGimzzyDownloadModal() {
            setModalOpen('gimzzy-download-modal');
        }

        function toggleFluxerAnnounceModal() {
            setModalOpen('fluxer-announce-modal');
        }

        function openFluxerAnnounceModal() {
            setModalOpen('discord-download-modal', false);
            setModalOpen('fluxer-announce-modal', true);
        }

        function toggleMeaningModal() {
            setModalOpen('meaning-modal');
        }

        function toggleVideoOptionsModal() {
            setModalOpen('video-options-modal');
        }

        function showVideoOptions(index) {
            const p = projects[index];
            const vids = projectVideos(p);
            const titleEl = document.getElementById('video-options-title');
            const listEl = document.getElementById('video-options-list');
            const boxEl = document.getElementById('video-box');
            if (titleEl) titleEl.textContent = `${p.name} · Video Options`;
            if (listEl) {
                listEl.innerHTML = vids.map((v) => `
                    <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="rc-btn-video flex items-center justify-between w-full text-xs font-black px-6 py-4 rounded-2xl uppercase tracking-widest">
                        <span class="flex items-center gap-3">${VIDEO_SVG.replace('<svg ', '<svg class="w-4 h-4" ')} ${escapeHtml(v.label)}</span>
                        <span aria-hidden="true">→</span>
                    </a>
                `).join('');
                triggerSwapAnimation(listEl);
            }
            if (boxEl) triggerSwapAnimation(boxEl);
            setModalOpen('video-options-modal', true);
        }

        function updateTimers() {
            const predTarget = new Date("2026-12-20T23:00:00-05:00").getTime();
            const exeStart = new Date("2026-11-23T14:36:00Z").getTime();
            const now = new Date().getTime();
            
            const predDiff = Math.max(0, predTarget - now);
            const exeDiff = Math.max(0, now - exeStart);

            document.getElementById("pred-d").innerText = String(Math.floor(predDiff / (1000 * 60 * 60 * 24))).padStart(2, '0');
            document.getElementById("pred-h").innerText = String(Math.floor((predDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
            document.getElementById("pred-m").innerText = String(Math.floor((predDiff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
            document.getElementById("pred-s").innerText = String(Math.floor((predDiff % (1000 * 60)) / 1000)).padStart(2, '0');

            document.getElementById("exe-d").innerText = String(Math.floor(exeDiff / (1000 * 60 * 60 * 24))).padStart(2, '0');
            document.getElementById("exe-h").innerText = String(Math.floor((exeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
            document.getElementById("exe-m").innerText = String(Math.floor((exeDiff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
            document.getElementById("exe-s").innerText = String(Math.floor((exeDiff % (1000 * 60)) / 1000)).padStart(2, '0');
        }

        let observer = null;
        function reveal() {
            const items = document.querySelectorAll(".reveal:not(.active)");
            if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("active")); return; }
            if (!observer) observer = new IntersectionObserver((entries) => {
                entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("active"); observer.unobserve(e.target); } });
            }, { rootMargin: "0px 0px -20px 0px" });
            items.forEach((el) => observer.observe(el));
        }

  const w = window;

  /* Mobile-only auto-hide header on scroll down, show on scroll up */
  (() => {
    const nav = document.querySelector('.site-nav');
    if (!nav) return;
    let lastY = window.scrollY || 0;
    window.addEventListener('scroll', () => {
      if (window.innerWidth > 767) {
        nav.classList.remove('nav-hidden');
        return;
      }
      const y = window.scrollY || 0;
      if (y <= 24) {
        nav.classList.remove('nav-hidden');
      } else if (y > lastY + 6 && y > 72) {
        nav.classList.add('nav-hidden');
      } else if (y < lastY - 6) {
        nav.classList.remove('nav-hidden');
      }
      lastY = y;
    }, { passive: true });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 767) nav.classList.remove('nav-hidden');
    }, { passive: true });
  })();

  Object.assign(w, { showProjectDetails, toggleSpecEstimator, runSpecEstimator, syncGpuDefaultVram, toggleProjectModal, toggleScoringModal, toggleModal, toggleSubmitModal, toggleDiscordDownloadModal, toggleGimzzyDownloadModal, toggleFluxerAnnounceModal, openFluxerAnnounceModal, toggleMeaningModal, showBuildImages, galleryStep, galleryGo, toggleGalleryModal, showVideoOptions, toggleVideoOptionsModal });
  document.querySelectorAll('.modal').forEach(modal => modal.addEventListener('click', e => { if (e.target === modal) setModalOpen(modal, false); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal.active, .modal.open').forEach(modal => setModalOpen(modal, false)); });
  document.documentElement.classList.add("bw-js");
  const timer = window.__bwTimerInterval || setInterval(updateTimers, 1000);
  document.querySelectorAll('.race-tab').forEach((tab) => tab.addEventListener('click', () => {
    vendorFilter = tab.dataset.vendor;
    renderProjects();
    reveal();
    const list = document.getElementById('project-container');
    if (list) list.scrollTop = 0;
  }));
  // Keep the server-rendered cards in place so their dimensions never jump.
  renderUpcoming();
  if (!document.querySelector('#project-container .race-card')) renderProjects();
  renderReadiness();
  renderUpdated();
  setInterval(renderUpdated, 60000);
  renderMarkers();
  document.getElementById('live-activity')?.remove();
  updateTimers();
  reveal();
  icons();
  return () => {
    if (observer) observer.disconnect();
    clearInterval(timer);
  };
}


initBuildwatch();


/* Minimal Live Christmas Snow */
(function initMinimalXmasSnow() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return; /* snow is handled by effects.js */
    const start = () => {
        const canvas = document.createElement('canvas');
        canvas.id = 'xmas-snow-canvas';
        canvas.className = 'xmas-snow-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = 0, h = 0;
        const resize = () => {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize, { passive: true });

        const count = Math.min(96, Math.max(52, Math.floor(window.innerWidth / 17)));
        const flakes = Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 1.15 + Math.random() * 2.1,
            vy: 0.55 + Math.random() * 0.95,
            vx: (Math.random() - 0.5) * 0.32,
            a: 0.28 + Math.random() * 0.48,
            phase: Math.random() * Math.PI * 2
        }));

        const buckets = [
            { style: 'rgba(244, 248, 255, 0.34)', list: [] },
            { style: 'rgba(244, 248, 255, 0.52)', list: [] },
            { style: 'rgba(244, 248, 255, 0.72)', list: [] }
        ];
        flakes.forEach((f, i) => buckets[i % 3].list.push(f));
        let t = 0, lastSnowFrame = 0;
        const tick = (now) => {
            if (!document.hidden && !document.querySelector('.modal.active') && (!now || now - lastSnowFrame >= 30)) {
                lastSnowFrame = now || 0;
                t += 0.02;
                ctx.clearRect(0, 0, w, h);
                for (const b of buckets) {
                    ctx.beginPath();
                    ctx.fillStyle = b.style;
                    for (const f of b.list) {
                        f.y += f.vy;
                        f.x += f.vx + Math.sin(t + f.phase) * 0.18;
                        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
                        if (f.x > w + 6) f.x = -6;
                        if (f.x < -6) f.x = w + 6;
                        ctx.moveTo(f.x + f.r, f.y);
                        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    }
                    ctx.fill();
                }
            }
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
        start();
    }
})();
