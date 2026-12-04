// Shared AI Hardware Benchmark Estimator for BuildWatch VI
window.BUILDWATCH_ESTIMATOR = (() => {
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


    // Measured RT-off median FPS from community & lab benchmarks
    const DARNER_MEASURED_FPS = {
        rtx5090: 30.0, rtx4090: 26.5, rtx5080: 25.9, rx9070xt: 25.1, rtx4080s: 24.0,
        rtx5070ti: 23.5, rtx4070tis: 22.5, rtx5070: 20.6, rtx4070: 18.0, rtx3060ti: 17.0,
        rtx5060: 16.5, rtx3060: 15.0, rtx3070: 15.0, rtx4060: 14.0
    };


    // Measured RT-off median FPS from community & lab benchmarks
    const REVICTORY_MEASURED_FPS = {
        rx7900xtx: 27.0, rx9070xt: 20.0, rx9070: 20.0, rx7900xt: 18.0, rx7700xt: 17.0,
        rx7800xt: 15.8, rx9060xt: 15.6, rx6800: 15.0, rx6800xt: 8.6, rx6600: 8.0,
        rtx3060ti: 3.0, rtx5080: 1.2
    };


    // Measured RT-off median FPS from community & lab benchmarks
    const MANDY_MEASURED_FPS = {
        rtx5080: 22.3, rtx5090: 21.7, rtx4070tis: 18.5, rtx3080: 17.0, rtx5070ti: 16.8,
        rtx5070: 16.8, rtx5060ti: 15.0, rtx4070: 12.5, rtx3060ti: 10.5, rtx5060: 10.2,
        rtx4060: 10.0, rtx3060: 9.9
    };

    // Measured RT-off median FPS from community & lab benchmarks
    const VESPER_MEASURED_FPS = {
        rx7900xtx: 20.0, rx9070: 19.0, rx6600: 18.0, rx6950xt: 17.0, rx9070xt: 15.0,
        rx7600xt: 15.0, rx9060xt: 11.0, rx6700xt: 10.0, rtx3060: 6.0, rtx4060ti: 4.8,
        rtx4060: 4.2, rtx5070ti: 3.9, rtx5090: 4.9, rtx5080: 1.3
    };


    // Measured RT-off median FPS from community & lab benchmarks
    const XMEM_MEASURED_FPS = {
        rx7900xt: 28.5, rx9070xt: 25.0, rx7900xtx: 22.0, rx7800xt: 21.8, rx6950xt: 20.8,
        rx7700xt: 20.5, rx6650xt: 20.3, rx9070: 20.2, rx9060xt: 20.0, rx6800xt: 19.4,
        rx6750xt: 18.0, rx6800: 16.4
    };

    // Measured RT-off median FPS from community & lab benchmarks
    const LEILA_MEASURED_FPS = {
        rtx4080s: 18.6, rtx5080: 18.0, rtx4070s: 17.8, rtx4070ti: 16.0, rtx3080: 14.4,
        rtx5070: 14.0, rtx4060ti: 13.9, rtx5070ti: 13.0, rtx3060ti: 12.0, rtx5060: 11.0,
        rtx4060: 10.5, rtx3060: 9.5
    };

    const escapeHtml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function getBaselineForBuild(buildName) {
        const bKey = String(buildName || '').toLowerCase();
        const exact = {
            darner:   { avg: 18.0, low: 9.0, peak: 26.2, gpuPerf: 1.00, cpuPerf: 1.00, cpuW: 0.45, gpuW: 0.55, vramNeed: 11.1, ramNeed: 24, amdPenalty: 1.00, nvPenalty: 1.00, baseStab: 74 },
            foxhound: { avg: 15.6, low: 4.7, peak: 24.0, gpuPerf: 2.10, cpuPerf: 1.00, cpuW: 0.58, gpuW: 0.42, vramNeed: 21.5, ramNeed: 38, amdPenalty: 1.00, nvPenalty: 1.00, baseStab: 74 },
            jaxe:     { avg: 13.2, low: 4.3, peak: 25.0, gpuPerf: 1.50, cpuPerf: 0.72, cpuW: 0.68, gpuW: 0.32, vramNeed: 12.9, ramNeed: 29, amdPenalty: 1.00, nvPenalty: 1.00, baseStab: 70 },
            revictory:{ avg: 15.8, low: 6.4, peak: 24.0, gpuPerf: 1.08, cpuPerf: 0.96, cpuW: 0.45, gpuW: 0.55, vramNeed: 12.0, ramNeed: 24, amdPenalty: 1.00, nvPenalty: 0.25, baseStab: 72 },
            mandy:    { avg: 15.0, low: 5.6, peak: 23.0, gpuPerf: 1.00, cpuPerf: 0.96, cpuW: 0.45, gpuW: 0.55, vramNeed: 11.0, ramNeed: 24, amdPenalty: 0.95, nvPenalty: 1.00, baseStab: 68 },
            vesper:   { avg: 11.0, low: 4.2, peak: 19.0, gpuPerf: 0.96, cpuPerf: 0.96, cpuW: 0.45, gpuW: 0.55, vramNeed: 12.1, ramNeed: 23, amdPenalty: 1.00, nvPenalty: 0.30, baseStab: 64 },
            'victory-xmem': { avg: 21.8, low: 10.4, peak: 31.0, gpuPerf: 1.08, cpuPerf: 0.96, cpuW: 0.45, gpuW: 0.55, vramNeed: 12.5, ramNeed: 15, amdPenalty: 1.00, nvPenalty: 0.72, baseStab: 87 },
            leila:    { avg: 14.0, low: 5.4, peak: 22.0, gpuPerf: 1.24, cpuPerf: 0.96, cpuW: 0.48, gpuW: 0.52, vramNeed: 9.0, ramNeed: 23, amdPenalty: 0.90, nvPenalty: 1.00, baseStab: 68 }
        };
        if (exact[bKey]) return exact[bKey];

        const projects = (window.BUILDWATCH_DATA && window.BUILDWATCH_DATA.projects) || [];
        const p = projects.find(x => x.name.toLowerCase() === bKey) || projects[0];
        const parsedFps = p && p.metrics ? parseFloat(String(p.metrics.fps).replace(/[^0-9.]/g, '')) : NaN;
        const avg = Number.isFinite(parsedFps) && parsedFps > 0 ? parsedFps * 0.78 : Math.max(5, ((p && p.score) || 60) * 0.2);
        const stab = p && p.metrics ? (parseFloat(String(p.metrics.stability).replace(/[^0-9.]/g, '')) || 65) : 65;
        const vendors = p ? String(p.vendor || '').toLowerCase() : 'nvidia';
        const amdOnly = vendors.includes('amd') && !vendors.includes('nvidia');
        const nvOnly = vendors.includes('nvidia') && !vendors.includes('amd');
        const lowEnd = p && p.name.toLowerCase().includes('lowmem') || (p && p.name.toLowerCase().includes('3050'));

        return {
            avg: +avg.toFixed(1),
            low: +(avg * (0.35 + (stab / 100) * 0.25)).toFixed(1),
            peak: +(avg * 1.45).toFixed(1),
            gpuPerf: lowEnd ? 0.62 : 1.00,
            cpuPerf: 0.95,
            cpuW: 0.58,
            gpuW: 0.42,
            vramNeed: lowEnd ? 8.2 : 13.5,
            ramNeed: lowEnd ? 16 : 24,
            amdPenalty: nvOnly ? 0.88 : 1.00,
            nvPenalty: amdOnly ? 0.88 : 1.00,
            baseStab: stab
        };
    }

    function syncGpuDefaultVram() {
        // VRAM is now derived directly from the selected GPU's hardware spec
    }

    function getMeasuredGpuFps(bKey, gpu) {
        const tables = {
            darner: DARNER_MEASURED_FPS,
            revictory: REVICTORY_MEASURED_FPS,
            mandy: MANDY_MEASURED_FPS,
            vesper: VESPER_MEASURED_FPS,
            'victory-xmem': XMEM_MEASURED_FPS,
            leila: LEILA_MEASURED_FPS
        };
        const tbl = tables[bKey];
        if (!tbl) return { fps: null, exact: false };
        if (typeof tbl[gpu.id] === 'number') return { fps: tbl[gpu.id], exact: true };

        // Interpolate from measured GPUs of the same vendor
        const pts = Object.entries(tbl)
            .map(([id, fps]) => {
                const g = EST_GPUS.find(x => x.id === id);
                return g && g.vendor === gpu.vendor ? { perf: g.perf, fps } : null;
            })
            .filter(Boolean)
            .sort((a, b) => a.perf - b.perf);

        if (pts.length >= 2) {
            if (gpu.perf <= pts[0].perf) {
                const ratio = Math.max(0.55, gpu.perf / pts[0].perf);
                return { fps: +(pts[0].fps * Math.pow(ratio, 0.75)).toFixed(1), exact: false };
            }
            if (gpu.perf >= pts[pts.length - 1].perf) {
                const last = pts[pts.length - 1];
                const ratio = gpu.perf / last.perf;
                return { fps: +(last.fps * Math.pow(ratio, 0.45)).toFixed(1), exact: false };
            }
            for (let i = 0; i < pts.length - 1; i++) {
                if (gpu.perf >= pts[i].perf && gpu.perf <= pts[i + 1].perf) {
                    const t = (gpu.perf - pts[i].perf) / Math.max(0.01, pts[i + 1].perf - pts[i].perf);
                    return { fps: +(pts[i].fps + t * (pts[i + 1].fps - pts[i].fps)).toFixed(1), exact: false };
                }
            }
        }
        return { fps: null, exact: false };
    }

    function computeSpecEstimate(buildName, override) {
        const o = override || {};
        const gpuId = o.gpuId || (document.getElementById('est-gpu') && document.getElementById('est-gpu').value);
        const gpu = EST_GPUS.find(g => g.id === gpuId) || (EST_GPUS.find(g => g.id === 'rtx5060ti') || EST_GPUS[0]);
        const gpuVram = gpu.defaultVram;
        const cpuId = o.cpuId || (document.getElementById('est-cpu') && document.getElementById('est-cpu').value);
        const cpu = EST_CPUS.find(c => c.id === cpuId) || (EST_CPUS.find(c => c.id === '13900kf') || EST_CPUS[0]);
        const ramGb = Number(o.ramGb || (document.getElementById('est-ram') && document.getElementById('est-ram').value)) || 32;
        const os = o.os || 'windows';
        const rt = o.rt || (document.getElementById('est-rt') && document.getElementById('est-rt').value) || 'off';

        const bKey = String(buildName || '').toLowerCase();
        const base = getBaselineForBuild(buildName);
        const pw = getMeasuredGpuFps(bKey, gpu);

        const gpuRatio = gpu.perf / base.gpuPerf;
        const cpuRatio = cpu.perf / base.cpuPerf;

        // Standardized baseline: 1440p -> 4K output, Quality upscaler, No Frame Generation
        // Harsh penalties for GPUs under RTX 4060 (perf < 0.66) and low / low-mid CPUs (perf < 0.85)
        const sub4060Penalty = gpu.perf < 0.66 ? Math.max(0.54, Math.pow(gpu.perf / 0.66, 0.78)) : 1.00;
        const cpuAdj = cpu.perf < 0.85
            ? Math.max(0.56, Math.pow(cpu.perf / 0.85, 0.72))
            : Math.min(1.08, Math.pow(cpuRatio, 0.22));
        const ramPenalty = ramGb <= 8 ? 0.58 : ramGb < 16 ? 0.75 : ramGb < base.ramNeed ? Math.max(0.84, 1 - (base.ramNeed - ramGb) * 0.010) : 1.00;
        const vramDemand = +(base.vramNeed).toFixed(1);
        const vramOverflow = Math.max(0, vramDemand - gpuVram);
        const vramPenalty = pw.exact ? (gpu.perf < 0.66 ? 0.90 : 1.00) : (vramOverflow > 0 ? Math.max(0.52, 1 - vramOverflow * 0.052) : 1.00);
        const vendorPenalty = pw.fps !== null ? 1.00 : (gpu.vendor === 'amd' ? base.amdPenalty : base.nvPenalty);
        const rtMult = rt === 'on' ? (gpu.vendor === 'nvidia' ? 0.74 : 0.66) : 1.00;

        const projects = (window.BUILDWATCH_DATA && window.BUILDWATCH_DATA.projects) || [];
        const proj = projects.find(x => x.name.toLowerCase() === bKey);
        const buildOs = (proj && proj.os ? proj.os : 'windows').toLowerCase();

        let estAvg;
        if (pw.fps !== null) {
            estAvg = pw.fps * sub4060Penalty * cpuAdj * ramPenalty * vramPenalty * rtMult;
        } else {
            estAvg = base.avg * Math.pow(gpuRatio, base.gpuW) * sub4060Penalty * cpuAdj * ramPenalty * vramPenalty * vendorPenalty * rtMult;
        }

        // Diminishing returns above 26 FPS for CPU/UMA translation ceiling (~35 FPS max native)
        if (estAvg > 26) {
            const excess = estAvg - 26;
            estAvg = 26 + 9.0 * (1 - Math.exp(-excess / 9.0));
        }

        const lowRatio = base.low / Math.max(1, base.avg);
        const peakRatio = base.peak / Math.max(1, base.avg);
        estAvg = Math.max(1.0, Math.min(35.0, estAvg));
        let estLow = Math.max(0.4, Math.min(estAvg * 0.72, estAvg * lowRatio * Math.pow(cpu.perf < 0.85 ? cpu.perf / 0.85 : cpuRatio, 0.45) * ramPenalty * (gpu.perf < 0.66 ? 0.88 : 1.0)));
        let estPeak = Math.max(estAvg * 1.15, Math.min(44.0, estAvg * peakRatio));

        const est01Low = Math.max(0.3, +(estLow * 0.64).toFixed(1));
        const estMedMs = +(1000 / Math.max(1.0, estAvg * 1.04)).toFixed(1);

        let stability = Math.round(base.baseStab * Math.min(1.10, Math.pow(cpuRatio, 0.45)) * sub4060Penalty * vramPenalty * ramPenalty * (rt === 'on' ? 0.90 : 1.0));
        stability = Math.max(18, Math.min(95, stability));

        let bottleneck = 'Balanced CPU/GPU load';
        if (gpu.perf < 0.66) bottleneck = `Sub-4060 GPU Bottleneck (${gpu.name})`;
        else if (vramOverflow > 1.5) bottleneck = `VRAM Pressure (~${vramDemand} GB demand vs ${gpuVram} GB)`;
        else if (ramGb < base.ramNeed) bottleneck = `System RAM Pressure (${ramGb} GB vs ~${base.ramNeed} GB target)`;
        else if (bKey === 'jaxe' || cpuRatio < 0.88) bottleneck = 'CPU Translation Bound';
        else if (gpuRatio < 0.85) bottleneck = 'GPU Rasterization Bound';

        const stutterRisk = (vramOverflow > 2 || ramGb <= 16) ? 'High' : (vramOverflow > 0 || cpuRatio < 0.85) ? 'Moderate' : 'Low–Moderate';
        const estRamFootprint = Math.min(ramGb, Math.round(base.ramNeed));

        let verdict = 'Unplayable';
        let verdictCls = 'bm-bad';
        if (estAvg >= 28 && estLow >= 15) { verdict = 'Playable'; verdictCls = 'bm-good'; }
        else if (estAvg >= 20) { verdict = 'Almost Playable'; verdictCls = 'bm-med'; }
        else if (estAvg >= 13) { verdict = 'Experimental – Playable with drops'; verdictCls = 'bm-med'; }

        const notes = [];
        if (buildOs === 'linux') notes.push(`Note: ${buildName} is a Linux build (requires Linux with patched Mesa/RADV).`);
        if (pw.exact) notes.push(`Calibrated directly from measured benchmark telemetry for ${gpu.name} (${pw.fps} FPS RT-off median).`);
        else if (pw.fps !== null) notes.push(`Interpolated from measured ${gpu.vendor.toUpperCase()} GPU telemetry (~${pw.fps} FPS baseline).`);
        if (vramOverflow > 0) notes.push(`Projected VRAM demand (~${vramDemand} GB) exceeds your ${gpuVram} GB VRAM.`);
        else notes.push(`Your ${gpuVram} GB VRAM fits the ~${vramDemand} GB footprint.`);
        if (ramGb < base.ramNeed) notes.push(`${ramGb} GB system RAM may experience page-file pressure.`);
        if (rt === 'on') notes.push('Ray Tracing enabled reduces frame rate by ~24–32% vs RT-off.');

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

    function runSpecEstimator(buildName) {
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
            [18, 'Analyzing GPU compute & VRAM headroom...'],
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
                    const res = computeSpecEstimate(buildName);
                    const avgCls = Number(res.avg) >= 24 ? 'bm-good' : Number(res.avg) >= 14 ? 'bm-med' : 'bm-bad';
                    const lowCls = Number(res.low) >= 15 ? 'bm-good' : Number(res.low) >= 8 ? 'bm-med' : 'bm-bad';
                    const stabCls = res.stability >= 75 ? 'bm-good' : res.stability >= 55 ? 'bm-med' : 'bm-bad';
                    const riskCls = res.stutterRisk === 'High' ? 'bm-bad' : res.stutterRisk === 'Moderate' ? 'bm-med' : 'bm-good';
                    const barW = (v) => Math.min(100, Math.max(3, (Number(v) / 30) * 100)).toFixed(1);
                    const barCol = (v) => Number(v) >= 24 ? 'rgba(52,211,153,0.85)' : Number(v) >= 14 ? 'rgba(251,191,36,0.85)' : 'rgba(251,113,133,0.85)';

                    result.innerHTML = `
                        <div class="bm-card-head">
                            <h5 class="bm-card-title">AI Projected Benchmark — ${escapeHtml(buildName)}</h5>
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
                                    <div class="bm-est-brow"><span class="bm-bar-label">Peak</span><div class="bm-est-btrack"><div class="bm-est-bfill" data-target-w="${barW(res.peak)}%" style="width:0%;background:${barCol(res.peak)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.peak}</span></div>
                                    <div class="bm-est-brow"><span class="bm-bar-label">Average</span><div class="bm-est-btrack"><div class="bm-est-bfill" data-target-w="${barW(res.avg)}%" style="width:0%;background:${barCol(res.avg)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.avg}</span></div>
                                    <div class="bm-est-brow"><span class="bm-bar-label">1% Low</span><div class="bm-est-btrack"><div class="bm-est-bfill" data-target-w="${barW(res.low)}%" style="width:0%;background:${barCol(res.low)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.low}</span></div>
                                    <div class="bm-est-brow"><span class="bm-bar-label">0.1% Low</span><div class="bm-est-btrack"><div class="bm-est-bfill" data-target-w="${barW(res.low01)}%" style="width:0%;background:${barCol(res.low01)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.low01}</span></div>
                                </div>
                            </div>
                            <div class="bm-est-box">
                                <div class="bm-card-head"><h5 class="bm-card-title">System Telemetry</h5></div>
                                <div class="bm-tel-grid">
                                    <div class="bm-tel-tile">
                                        <span class="bm-tel-k">Median Frame Time</span>
                                        <span class="bm-tel-v ${res.medMs <= 42 ? 'bm-good' : res.medMs <= 65 ? 'bm-med' : 'bm-bad'}">${res.medMs} ms</span>
                                    </div>
                                    <div class="bm-tel-tile">
                                        <span class="bm-tel-k">Stutter Risk</span>
                                        <span class="bm-tel-badge ${riskCls}">${escapeHtml(res.stutterRisk)}</span>
                                    </div>
                                    <div class="bm-tel-tile">
                                        <div class="bm-tel-top"><span class="bm-tel-k">VRAM</span><span class="bm-tel-v">${res.vramDemand} / ${res.gpuVram} GB</span></div>
                                        <div class="bm-tel-bar"><div class="bm-tel-fill" data-target-w="${Math.min(100, (res.vramDemand / Math.max(1, res.gpuVram)) * 100).toFixed(1)}%" style="width:0%;background:${res.vramDemand > res.gpuVram ? 'rgba(251,113,133,0.9)' : res.vramDemand / res.gpuVram > 0.8 ? 'rgba(251,191,36,0.9)' : 'rgba(52,211,153,0.9)'}"></div></div>
                                    </div>
                                    <div class="bm-tel-tile">
                                        <div class="bm-tel-top"><span class="bm-tel-k">System RAM</span><span class="bm-tel-v">~${res.estRamFootprint} / ${res.ramGb} GB</span></div>
                                        <div class="bm-tel-bar"><div class="bm-tel-fill" data-target-w="${Math.min(100, (res.estRamFootprint / Math.max(1, res.ramGb)) * 100).toFixed(1)}%" style="width:0%;background:${res.estRamFootprint / res.ramGb > 0.85 ? 'rgba(251,191,36,0.9)' : 'linear-gradient(90deg, rgb(147,51,234), rgb(219,39,119))'}"></div></div>
                                    </div>
                                    <div class="bm-tel-tile full">
                                        <span class="bm-tel-k">Primary Bottleneck</span>
                                        <span class="bm-tel-v">${escapeHtml(res.bottleneck)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="bm-est-summary">${escapeHtml(res.summary)}</div>
                        <div class="bm-note"><strong>Disclaimer:</strong> These numbers may be inaccurate because this is just an estimation—real-world FPS can vary with drivers, background apps, and new build updates.</div>
                    `;
                    loading.hidden = true;
                    result.classList.remove('est-result-anim');
                    void result.offsetWidth;
                    result.classList.add('est-result-anim');
                    result.hidden = false;
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            result.querySelectorAll('[data-target-w]').forEach((el) => {
                                el.style.width = el.dataset.targetW;
                            });
                        });
                    });
                    runBtn.disabled = false;
                }, 350);
            }
        }, 950);
    }

    return { EST_GPUS, EST_CPUS, syncGpuDefaultVram, computeSpecEstimate, runSpecEstimator };
})();
