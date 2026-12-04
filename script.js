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
        const lowEndTag = (p) => isLowEnd(p) ? `<span class="tag border tag-lowend" title="${escapeHtml('Ranked for low-end PCs')}">Low-end</span>` : '';
        const TABS = {
            all: { match: () => true },
            nvidia: { match: (p) => projectVendors(p).includes('nvidia') },
            amd: { match: (p) => projectVendors(p).includes('amd') },
            'nvidia-low': { match: (p) => isLowEnd(p), label: 'low-end', view: lowEndView, order: (a, b) => lowEndPlace(a) - lowEndPlace(b) },
        };
        const byScore = (a, b) => b.score - a.score;
        const compareRanks = byScore;
        const publicBuilds = (tab = 'all') => projects
            .map((p, index) => ({ p: (TABS[tab] && TABS[tab].view) ? TABS[tab].view(p) : p, index }))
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
                const top = topVerified(projects.filter((p) => projectVendors(p).includes(row.dataset.vendor)));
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
        const ACTIVITY_LIMIT = 6;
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
                    <span class="live-activity-refresh">Checks every 5 minutes</span>
                </div>
                <p class="live-activity-status" role="status">Loading recent activity…</p>
                <ol class="live-activity-list" aria-label="Recent repository updates" hidden></ol>`;
            announcement.insertAdjacentElement('afterend', section);

            const status = section.querySelector('.live-activity-status');
            const list = section.querySelector('.live-activity-list');
            let loading = false;

            const renderEvents = (events) => {
                list.replaceChildren();
                events.slice(0, ACTIVITY_LIMIT).forEach((event) => {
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
                    if (isRepoUpdate) {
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
                        const eventUrl = (() => {
                            try {
                                const url = new URL(event.url);
                                return url.protocol === 'https:' && url.hostname === 'github.com' ? url.href : null;
                            } catch {
                                return null;
                            }
                        })();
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
                    if (!isRepoUpdate) {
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

            const load = async () => {
                if (loading) return;
                loading = true;
                try {
                    const response = await fetch(ACTIVITY_FEED_URL, { cache: 'no-store' });
                    if (!response.ok) throw new Error(`Activity feed returned HTTP ${response.status}`);
                    const feed = await response.json();
                    if (!feed || feed.schemaVersion !== 1 || !Array.isArray(feed.events)) {
                        throw new Error('Activity feed has an unsupported format');
                    }
                    const events = feed.events
                        .filter((event) => event && typeof event.createdAt === 'string' && Number.isFinite(Date.parse(event.createdAt)))
                        .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
                    const displayEvents = events
                        .filter((event) => ['push', 'commit', 'release', 'tag'].includes(event.type))
                        .slice(0, ACTIVITY_LIMIT);
                    renderEvents(displayEvents);
                    status.textContent = displayEvents.length
                        ? `Showing the latest ${new Intl.NumberFormat('en').format(displayEvents.length)} repository updates.`
                        : 'No repository updates have been recorded since monitoring began.';
                    status.classList.toggle('is-empty', displayEvents.length === 0);
                } catch (error) {
                    console.error('Unable to load BuildWatch activity feed:', error);
                    status.textContent = 'Live activity is temporarily unavailable.';
                    list.hidden = true;
                } finally {
                    loading = false;
                }
            };

            load();
            window.setInterval(load, ACTIVITY_REFRESH_MS);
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

        function renderProjects() {
            const container = document.getElementById('project-container');
            container.innerHTML = '';

            const tabOf = (v) => TABS[v] || TABS.all;
            document.querySelectorAll('.race-tab').forEach((tab) => {
                const v = tab.dataset.vendor;
                const on = v === vendorFilter;
                tab.classList.toggle('active', on);
                tab.setAttribute('aria-selected', on ? 'true' : 'false');
                tab.querySelector('.race-tab-count').textContent = projects.filter(tabOf(v).match).length;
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
                const card = document.createElement('div');
                card.className = 'race-card glass reveal';
                card.style.setProperty('--reveal-delay', `${Math.min(rank - 1, 3) * 60}ms`);
                const statusColor = p.status === 'Playable' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-amber-400 bg-amber-500/10 border-amber-500/20';
                const metric = (label, value) => `
                    <div class="rc-metric">
                        <div class="rc-metric-label">${label}</div>
                        <div class="rc-metric-value" title="${value}">${value}</div>
                    </div>`;
                card.innerHTML = `
                    <div class="rc-top">
                        <div class="rc-avatar-wrap"><img src="${p.avatar}" alt="${p.author}" width="56" height="56" loading="eager" decoding="async" class="rc-avatar"><span class="rc-rank">#${rank++}</span></div>
                        <div class="rc-id">
                            <h3 class="race-name${p.name.length > 10 ? ' long' : ''}" title="${p.name}">${p.name}</h3>
                            <div class="rc-author">by ${p.author}</div><div class="rc-tags"><span class="tag border ${statusColor}">${escapeHtml(p.status)}</span>${vendorTag(p.vendor)}${osTag(p)}${verifyTag(p)}${lowEndTag(p)}</div>
                        </div>
                        <div class="rc-score-col">
                            <div class="rc-score vi-gradient-text">${p.score}%</div>
                            ${p.updated ? `<div class="rc-updated" data-updated="${p.updated}" title="Last updated ${fullDate(p.updated)}">upd. ${timeAgo(p.updated)}</div>` : ''}
                        </div>
                    </div>
                    <div class="progress-bar-container"><div class="progress-bar-fill" style="width:${p.score}%"></div></div>
                    <p class="rc-desc">${escapeHtml(p.desc)}</p>
                    
                        <div class="rc-metrics">
                            ${metric('Avg FPS', p.metrics.fps)}${metric('Stability', p.metrics.stability)}${metric('Graphics', p.metrics.graphics)}${metric('Story', p.metrics.story)}
                        </div>
                        <div class="rc-actions${p.verified && p.url && p.url !== '#' ? ' has-images' : ''}${p.url && p.url !== '#' ? ' has-mirror' : ''}${p.url && p.url !== '#' && hasAmdMirror(p) && safeMirror(p.mirrorUrl) ? ' has-mirror-2' : ''}">
                            <button onclick="showProjectDetails(${index})" class="rc-btn rc-btn-ghost">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg> Details
                            </button>
                            ${p.verified ? imagesButton(p, index) : ''}
                            ${p.url && p.url !== '#' ? (p.repoDisabled
                                ? `<button class="rc-btn rc-btn-ghost" disabled title="${escapeHtml(MIRRORS_ENABLED ? 'Repository no longer available: use the mirror' : 'Repository no longer available')}">${GITHUB_SVG} Repo</button>`
                                : `<a href="${p.releasesUrl || p.url}" target="_blank" rel="noopener" class="rc-btn rc-btn-solid">${GITHUB_SVG} ${p.releasesUrl ? 'Releases' : 'Repo'}</a>`) : ''}
                            ${p.url && p.url !== '#' ? mirrorButton(p) : ''}
                        </div>
                `;
                container.appendChild(card);
            });
            icons();
        }

        // Mirror: every build with a repo gets a "Mirror" button next to it. It links to
        // the build's "mirrorUrl" in builds.js, and stays disabled until one is set.
        const MIRROR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="9" rx="6" ry="7"></ellipse><path d="M12 16v6"></path><path d="M9.5 22h5"></path><path d="m9 9 3.5-3.5"></path><path d="m10.5 11.5 1.5-1.5"></path><path d="M19.5 2.5v2M18.5 3.5h2"></path></svg>';
        // A build with a separate AMD download also sets "mirrorAmdUrl": it then gets two
        // buttons, "Mirror NVIDIA" (the main "mirrorUrl") and "Mirror AMD".
        // Set to true to turn the mirror buttons back on. While false, every Mirror button
        // is greyed out and the Details window shows no mirror links; the links stay in builds.js.
        const MIRRORS_ENABLED = false;
        const safeMirror = (u) => (MIRRORS_ENABLED && typeof u === 'string' && /^https:\/\/\S+$/i.test(u) ? u : '');
        const hasAmdMirror = (p) => Boolean(safeMirror(p.mirrorAmdUrl));
        function mirrorLink(url, text, title) {
            return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="rc-btn rc-btn-mirror" title="${escapeHtml(title)}">${MIRROR_SVG} ${text}</a>`;
        }
        function mirrorButton(p) {
            const url = safeMirror(p.mirrorUrl);
            if (hasAmdMirror(p)) {
                return (url ? mirrorLink(url, 'Mirror NVIDIA', `Download ${p.name} for NVIDIA from a mirror`) : '')
                    + mirrorLink(safeMirror(p.mirrorAmdUrl), 'Mirror AMD', `Download ${p.name} for AMD from a mirror`);
            }
            return url
                ? mirrorLink(url, 'Mirror', `Download ${p.name} from a mirror`)
                : `<button class="rc-btn rc-btn-mirror" disabled title="${escapeHtml(MIRRORS_ENABLED ? 'No mirror link yet' : 'Mirrors are unavailable for now')}">${MIRROR_SVG} Mirror</button>`;
        }

        // Build images: verified builds get an "Images" button that opens a
        // gallery. Images come from the build's "images" list in builds.js.
        const IMAGE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"></path></svg>';
        const buildImages = (p) => (Array.isArray(p.images) ? p.images : [])
            .map((img) => (typeof img === 'string' ? { src: img } : img))
            .filter((img) => img && img.src);
        function imagesButton(p, index) {
            const n = buildImages(p).length;
            return n
                ? `<button onclick="showBuildImages(${index})" class="rc-btn rc-btn-ghost">${IMAGE_SVG} Images <span class="rc-count">${n}</span></button>`
                : `<button class="rc-btn rc-btn-ghost" disabled title="${escapeHtml('No images uploaded yet')}">${IMAGE_SVG} Images</button>`;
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
            document.getElementById('gallery-modal').classList.add('active');
        }
        function galleryGo(k) { gallery.i = k; renderGallery(); }
        function galleryStep(d) {
            const n = gallery.images.length;
            if (n) { gallery.i = (gallery.i + d + n) % n; renderGallery(); }
        }
        function toggleGalleryModal() { document.getElementById('gallery-modal').classList.toggle('active'); }
        document.addEventListener('keydown', (e) => {
            if (!document.getElementById('gallery-modal').classList.contains('active')) return;
            if (e.key === 'ArrowLeft') galleryStep(-1);
            if (e.key === 'ArrowRight') galleryStep(1);
        });

        const markerBuilds = (vendor) => projects.filter((p) => projectVendors(p).includes(vendor)).sort(byScore).slice(0, 8).sort((a, b) => a.score - b.score || compareRanks(b, a));
        const segOf = (score) => Math.min(9, Math.max(0, Math.floor(Number(score) / 10)));
        const segRangeLabel = (seg) => seg === 9 ? '90–100%' : `${seg * 10}–${seg * 10 + 9}%`;
        const activeSeg = {};

        const markerLabel = (p) => {
            const priv = p.status === 'Private';
            const rank = publicBuilds().findIndex(({ p: build }) => build === p) + 1;
            return `${rank ? '#' + rank + ' ' : ''}${p.name}${priv ? ' (Private)' : ''} · ${p.score}%${p.verified ? ' · Verified' : ' · Estimated'}`;
        };

        function renderSegments(row, builds) {
            const vendor = row.dataset.vendor;
            const bar = row.querySelector('.hero-progress-container');
            if (!bar) return;
            if (activeSeg[vendor] === undefined) {
                const segs = builds.map((b) => segOf(b.score));
                activeSeg[vendor] = segs.length ? Math.max(...segs) : 0;
            }
            let segWrap = bar.querySelector('.hero-segments');
            if (!segWrap) {
                segWrap = document.createElement('div');
                segWrap.className = 'hero-segments';
                bar.appendChild(segWrap);
            }
            segWrap.innerHTML = Array.from({ length: 10 }, (_, seg) => {
                const count = builds.filter((b) => segOf(b.score) === seg).length;
                const isAct = activeSeg[vendor] === seg;
                const range = segRangeLabel(seg);
                const tip = count ? `${range} · ${count} build${count === 1 ? '' : 's'}` : `${range} · 0 builds`;
                return `<button type="button" class="hero-seg${count ? ' has-builds' : ''}${isAct ? ' active' : ''}" data-seg="${seg}" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}" aria-pressed="${isAct}"></button>`;
            }).join('');
            segWrap.querySelectorAll('.hero-seg').forEach((btn) => {
                btn.onclick = () => {
                    activeSeg[vendor] = Number(btn.dataset.seg);
                    renderSegments(row, builds);
                    layoutMarkers(row);
                    updateSegHint();
                };
            });
        }

        function updateSegHint() {
            const hint = document.getElementById('hero-seg-hint');
            if (!hint) return;
            const nv = activeSeg.nvidia !== undefined ? segRangeLabel(activeSeg.nvidia) : '';
            const am = activeSeg.amd !== undefined ? segRangeLabel(activeSeg.amd) : '';
            hint.innerHTML = `Click any 10% segment · NVIDIA: <strong>${nv}</strong> · AMD: <strong>${am}</strong>`;
        }

        function renderMarkers() {
            readinessRows().forEach((row) => {
                const builds = markerBuilds(row.dataset.vendor);
                const wrap = row.querySelector('.hero-markers');
                wrap.innerHTML = builds.map((p) => {
                    const priv = p.status === 'Private';
                    const label = markerLabel(p);
                    return `<div class="hero-marker${priv ? ' private' : ''}${p.verified ? '' : ' estimated'}" data-score="${p.score}" data-seg="${segOf(p.score)}" data-private="${priv}" data-verified="${Boolean(p.verified)}" tabindex="0" aria-label="${escapeHtml(label)}">
                    <span class="hero-marker-tip">${escapeHtml(label)}</span>
                    <img src="${p.avatar}" alt="" width="24" height="24" loading="eager" fetchpriority="high" decoding="async">
                    <span class="hero-marker-pct">${p.score}%</span>
                </div>`;
                }).join('');
                const track = wrap.parentElement;
                if (!track.querySelector('.hero-leaders')) {
                    track.insertAdjacentHTML('beforeend', '<svg class="hero-leaders" aria-hidden="true"></svg>');
                }
                renderSegments(row, builds);
                const relayout = () => { layoutMarkers(row); placeHelp(); };
                relayout();
                if ('ResizeObserver' in window) new ResizeObserver(relayout).observe(track);
                else window.addEventListener('resize', relayout);
            });
            updateSegHint();
        }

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

        function layoutMarkers(row) {
            const vendor = row.dataset.vendor;
            const wrap = row.querySelector('.hero-markers');
            const track = wrap.parentElement;
            const svg = track.querySelector('.hero-leaders');
            const W = wrap.clientWidth;
            if (!W || !svg) return;
            const builds = markerBuilds(vendor);
            const els = [...wrap.querySelectorAll('.hero-marker')];
            const selSeg = activeSeg[vendor];

            const activeIdx = [];
            builds.forEach((p, i) => {
                const inSeg = segOf(p.score) === selSeg;
                els[i].classList.toggle('is-hidden-seg', !inSeg);
                if (inSeg) activeIdx.push(i);
            });

            const STEP = 42;
            const capacity = Math.max(1, Math.floor(W / STEP));
            const rows = Math.max(1, Math.ceil(Math.max(1, activeIdx.length) / capacity));
            track.style.paddingTop = `${rows * 54 + 12}px`;

            const targetAll = builds.map((p) => (p.score / 100) * W);
            const visTargets = activeIdx.map((i) => targetAll[i]);

            let groups = visTargets.map((t, idx) => ({ items: [idx] }));
            const centre = (g) => g.items.reduce((sum, idx) => sum + visTargets[idx], 0) / g.items.length;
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
            const posVis = [];
            groups.forEach((g) => {
                let start = centre(g) - span(g);
                start = Math.max(14, Math.min(start, W - 14 - span(g) * 2));
                g.items.forEach((idx, k) => { posVis[idx] = start + k * STEP; });
            });
            if (rows > 1) activeIdx.forEach((_, idx) => {
                const rowStart = Math.floor(idx / capacity) * capacity;
                const count = Math.min(capacity, activeIdx.length - rowStart);
                posVis[idx] = (W - (count - 1) * STEP) / 2 + (idx - rowStart) * STEP;
            });

            const barTop = track.clientHeight - track.querySelector('.hero-progress-container').offsetHeight;
            const barBottom = track.clientHeight;
            let paths = '';

            // Always draw a tick line on the progress bar for EVERY project, even when hidden
            builds.forEach((p, i) => {
                const cls = (p.status === 'Private' ? ' private' : '') + (p.verified ? '' : ' estimated');
                paths += `<path class="tick${cls}" d="M${targetAll[i]},${barTop} L${targetAll[i]},${barBottom}"/>`;
            });

            // Position & draw leader lines for active segment markers
            activeIdx.forEach((origIdx, visIdx) => {
                const p = builds[origIdx];
                const r = rows > 1 ? Math.floor(visIdx / capacity) : 0;
                els[origIdx].style.top = `${r * 48}px`;
                els[origIdx].style.left = `${posVis[visIdx]}px`;
                const y1 = r * 54 + 46;
                const bend = Math.max(y1 + 4, barTop - 6);
                const cls = (p.status === 'Private' ? ' private' : '') + (p.verified ? '' : ' estimated');
                paths += `<path data-i="${origIdx}" class="leader${cls}" d="M${posVis[visIdx]},${y1} L${posVis[visIdx]},${y1 + 3} L${targetAll[origIdx]},${bend} L${targetAll[origIdx]},${barTop}"/>`;
            });

            svg.innerHTML = paths;
            els.forEach((el, i) => {
                const line = () => svg.querySelector(`.leader[data-i="${i}"]`);
                el.onmouseenter = el.onfocus = () => line() && line().classList.add('hot');
                el.onmouseleave = el.onblur = () => line() && line().classList.remove('hot');
            });
        }

        function showProjectDetails(index) {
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
                        <div class="text-lg font-black italic">${p.metrics.fps}</div>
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
                
                ${renderBenchmarkHtml(p.benchmark)}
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
                <div class="mt-12 flex flex-wrap justify-end gap-3">
                    ${p.url !== '#' && safeMirror(p.mirrorUrl) ? `
                        <a href="${escapeHtml(safeMirror(p.mirrorUrl))}" target="_blank" rel="noopener noreferrer" class="rc-btn-mirror flex items-center gap-2 text-xs font-black px-8 py-4 rounded-full uppercase tracking-widest">
                            ${MIRROR_SVG.replace('<svg ', '<svg class="w-4 h-4" ')} ${safeMirror(p.mirrorAmdUrl) ? 'Mirror (NVIDIA)' : 'Mirror'}
                        </a>` : ''}
                    ${p.url !== '#' && safeMirror(p.mirrorAmdUrl) ? `
                        <a href="${escapeHtml(safeMirror(p.mirrorAmdUrl))}" target="_blank" rel="noopener noreferrer" class="rc-btn-mirror flex items-center gap-2 text-xs font-black px-8 py-4 rounded-full uppercase tracking-widest">
                            ${MIRROR_SVG.replace('<svg ', '<svg class="w-4 h-4" ')} Mirror (AMD)
                        </a>` : ''}
                    ${p.url !== '#' && p.repoDisabled ? '' : p.url !== '#' ? `
                        <a href="${p.releasesUrl || p.url}" target="_blank" rel="noopener noreferrer" class="text-xs font-black bg-white text-black px-10 py-4 rounded-full hover:bg-zinc-200 transition-all uppercase tracking-widest">
                            ${p.releasesUrl ? 'Visit Releases' : 'Visit Repository'}
                        </a>
                    ` : `
                        <div class="text-[10px] font-black text-orange-500 uppercase tracking-widest bg-orange-500/10 px-6 py-3 rounded-xl border border-orange-500/20">
                            MOSTLY PRIVATE BUILD • I REALLY HAVE NO CLUE WHAT THESE PEOPLE ARE DOING TBH
                        </div>
                    `}
                </div>
            `;
            
            modal.classList.add('active');
            icons();
        }

        function toggleProjectModal() {
            document.getElementById('project-details-modal').classList.toggle('active');
        }

        function togglePortwatchModal() {
            document.getElementById("portwatch-modal").classList.toggle("active");
        }

        function toggleScoringModal() {
            document.getElementById('scoring-modal').classList.toggle('active');
        }

        function toggleModal() {
            document.getElementById('details-modal').classList.toggle('active');
        }

        function toggleSubmitModal() {
            document.getElementById('submit-modal').classList.toggle('active');
        }

        function toggleMeaningModal() {
            document.getElementById('meaning-modal').classList.toggle('active');
        }

        function updateTimers() {
            const predTarget = new Date("2026-12-09T00:00:00").getTime();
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
  Object.assign(w, { showProjectDetails, toggleSpecEstimator, runSpecEstimator, syncGpuDefaultVram, toggleProjectModal, toggleScoringModal, toggleModal, toggleSubmitModal, toggleMeaningModal, togglePortwatchModal, showBuildImages, galleryStep, galleryGo, toggleGalleryModal });
  document.querySelectorAll('.modal').forEach(modal => modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.modal.active').forEach(modal => modal.classList.remove('active')); });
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
  if (!document.querySelector('#project-container .race-card')) renderProjects();
  renderReadiness();
  renderUpdated();
  setInterval(renderUpdated, 60000);
  renderMarkers();
  renderLiveActivity();
  updateTimers();
  reveal();
  icons();
  return () => {
    if (observer) observer.disconnect();
    clearInterval(timer);
  };
}


initBuildwatch();
