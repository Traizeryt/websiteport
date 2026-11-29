// BuildWatch VI — static site script.
const icons = () => {};
const GITHUB_SVG = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>';

function initBuildwatch() {

        const projects = [
            {
                name: "VIctory-NVIDIA",
                author: "trustno1-coder",
                avatar: "https://github.com/trustno1-coder.png?size=88",
                score: 72,
                status: "Playable",
                vendor: "nvidia",
                url: "https://github.com/trustno1-coder/VIctory-NVIDIA",
                desc: "NVIDIA fork. DLSS/FG support. Verified 20 FPS & crash-free.",
                details: "An NVIDIA fork of VIctory on readmet3xt-lab's foxhound, featuring DLSS, frame generation, and an in-game settings menu. PortWatch has verified it: about as playable as the leaders, reaching 20 FPS without frame generation and maintaining stability without crashes.",
                metrics: { story: "20%", stability: "80%", graphics: "70%", fps: "17" },
                pros: [
                    "Stable 20 FPS baseline on modern NVIDIA hardware (RTX 5070 verified).",
                    "Integrated DLSS and Frame Gen support, providing 2x-6x boost on RTX 50-series.",
                    "Interactive F1 settings menu for real-time performance adjustments."
                ],
                cons: [
                    "Ray tracing remains disabled by default; enabling it breaks visuals and kills FPS.",
                    "Initial runs suffer from heavy shader compilation stutter.",
                    "Release binaries are unsigned; manual source builds are recommended for security."
                ]
            },
            {
                name: "DexNom",
                author: "DexNom",
                avatar: "https://github.com/DexNom.png?size=88",
                score: 64,
                status: "In-Game",
                vendor: "nvidia",
                url: "https://github.com/DexNom/VIctory",
                desc: "Primary AMD effort. Ray-tracing shaders functional but slow.",
                details: "The main AMD project. Got ray-tracing shaders working, but it runs at a miserable 12 FPS. Currently fighting shader stutter to make it actually playable.",
                metrics: { story: "15%", stability: "65%", graphics: "60%", fps: "12" },
                pros: [
                    "First AMD-focused build to successfully enable ray-traced lighting.",
                    "Highest verified shader translation accuracy (99.9% pass rate).",
                    "Superior image quality compared to other early builds."
                ],
                cons: [
                    "Extremely low performance (1-4 FPS) even on high-end 7900 XTX hardware.",
                    "Experimental RT lighting causes overexposed doorways and dark artifacts.",
                    "Performance data is currently limited to a single AMD GPU configuration."
                ]
            },
            {
                name: "Kelvaroq",
                author: "Stellarr Studio",
                avatar: "https://github.com/stellarr-studio.png?size=88",
                score: 58,
                status: "In-Game",
                vendor: "nvidia",
                url: "https://github.com/stellarr-studio/kelvaroq",
                desc: "Rust-based recompiler. Maximum stability, zero visual polish.",
                details: "Built with a focus on core stability and memory safety, Kelvaroq uses a Rust-based runtime to prevent the common crashes seen in C++ forks. It has successfully cleared the game's prologue and entered Lucia's first mission, proving the viability of static recompilation for long-term playability.",
                metrics: { story: "10%", stability: "90%", graphics: "30%", fps: "8" },
                pros: [
                    "Remarkable 36-minute crash-free session on RTX 4090.",
                    "Fully playable through the entire prologue and into the first mission.",
                    "Documented GPL-3.0 Rust codebase with clean patch history."
                ],
                cons: [
                    "Significant CPU synchronization bottlenecks limit frame rates to ~10 FPS.",
                    "Unoptimized VRAM usage and missing shader pipelines cause dropped draws.",
                    "Stability evidence is currently limited to single-session playtests."
                ]
            },
            {
                name: "Whiplash",
                author: "DexNom Team",
                avatar: "https://portwatch-vi.xyz/assets/img/efforts/whiplash.jpg",
                score: 60,
                status: "Private",
                vendor: "nvidia",
                url: "#",
                desc: "High-end private build targeting 1:1 console parity.",
                details: "Project Whiplash is a restricted access effort focusing on reaching visual and performance parity with the Xbox Series X version. It targets 1440p native rendering with advanced ray tracing optimizations for both NVIDIA and AMD hardware.",
                metrics: { story: "TBD", stability: "TBD", graphics: "80%", fps: "TBD" },
                pros: [
                    "Targeting 1:1 visual match with Xbox Series X version.",
                    "Unified optimizations for both NVIDIA and AMD architectures.",
                    "Experimental 1440p native rendering support."
                ],
                cons: [
                    "Build is private and restricted to the internal development team.",
                    "No public repository or verifiable external benchmarks yet.",
                    "Higher hardware requirements compared to public forks."
                ]
            },
            {
                name: "hyphen",
                author: "fxceless",
                avatar: "https://github.com/hyphennn.png?size=88",
                score: 59.8,
                status: "Playable",
                vendor: "nvidia",
                url: "https://github.com/fxceless/victory-fork",
                desc: "VIctory fork with custom rendering and speed fixes.",
                details: "A specialized fork of VIctory (formerly victory-gta6) featuring unique rendering patches. Demonstrated ray-traced lighting, detailed textures, and hair rendering in prologue streams, though still battling shadow accuracy issues.",
                metrics: { story: "Stuck in Opening", stability: "Unknown", graphics: "Lit, missing effects", fps: "3" },
                pros: [
                    "Successful ray-traced lighting in prologue environments.",
                    "Advanced rendering for character textures and hair.",
                    "Includes custom speed fixes for core engine loops."
                ],
                cons: [
                    "Extremely low performance (capped at ~3 FPS).",
                    "Shadows currently render as solid black blocks.",
                    "Story progress is currently blocked at the opening sequence."
                ]
            }
        ];

        const VENDORS = { nvidia: { label: 'NVIDIA', cls: 'tag-nvidia' }, amd: { label: 'AMD', cls: 'tag-amd' } };
        const vendorTag = (v) => VENDORS[v] ? `<span class="tag border ${VENDORS[v].cls}">${VENDORS[v].label}</span>` : '';
        let vendorFilter = 'all';
        const publicBuilds = () => projects
            .map((p, index) => ({ p, index }))
            .filter(({ p }) => p.status !== 'Private') // private build has its own card
            .sort((a, b) => b.p.score - a.p.score);

        function renderProjects() {
            const container = document.getElementById('project-container');
            container.innerHTML = '';

            const all = publicBuilds();
            document.querySelectorAll('.race-tab').forEach((tab) => {
                const v = tab.dataset.vendor;
                const on = v === vendorFilter;
                tab.classList.toggle('active', on);
                tab.setAttribute('aria-selected', on ? 'true' : 'false');
                tab.querySelector('.race-tab-count').textContent = all.filter(({ p }) => v === 'all' || p.vendor === v).length;
            });
            const shown = all.filter(({ p }) => vendorFilter === 'all' || p.vendor === vendorFilter);
            if (!shown.length) {
                container.innerHTML = `<div class="race-empty glass">No ${VENDORS[vendorFilter] ? VENDORS[vendorFilter].label : ''} builds tracked yet</div>`;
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
                    <div class="rc-head">
                        <div class="rc-rank vi-gradient-text">${rank++}.</div>
                        <img src="${p.avatar}" alt="${p.author}" width="44" height="44" loading="lazy" decoding="async" class="rc-avatar">
                        <div class="rc-id">
                            <h3 class="race-name${p.name.length > 10 ? ' long' : ''}" title="${p.name}">${p.name}</h3>
                            <div class="rc-by"><span class="rc-author">by ${p.author}</span><span class="tag border ${statusColor}">${p.status}</span>${vendorTag(p.vendor)}</div>
                        </div>
                        <div class="rc-score vi-gradient-text">${p.score}%</div>
                    </div>
                    <div class="progress-bar-container"><div class="progress-bar-fill" style="width:${p.score}%"></div></div>
                    <p class="rc-desc">${p.desc}</p>
                    <div class="rc-body">
                        <div class="rc-metrics">
                            ${metric('FPS', p.metrics.fps)}${metric('Stability', p.metrics.stability)}${metric('Graphics', p.metrics.graphics)}${metric('Story', p.metrics.story)}
                        </div>
                        <div class="rc-actions">
                            <button onclick="showProjectDetails(${index})" class="rc-btn rc-btn-ghost">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg> Details
                            </button>
                            <a href="${p.url}" target="_blank" rel="noopener" class="rc-btn rc-btn-solid">${GITHUB_SVG} Repo</a>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });
            icons();
        }

        const markerBuilds = () => projects.slice().sort((a, b) => a.score - b.score);

        function renderMarkers() {
            const wrap = document.getElementById('hero-markers');
            if (!wrap) return;
            wrap.innerHTML = markerBuilds().map((p) => {
                const priv = p.status === 'Private';
                const label = `${p.name}${priv ? ' (private)' : ''} · ${p.score}%`;
                return `<div class="hero-marker${priv ? ' private' : ''}" tabindex="0" aria-label="${label}">
                    <span class="hero-marker-tip">${label}</span>
                    <img src="${p.avatar}" alt="" width="20" height="20" loading="lazy">
                    <span class="hero-marker-pct">${p.score}%</span>
                </div>`;
            }).join('');
            const track = wrap.parentElement;
            if (!track.querySelector('.hero-leaders')) {
                track.insertAdjacentHTML('beforeend', '<svg class="hero-leaders" aria-hidden="true"></svg>');
            }
            layoutMarkers();
            if ('ResizeObserver' in window) new ResizeObserver(layoutMarkers).observe(track);
            else window.addEventListener('resize', layoutMarkers);
        }

        // Spread markers that would overlap into side-by-side groups centred on
        // their real positions, then draw a leader line from each avatar to a
        // tick at the build's exact % on the bar.
        function layoutMarkers() {
            const wrap = document.getElementById('hero-markers');
            const track = wrap && wrap.parentElement;
            const svg = track && track.querySelector('.hero-leaders');
            const W = wrap ? wrap.clientWidth : 0;
            if (!W || !svg) return;
            const builds = markerBuilds();
            const els = [...wrap.querySelectorAll('.hero-marker')];
            const STEP = 30; // avatar width + gap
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

            const barTop = track.clientHeight - track.querySelector('.hero-progress-container').offsetHeight;
            const barBottom = track.clientHeight;
            const y1 = 34; // just under the avatar's % label
            const bend = Math.max(y1 + 4, barTop - 6);
            let paths = '';
            builds.forEach((p, i) => {
                els[i].style.left = `${pos[i]}px`;
                const cls = p.status === 'Private' ? ' private' : '';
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
                        <div class="flex gap-2 mt-2">${vendorTag(p.vendor)}</div>
                    </div>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                    <div class="glass p-3 rounded-xl border border-white/5 text-center">
                        <div class="text-[8px] font-bold text-zinc-600 uppercase mb-0.5">Score</div>
                        <div class="text-lg font-black italic">${p.score}${typeof p.score === 'number' ? '%' : ''}</div>
                    </div>
                    <div class="glass p-3 rounded-xl border border-white/5 text-center">
                        <div class="text-[8px] font-bold text-zinc-600 uppercase mb-0.5">FPS</div>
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
                
                <div class="grid md:grid-cols-2 gap-8 mb-10">
                    <div>
                        <h4 class="text-[11px] font-black uppercase tracking-widest text-emerald-500 mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle w-4 h-4" aria-hidden="true"><path d="M21.801 10A10 10 0 1 1 17 3.335"></path><path d="m9 11 3 3L22 4"></path></svg> WHAT WORKS
                        </h4>
                        <ul class="space-y-3">
                            ${p.pros.map(pro => `
                                <li class="flex items-start gap-3 text-[11px] text-zinc-400 leading-relaxed">
                                    <span class="text-emerald-500 mt-1">✓</span>
                                    ${pro}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                    <div>
                        <h4 class="text-[11px] font-black uppercase tracking-widest text-rose-500 mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-alert-circle w-4 h-4" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line></svg> WHAT'S BLOCKING
                        </h4>
                        <ul class="space-y-3">
                            ${p.cons.map(con => `
                                <li class="flex items-start gap-3 text-[11px] text-zinc-400 leading-relaxed">
                                    <span class="text-rose-500 mt-1">−</span>
                                    ${con}
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>

                <div class="text-sm text-zinc-300 leading-relaxed space-y-6">
                    <h4 class="text-[11px] font-black uppercase tracking-widest text-white border-b border-white/10 pb-2">Technical Summary</h4>
                    <p class="text-xs text-zinc-400 leading-relaxed">${p.details}</p>
                </div>
                <div class="mt-12 flex justify-end">
                    ${p.url !== '#' ? `
                        <a href="${p.url}" target="_blank" class="text-xs font-black bg-white text-black px-10 py-4 rounded-full hover:bg-zinc-200 transition-all uppercase tracking-widest">
                            Visit Repository
                        </a>
                    ` : `
                        <div class="text-[10px] font-black text-orange-500 uppercase tracking-widest bg-orange-500/10 px-6 py-3 rounded-xl border border-orange-500/20">
                            Private Build • Repository Restricted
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
            
            const predDiff = predTarget - now;
            const exeDiff = now - exeStart;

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
  Object.assign(w, { showProjectDetails, toggleProjectModal, toggleScoringModal, toggleModal, toggleSubmitModal, toggleMeaningModal });
  document.documentElement.classList.add("bw-js");
  const timer = setInterval(updateTimers, 1000);
  document.querySelectorAll('.race-tab').forEach((tab) => tab.addEventListener('click', () => {
    vendorFilter = tab.dataset.vendor;
    renderProjects();
    reveal();
    const list = document.getElementById('project-container');
    if (list) list.scrollTop = 0;
  }));
  renderProjects();
  renderMarkers();
  updateTimers();
  reveal();
  icons();
  return () => {
    if (observer) observer.disconnect();
    clearInterval(timer);
  };
}


initBuildwatch();
