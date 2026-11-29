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

        function renderProjects() {
            const container = document.getElementById('project-container');
            container.innerHTML = '';
            
            let rank = 1;
            projects.forEach((p, index) => {
                if (p.name === "Whiplash") return; // Skip private build in the main grid
                
                const card = document.createElement('div');
                card.className = 'race-card glass reveal rounded-[28px] border border-white/5 p-6 lg:p-7';
                card.style.setProperty('--reveal-delay', `${Math.min(rank - 1, 3) * 60}ms`);
                const statusColor = p.status === 'Playable' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-amber-400 bg-amber-500/10 border-amber-500/20';
                const metric = (label, value) => `
                    <div class="rounded-2xl bg-white/[0.03] border border-white/5 px-4 py-3 min-w-0">
                        <div class="text-[9px] font-bold text-zinc-500 uppercase tracking-widest mb-1">${label}</div>
                        <div class="text-[13px] leading-tight font-extrabold text-white line-clamp-2" title="${value}">${value}</div>
                    </div>`;
                card.innerHTML = `
                    <div class="grid grid-cols-1 lg:grid-cols-[72px_260px_minmax(0,1fr)_150px] gap-6 items-center h-full">
                        <div class="text-5xl font-black italic vi-gradient-text leading-none text-center">${rank++}.</div>
                        <div class="flex items-center gap-4 min-w-0">
                            <img src="${p.avatar}" alt="${p.author}" width="64" height="64" loading="lazy" decoding="async" class="w-16 h-16 rounded-2xl border border-white/10 shrink-0 object-cover">
                            <div class="min-w-0">
                                <h3 class="race-name ${p.name.length > 10 ? 'text-lg' : 'text-2xl'} font-black italic uppercase tracking-tight mb-1" title="${p.name}">${p.name}</h3>
                                <div class="text-xs text-zinc-500 truncate mb-2">by ${p.author}</div>
                                <span class="tag border ${statusColor}">${p.status}</span>
                            </div>
                        </div>
                        <div class="min-w-0 flex flex-col gap-3">
                            <div class="flex items-center gap-3">
                                <div class="progress-bar-container flex-1"><div class="progress-bar-fill" style="width:${p.score}%"></div></div>
                                <div class="text-lg font-black italic vi-gradient-text tabular-nums">${p.score}%</div>
                            </div>
                            <p class="text-sm text-zinc-400 line-clamp-2">${p.desc}</p>
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
                                ${metric('FPS', p.metrics.fps)}${metric('Stability', p.metrics.stability)}${metric('Graphics', p.metrics.graphics)}${metric('Story', p.metrics.story)}
                            </div>
                        </div>
                        <div class="flex lg:flex-col gap-2">
                            <button onclick="showProjectDetails(${index})" class="flex-1 lg:flex-none h-11 flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-black uppercase tracking-widest text-zinc-300">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-info w-4 h-4" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg> Details
                            </button>
                            <a href="${p.url}" target="_blank" rel="noopener" class="flex-1 lg:flex-none h-11 flex items-center justify-center gap-2 rounded-xl bg-white text-black hover:bg-zinc-200 text-[11px] font-black uppercase tracking-widest">
                                ${GITHUB_SVG} Repo
                            </a>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });
            icons();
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
  renderProjects();
  updateTimers();
  reveal();
  icons();
  return () => {
    if (observer) observer.disconnect();
    clearInterval(timer);
  };
}


initBuildwatch();
