// Shared AI Hardware Benchmark Estimator for BuildWatch VI (PortWatch Lab Calibrated)
window.BUILDWATCH_ESTIMATOR = (() => {
    // RTX cards above RTX 2060 (RTX 2060 Super and newer RTX cards)
    const EST_GPUS = [
        { id: 'rtx2060s',   name: 'NVIDIA RTX 2060 Super',   vendor: 'nvidia', perf: 0.49, defaultVram: 8 },
        { id: 'rtx2070',    name: 'NVIDIA RTX 2070',         vendor: 'nvidia', perf: 0.54, defaultVram: 8 },
        { id: 'rtx2070s',   name: 'NVIDIA RTX 2070 Super',   vendor: 'nvidia', perf: 0.58, defaultVram: 8 },
        { id: 'rtx2080',    name: 'NVIDIA RTX 2080',         vendor: 'nvidia', perf: 0.64, defaultVram: 8 },
        { id: 'rtx2080s',   name: 'NVIDIA RTX 2080 Super',   vendor: 'nvidia', perf: 0.69, defaultVram: 8 },
        { id: 'rtx2080ti',  name: 'NVIDIA RTX 2080 Ti',      vendor: 'nvidia', perf: 0.76, defaultVram: 11 },
        { id: 'rtx3050_6g', name: 'NVIDIA RTX 3050 6GB',     vendor: 'nvidia', perf: 0.36, defaultVram: 6 },
        { id: 'rtx3050',    name: 'NVIDIA RTX 3050 8GB',     vendor: 'nvidia', perf: 0.42, defaultVram: 8 },
        { id: 'rtx3060',    name: 'NVIDIA RTX 3060',         vendor: 'nvidia', perf: 0.56, defaultVram: 12 },
        { id: 'rtx3060ti',  name: 'NVIDIA RTX 3060 Ti',      vendor: 'nvidia', perf: 0.72, defaultVram: 8 },
        { id: 'rtx3070',    name: 'NVIDIA RTX 3070',         vendor: 'nvidia', perf: 0.80, defaultVram: 8 },
        { id: 'rtx3070ti',  name: 'NVIDIA RTX 3070 Ti',      vendor: 'nvidia', perf: 0.86, defaultVram: 8 },
        { id: 'rtx3080',    name: 'NVIDIA RTX 3080',         vendor: 'nvidia', perf: 1.06, defaultVram: 10 },
        { id: 'rtx3080ti',  name: 'NVIDIA RTX 3080 Ti',      vendor: 'nvidia', perf: 1.18, defaultVram: 12 },
        { id: 'rtx3090',    name: 'NVIDIA RTX 3090',         vendor: 'nvidia', perf: 1.22, defaultVram: 24 },
        { id: 'rtx4060',    name: 'NVIDIA RTX 4060',         vendor: 'nvidia', perf: 0.66, defaultVram: 8 },
        { id: 'rtx4060ti',  name: 'NVIDIA RTX 4060 Ti',      vendor: 'nvidia', perf: 0.84, defaultVram: 8 },
        { id: 'rtx4070',    name: 'NVIDIA RTX 4070',         vendor: 'nvidia', perf: 1.04, defaultVram: 12 },
        { id: 'rtx4070s',   name: 'NVIDIA RTX 4070 Super',   vendor: 'nvidia', perf: 1.20, defaultVram: 12 },
        { id: 'rtx4070ti',  name: 'NVIDIA RTX 4070 Ti',      vendor: 'nvidia', perf: 1.30, defaultVram: 12 },
        { id: 'rtx4070tis', name: 'NVIDIA RTX 4070 Ti Super',vendor: 'nvidia', perf: 1.40, defaultVram: 16 },
        { id: 'rtx4080',    name: 'NVIDIA RTX 4080',         vendor: 'nvidia', perf: 1.56, defaultVram: 16 },
        { id: 'rtx4080s',   name: 'NVIDIA RTX 4080 Super',   vendor: 'nvidia', perf: 1.68, defaultVram: 16 },
        { id: 'rtx4090',    name: 'NVIDIA RTX 4090',         vendor: 'nvidia', perf: 2.10, defaultVram: 24 },
        { id: 'rtx5050',    name: 'NVIDIA RTX 5050',         vendor: 'nvidia', perf: 0.62, defaultVram: 8 },
        { id: 'rtx5060',    name: 'NVIDIA RTX 5060',         vendor: 'nvidia', perf: 0.78, defaultVram: 8 },
        { id: 'rtx5060ti',  name: 'NVIDIA RTX 5060 Ti',      vendor: 'nvidia', perf: 1.00, defaultVram: 16 },
        { id: 'rtx5070',    name: 'NVIDIA RTX 5070',         vendor: 'nvidia', perf: 1.24, defaultVram: 12 },
        { id: 'rtx5070ti',  name: 'NVIDIA RTX 5070 Ti',      vendor: 'nvidia', perf: 1.50, defaultVram: 16 },
        { id: 'rtx5080',    name: 'NVIDIA RTX 5080',         vendor: 'nvidia', perf: 1.75, defaultVram: 16 },
        { id: 'rtx5090',    name: 'NVIDIA RTX 5090',         vendor: 'nvidia', perf: 2.75, defaultVram: 32 }
    ];

    const EST_CPUS = [
        // Low-end & Mid-end AMD Ryzen
        { id: '1600af',   name: 'AMD Ryzen 5 1600 AF',       group: 'AMD Ryzen', perf: 0.44 },
        { id: '2600',     name: 'AMD Ryzen 5 2600',          group: 'AMD Ryzen', perf: 0.52 },
        { id: '3300x',    name: 'AMD Ryzen 3 3300X',         group: 'AMD Ryzen', perf: 0.57 },
        { id: '3500x',    name: 'AMD Ryzen 5 3500X',         group: 'AMD Ryzen', perf: 0.56 },
        { id: '3600',     name: 'AMD Ryzen 5 3600',          group: 'AMD Ryzen', perf: 0.64 },
        { id: '3700x',    name: 'AMD Ryzen 7 3700X',         group: 'AMD Ryzen', perf: 0.68 },
        { id: '4500',     name: 'AMD Ryzen 5 4500',          group: 'AMD Ryzen', perf: 0.58 },
        { id: '5500',     name: 'AMD Ryzen 5 5500',          group: 'AMD Ryzen', perf: 0.70 },
        { id: '5600g',    name: 'AMD Ryzen 5 5600G',         group: 'AMD Ryzen', perf: 0.72 },
        { id: '5600x',    name: 'AMD Ryzen 5 5600 / 5600X',  group: 'AMD Ryzen', perf: 0.78 },
        { id: '5700x',    name: 'AMD Ryzen 7 5700X',         group: 'AMD Ryzen', perf: 0.82 },
        { id: '5700x3d',  name: 'AMD Ryzen 7 5700X3D',       group: 'AMD Ryzen', perf: 0.91 },
        { id: '5800x3d',  name: 'AMD Ryzen 7 5800X3D',       group: 'AMD Ryzen', perf: 0.95 },
        { id: '5900x',    name: 'AMD Ryzen 9 5900X',         group: 'AMD Ryzen', perf: 0.86 },
        { id: '7500f',    name: 'AMD Ryzen 5 7500F',         group: 'AMD Ryzen', perf: 0.95 },
        { id: '7600x',    name: 'AMD Ryzen 5 7600 / 7600X',  group: 'AMD Ryzen', perf: 0.96 },
        { id: '7700x',    name: 'AMD Ryzen 7 7700X',         group: 'AMD Ryzen', perf: 1.00 },
        { id: '7800x3d',  name: 'AMD Ryzen 7 7800X3D',       group: 'AMD Ryzen', perf: 1.16 },
        { id: '7950x3d',  name: 'AMD Ryzen 9 7950X3D',       group: 'AMD Ryzen', perf: 1.17 },
        { id: '8400f',    name: 'AMD Ryzen 5 8400F',         group: 'AMD Ryzen', perf: 0.83 },
        { id: '8600g',    name: 'AMD Ryzen 5 8600G',         group: 'AMD Ryzen', perf: 0.88 },
        { id: '9600x',    name: 'AMD Ryzen 5 9600X',         group: 'AMD Ryzen', perf: 1.03 },
        { id: '9700x',    name: 'AMD Ryzen 7 9700X',         group: 'AMD Ryzen', perf: 1.08 },
        { id: '9800x3d',  name: 'AMD Ryzen 7 9800X3D',       group: 'AMD Ryzen', perf: 1.24 },
        { id: '9950x',    name: 'AMD Ryzen 9 9950X',         group: 'AMD Ryzen', perf: 1.14 },
        { id: '9950x3d',  name: 'AMD Ryzen 9 9950X3D',       group: 'AMD Ryzen', perf: 1.25 },
        // Low-end & Mid-end Intel Core
        { id: '9400f',    name: 'Intel Core i5-9400F',       group: 'Intel Core', perf: 0.49 },
        { id: '10100f',   name: 'Intel Core i3-10100F',      group: 'Intel Core', perf: 0.47 },
        { id: '10400f',   name: 'Intel Core i5-10400F',      group: 'Intel Core', perf: 0.58 },
        { id: '10700k',   name: 'Intel Core i7-10700K',      group: 'Intel Core', perf: 0.68 },
        { id: '11400f',   name: 'Intel Core i5-11400F',      group: 'Intel Core', perf: 0.65 },
        { id: '11700k',   name: 'Intel Core i7-11700K',      group: 'Intel Core', perf: 0.72 },
        { id: '12100f',   name: 'Intel Core i3-12100F',      group: 'Intel Core', perf: 0.66 },
        { id: '12400f',   name: 'Intel Core i5-12400F',      group: 'Intel Core', perf: 0.76 },
        { id: '12600k',   name: 'Intel Core i5-12600K',      group: 'Intel Core', perf: 0.84 },
        { id: '12700k',   name: 'Intel Core i7-12700K',      group: 'Intel Core', perf: 0.87 },
        { id: '12900k',   name: 'Intel Core i9-12900K',      group: 'Intel Core', perf: 0.91 },
        { id: '13100f',   name: 'Intel Core i3-13100F',      group: 'Intel Core', perf: 0.70 },
        { id: '13400f',   name: 'Intel Core i5-13400F',      group: 'Intel Core', perf: 0.80 },
        { id: '13500',    name: 'Intel Core i5-13500',       group: 'Intel Core', perf: 0.85 },
        { id: '13600k',   name: 'Intel Core i5-13600K',      group: 'Intel Core', perf: 0.91 },
        { id: '13700k',   name: 'Intel Core i7-13700K',      group: 'Intel Core', perf: 0.96 },
        { id: '13900kf',  name: 'Intel Core i9-13900KF',     group: 'Intel Core', perf: 1.00 },
        { id: '14100f',   name: 'Intel Core i3-14100F',      group: 'Intel Core', perf: 0.72 },
        { id: '14400f',   name: 'Intel Core i5-14400F',      group: 'Intel Core', perf: 0.82 },
        { id: '14600k',   name: 'Intel Core i5-14600K',      group: 'Intel Core', perf: 0.94 },
        { id: '14700k',   name: 'Intel Core i7-14700K',      group: 'Intel Core', perf: 1.02 },
        { id: '14900k',   name: 'Intel Core i9-14900K',      group: 'Intel Core', perf: 1.06 },
        { id: '225f',     name: 'Intel Core Ultra 5 225F',   group: 'Intel Core', perf: 0.86 },
        { id: '245k',     name: 'Intel Core Ultra 5 245K',   group: 'Intel Core', perf: 0.97 },
        { id: '265k',     name: 'Intel Core Ultra 7 265K',   group: 'Intel Core', perf: 1.05 },
        { id: '285k',     name: 'Intel Core Ultra 9 285K',   group: 'Intel Core', perf: 1.12 }
    ];

    // PortWatch Lab RT-off median FPS & lab telemetry calibration tables
    const DARNER_PORTWATCH_FPS = {
        rtx5090: 30.0, rtx4090: 26.5, rtx5080: 25.9, rtx4080s: 24.0, rtx4080: 23.2,
        rtx5070ti: 23.5, rtx4070tis: 22.5, rtx4070ti: 21.2, rtx5070: 20.6, rtx4070s: 19.6,
        rtx4070: 18.0, rtx3090: 19.2, rtx3080ti: 18.5, rtx3080: 17.5, rtx3070ti: 16.0,
        rtx3060ti: 17.0, rtx5060: 16.5, rtx3070: 15.0, rtx3060: 15.0, rtx4060ti: 15.5,
        rtx4060: 14.0, rtx2080ti: 14.8, rtx2080s: 13.4, rtx2080: 12.5, rtx2070s: 11.4,
        rtx2070: 10.6, rtx2060s: 9.6, rtx3050: 8.8, rtx3050_6g: 7.4
    };

    const REVICTORY_PORTWATCH_FPS = {
        rtx5080: 1.2, rtx4090: 1.4, rtx3060ti: 3.0, rtx3060: 2.6, rtx4060: 2.2
    };

    const MANDY_PORTWATCH_FPS = {
        rtx5080: 22.3, rtx5090: 21.7, rtx4090: 20.8, rtx4080s: 19.5, rtx4070tis: 18.5,
        rtx4070s: 17.6, rtx3080: 17.0, rtx5070ti: 16.8, rtx5070: 16.8, rtx5060ti: 15.0,
        rtx4070: 12.5, rtx4060ti: 11.4, rtx3060ti: 10.5, rtx5060: 10.2, rtx4060: 10.0,
        rtx3060: 9.9, rtx2080ti: 11.2, rtx2070s: 8.8, rtx2060s: 7.4, rtx3050: 6.5
    };

    const VESPER_PORTWATCH_FPS = {
        rtx5090: 4.9, rtx3060: 6.0, rtx4060ti: 4.8, rtx4060: 4.2, rtx5070ti: 3.9,
        rtx5080: 1.3, rtx4090: 4.2, rtx3080: 4.5, rtx3070: 4.0, rtx2080ti: 3.8, rtx2060s: 2.6
    };

    const LEILA_PORTWATCH_FPS = {
        rtx4080s: 18.6, rtx4090: 20.4, rtx5090: 22.0, rtx5080: 18.0, rtx4070s: 17.8,
        rtx4070ti: 16.0, rtx4070: 15.2, rtx3080: 14.4, rtx5070: 14.0, rtx4060ti: 13.9,
        rtx5070ti: 13.0, rtx3060ti: 12.0, rtx5060: 11.0, rtx4060: 10.5, rtx3060: 9.5,
        rtx2080ti: 10.8, rtx2070s: 8.4, rtx2060s: 7.0, rtx3050: 6.1
    };

    const PORTWATCH_LAB_META = {
        darner:   { testers: 493, crashHr: 0.50, below20Pct: 69, fidelity: 72, vramGb: 13.0, ramGb: 24 },
        revictory:{ testers: 224, crashHr: 0.37, below20Pct: 62, fidelity: 73, vramGb: 12.0, ramGb: 24 },
        mandy:    { testers: 289, crashHr: 1.49, below20Pct: 59, fidelity: 72, vramGb: 11.0, ramGb: 24 },
        vesper:   { testers: 76,  crashHr: 1.80, below20Pct: 86, fidelity: 70, vramGb: 12.1, ramGb: 23 },
        'victory-xmem': { testers: 169, crashHr: 0.41, below20Pct: 44, fidelity: 69, vramGb: 12.5, ramGb: 15 },
        leila:    { testers: 159, crashHr: 1.15, below20Pct: 74, fidelity: 70, vramGb: 9.0,  ramGb: 23 },
        foxhound: { testers: 140, crashHr: 0.51, below20Pct: 48, fidelity: 62, vramGb: 21.5, ramGb: 38 }
    };

    const escapeHtml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function getBaselineForBuild(buildName) {
        const bKey = String(buildName || '').toLowerCase();
        const exact = {
            darner:   { avg: 17.1, low: 8.4,  peak: 26.2, gpuPerf: 1.00, cpuPerf: 1.00, cpuW: 0.46, gpuW: 0.54, vramNeed: 13.0, ramNeed: 24, nvPenalty: 1.00, baseStab: 80 },
            foxhound: { avg: 15.6, low: 4.7,  peak: 24.0, gpuPerf: 2.10, cpuPerf: 1.00, cpuW: 0.58, gpuW: 0.42, vramNeed: 21.5, ramNeed: 38, nvPenalty: 1.00, baseStab: 77 },
            jaxe:     { avg: 13.2, low: 4.3,  peak: 25.0, gpuPerf: 1.50, cpuPerf: 0.72, cpuW: 0.68, gpuW: 0.32, vramNeed: 12.9, ramNeed: 29, nvPenalty: 1.00, baseStab: 60 },
            'victory-ma': { avg: 14.9, low: 6.2, peak: 24.0, gpuPerf: 1.50, cpuPerf: 0.72, cpuW: 0.65, gpuW: 0.35, vramNeed: 13.1, ramNeed: 34, nvPenalty: 1.00, baseStab: 80 },
            revictory:{ avg: 15.8, low: 6.4,  peak: 24.0, gpuPerf: 1.08, cpuPerf: 0.96, cpuW: 0.45, gpuW: 0.55, vramNeed: 12.0, ramNeed: 24, nvPenalty: 0.25, baseStab: 73 },
            mandy:    { avg: 15.0, low: 5.6,  peak: 23.0, gpuPerf: 1.00, cpuPerf: 0.96, cpuW: 0.45, gpuW: 0.55, vramNeed: 11.0, ramNeed: 24, nvPenalty: 1.00, baseStab: 69 },
            vesper:   { avg: 11.0, low: 4.2,  peak: 19.0, gpuPerf: 0.96, cpuPerf: 0.96, cpuW: 0.45, gpuW: 0.55, vramNeed: 12.1, ramNeed: 23, nvPenalty: 0.30, baseStab: 57 },
            'victory-xmem': { avg: 21.8, low: 10.4, peak: 31.0, gpuPerf: 1.08, cpuPerf: 0.96, cpuW: 0.45, gpuW: 0.55, vramNeed: 12.5, ramNeed: 15, nvPenalty: 0.72, baseStab: 87 },
            leila:    { avg: 14.0, low: 5.4,  peak: 22.0, gpuPerf: 1.24, cpuPerf: 0.96, cpuW: 0.48, gpuW: 0.52, vramNeed: 9.0,  ramNeed: 23, nvPenalty: 1.00, baseStab: 68 }
        };
        if (exact[bKey]) return exact[bKey];

        const projects = (window.BUILDWATCH_DATA && window.BUILDWATCH_DATA.projects) || [];
        const p = projects.find(x => x.name.toLowerCase() === bKey) || projects[0];
        const parsedFps = p && p.metrics ? parseFloat(String(p.metrics.fps).replace(/[^0-9.]/g, '')) : NaN;
        const avg = Number.isFinite(parsedFps) && parsedFps > 0 ? parsedFps : Math.max(5, ((p && p.score) || 60) * 0.22);
        const stab = p && p.metrics ? (parseFloat(String(p.metrics.stability).replace(/[^0-9.]/g, '')) || 65) : 65;

        return {
            avg: +avg.toFixed(1),
            low: +(avg * 0.42).toFixed(1),
            peak: +(avg * 1.48).toFixed(1),
            gpuPerf: 1.00,
            cpuPerf: 0.95,
            cpuW: 0.55,
            gpuW: 0.45,
            vramNeed: 12.5,
            ramNeed: 24,
            nvPenalty: 1.00,
            baseStab: stab
        };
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
        const gpu = EST_GPUS.find(g => g.id === document.getElementById('est-gpu').value) || EST_GPUS.find(g => g.id === 'rtx5060ti') || EST_GPUS[0];
        const gpuVram = Number(document.getElementById('est-vram').value) || gpu.defaultVram;
        const cpu = EST_CPUS.find(c => c.id === document.getElementById('est-cpu').value) || EST_CPUS.find(c => c.id === '13900kf') || EST_CPUS[0];
        const ramGb = Number(document.getElementById('est-ram').value) || 32;
        const profile = document.getElementById('est-profile').value;
        const res = document.getElementById('est-res').value;
        const upscale = document.getElementById('est-upscale').value;

        const bKey = String(buildName || '').toLowerCase();
        const base = getBaselineForBuild(buildName);
        const labMeta = PORTWATCH_LAB_META[bKey] || null;

        const pwFps =
            (bKey === 'darner' && DARNER_PORTWATCH_FPS[gpu.id]) ||
            (bKey === 'revictory' && REVICTORY_PORTWATCH_FPS[gpu.id]) ||
            (bKey === 'mandy' && MANDY_PORTWATCH_FPS[gpu.id]) ||
            (bKey === 'vesper' && VESPER_PORTWATCH_FPS[gpu.id]) ||
            (bKey === 'leila' && LEILA_PORTWATCH_FPS[gpu.id]) ||
            null;

        const gpuRatio = gpu.perf / base.gpuPerf;
        const cpuRatio = cpu.perf / base.cpuPerf;
        const cpuScale = Math.pow(cpuRatio, base.cpuW * 0.85);

        const hwFactor = pwFps
            ? (pwFps / base.avg) * Math.pow(cpuRatio, 0.25)
            : Math.pow(gpuRatio, base.gpuW) * cpuScale;

        const resMult = res === '1080p' ? 1.24 : res === '4k' ? 0.68 : 1.00;
        const upMult = upscale === 'native' ? 0.78 : upscale === 'quality' ? 1.00 : upscale === 'balanced' ? 1.12 : upscale === 'performance' ? 1.22 : 1.30;
        const profileMult = profile === 'series-s' ? 1.22 : 1.00;

        const baseVramNeed = labMeta ? labMeta.vramGb : base.vramNeed;
        const baseRamNeed = labMeta ? labMeta.ramGb : base.ramNeed;

        const vramDemand = +(baseVramNeed * (profile === 'series-s' ? 0.76 : 1.00) * (res === '4k' ? 1.18 : res === '1080p' ? 0.86 : 1.00) * (upscale === 'native' ? 1.08 : 1.00)).toFixed(1);
        const vramOverflow = Math.max(0, vramDemand - gpuVram);
        const vramPenalty = vramOverflow > 0 ? Math.max(0.38, 1 - vramOverflow * 0.062) : 1.00;

        const ramPenalty = ramGb <= 8 ? 0.45 : ramGb < 16 ? 0.64 : ramGb < baseRamNeed ? Math.max(0.75, 1 - (baseRamNeed - ramGb) * 0.013) : 1.00;
        const vendorPenalty = pwFps ? 1.00 : base.nvPenalty;

        let estAvg = base.avg * hwFactor * resMult * upMult * profileMult * vramPenalty * ramPenalty * vendorPenalty;
        let estLow = base.low * Math.pow(cpuRatio, 0.68) * Math.pow(gpuRatio, 0.26) * resMult * upMult * profileMult * Math.pow(vramPenalty, 1.35) * Math.pow(ramPenalty, 1.35) * vendorPenalty;
        let estPeak = base.peak * hwFactor * resMult * upMult * profileMult * Math.sqrt(vramPenalty) * vendorPenalty;

        estAvg = Math.max(1.0, Math.min(85, estAvg));
        estLow = Math.max(0.4, Math.min(estAvg * 0.76, estLow));
        estPeak = Math.max(estAvg * 1.15, Math.min(105, estPeak));
        const est01Low = Math.max(0.2, +(estLow * 0.63).toFixed(1));
        const estMedMs = +(1000 / Math.max(1.0, estAvg * 1.05)).toFixed(1);

        const crashPenalty = labMeta ? Math.min(14, labMeta.crashHr * 4.0) : 0;
        let stability = Math.round((base.baseStab - crashPenalty * 0.35) * Math.min(1.14, 0.88 + cpuRatio * 0.22) * vramPenalty * ramPenalty * (profile === 'series-s' ? 1.04 : 1.0));
        stability = Math.max(18, Math.min(95, stability));

        let bottleneck = 'Balanced CPU/GPU load';
        if (vramOverflow > 1.5) bottleneck = `VRAM Overflow (~${vramOverflow.toFixed(1)} GB over ${gpuVram} GB)`;
        else if (ramGb < baseRamNeed) bottleneck = `System RAM Pressure (${ramGb} GB vs ~${baseRamNeed} GB target)`;
        else if (bKey === 'jaxe' || bKey === 'victory-ma' || cpuRatio < 0.82 || gpuRatio > cpuRatio * 1.35) bottleneck = 'CPU Translation Bound';
        else if (gpuRatio < 0.80) bottleneck = 'GPU Rasterization Bound';

        const stutterRisk = (vramOverflow > 2 || ramGb <= 16 || (labMeta && labMeta.crashHr > 1.2)) ? 'High' : (vramOverflow > 0 || cpuRatio < 0.82) ? 'Moderate' : 'Low–Moderate';
        const estRamFootprint = Math.min(ramGb, Math.max(8, Math.round(baseRamNeed * (profile === 'series-s' ? 0.84 : 1.0))));

        let verdict = 'Unplayable';
        let verdictCls = 'bm-bad';
        if (estAvg >= 30 && estLow >= 18) { verdict = 'Playable'; verdictCls = 'bm-good'; }
        else if (estAvg >= 22) { verdict = 'Almost Playable'; verdictCls = 'bm-med'; }
        else if (estAvg >= 14) { verdict = 'Experimental – Playable with drops'; verdictCls = 'bm-med'; }

        const notes = [];
        if (pwFps) {
            notes.push(`Calibrated with PortWatch Lab RT-off telemetry for ${gpu.name} (${pwFps} FPS median${labMeta ? ` across ${labMeta.testers} testers, ${labMeta.crashHr} crashes/hr` : ''}).`);
        } else if (labMeta) {
            notes.push(`Calibrated with PortWatch Lab data (${labMeta.testers} testers, ${labMeta.crashHr} crashes/hr, ${labMeta.below20Pct}% of sessions below 20 FPS).`);
        }
        if (vramOverflow > 0) notes.push(`Projected VRAM demand (~${vramDemand} GB) exceeds your ${gpuVram} GB VRAM, causing PCIe paging and frame-time spikes.`);
        else notes.push(`Your ${gpuVram} GB VRAM covers the projected ~${vramDemand} GB footprint.`);
        if (ramGb < baseRamNeed) notes.push(`${ramGb} GB system RAM is below the ~${baseRamNeed} GB build target, increasing page-file stutter risk.`);
        if (base.nvPenalty < 0.8) notes.push(`${buildName} is heavily tuned for AMD Radeon architectures; NVIDIA RTX GPUs face lower translation efficiency.`);
        if (estAvg < 22 && profile === 'series-x') notes.push('Tip: Switching to Xbox Series S profile or Balanced/Performance upscaling can improve FPS.');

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
            [18, 'Cross-referencing PortWatch Lab RTX telemetry...'],
            [46, 'Modeling CPU translation & thread overhead...'],
            [74, 'Simulating VRAM headroom, RAM paging & frame times...'],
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
                                    <div class="bm-est-brow"><span class="bm-bar-label">Peak</span><div class="bm-est-btrack"><div class="bm-est-bfill" style="width:${barW(res.peak)}%;background:${barCol(res.peak)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.peak}</span></div>
                                    <div class="bm-est-brow"><span class="bm-bar-label">Average</span><div class="bm-est-btrack"><div class="bm-est-bfill" style="width:${barW(res.avg)}%;background:${barCol(res.avg)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.avg}</span></div>
                                    <div class="bm-est-brow"><span class="bm-bar-label">1% Low</span><div class="bm-est-btrack"><div class="bm-est-bfill" style="width:${barW(res.low)}%;background:${barCol(res.low)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.low}</span></div>
                                    <div class="bm-est-brow"><span class="bm-bar-label">0.1% Low</span><div class="bm-est-btrack"><div class="bm-est-bfill" style="width:${barW(res.low01)}%;background:${barCol(res.low01)}"></div><span class="bm-est-tline"></span></div><span class="bm-bar-val">${res.low01}</span></div>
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
                                        <div class="bm-tel-bar"><div class="bm-tel-fill" style="width:${Math.min(100, (res.vramDemand / Math.max(1, res.gpuVram)) * 100).toFixed(1)}%;background:${res.vramDemand > res.gpuVram ? 'rgba(251,113,133,0.9)' : res.vramDemand / res.gpuVram > 0.8 ? 'rgba(251,191,36,0.9)' : 'rgba(52,211,153,0.9)'}"></div></div>
                                    </div>
                                    <div class="bm-tel-tile">
                                        <div class="bm-tel-top"><span class="bm-tel-k">System RAM</span><span class="bm-tel-v">~${res.estRamFootprint} / ${res.ramGb} GB</span></div>
                                        <div class="bm-tel-bar"><div class="bm-tel-fill" style="width:${Math.min(100, (res.estRamFootprint / Math.max(1, res.ramGb)) * 100).toFixed(1)}%;background:${res.estRamFootprint / res.ramGb > 0.85 ? 'rgba(251,191,36,0.9)' : 'linear-gradient(90deg, rgb(147,51,234), rgb(219,39,119))'}"></div></div>
                                    </div>
                                    <div class="bm-tel-tile full">
                                        <span class="bm-tel-k">Primary Bottleneck</span>
                                        <span class="bm-tel-v">${escapeHtml(res.bottleneck)}</span>
                                    </div>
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

    window.__BW_GPUS = GPUS;
    window.__BW_CPUS = CPUS;

    function getComparisonTelemetry(buildName) {
        const base = getBaselineForBuild(buildName);
        const bKey = String(buildName || '').toLowerCase();
        const lab = PORTWATCH_LAB_META[bKey] || null;
        const avg = +base.avg.toFixed(1);
        const low = +base.low.toFixed(1);
        const peak = +base.peak.toFixed(1);
        const low01 = +(low * 0.63).toFixed(1);
        const medMs = +(1000 / Math.max(1.5, avg * 1.05)).toFixed(1);

        const projects = (window.BUILDWATCH_DATA && window.BUILDWATCH_DATA.projects) || [];
        const p = projects.find(x => x.name.toLowerCase() === bKey);
        const graphicsNum = p && p.metrics ? (parseFloat(String(p.metrics.graphics).replace(/[^0-9.]/g, '')) || (lab ? lab.fidelity : 75)) : (lab ? lab.fidelity : 75);
        const stabilityNum = p && p.metrics ? (parseFloat(String(p.metrics.stability).replace(/[^0-9.]/g, '')) || base.baseStab) : base.baseStab;

        return {
            avg,
            low,
            low01,
            peak,
            medMs,
            graphicsNum,
            stabilityNum,
            vramGb: lab ? lab.vramGb : base.vramNeed,
            ramGb: lab ? lab.ramGb : base.ramNeed
        };
    }

    function findBestBuildsForSpecs(specs, allProjects) {
        const gpus = typeof GPUS !== 'undefined' ? GPUS : [];
        const cpus = typeof CPUS !== 'undefined' ? CPUS : [];
        const gpu = gpus.find(g => g.id === specs.gpuId) || gpus.find(g => g.id === 'rtx5060ti') || gpus[0];
        const gpuVram = Number(specs.vramGb) || (gpu ? gpu.defaultVram : 12);
        const cpu = cpus.find(c => c.id === specs.cpuId) || cpus.find(c => c.id === '13900kf') || cpus[0];
        const ramGb = Number(specs.ramGb) || 32;
        const profile = specs.profile || 'series-x';
        const res = specs.res || '1440p';
        const upscale = specs.upscale || 'quality';

        const list = (allProjects || []).filter(p => p.metrics && String(p.metrics.fps).toUpperCase() !== 'N/A');

        return list.map(p => {
            const bKey = String(p.name || '').toLowerCase();
            const base = getBaselineForBuild(p.name);
            const labMeta = PORTWATCH_LAB_META[bKey] || null;
            const pwFps =
                (bKey === 'darner' && DARNER_PORTWATCH_FPS[gpu.id]) ||
                (bKey === 'revictory' && REVICTORY_PORTWATCH_FPS[gpu.id]) ||
                (bKey === 'mandy' && MANDY_PORTWATCH_FPS[gpu.id]) ||
                (bKey === 'vesper' && VESPER_PORTWATCH_FPS[gpu.id]) ||
                (bKey === 'leila' && LEILA_PORTWATCH_FPS[gpu.id]) ||
                null;

            const gpuPerf = gpu ? gpu.perf : base.gpuPerf;
            const cpuPerf = cpu ? cpu.perf : base.cpuPerf;
            const gpuRatio = gpuPerf / base.gpuPerf;
            const cpuRatio = cpuPerf / base.cpuPerf;
            const hwFactor = pwFps
                ? (pwFps / base.avg) * Math.pow(cpuRatio, 0.25)
                : Math.pow(gpuRatio, base.gpuW) * Math.pow(cpuRatio, base.cpuW * 0.85);

            const resMult = res === '1080p' ? 1.24 : res === '4k' ? 0.68 : 1.00;
            const upMult = upscale === 'native' ? 0.78 : upscale === 'quality' ? 1.00 : upscale === 'balanced' ? 1.12 : upscale === 'performance' ? 1.22 : 1.30;
            const profileMult = profile === 'series-s' ? 1.22 : 1.00;

            const baseVramNeed = labMeta ? labMeta.vramGb : base.vramNeed;
            const baseRamNeed = labMeta ? labMeta.ramGb : base.ramNeed;
            const vramDemand = +(baseVramNeed * (profile === 'series-s' ? 0.76 : 1.00) * (res === '4k' ? 1.18 : res === '1080p' ? 0.86 : 1.00) * (upscale === 'native' ? 1.08 : 1.00)).toFixed(1);
            const vramOverflow = Math.max(0, vramDemand - gpuVram);
            const vramPenalty = vramOverflow > 0 ? Math.max(0.38, 1 - vramOverflow * 0.062) : 1.00;
            const ramPenalty = ramGb <= 8 ? 0.45 : ramGb < 16 ? 0.64 : ramGb < baseRamNeed ? Math.max(0.75, 1 - (baseRamNeed - ramGb) * 0.013) : 1.00;
            const vendorPenalty = pwFps ? 1.00 : base.nvPenalty;

            let estAvg = base.avg * hwFactor * resMult * upMult * profileMult * vramPenalty * ramPenalty * vendorPenalty;
            let estLow = base.low * Math.pow(cpuRatio, 0.68) * Math.pow(gpuRatio, 0.26) * resMult * upMult * profileMult * Math.pow(vramPenalty, 1.35) * Math.pow(ramPenalty, 1.35) * vendorPenalty;
            estAvg = Math.max(1.0, Math.min(85, estAvg));
            estLow = Math.max(0.4, Math.min(estAvg * 0.76, estLow));

            const crashPenalty = labMeta ? Math.min(14, labMeta.crashHr * 4.0) : 0;
            let stability = Math.round((base.baseStab - crashPenalty * 0.35) * Math.min(1.14, 0.88 + cpuRatio * 0.22) * vramPenalty * ramPenalty * (profile === 'series-s' ? 1.04 : 1.0));
            stability = Math.max(18, Math.min(95, stability));

            let verdict = 'Unplayable';
            if (estAvg >= 30 && estLow >= 18) verdict = 'Playable';
            else if (estAvg >= 22) verdict = 'Almost Playable';
            else if (estAvg >= 14) verdict = 'Experimental – Playable with drops';

            const fpsScore = Math.min(55, (estAvg / 30) * 42 + (estLow / 20) * 13);
            const stabScore = (stability / 100) * 25;
            const memScore = (vramOverflow === 0 ? 12 : Math.max(0, 12 - vramOverflow * 3)) + (ramGb >= baseRamNeed ? 8 : 3);
            const matchScore = Math.min(99, Math.max(12, Math.round(fpsScore + stabScore + memScore)));

            const reasons = [];
            reasons.push(`~${estAvg.toFixed(1)} avg FPS (${estLow.toFixed(1)} 1% low) on ${gpu ? gpu.name : 'GPU'}`);
            if (vramOverflow === 0) reasons.push(`fits inside ${gpuVram} GB VRAM`);
            else reasons.push(`VRAM pressure (~${vramDemand} GB vs ${gpuVram} GB)`);
            reasons.push(`${stability}% stability`);

            return {
                project: p,
                matchScore,
                reason: reasons.join(' · '),
                estimate: {
                    avg: estAvg.toFixed(1),
                    low: estLow.toFixed(1),
                    stability,
                    verdict
                }
            };
        }).sort((a, b) => b.matchScore - a.matchScore || Number(b.estimate.avg) - Number(a.estimate.avg));
    }

    return { GPUS, CPUS, syncGpuDefaultVram, computeSpecEstimate, runSpecEstimator, getComparisonTelemetry, findBestBuildsForSpecs };
})();
