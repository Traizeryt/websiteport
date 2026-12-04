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

        const markerBuilds = (vendor) => projects.filter((p) => projectVendors(p).includes(vendor)).sort((a, b) => a.score - b.score || compareRanks(b, a));

        const markerLabel = (p) => {
            const priv = p.status === 'Private';
            const rank = publicBuilds().findIndex(({ p: build }) => build === p) + 1;
            return `${rank ? '#' + rank + ' ' : ''}${p.name}${priv ? ' (Private)' : ''} · ${p.score}%${p.verified ? ' · Verified' : ' · Estimated'}`;
        };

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
                    return `<div class="hero-marker${priv ? ' private' : ''}${p.verified ? '' : ' estimated'}" data-score="${p.score}" data-private="${priv}" data-verified="${Boolean(p.verified)}" tabindex="0" aria-label="${escapeHtml(label)}">
                    <span class="hero-marker-tip">${escapeHtml(label)}</span>
                    <img src="${p.avatar}" alt="" width="20" height="20" loading="eager" fetchpriority="high" decoding="async">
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
            track.style.paddingTop = `${rows * 52 + 12}px`;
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
                const y1 = r * 52 + 46;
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

        function renderBenchmarkHtml(bm) {
            if (!bm) return '';
            const perf = bm.performance || {};
            const ft = bm.frameTime || {};
            const mem = bm.memory || null;
            const memTables = bm.memoryTables || null;
            const specs = bm.specs || {};
            const targetFps = Number(perf.targetFps) || 30;

            const fpsColor = (v) => (v >= 24 ? 'rgba(52, 211, 153, 0.85)' : v >= 12 ? 'rgba(251, 191, 36, 0.85)' : 'rgba(251, 113, 133, 0.85)');
            const barH = (v) => Math.max(3, Math.round((Math.min(targetFps, Math.max(0, Number(v))) / targetFps) * 86));
            const targetY = 104 - 86;

            // Support custom perf.bars array (Foxhound) or default Max/Median/Avg/Min (Darner)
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
                ['Console Profile', specs.consoleProfile],
                ['GPU', specs.gpu],
                ['Resolution', specs.resolution],
                specs.upscaling ? ['Upscaling', specs.upscaling] : ['CPU / RAM', specs.cpuRam],
                ['Frame Generation', specs.frameGen],
                specs.rayTracing ? ['Ray Tracing', specs.rayTracing] : ['Runtime', specs.runtime]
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
            }

            let memHtml = '';
            if (memTables) {
                const renderTableRows = (rows) => rows.map(r => `
                    <tr>
                        <td>${escapeHtml(r.label)}</td>
                        <td>${escapeHtml(r.avg)}</td>
                        <td>${escapeHtml(r.peak)}</td>
                        <td>${escapeHtml(r.min)}</td>
                    </tr>
                `).join('');
                memHtml = `
                    <div class="bm-grid">
                        <div class="bm-card">
                            <div class="bm-card-head">
                                <h5 class="bm-card-title">RAM Consumption</h5>
                                <span class="bm-mem-pill">${escapeHtml(memTables.ramBadge)}</span>
                            </div>
                            <table class="bm-table">
                                <thead><tr><th>Metric</th><th>Average</th><th>Peak</th><th>Minimum</th></tr></thead>
                                <tbody>${renderTableRows(memTables.ramRows)}</tbody>
                            </table>
                            <p class="bm-table-note">${escapeHtml(memTables.ramNote || '')}</p>
                        </div>
                        <div class="bm-card">
                            <div class="bm-card-head">
                                <h5 class="bm-card-title">VRAM Consumption</h5>
                                <span class="bm-mem-pill">${escapeHtml(memTables.vramBadge)}</span>
                            </div>
                            <table class="bm-table">
                                <thead><tr><th>Metric</th><th>Average</th><th>Peak</th><th>Minimum</th></tr></thead>
                                <tbody>${renderTableRows(memTables.vramRows)}</tbody>
                            </table>
                            <p class="bm-table-note">${escapeHtml(memTables.vramNote || '')}</p>
                        </div>
                    </div>
                `;
            } else if (mem) {
                const budget = Number(mem.budgetVramMb) || 1;
                const peakPct = Math.min(100, ((Number(mem.peakVramMb) || 0) / budget) * 100).toFixed(1);
                const vramColor = Number(peakPct) >= 85 ? 'rgba(251, 113, 133, 0.85)' : Number(peakPct) >= 65 ? 'rgba(251, 191, 36, 0.85)' : 'rgba(52, 211, 153, 0.85)';
                memHtml = `
                    <div class="bm-card">
                        <div class="bm-card-head">
                            <h5 class="bm-card-title">Memory &amp; RAM Telemetry</h5>
                            <span class="bm-mem-pill">${escapeHtml(mem.note || 'Memory Telemetry')}</span>
                        </div>
                        <div class="bm-bar-row">
                            <span class="bm-bar-label">Peak VRAM</span>
                            <div class="bm-bar-track"><div class="bm-bar-fill" style="width:${peakPct}%;background:${vramColor}"></div></div>
                            <span class="bm-bar-val">${Number(mem.peakVramMb).toLocaleString()} / ${Number(mem.budgetVramMb).toLocaleString()} MB</span>
                        </div>
                        <div class="bm-mem-tiles">
                            <div class="bm-ft-tile"><div class="bm-ft-k">Peak Budget Usage</div><div class="bm-ft-v bm-med">${peakPct}%</div></div>
                            <div class="bm-ft-tile"><div class="bm-ft-k">Final GPU Memory</div><div class="bm-ft-v">${Number(mem.finalVramMb).toLocaleString()} MB</div></div>
                            <div class="bm-ft-tile"><div class="bm-ft-k">Min Free Physical RAM</div><div class="bm-ft-v bm-bad">${Number(mem.minFreeRamMb).toLocaleString()} MB</div></div>
                        </div>
                    </div>
                `;
            }

            return `
                <div class="bm-wrap">
                    <div class="bm-header">
                        <h4 class="bm-title">${escapeHtml(bm.title || 'Benchmark Telemetry')}</h4>
                        ${bm.verdict ? `<span class="bm-verdict">Final Verdict: ${escapeHtml(bm.verdict)}</span>` : ''}
                    </div>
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
                                <text x="290" y="${targetY - 4}" text-anchor="end" fill="#34d399" font-size="9" font-weight="800">30 FPS</text>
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
                    ${memHtml}
                    ${renderVramGrowthSvg(bm.vramGrowth)}
                    ${bm.note ? `<div class="bm-note"><strong>Note:</strong> ${escapeHtml(bm.note)}</div>` : ''}
                </div>
            `;
        }

        function showProjectDetails(index) {
            const p = projects[index];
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
  Object.assign(w, { showProjectDetails, toggleProjectModal, toggleScoringModal, toggleModal, toggleSubmitModal, toggleMeaningModal, togglePortwatchModal, showBuildImages, galleryStep, galleryGo, toggleGalleryModal });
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
