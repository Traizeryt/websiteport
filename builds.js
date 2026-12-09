window.BUILDWATCH_DATA = {
  "updated": "2026-12-09T18:51:29Z",
  "lowEndRanking": [
    {
      "url": "https://github.com/lmaoroflexe/victory-lowmem",
      "score": 74
    },
    {
      "url": "https://github.com/OBERON-gg/miranda",
      "score": 70
    },
    {
      "url": "https://github.com/fauxn9/Project-Echidna",
      "score": 66
    },
    {
      "url": "https://github.com/ImTaneax/VIctory-RTX3050-4gb",
      "score": 54
    }
  ],
  "projects": [
    {
      "name": "vodka",
      "author": "skuza-oss",
      "avatar": "https://avatars.githubusercontent.com/u/84399880?v=4&size=88",
      "score": 94,
      "status": "Playable",
      "vendor": [
        "nvidia",
        "amd"
      ],
      "os": "windows",
      "verified": true,
      "url": "https://github.com/skuza-oss/vodka",
      "videoUrl": "https://youtu.be/et5Z5kT2C2w",
      "updated": "2026-12-09T18:51:29Z",
      "desc": "#1 overall at 94%: high-performance Windows D3D12 Xbox Series compatibility layer by skuza — almost running 30 FPS stable, the best build yet with very minimal shader bugs.",
      "details": "vodka (by skuza-oss) is a high-performance Windows D3D12 Xbox Series compatibility layer and desktop launcher, and the #1 verified NVIDIA/Windows build at 94% overall (93% stability, 87% graphics). It is the best build yet with very minimal shader bugs (107 usable shader replacements, 64 with structure views, 0 refused) and is almost running 30 FPS stable during gameplay. Tested at 2560 × 1440 output (1280 × 720 internal render via NVIDIA DLSS Performance + AMD RCAS 0.2 sharpening, Frame Gen Off, RT On). Excluding 60 FPS menu/idle screens, 261 active gameplay windows (38,338 frames across ~22m 45s) averaged 28.8 FPS (30.0 Median, 30.5 Max, 20.4 Min excluding a single pipeline load stall) with a 33.3 ms median frame time (35.9 ms p95, 40.0 ms p99). Shaders are perfect, though after ~10 minutes of gameplay the road/street turns a bit darker/blacker or shows some noise.",
      "metrics": {
        "story": "N/A",
        "stability": "93%",
        "graphics": "87%",
        "fps": "29"
      },
      "pros": [
        "Best build yet with very minimal shader bugs — shaders are perfect (107 usable shader replacements, 64 with structure views, 0 refused).",
        "Almost running 30 FPS stable in gameplay: 28.8 Avg FPS and 30.0 Median FPS with a 33.3 ms median frame time across 38,338 frames.",
        "99.3% of gameplay frames stay under 50 ms (35.9 ms p95, 40.0 ms p99) with Streamline/Reflex and DLSS Performance (1280 × 720 → 2560 × 1440) + AMD RCAS.",
        "25,753 shaders prepared cleanly with Streamline and ray-tracing structure hooks active."
      ],
      "cons": [
        "After ~10 minutes of gameplay, the road/street turns a bit darker/blacker or develops some visual noise.",
        "Occasional frame-time spikes during heavy pipeline creation or area streaming (longest 9,561.7 ms)."
      ],
      "images": [
        {
          "src": "https://i.postimg.cc/PqBvzHwM/larp-Screenshot-2026-12-09-20-50-10-41.png",
          "caption": "vodka — 2560 × 1440 DLSS Performance (RT On, Frame Gen Off) · clean shaders"
        },
        {
          "src": "https://i.postimg.cc/MHYcSjrR/larp-Screenshot-2026-12-09-20-50-27-10.png",
          "caption": "vodka — almost 30 FPS stable gameplay · 33.3 ms median frame time"
        },
        {
          "src": "https://i.postimg.cc/J0QyLBdQ/larp-Screenshot-2026-12-09-20-50-30-27.png",
          "caption": "vodka — minimal shader bugs & crisp world rendering"
        },
        {
          "src": "https://i.postimg.cc/7hNCkTQM/larp-Screenshot-2026-12-09-20-50-37-59.png",
          "caption": "vodka — open-world lighting & reflections"
        },
        {
          "src": "https://i.postimg.cc/RhT3BnbL/larp-Screenshot-2026-12-09-20-50-43-81.png",
          "caption": "vodka — 107 usable shader replacements (0 refused)"
        },
        {
          "src": "https://i.postimg.cc/MKWMYdnk/larp-Screenshot-2026-12-09-20-51-07-46.png",
          "caption": "vodka — extended session capture (road/street noise/darkening check)"
        },
        {
          "src": "https://i.postimg.cc/fTB3qm9g/larp-Screenshot-2026-12-09-20-51-09-87.png",
          "caption": "vodka — 28.8 Avg FPS across 261 gameplay windows (38,338 frames)"
        }
      ],
      "benchmark": {
        "title": "vodka – GTA VI Full Benchmark Report",
        "verdict": "#1 Overall · D3D12 Layer · skuza-oss",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX (Streamline / DLSS)",
          "cpu": "Desktop x86_64",
          "ram": "Windows",
          "resolution": "2560 × 1440 output",
          "upscaling": "NVIDIA DLSS Performance (720p → 1440p · RCAS 0.2)",
          "frameGen": "Off",
          "rayTracing": "On"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 28.8
            },
            {
              "label": "Median",
              "value": 30.0
            },
            {
              "label": "Max FPS",
              "value": 30.5
            },
            {
              "label": "Min FPS",
              "value": 20.4
            }
          ],
          "footerLeft": "261 gameplay windows (38,338 frames) · excl. 60 FPS menu",
          "footerRight": "~22m 45s · DLSS Performance · RT On"
        },
        "frameTime": {
          "totalFrames": 38338,
          "subtitle": "261 active gameplay windows (60 FPS menu excluded) · 38,338 frames",
          "medianMs": 33.3,
          "p90Ms": 34.8,
          "p95Ms": 35.9,
          "p99Ms": 40.0,
          "over50Ms": 275,
          "over100Ms": 33,
          "longestMs": 9561.7
        },
        "note": "vodka by skuza-oss is the best build yet with very minimal shader bugs and is almost running 30 FPS stable (28.8 Avg FPS, 30.0 Median FPS, 33.3 ms median frame time across 261 gameplay windows / 38,338 frames at 2560 × 1440 DLSS Performance, RT On, Frame Gen Off; 60 FPS menu screens excluded). Shaders are perfect, but after ~10 min of gameplay the road/street turns a bit darker/blacker or there is some sort of noise in it."
      }
    },
    {
      "name": "larpcity",
      "author": "gamingwithhomie",
      "avatar": "https://github.com/gamingwithhomie.png?size=88",
      "score": 93,
      "status": "Playable",
      "vendor": [
        "nvidia",
        "amd"
      ],
      "os": "windows",
      "verified": true,
      "url": "https://github.com/gamingwithhomie/larp",
      "videoUrl": "https://youtu.be/UGSko2bcTEs",
      "updated": "2026-12-07T18:53:00Z",
      "desc": "#2 overall at 93% (CNF fork): v1.2.6 fixed a lot of shader issues and bugs, and improved performance, though there is some stuttering.",
      "details": "larpcity (v1.2.6 by gamingwithhomie) is a CNF fork and the #2 verified NVIDIA/Windows build at 93% overall (85% stability, 90% graphics). The 1.2.6 update fixed a lot of shader issues and bugs and noticeably improved KB+M support (1:1 Raw Input mouse camera, keyboard vehicle driving, and map mouse controls). Tested on an NVIDIA RTX 5060 Ti 16GB, AMD Ryzen 5 7600X, and 32GB RAM at 2560 × 1440 output (1280 × 720 render via NVIDIA DLSS Preset M, Frame Gen Off, RT On). Excluding 60 FPS menu/map screens, 94 active gameplay windows (13,499 frames over ~8m 06s) averaged 28.0 FPS (26.9 Median, 53.6 Max, 11.9 Min) with a 34.8 ms median frame time (43.6 ms p95, 62.9 ms p99) and VRAM climbing cleanly from 7.37 GB to 9.43 GB.",
      "metrics": {
        "story": "N/A",
        "stability": "85%",
        "graphics": "90%",
        "fps": "28"
      },
      "pros": [
        "v1.2.6 fixed a lot of shader issues and bugs (86 usable shader replacements, 0 refused, 0 frames dropped without a host pipeline).",
        "KB+M support is now better (direct 1:1 mouse camera, Raw Input, keyboard driving, and full map mouse navigation).",
        "Hits 28.0 Avg FPS (26.9 Median, 53.6 Max) with 34.8 ms median frame time across 13,499 gameplay frames.",
        "Low VRAM footprint (7.37 → 9.43 GB of 14.9 GB budget) at 2560 × 1440 DLSS with RT On."
      ],
      "cons": [
        "Occasional presentation spikes (longest 2,425.2 ms) during heavy pipeline compilation."
      ],
      "images": [
        {
          "src": "https://i.postimg.cc/26Htxxrf/cnf-Screenshot-2026-12-07-20-41-51-90.png",
          "caption": "1.2.6 — 2560 × 1440 DLSS (RT On, Frame Gen Off) · shader & bug fixes"
        },
        {
          "src": "https://i.postimg.cc/mZ5qzVmB/cnf-Screenshot-2026-12-07-20-41-58-77.png",
          "caption": "1.2.6 — cleaner lighting & fixed shader rendering"
        },
        {
          "src": "https://i.postimg.cc/NGzV9bdg/cnf-Screenshot-2026-12-07-20-42-20-64.png",
          "caption": "1.2.6 — improved KB+M camera & driving controls"
        },
        {
          "src": "https://i.postimg.cc/kMpZ6wTC/cnf-Screenshot-2026-12-07-20-42-29-21.png",
          "caption": "1.2.6 — 28.0 Avg FPS gameplay run (RTX 5060 Ti 16GB)"
        },
        {
          "src": "https://i.postimg.cc/fWrFt58Z/cnf-Screenshot-2026-12-07-20-42-44-62.png",
          "caption": "1.2.6 — crisp reflections & world detail"
        },
        {
          "src": "https://i.postimg.cc/SNYPW8PP/cnf-Screenshot-2026-12-07-20-43-02-73.png",
          "caption": "1.2.6 — Vice City street view · 34.8 ms median frame time"
        },
        {
          "src": "https://i.postimg.cc/J4HFbJFf/cnf-Screenshot-2026-12-07-20-44-01-35.png",
          "caption": "1.2.6 — fixed shader issues in open-world driving"
        },
        {
          "src": "https://i.postimg.cc/nc9Wv758/cnf-Screenshot-2026-12-07-20-44-14-82.png",
          "caption": "1.2.6 — 7.4 → 9.4 GB VRAM usage across 8m session"
        },
        {
          "src": "https://i.postimg.cc/9FwkGTSj/cnf-Screenshot-2026-12-07-20-44-28-24.png",
          "caption": "1.2.6 — ray-traced lighting & shadows"
        },
        {
          "src": "https://i.postimg.cc/13pYdSsz/cnf-Screenshot-2026-12-07-20-44-31-62.png",
          "caption": "1.2.6 — open-world driving capture"
        },
        {
          "src": "https://i.postimg.cc/YC1yP7Mv/cnf-Screenshot-2026-12-07-20-44-38-17.png",
          "caption": "1.2.6 — visual parity & stability test"
        },
        {
          "src": "https://i.postimg.cc/dV8SfFwC/cnf-Screenshot-2026-12-07-20-44-45-73.png",
          "caption": "1.2.6 — cleaner shaders & fewer bugs"
        },
        {
          "src": "https://i.postimg.cc/YC1yP7Mm/cnf-Screenshot-2026-12-07-20-45-00-79.png",
          "caption": "1.2.6 — city intersection · RT On"
        },
        {
          "src": "https://i.postimg.cc/cJ05yzL2/cnf-Screenshot-2026-12-07-20-45-32-18.png",
          "caption": "1.2.6 — highway & skyline rendering"
        },
        {
          "src": "https://i.postimg.cc/TPfHMs3N/cnf-Screenshot-2026-12-07-20-46-14-20.png",
          "caption": "1.2.6 — late-session gameplay · 9.4 GB VRAM"
        },
        {
          "src": "https://i.postimg.cc/MG53WYck/cnf-Screenshot-2026-12-07-20-46-19-73.png",
          "caption": "1.2.6 — smooth 26.9 Median FPS pacing"
        },
        {
          "src": "https://i.postimg.cc/pdCc2Bmg/cnf-Screenshot-2026-12-07-20-46-27-92.png",
          "caption": "1.2.6 — DLSS Preset M at 2560 × 1440"
        },
        {
          "src": "https://i.postimg.cc/PqyVtMLt/cnf-Screenshot-2026-12-07-20-46-49-20.png",
          "caption": "1.2.6 — end of 8m 06s benchmark run"
        },
        {
          "src": "https://i.postimg.cc/yNtMByrS/cnf-Screenshot-2026-12-06-22-22-08-81.png",
          "caption": "Update 1.2.3 — major graphical fixes & improved performance"
        },
        {
          "src": "https://i.postimg.cc/SRpHYNhw/cnf-Screenshot-2026-12-06-22-22-16-79.png",
          "caption": "Update 1.2.3 — cleaner lighting & world rendering"
        },
        {
          "src": "https://i.postimg.cc/Gt16ThCW/cnf-Screenshot-2026-12-06-22-22-28-13.png",
          "caption": "Update 1.2.3 — open-world driving performance capture"
        },
        {
          "src": "https://i.postimg.cc/76zpLJFw/cnf-Screenshot-2026-12-06-22-23-01-95.png",
          "caption": "Update 1.1.12 — extended-session gameplay capture"
        },
        {
          "src": "https://i.postimg.cc/Qt7RMK2s/cnf-Screenshot-2026-12-06-22-23-10-81.png",
          "caption": "Update 1.2.3 — late-session shader corruption after extended play"
        },
        {
          "src": "https://i.postimg.cc/brj4SNPy/cnf-Screenshot-2026-12-06-22-23-53-26.png",
          "caption": "Update 1.1.12 — extended-session gameplay capture"
        },
        {
          "src": "https://i.postimg.cc/jjJzDjmJ/cnf-build-Screenshot-2026-12-06-18-45-45-53.png",
          "caption": "Update 1.1.12 — extended-session gameplay capture"
        },
        {
          "src": "https://i.postimg.cc/PxWYMRdF/cnf-build-Screenshot-2026-12-06-18-45-50-36.png",
          "caption": "Open world lighting & reflections — clean shader rendering"
        },
        {
          "src": "https://i.postimg.cc/KzPB5Hm6/cnf-build-Screenshot-2026-12-06-18-45-58-06.png",
          "caption": "Ray-traced shadows & world detail at 1440p"
        },
        {
          "src": "https://i.postimg.cc/JnNZQ2RS/cnf-build-Screenshot-2026-12-06-18-46-39-23.png",
          "caption": "Update 1.1.12 — extended-session gameplay capture"
        },
        {
          "src": "https://i.postimg.cc/ZRt6pShm/cnf-build-Screenshot-2026-12-06-18-51-27-08.png",
          "caption": "Active gameplay — RTX 5060 Ti 16GB + Ryzen 5 7600X"
        },
        {
          "src": "https://i.postimg.cc/Y96Yxspk/cnf-build-Screenshot-2026-12-06-18-51-31-15.png",
          "caption": "Scene detail & lighting parity with CNF"
        },
        {
          "src": "https://i.postimg.cc/XJfdgzV7/cnf-build-Screenshot-2026-12-06-18-51-37-35.png",
          "caption": "Environment shading & reflections — RT ON"
        },
        {
          "src": "https://i.postimg.cc/4d6V1SJx/cnf-build-Screenshot-2026-12-06-18-51-42-21.png",
          "caption": "End-of-run capture — 2560 × 1440 native output"
        }
      ],
      "benchmark": {
        "title": "larpcity 1.2.6 – GTA VI Full Benchmark Report",
        "verdict": "#2 Overall · CNF Fork · 1.2.6",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5060 Ti 16GB",
          "cpu": "AMD Ryzen 5 7600X",
          "ram": "32 GB",
          "resolution": "2560 × 1440 output",
          "upscaling": "NVIDIA DLSS (Preset M · Quality 0)",
          "frameGen": "Off",
          "rayTracing": "On"
        },
        "performance": {
          "targetFps": 60,
          "bars": [
            {
              "label": "Average",
              "value": 28.0
            },
            {
              "label": "Median",
              "value": 26.9
            },
            {
              "label": "Max FPS",
              "value": 53.6
            },
            {
              "label": "Min FPS",
              "value": 11.9
            }
          ],
          "footerLeft": "94 gameplay windows (13,499 frames) · excl. 60 FPS menu",
          "footerRight": "~8m 06s · DLSS Preset M · RT On"
        },
        "frameTime": {
          "totalFrames": 13499,
          "subtitle": "94 active gameplay windows (60 FPS menu excluded) · 13,499 frames",
          "medianMs": 34.8,
          "p90Ms": 40.5,
          "p95Ms": 43.6,
          "p99Ms": 62.9,
          "over50Ms": 640,
          "over100Ms": 38,
          "longestMs": 2425.2
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM over the ~8m 06s gameplay session (14.9 GB budget).",
          "minY": 6,
          "maxY": 16,
          "budgetGb": 14.9,
          "points": [
            {
              "label": "Start",
              "gb": 7.37
            },
            {
              "label": "1.5 min",
              "gb": 7.89
            },
            {
              "label": "3 min",
              "gb": 8.03
            },
            {
              "label": "4.5 min",
              "gb": 8.26
            },
            {
              "label": "6 min",
              "gb": 9.16
            },
            {
              "label": "End",
              "gb": 9.43
            }
          ]
        },
        "note": "larpcity v1.2.6 fixed a lot of shader issues and bugs and improved KB+M support. 28.0 Avg FPS (26.9 Median) across 94 gameplay windows (13,499 frames) on RTX 5060 Ti 16GB, Ryzen 5 7600X, 2560 × 1440 DLSS Preset M, RT On, Frame Gen Off. All 60 FPS menu/map windows were excluded."
      },
      "videoUrls": [
        {
          "label": "Video Option 1 (v1.2.6)",
          "url": "https://youtu.be/UGSko2bcTEs"
        },
        {
          "label": "Video Option 2 (New)",
          "url": "https://youtu.be/MUR8xd9KTC4"
        }
      ]
    },
    {
      "name": "CNF",
      "author": "CNF",
      "avatar": "https://github.com/traizer2.png?size=88",
      "score": 92,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://fluxer.gg/4DO7J7CJ",
      "repoPopup": true,
      "updated": "2026-12-07T17:39:00Z",
      "desc": "#3 Visual Parity build: very, very, very stable at 19 FPS in 4K output with barely a single dropped frame, best graphics and anti-aliasing, and incredible ray tracing.",
      "details": "Top-ranked #3 Visual Parity build, combining 16 GB of dedicated VRAM headroom with crisp 4K (3840 × 2160) NVIDIA DLSS Quality output (2560 × 1440 max render resolution), best-in-class anti-aliasing, and ray tracing, tested with DLSS Frame Generation turned off. Tested on an NVIDIA RTX 5060 Ti 16 GB, AMD Ryzen 5 7600X, and 32 GB of RAM with a 60 FPS cap. Across 75 logged gameplay samples (6,340 frames over roughly 9 minutes), it held a very steady 19 Avg FPS (16.1 Median FPS, 63.8 ms average frame time, 34.6 FPS peak, 9.1 FPS low) with barely a single dropped frame. \"this shit doesnt need to be benchmarked, try it out yourself.\"",
      "metrics": {
        "story": "N/A",
        "stability": "90%",
        "graphics": "92%",
        "fps": "19"
      },
      "pros": [
        "Very, very, very stable at 19 Avg FPS in 4K (3840 × 2160) output with DLSS Frame Generation off and barely a single dropped frame across 6,340 logged frames.",
        "Best graphics and anti-aliasing of any build (92% Graphics score), with incredible ray tracing and 4K NVIDIA DLSS Quality output.",
        "90% stability score — Visual Parity pick with 16 GB VRAM headroom, Ryzen 5 7600X, and 32 GB RAM.",
        "Clean native/DLSS Quality 4K presentation without frame generation artifacts."
      ],
      "cons": [
        "Join the Fluxer Discord server for the download link."
      ],
      "benchmark": {
        "title": "CNF – GTA VI Visual Parity Benchmark",
        "verdict": "#2 Visual Parity – Top Pick",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5060 Ti 16GB",
          "cpu": "AMD Ryzen 5 7600X",
          "ram": "32 GB",
          "resolution": "3840 × 2160 (4K) output · 2560 × 1440 render",
          "upscaling": "NVIDIA DLSS Quality",
          "frameGen": "Off",
          "rayTracing": "On"
        },
        "performance": {
          "targetFps": 60,
          "bars": [
            {
              "label": "Average",
              "value": 19
            },
            {
              "label": "Median",
              "value": 16.1
            },
            {
              "label": "Highest Sample",
              "value": 34.6
            },
            {
              "label": "Lowest Sample",
              "value": 9.1
            }
          ],
          "footerLeft": "6,340 logged frames · 75 samples",
          "footerRight": "~9 minutes · 60 FPS cap"
        },
        "frameTime": {
          "totalFrames": 6340,
          "subtitle": "6,340 logged frames · 75 samples (~9 min)",
          "medianMs": 63.8,
          "p90Ms": 76,
          "p95Ms": 82,
          "p99Ms": 108,
          "over50Ms": 1150,
          "over100Ms": 32,
          "longestMs": 182.8
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM over the ~9-minute session (16 GB total).",
          "minY": 8,
          "maxY": 16,
          "budgetGb": 16,
          "points": [
            {
              "label": "Start",
              "gb": 10.4
            },
            {
              "label": "2 min",
              "gb": 11.8
            },
            {
              "label": "4 min",
              "gb": 12.6
            },
            {
              "label": "6 min",
              "gb": 13.2
            },
            {
              "label": "8 min",
              "gb": 13.5
            },
            {
              "label": "9 min",
              "gb": 13.7
            }
          ]
        },
        "note": "this shit doesnt need to be benchmarked, try it out yourself. — Test system: NVIDIA RTX 5060 Ti 16GB, AMD Ryzen 5 7600X, 32GB RAM, 4K (3840×2160) output via DLSS Quality (2560×1440 render), DLSS Frame Generation Off. 19 Avg FPS across 75 logged gameplay samples (6,340 frames)."
      },
      "images": [
        {
          "src": "https://i.postimg.cc/2ybTTRwk/cnf-build-Screenshot-2026-12-05-11-41-28-10.png",
          "caption": "Visual Parity showcase — dusk lighting, reflections & anti-aliasing"
        },
        {
          "src": "https://i.postimg.cc/rsBjPnnJ/cnf-build-Screenshot-2026-12-05-11-42-55-30.png",
          "caption": "Open world driving at dusk — 4K DLSS Quality"
        },
        {
          "src": "https://i.postimg.cc/2ysGKccF/cnf-build-Screenshot-2026-12-05-11-43-13-80.png",
          "caption": "Highway dusk — crisp signage, powerlines & sky gradients"
        },
        {
          "src": "https://i.postimg.cc/906bn88Y/cnf-build-Screenshot-2026-12-05-11-43-28-68.png",
          "caption": "Intersection at sunset — traffic & ray-traced lighting"
        },
        {
          "src": "https://i.postimg.cc/6qkcmjjV/cnf-build-Screenshot-2026-12-05-11-44-37-18.png",
          "caption": "Open world driving — 17 fps (58.7 ms) with telemetry overlay"
        },
        {
          "src": "https://i.postimg.cc/qBNdWNDc/cnf-build-Screenshot-2026-12-05-11-44-52-90.png",
          "caption": "Suburban road at dusk — 15 fps (65.9 ms) with telemetry overlay"
        },
        {
          "src": "https://i.postimg.cc/44YTjY2z/cnf-build-Screenshot-2026-12-05-11-45-33-52.png",
          "caption": "Commercial strip at dusk — 17 fps (57.8 ms) with telemetry overlay"
        },
        {
          "src": "https://i.postimg.cc/gcxP1xts/cnf-build-Screenshot-2026-12-05-11-46-07-52.png",
          "caption": "Night street & headlight shadows — 16 fps (61.1 ms)"
        },
        {
          "src": "https://i.postimg.cc/y6Dz2Dpy/cnf-build-Screenshot-2026-12-05-11-46-19-01.png",
          "caption": "Neighborhood at night — 16 fps (64.4 ms)"
        },
        {
          "src": "https://i.postimg.cc/9Xsj2cv3/cnf-build-Screenshot-2026-12-05-11-46-49-83.png",
          "caption": "Close-up interior/doorway shadows & lighting — 23 fps (43.1 ms)"
        },
        {
          "src": "https://i.postimg.cc/t4jQ12qJ/cnf-build-Screenshot-2026-12-05-11-47-25-52.png",
          "caption": "Gameplay capture — 4K DLSS Quality & ray tracing"
        },
        {
          "src": "https://i.postimg.cc/Mpmk1VHY/cnf-build-Screenshot-2026-12-05-11-47-46-11.png",
          "caption": "Gameplay capture — crisp anti-aliasing & lighting"
        },
        {
          "src": "https://i.postimg.cc/CxgTZmhH/cnf-build-Screenshot-2026-12-05-11-48-07-65.png",
          "caption": "Gameplay capture — Visual Parity test run"
        },
        {
          "src": "https://i.postimg.cc/zfzs7vRX/cnf-build-Screenshot-2026-12-05-11-48-20-75.png",
          "caption": "Gameplay capture — end of 9-minute session"
        }
      ]
    },
    {
      "name": "larp-dilih",
      "author": "RicerBoy",
      "avatar": "https://github.com/RicerBoy.png?size=88",
      "score": 91,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/RicerBoy/DropItLikeItsHot/releases",
      "updated": "2026-12-08T23:04:39Z",
      "desc": "larp-dilih v1.2.4 hits 26.64 Avg FPS (47.5 Max) at 1440p with High RT & BVH, DLSS Balanced, and No Frame Gen, with a tight 516.6 ms worst spike.",
      "details": "larp-dilih (v1.2.4 by RicerBoy, launcher 1.2.4.2) is a CNF + DILIH fork with ported 1:1 KB+M support and native input fixes. Tested on an NVIDIA RTX 5060 Ti 16GB (driver 617.14) and 6-core/12-thread CPU at 2560 × 1440 output with DLSS Balanced (Preset M, 1488 × 832 max render), Frame Gen Off, and High ray tracing/BVH (bvh_quality high, rt_directional_shadows high, shadow_soft_shadows high). Across 155 active gameplay windows (21,461 frames over ~13m 25s, excluding 60 FPS menu scenes), it averaged 26.64 FPS (24.8 Median, 47.5 Max, 16.8 Min) with a 39.8 ms median frame time (46.2 ms p95, 51.3 ms p99) and a 516.6 ms worst spike.",
      "metrics": {
        "story": "N/A",
        "stability": "91%",
        "graphics": "91%",
        "fps": "26.6"
      },
      "pros": [
        "26.64 Avg FPS (24.8 Median, 47.5 Max) at 2560 × 1440 with High RT/BVH, DLSS Balanced (Preset M), and Frame Gen Off.",
        "Tight 516.6 ms worst-case frame-time spike and 39.8 ms median pacing across 21,461 active gameplay frames (~13m 25s).",
        "85 usable shader replacements active (0 refused) with 5,369 cached pipelines loaded and 1:1 native mouse look."
      ],
      "cons": [
        "Skipped shadow shader replacement 191ecaed66eea3b1 on driver 617.14; 86 new pipelines compiled mid-session (longest 6,767.1 ms).",
        "4 late-session windows dropped frames without a host pipeline; commit memory reached 49,480 MB (10,383 MB VRAM of 15,282 MB budget)."
      ],
      "images": [
        {
          "src": "https://i.postimg.cc/XYRKdZCX/cnf-Screenshot-2026-12-09-01-07-04-56.png",
          "caption": "larp-dilih 1.2.4 — 2560 × 1440 DLSS Balanced (Preset M) · High RT · No FG"
        },
        {
          "src": "https://i.postimg.cc/d1v8NznF/cnf-Screenshot-2026-12-09-01-07-22-84.png",
          "caption": "larp-dilih 1.2.4 — 26.64 Avg FPS gameplay run (RTX 5060 Ti 16GB)"
        },
        {
          "src": "https://i.postimg.cc/FRZ0MDC6/cnf-Screenshot-2026-12-09-01-07-28-02.png",
          "caption": "larp-dilih 1.2.4 — Vice City street lighting & High RT reflections"
        },
        {
          "src": "https://i.postimg.cc/0Qf7TcXF/cnf-Screenshot-2026-12-09-01-08-12-16.png",
          "caption": "larp-dilih 1.2.4 — 39.8 ms median frame time pacing"
        },
        {
          "src": "https://i.postimg.cc/SsqW1wVp/cnf-Screenshot-2026-12-09-01-09-19-13.png",
          "caption": "larp-dilih 1.2.4 — open-world driving capture (up to 47.5 FPS)"
        },
        {
          "src": "https://i.postimg.cc/3Nx2YmPg/cnf-Screenshot-2026-12-09-01-09-50-81.png",
          "caption": "larp-dilih 1.2.4 — 1440p output · 1488 × 832 max DLSS render"
        },
        {
          "src": "https://i.postimg.cc/C5rk1dgv/cnf-Screenshot-2026-12-09-01-10-09-08.png",
          "caption": "larp-dilih 1.2.4 — High BVH & soft shadow quality"
        },
        {
          "src": "https://i.postimg.cc/j23P5Cb1/cnf-Screenshot-2026-12-09-01-10-16-59.png",
          "caption": "larp-dilih 1.2.4 — 85 usable shader replacements active"
        },
        {
          "src": "https://i.postimg.cc/3wSG3LTc/cnf-Screenshot-2026-12-07-22-46-29-16.png",
          "caption": "larp-dilih 1.2.3 — 3840 × 2160 (4K) DLSS Preset M · RT On · No FG"
        },
        {
          "src": "https://i.postimg.cc/1tbNqf4p/cnf-Screenshot-2026-12-07-22-46-31-88.png",
          "caption": "larp-dilih 1.2.3 — 19.93 Avg FPS gameplay run (RTX 5060 Ti 16GB)"
        },
        {
          "src": "https://i.postimg.cc/mkM1NBFQ/cnf-Screenshot-2026-12-07-22-46-41-80.png",
          "caption": "larp-dilih 1.2.3 — Vice City street lighting & reflections"
        },
        {
          "src": "https://i.postimg.cc/d1gTyLD4/cnf-Screenshot-2026-12-07-22-46-55-75.png",
          "caption": "larp-dilih 1.2.3 — 51.0 ms median frame time pacing"
        },
        {
          "src": "https://i.postimg.cc/xCBbzcqH/cnf-Screenshot-2026-12-07-22-47-50-71.png",
          "caption": "larp-dilih 1.2.3 — open-world driving capture"
        },
        {
          "src": "https://i.postimg.cc/pVnjtY1S/cnf-Screenshot-2026-12-07-22-48-02-45.png",
          "caption": "larp-dilih 1.2.3 — 4K output · 1920 × 1088 max DLSS render"
        },
        {
          "src": "https://i.postimg.cc/BbDPc4K0/cnf-Screenshot-2026-12-07-22-49-25-13.png",
          "caption": "larp-dilih 1.2.3 — ray-traced reflections & world detail"
        },
        {
          "src": "https://i.postimg.cc/qBCKdXZY/cnf-Screenshot-2026-12-07-22-49-46-87.png",
          "caption": "larp-dilih 1.2.3 — consistent 19.7 Median FPS"
        },
        {
          "src": "https://i.postimg.cc/59FzMqkg/cnf-Screenshot-2026-12-07-22-50-29-23.png",
          "caption": "larp-dilih 1.2.3 — city intersection · RT On"
        },
        {
          "src": "https://i.postimg.cc/hPL7X4nG/cnf-Screenshot-2026-12-07-22-51-05-12.png",
          "caption": "larp-dilih 1.2.3 — 85 usable shader replacements active"
        },
        {
          "src": "https://i.postimg.cc/KYzKpnMx/cnf-Screenshot-2026-12-07-22-51-35-05.png",
          "caption": "larp-dilih 1.2.3 — lowered BVH & soft shadow overrides"
        },
        {
          "src": "https://i.postimg.cc/CK1ZrjqB/cnf-Screenshot-2026-12-07-22-51-54-43.png",
          "caption": "larp-dilih 1.2.3 — coastal & highway rendering"
        },
        {
          "src": "https://i.postimg.cc/0NQ6Xpwj/cnf-Screenshot-2026-12-07-22-51-59-38.png",
          "caption": "larp-dilih 1.2.3 — tight 654.8 ms max spike"
        },
        {
          "src": "https://i.postimg.cc/QMtBYpTS/cnf-Screenshot-2026-12-07-22-52-18-82.png",
          "caption": "larp-dilih 1.2.3 — DLSS Preset M at 4K output"
        },
        {
          "src": "https://i.postimg.cc/1Xxfz2Yf/cnf-Screenshot-2026-12-07-22-52-36-74.png",
          "caption": "larp-dilih 1.2.3 — late-session gameplay capture"
        },
        {
          "src": "https://i.postimg.cc/1Xxfz2Yg/cnf-Screenshot-2026-12-07-22-53-02-81.png",
          "caption": "larp-dilih 1.2.3 — end-of-session 4K gameplay"
        }
      ],
      "benchmark": {
        "title": "larp-dilih (v1.2.4) – GTA VI Full Benchmark Report",
        "verdict": "91% Overall · 1440p · High RT · No FG",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5060 Ti 16GB",
          "cpu": "6-Core / 12-Thread CPU",
          "ram": "32 GB",
          "resolution": "2560 × 1440 output · 1488 × 832 max DLSS",
          "upscaling": "NVIDIA DLSS Balanced (Preset M)",
          "frameGen": "Off",
          "rayTracing": "High (BVH High, Soft Shadows High)"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 26.6
            },
            {
              "label": "Median",
              "value": 24.8
            },
            {
              "label": "Max FPS",
              "value": 47.5
            },
            {
              "label": "Min FPS",
              "value": 16.8
            }
          ],
          "footerLeft": "155 active gameplay windows (21,461 frames)",
          "footerRight": "~13m 25s · 1440p DLSS Balanced · High RT"
        },
        "frameTime": {
          "totalFrames": 21461,
          "subtitle": "155 active gameplay windows · 21,461 frames (menu excluded)",
          "medianMs": 39.8,
          "p95Ms": 46.2,
          "p99Ms": 51.3,
          "over50Ms": 1256,
          "over100Ms": 13,
          "longestMs": 516.6
        },
        "note": "larp-dilih v1.2.4 (launcher 1.2.4.2) tested on RTX 5060 Ti 16GB at 2560 × 1440 with DLSS Balanced (Preset M), High RT/BVH, and Frame Gen Off. Excluding 20 constant-60 FPS menu/loading windows, 155 active gameplay windows (21,461 frames, ~13m 25s) averaged 26.64 FPS (24.8 Median, 47.5 Max) with a 516.6 ms max spike and 10,383 MB peak VRAM usage."
      },
      "videoUrl": "https://youtu.be/LJm1GvDZAqw"
    },
    {
      "name": "OceanDrive",
      "author": "SpaYco",
      "avatar": "https://i.postimg.cc/PxSpqg40/Control-V(2).png",
      "score": 91,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://oceanport.site/SpaYco/OceanDrive",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "#3 overall at 91%: really stable 27.3 Avg FPS (even in Vice City) with solid graphics, though black shaders flicker frequently.",
      "details": "OceanDrive (v0.9.14.0 by SpaYco) is a verified NVIDIA/Windows build ranked #3 at 91% overall (92% stability, 85% graphics). Graphics are solid—not quite at CNF's level, but clean—and FPS is really stable even when heading into Vice City. However, black shaders flicker frequently during gameplay. Tested on an NVIDIA RTX 5060 Ti 16GB, AMD Ryzen 5 7600X, and 32GB RAM at 2560 × 1440 output (1488 × 832 render via NVIDIA DLSS Balanced Preset M, Frame Gen Off, RT On). Across 98 active gameplay windows (13,990 frames over ~8m 49s in ocean-drive-20261207-184237.log, excluding menu/map screens), it averaged 27.3 FPS (26.4 Median, 48.5 Max, 20.1 Min) with a 37.3 ms median frame time (43.3 ms p95, 52.0 ms p99).",
      "metrics": {
        "story": "N/A",
        "stability": "92%",
        "graphics": "85%",
        "fps": "27.3"
      },
      "pros": [
        "Really stable FPS at 27.3 Avg FPS (26.4 Median, 20.1 Min) with tight 37.3 ms median / 43.3 ms p95 frame times across 13,990 gameplay frames.",
        "Minimal FPS drop even when entering dense Vice City areas.",
        "Solid graphics (85% Graphics score) at 2560 × 1440 output with NVIDIA DLSS Balanced (Preset M) and RT On.",
        "92% stability score — ranks above GIMZZY (3.0 update) with zero frames dropped without a host pipeline after spawn."
      ],
      "cons": [
        "Black shaders flicker frequently during gameplay.",
        "Visuals are solid, though not on CNF's level."
      ],
      "images": [
        {
          "src": "https://i.postimg.cc/T20RbjnN/The-Culling-Screenshot-2026-12-07-19-03-25-14.png",
          "caption": "OceanDrive 0.9.14 — 2560 × 1440 DLSS Balanced (RT On)"
        },
        {
          "src": "https://i.postimg.cc/3w2hx2K8/The-Culling-Screenshot-2026-12-07-19-03-28-72.png",
          "caption": "Solid visuals & lighting — stable frame pacing"
        },
        {
          "src": "https://i.postimg.cc/q72rv2kg/The-Culling-Screenshot-2026-12-07-19-03-35-19.png",
          "caption": "Open-world capture — steady FPS"
        },
        {
          "src": "https://i.postimg.cc/nLqxhqHh/The-Culling-Screenshot-2026-12-07-19-03-42-36.png",
          "caption": "Vice City area — FPS holds steady with minimal drop"
        },
        {
          "src": "https://i.postimg.cc/vZJMy0dT/The-Culling-Screenshot-2026-12-07-19-03-44-72.png",
          "caption": "Vice City street view — 27.3 Avg FPS session"
        },
        {
          "src": "https://i.postimg.cc/Bbnfpy2L/The-Culling-Screenshot-2026-12-07-19-03-58-41.png",
          "caption": "Frequent black shader flickering observed"
        },
        {
          "src": "https://i.postimg.cc/prLMC7KY/The-Culling-Screenshot-2026-12-07-19-04-45-07.png",
          "caption": "Driving through Vice City — stable frametimes"
        },
        {
          "src": "https://i.postimg.cc/XqY6Lh9w/The-Culling-Screenshot-2026-12-07-19-05-08-36.png",
          "caption": "Shader flicker artifacting during movement"
        },
        {
          "src": "https://i.postimg.cc/GtmnKNvz/The-Culling-Screenshot-2026-12-07-19-06-15-90.png",
          "caption": "Mid-session gameplay — 2560 × 1440 output"
        },
        {
          "src": "https://i.postimg.cc/Y2dH0rw6/The-Culling-Screenshot-2026-12-07-19-06-22-86.png",
          "caption": "Dense city geometry — minimal FPS drop"
        },
        {
          "src": "https://i.postimg.cc/L4xp59MJ/The-Culling-Screenshot-2026-12-07-19-06-36-37.png",
          "caption": "Lighting & reflections — solid graphics quality"
        },
        {
          "src": "https://i.postimg.cc/G3XCtL1G/The-Culling-Screenshot-2026-12-07-19-06-48-70.png",
          "caption": "Black shader flicker capture"
        },
        {
          "src": "https://i.postimg.cc/G3XCtL1z/The-Culling-Screenshot-2026-12-07-19-07-28-82.png",
          "caption": "Late-session driving — 37.3 ms median frame time"
        },
        {
          "src": "https://i.postimg.cc/hPhq7kDW/The-Culling-Screenshot-2026-12-07-19-07-56-20.png",
          "caption": "Vice City skyline — steady performance"
        },
        {
          "src": "https://i.postimg.cc/ZK0hyGbR/The-Culling-Screenshot-2026-12-07-19-08-10-72.png",
          "caption": "Gameplay capture — RTX 5060 Ti 16GB + Ryzen 5 7600X"
        },
        {
          "src": "https://i.postimg.cc/YqVBNd02/The-Culling-Screenshot-2026-12-07-19-08-17-28.png",
          "caption": "End-of-run capture — OceanDrive 0.9.14"
        }
      ],
      "benchmark": {
        "title": "OceanDrive 0.9.14 – GTA VI Gameplay Benchmark (ocean-drive.log)",
        "verdict": "#3 Overall (91%) · Very Stable FPS (Black Shader Flicker)",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5060 Ti 16GB",
          "cpu": "AMD Ryzen 5 7600X",
          "ram": "32 GB",
          "resolution": "2560 × 1440 output · 1488 × 832 render",
          "upscaling": "NVIDIA DLSS Balanced (Preset M · HDR)",
          "frameGen": "Off",
          "rayTracing": "On"
        },
        "performance": {
          "targetFps": 60,
          "bars": [
            {
              "label": "Average",
              "value": 27.3
            },
            {
              "label": "Median",
              "value": 26.4
            },
            {
              "label": "Max FPS",
              "value": 48.5
            },
            {
              "label": "Min FPS",
              "value": 20.1
            }
          ],
          "footerLeft": "98 gameplay windows (13,990 frames) · excl. menu/map",
          "footerRight": "~8m 49s · DLSS Balanced · RT On"
        },
        "frameTime": {
          "totalFrames": 13990,
          "subtitle": "98 active gameplay windows (~8m 49s, menu/map excluded)",
          "medianMs": 37.3,
          "p90Ms": 41.5,
          "p95Ms": 43.3,
          "p99Ms": 52.0,
          "over50Ms": 420,
          "over100Ms": 14,
          "longestMs": 1064.9
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM over the ~8m 49s gameplay session (15.9 GB total).",
          "minY": 8,
          "maxY": 16,
          "budgetGb": 15.9,
          "points": [
            {
              "label": "Start",
              "gb": 9.8
            },
            {
              "label": "2 min",
              "gb": 10.9
            },
            {
              "label": "4 min",
              "gb": 11.6
            },
            {
              "label": "6 min",
              "gb": 12.1
            },
            {
              "label": "8 min",
              "gb": 12.4
            },
            {
              "label": "End",
              "gb": 12.5
            }
          ]
        },
        "note": "Solid graphics (not CNF level), really stable FPS (27.3 Avg / 26.4 Median) with minimal drop in Vice City, but black shaders flicker frequently. Parsed from ocean-drive-20261207-184237.log on RTX 5060 Ti 16GB, Ryzen 5 7600X, 2560 × 1440 DLSS Balanced, RT On, Frame Gen Off."
      }
    },
    {
      "name": "GIMZZY (3.0 update)",
      "author": "GIMZZY",
      "avatar": "https://i.postimg.cc/mkM1NBFJ/67779875.webp",
      "score": 90,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://discord.gg/CCP2ej65yg",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "ITS ALMOST HERE — #4 build at 90% overall: 3.0 improved visuals a lot, looking way sharper with better RT at the cost of performance (21 Avg FPS).",
      "details": "ITS ALMOST HERE. GIMZZY (3.0 update) is a fork of CNF at 90% overall (80% stability, 92% graphics) tested with RT On and Frame Generation Off (No FG) on an NVIDIA RTX 5060 Ti 16GB, AMD Ryzen 5 7600X, and 32GB RAM at 2560 × 1440. The 3.0 update improved visuals a lot—the game looks way sharper and better and RT looks noticeably better, at the cost of performance (averaging ~21 FPS). Shaders often flicker.",
      "metrics": {
        "story": "N/A",
        "stability": "80%",
        "graphics": "92%",
        "fps": "21"
      },
      "pros": [
        "The 3.0 update improved visuals a lot — game looks way sharper and better overall (92% Graphics score).",
        "Ray tracing (RT On) looks noticeably better than before at 2560 × 1440.",
        "80% stability score with clean VRAM scaling (7.7 → 12.0 GB within 16 GB budget).",
        "Fork of CNF running Direct3D 12 with NVIDIA DLSS (Preset M)."
      ],
      "cons": [
        "Lower FPS (21 Avg FPS) — visual and RT improvements in 3.0 come at the cost of performance.",
        "Shaders often flicker."
      ],
      "images": [
        {
          "src": "https://i.postimg.cc/g2cKMd5y/cnf-Screenshot-2026-12-06-02-21-16-54.png",
          "caption": "02:21:16 — 35 FPS (28.7 ms) · GPU 91% · RAM 8.3 GB · VRAM 7.7 / 14.9 GB"
        },
        {
          "src": "https://i.postimg.cc/tgYNjk9R/cnf-Screenshot-2026-12-06-02-21-38-96.png",
          "caption": "02:21:38 — 24 FPS (42.0 ms) · 1% low 7 FPS · GPU 99% · RAM 8.8 GB · VRAM 8.2 / 14.9 GB"
        },
        {
          "src": "https://i.postimg.cc/ZqCxSH4w/cnf-Screenshot-2026-12-06-02-26-04-87.png",
          "caption": "02:26:04 — 22 FPS (45.7 ms) · 1% low 12 FPS · GPU 96% · RAM 9.4 GB · VRAM 11.8 / 14.2 GB"
        },
        {
          "src": "https://i.postimg.cc/rpKNkjqT/cnf-Screenshot-2026-12-06-19-18-31-34.png",
          "caption": "19:18:31 (GIMZZY 3.0 update) — 22 FPS (46.0 ms) · 1% low 14 FPS · GPU 93% · RAM 9.4 GB · VRAM 10.0 / 14.9 GB"
        },
        {
          "src": "https://i.postimg.cc/yNkyHj7V/cnf-Screenshot-2026-12-06-19-19-30-25.png",
          "caption": "19:19:30 (GIMZZY 3.0 update) — 22 FPS (46.1 ms) · 1% low 14 FPS · GPU 98% · RAM 9.7 GB · VRAM 11.0 / 14.2 GB"
        },
        {
          "src": "https://i.postimg.cc/3wVCJGwF/cnf-Screenshot-2026-12-06-19-19-46-47.png",
          "caption": "19:19:46 (GIMZZY 3.0 update) — 25 FPS (39.8 ms) · 1% low 15 FPS · GPU 100% · RAM 9.5 GB · VRAM 11.3 / 14.2 GB"
        },
        {
          "src": "https://i.postimg.cc/vBn71m1v/cnf-Screenshot-2026-12-06-19-20-12-40.png",
          "caption": "19:20:12 (GIMZZY 3.0 update) — 26 FPS (38.0 ms) · 1% low 16 FPS · GPU 100% · RAM 8.8 GB · VRAM 11.9 / 14.2 GB"
        },
        {
          "src": "https://i.postimg.cc/XJ5KZvZQ/cnf-Screenshot-2026-12-06-19-20-16-48.png",
          "caption": "19:20:16 (GIMZZY 3.0 update) — 24 FPS (41.1 ms) · 1% low 16 FPS · GPU 99% · RAM 9.1 GB · VRAM 12.0 / 14.2 GB"
        },
        {
          "src": "https://i.postimg.cc/SK8D1ydV/cnf-build-Screenshot-2026-12-05-20-58-20-01.png",
          "caption": "GIMZZY RT ON benchmark — scene 1"
        },
        {
          "src": "https://i.postimg.cc/DZT5ttYg/cnf-build-Screenshot-2026-12-05-20-58-39-22.png",
          "caption": "GIMZZY RT ON benchmark — scene 2"
        },
        {
          "src": "https://i.postimg.cc/XJbxTTDc/cnf-build-Screenshot-2026-12-05-20-58-49-91.png",
          "caption": "GIMZZY RT ON benchmark — scene 3"
        },
        {
          "src": "https://i.postimg.cc/d1YnzzSC/cnf-build-Screenshot-2026-12-05-20-58-53-77.png",
          "caption": "GIMZZY RT ON benchmark — scene 4"
        },
        {
          "src": "https://i.postimg.cc/RFBGjjb7/cnf-build-Screenshot-2026-12-05-20-59-26-18.png",
          "caption": "GIMZZY RT ON benchmark — scene 5"
        },
        {
          "src": "https://i.postimg.cc/MHZ5G1SC/cnf-build-Screenshot-2026-12-05-20-59-43-01.png",
          "caption": "GIMZZY RT ON benchmark — scene 6"
        },
        {
          "src": "https://i.postimg.cc/QC6bKVNH/cnf-build-Screenshot-2026-12-05-21-00-02-88.png",
          "caption": "GIMZZY RT ON benchmark — scene 7"
        },
        {
          "src": "https://i.postimg.cc/gjcs03pL/cnf-build-Screenshot-2026-12-05-21-00-09-99.png",
          "caption": "GIMZZY RT ON benchmark — scene 8"
        },
        {
          "src": "https://i.postimg.cc/Y0X3Lj23/cnf-build-Screenshot-2026-12-05-21-00-12-05.png",
          "caption": "GIMZZY RT ON benchmark — scene 9"
        },
        {
          "src": "https://i.postimg.cc/sDNmVBNd/cnf-build-Screenshot-2026-12-05-21-00-17-85.png",
          "caption": "GIMZZY RT ON benchmark — scene 10"
        },
        {
          "src": "https://i.postimg.cc/SNvdyXvm/cnf-build-Screenshot-2026-12-05-21-00-45-52.png",
          "caption": "GIMZZY RT ON benchmark — scene 11"
        },
        {
          "src": "https://i.postimg.cc/gkTsYwB5/cnf-build-Screenshot-2026-12-05-21-00-51-84.png",
          "caption": "GIMZZY RT ON benchmark — scene 12"
        },
        {
          "src": "https://i.postimg.cc/Gh5KcB5n/cnf-build-Screenshot-2026-12-05-21-00-58-44.png",
          "caption": "GIMZZY RT ON benchmark — scene 13"
        },
        {
          "src": "https://i.postimg.cc/XvMgCRWR/cnf-build-Screenshot-2026-12-05-21-01-09-54.png",
          "caption": "GIMZZY RT ON benchmark — scene 14"
        },
        {
          "src": "https://i.postimg.cc/1tscWDf8/cnf-build-Screenshot-2026-12-05-21-01-37-42.png",
          "caption": "GIMZZY RT ON benchmark — scene 15"
        },
        {
          "src": "https://i.postimg.cc/pTRY0Kp9/cnf-build-Screenshot-2026-12-05-21-01-43-61.png",
          "caption": "GIMZZY RT ON benchmark — scene 16"
        },
        {
          "src": "https://i.postimg.cc/V6mB7Xd9/cnf-build-Screenshot-2026-12-05-21-01-48-63.png",
          "caption": "GIMZZY RT ON benchmark — scene 17"
        },
        {
          "src": "https://i.postimg.cc/Kzf7C4MQ/cnf-build-Screenshot-2026-12-05-21-01-53-38.png",
          "caption": "GIMZZY RT ON benchmark — scene 18"
        }
      ],
      "benchmark": {
        "title": "GIMZZY (3.0 update) – Screenshot Telemetry Benchmark (RT On · No FG)",
        "verdict": "ITS ALMOST HERE · 3.0 update · 90% Overall",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5060 Ti 16GB (91–100% load)",
          "cpu": "AMD Ryzen 5 7600X",
          "ram": "32 GB (8.3–9.7 GB used)",
          "resolution": "2560 × 1440 output",
          "upscaling": "NVIDIA DLSS (Preset M)",
          "frameGen": "Off (No FG)",
          "rayTracing": "On"
        },
        "performance": {
          "targetFps": 60,
          "bars": [
            {
              "label": "Average",
              "value": 21.0
            },
            {
              "label": "Median",
              "value": 20.0
            },
            {
              "label": "Peak",
              "value": 28.0
            },
            {
              "label": "Low",
              "value": 17.0
            }
          ],
          "footerLeft": "8 timestamped captures · 3.0 sharper visuals & RT",
          "footerRight": "2560 × 1440 · RT On · No FG"
        },
        "frameTime": {
          "totalFrames": 8,
          "subtitle": "8 timestamped gameplay captures (02:21–02:26 & 19:18–19:20)",
          "medianMs": 41.6,
          "p90Ms": 46.1,
          "p95Ms": 78.0,
          "p99Ms": 101.0,
          "over50Ms": 4,
          "over100Ms": 2,
          "longestMs": 212.0
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM across screenshot timestamps (7.7 → 12.0 GB of 14.9 GB budget).",
          "minY": 6,
          "maxY": 16,
          "budgetGb": 14.9,
          "points": [
            {
              "label": "02:21:16",
              "gb": 7.7
            },
            {
              "label": "02:21:38",
              "gb": 8.2
            },
            {
              "label": "02:26:04",
              "gb": 11.8
            },
            {
              "label": "19:18:31",
              "gb": 10.0
            },
            {
              "label": "19:19:30",
              "gb": 11.0
            },
            {
              "label": "19:19:46",
              "gb": 11.3
            },
            {
              "label": "19:20:12",
              "gb": 11.9
            },
            {
              "label": "19:20:16",
              "gb": 12.0
            }
          ]
        },
        "note": "ITS ALMOST HERE — GIMZZY (3.0 update) improved visuals a lot: the game looks way sharper and better and RT looks better, at the cost of performance (21 Avg FPS on RTX 5060 Ti 16GB, Ryzen 5 7600X, 2560 × 1440, RT On, No FG)."
      },
      "gimzzyPopup": true
    },
    {
      "name": "VIctory-xmem",
      "author": "lobomfz",
      "avatar": "https://github.com/lobomfz.png?size=88",
      "score": 84,
      "status": "Playable",
      "vendor": "amd",
      "os": "linux",
      "verified": true,
      "url": "https://github.com/lobomfz/VIctory-xmem",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "VIctory for Linux on AMD cards, with a patched RADV driver that maps game memory straight to the GPU like the console does. Not tested by us yet.",
      "details": "Linux build of VIctory (Wine, vkd3d-proton and a patched Mesa/RADV) built on the community AMD and NVIDIA forks. The patched driver shares the game's memory with the GPU directly instead of copying it every frame. The developer reports about 44 fps at 1080p on the Series X profile with ray tracing off, on an RX 9070 XT with a Ryzen 9 5950X and 32 GB of RAM (Arch Linux, Wine 11.22). The fps shown is our estimate scaled down for lower-end AMD PCs.",
      "metrics": {
        "story": "N/A",
        "stability": "87%",
        "graphics": "85%",
        "fps": "22"
      },
      "pros": [
        "About 23 fps expected on lower-end AMD PCs (developer reports about 44 fps at 1080p on an RX 9070 XT). Estimate from the developer's own numbers.",
        "Runs on Linux: one setup script builds Mesa, vkd3d-proton, Wine parts and VIctory.",
        "Settings for Series S profile, render size, full screen, ray tracing and FSR 4 to 4K."
      ],
      "cons": [
        "Not tested by us yet: the score is an estimate from the developer's own numbers.",
        "Linux and AMD only, tested by the developer on a single PC.",
        "First start prepares every pipeline: several minutes and about 6 GiB of cache."
      ],
      "benchmark": {
        "title": "VIctory-xmem – GTA VI 10-Minute Benchmark",
        "verdict": "Experimental – Playable (AMD)",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "AMD Radeon RX 7800 XT",
          "resolution": "2560 × 1440 output",
          "upscaling": "FSR Quality",
          "frameGen": "Disabled",
          "rayTracing": "Off"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 21.8
            },
            {
              "label": "1% Low",
              "value": 10.4
            },
            {
              "label": "0.1% Low",
              "value": 6.8
            },
            {
              "label": "Min Equiv",
              "value": 3.5
            }
          ],
          "footerLeft": "13,080 total frames · Max 31 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 13080,
          "subtitle": "13,080 frames · 600s",
          "medianMs": 44.2,
          "p90Ms": 72.4,
          "p95Ms": 88.6,
          "p99Ms": 124.5,
          "over50Ms": 4186,
          "over100Ms": 392,
          "longestMs": 318.4
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM over the 10-minute run (16 GB total).",
          "minY": 8,
          "maxY": 16,
          "budgetGb": 16,
          "points": [
            {
              "label": "Start",
              "gb": 9.8
            },
            {
              "label": "2 min",
              "gb": 11.2
            },
            {
              "label": "4 min",
              "gb": 11.85
            },
            {
              "label": "6 min",
              "gb": 12.25
            },
            {
              "label": "8 min",
              "gb": 12.42
            },
            {
              "label": "10 min",
              "gb": 12.5
            }
          ]
        },
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, AMD RX 7800 XT (16 GB), Series X profile, FSR Quality. Anchored to BuildWatch Lab VIctory-xmem telemetry (169 testers, 20.8 FPS overall RT-off median, 12.5 GB VRAM, 15 GB RAM)."
      }
    },
    {
      "name": "Darner",
      "author": "tyr0nsur",
      "avatar": "https://github.com/tyr0nsur.png?size=88",
      "score": 83,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://git.gtahub.st/TrustNo1/Darner",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "NVIDIA build with very good visual parity, fewer frame drops, no crashes, and keyboard and mouse support.",
      "details": "Tested on the Xbox Series X profile. Visual parity is very good. Frame drops are now much less frequent and there are no crashes. The new settings UI opens with F1, and keyboard and mouse are supported with their icons.",
      "metrics": {
        "story": "N/A",
        "stability": "80%",
        "graphics": "85%",
        "fps": "17"
      },
      "pros": [
        "Successfully executes active gameplay (~7 min stable run).",
        "Peak performance reaches 26.2 FPS (close to 30 FPS target).",
        "DLSS Quality upscaling operational at 2560 × 1440.",
        "No crashes recorded across 7,164 frames.",
        "Almost half of all frames (46.5%) stay under 50 ms.",
        "Full GPU and memory telemetry available.",
        "Very good visual parity on Xbox Series X profile."
      ],
      "cons": [
        "Average FPS sits below 30 FPS (17.1 avg / 18.1 median).",
        "Occasional frame-time spikes during heavy scenes.",
        "High VRAM and system RAM usage (778 MB min free RAM).",
        "Minor shader compilation and Streamline integration issues."
      ],
      "benchmark": {
        "title": "DARNER – GTA VI Benchmark",
        "verdict": "Experimental – almost Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5060 Ti",
          "resolution": "2560 × 1440 output",
          "upscaling": "DLSS Quality",
          "frameGen": "Disabled",
          "rayTracing": "Off"
        },
        "performance": {
          "avgFps": 17.1,
          "medianFps": 18.1,
          "maxFps": 26.2,
          "minFps": 0.4,
          "targetFps": 30,
          "activeReadings": 76,
          "duration": "Approximately 7 minutes"
        },
        "frameTime": {
          "totalFrames": 7164,
          "windows": 365,
          "medianMs": 53.3,
          "over50Ms": 3833,
          "over100Ms": 129,
          "longestMs": 8380.5
        },
        "memory": {
          "peakVramMb": 13004,
          "budgetVramMb": 14816,
          "finalVramMb": 12880,
          "minFreeRamMb": 778,
          "note": "Memory guard delayed shader compilation."
        },
        "note": "Results are calculated from the latest Darner gameplay log. Prologue and open-world results cannot be separated because the log contains no explicit section markers. Conventional frame-level 1% lows were unavailable.",
        "vramGrowth": {
          "subtitle": "Reported GPU memory across the ~7-minute run (GB).",
          "minY": 8,
          "maxY": 16,
          "budgetGb": 14.82,
          "points": [
            {
              "label": "Start",
              "gb": 9.8
            },
            {
              "label": "2 min",
              "gb": 11.4
            },
            {
              "label": "4 min",
              "gb": 12.5
            },
            {
              "label": "Peak",
              "gb": 13
            },
            {
              "label": "Final",
              "gb": 12.88
            }
          ]
        }
      }
    },
    {
      "name": "ReVIctory",
      "author": "ReTerryDavis",
      "avatar": "https://github.com/ReTerryDavis.png?size=88",
      "score": 82,
      "status": "Playable",
      "vendor": "amd",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/ReTerryDavis/ReVIctory",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "VIctory fork that runs fast with a clean picture on AMD cards. No crashes in testing.",
      "details": "Ran the BuildWatch test at about 37 fps (40 in the prologue, 35.5 in the open world) on an RX 9070 XT with a Ryzen 7 9800X3D, with the game's own upscaling and no frame generation. The 25 fps card metric is the lower-end AMD estimate, not the measured RX 9070 XT result.",
      "metrics": {
        "story": "N/A",
        "stability": "73%",
        "graphics": "86%",
        "fps": "16"
      },
      "pros": [
        "About 25 fps expected on lower-end AMD PCs (37 fps measured on an RX 9070 XT), with no drops, freezes or crashes in testing.",
        "Clean picture at full size in both saves: correct faces and clothing in cutscenes; the prologue plays through into the prison corridors.",
        "Fits in video memory, with only about 2% of draws skipped."
      ],
      "cons": [
        "Not tested on NVIDIA cards yet.",
        "Story progress not reported by the developer yet."
      ],
      "images": [
        {
          "src": "images/builds/revictory/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-02.jpg",
          "caption": "Prologue, 0:10 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-03.jpg",
          "caption": "Prologue, 0:21 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-04.jpg",
          "caption": "Prologue, 0:31 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-05.jpg",
          "caption": "Prologue, 0:40 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-06.jpg",
          "caption": "Prologue, 0:50 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-07.jpg",
          "caption": "Prologue, 1:01 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-08.jpg",
          "caption": "Prologue, 1:10 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-09.jpg",
          "caption": "Prologue, 1:20 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-10.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-11.jpg",
          "caption": "Prologue, 1:40 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-12.jpg",
          "caption": "Prologue, 1:51 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-13.jpg",
          "caption": "Prologue, 2:00 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-14.jpg",
          "caption": "Prologue, 2:11 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-15.jpg",
          "caption": "Prologue, 2:20 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-16.jpg",
          "caption": "Prologue, 2:31 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-17.jpg",
          "caption": "Prologue, 2:40 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-18.jpg",
          "caption": "Prologue, 2:51 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-19.jpg",
          "caption": "Prologue, 3:00 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-20.jpg",
          "caption": "Prologue, 3:10 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-21.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-22.jpg",
          "caption": "Prologue, 3:31 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-23.jpg",
          "caption": "Prologue, 3:40 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-24.jpg",
          "caption": "Prologue, 3:51 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-25.jpg",
          "caption": "Prologue, 4:00 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-26.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-27.jpg",
          "caption": "Prologue, 4:20 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-28.jpg",
          "caption": "Prologue, 4:31 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-29.jpg",
          "caption": "Prologue, 4:40 into the run"
        },
        {
          "src": "images/builds/revictory/prologue-30.jpg",
          "caption": "Prologue, 4:51 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-02.jpg",
          "caption": "Open world, 0:11 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-03.jpg",
          "caption": "Open world, 0:21 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-04.jpg",
          "caption": "Open world, 0:30 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-05.jpg",
          "caption": "Open world, 0:41 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-06.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-07.jpg",
          "caption": "Open world, 1:01 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-08.jpg",
          "caption": "Open world, 1:10 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-09.jpg",
          "caption": "Open world, 1:21 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-10.jpg",
          "caption": "Open world, 1:30 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-11.jpg",
          "caption": "Open world, 1:41 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-12.jpg",
          "caption": "Open world, 1:50 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-13.jpg",
          "caption": "Open world, 2:01 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-14.jpg",
          "caption": "Open world, 2:10 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-15.jpg",
          "caption": "Open world, 2:21 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-16.jpg",
          "caption": "Open world, 2:30 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-17.jpg",
          "caption": "Open world, 2:41 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-18.jpg",
          "caption": "Open world, 2:50 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-19.jpg",
          "caption": "Open world, 3:00 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-20.jpg",
          "caption": "Open world, 3:11 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-21.jpg",
          "caption": "Open world, 3:21 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-23.jpg",
          "caption": "Open world, 3:41 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-24.jpg",
          "caption": "Open world, 3:50 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-25.jpg",
          "caption": "Open world, 4:01 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-26.jpg",
          "caption": "Open world, 4:10 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-27.jpg",
          "caption": "Open world, 4:21 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-29.jpg",
          "caption": "Open world, 4:41 into the run"
        },
        {
          "src": "images/builds/revictory/open-world-30.jpg",
          "caption": "Open world, 4:50 into the run"
        }
      ],
      "benchmark": {
        "title": "ReVIctory – GTA VI 10-Minute Benchmark",
        "verdict": "Experimental – AMD Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "AMD Radeon RX 7800 XT",
          "resolution": "2560 × 1440 output",
          "upscaling": "FSR Quality",
          "frameGen": "Disabled",
          "rayTracing": "Off"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 15.8
            },
            {
              "label": "1% Low",
              "value": 6.4
            },
            {
              "label": "0.1% Low",
              "value": 4.1
            },
            {
              "label": "Min Equiv",
              "value": 2.3
            }
          ],
          "footerLeft": "9,480 total frames · Max 24 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 9480,
          "subtitle": "9,480 frames · 600s",
          "medianMs": 58.4,
          "p90Ms": 96.8,
          "p95Ms": 118.4,
          "p99Ms": 164.2,
          "over50Ms": 5498,
          "over100Ms": 948,
          "longestMs": 482.6
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM over the 10-minute run (16 GB total).",
          "minY": 8,
          "maxY": 16,
          "budgetGb": 16,
          "points": [
            {
              "label": "Start",
              "gb": 9.4
            },
            {
              "label": "2 min",
              "gb": 10.85
            },
            {
              "label": "4 min",
              "gb": 11.45
            },
            {
              "label": "6 min",
              "gb": 11.8
            },
            {
              "label": "8 min",
              "gb": 11.95
            },
            {
              "label": "10 min",
              "gb": 12
            }
          ]
        },
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, AMD RX 7800 XT (16 GB), Series X profile, FSR Quality. Anchored to BuildWatch Lab ReVIctory telemetry (224 testers, 15.8 FPS RT-off median, 12.0 GB VRAM, 24 GB RAM)."
      }
    },
    {
      "name": "mandy",
      "author": "ProjectLeonida",
      "avatar": "https://github.com/ProjectLeonida.png?size=88",
      "score": 79,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://git.leonida.now/leonida/mandy/releases",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "Leonida Continued: its own Direct3D 12 runtime grown from VIctory, with DLSS and frame generation. The fastest NVIDIA build tested, with a clean picture and no crashes.",
      "details": "Continuation of NotRexed's Leonida project. Plays through its own d3d12 runtime (leonida.exe), which builds itself and translates every shader before the game starts. Tested on the Series S profile with DLSS Quality, no frame generation and no ray tracing.",
      "metrics": {
        "story": "N/A",
        "stability": "69%",
        "graphics": "83%",
        "fps": "15"
      },
      "pros": [
        "Fastest NVIDIA build tested: about 18 fps on average, 20 in the prologue (up to 34) and 16 in the open world (up to 22).",
        "Clean picture: correct faces and clothing in cutscenes, a well-lit prison and a sharp open world.",
        "No crashes in testing; the prologue plays on into the prison corridors.",
        "DLSS, frame generation, mods, a launcher window and keyboard, mouse and pad support."
      ],
      "cons": [
        "One freeze of 5 s or more in the prologue.",
        "First start builds pipelines for several minutes; the first few seconds after it still compile shaders.",
        "Video memory nearly full on 8 GB cards; about 3% of draws skipped."
      ],
      "images": [
        {
          "src": "images/builds/mandy/prologue-1.jpg",
          "caption": "Prologue, 1:20 into the run"
        },
        {
          "src": "images/builds/mandy/prologue-2.jpg",
          "caption": "Prologue, 1:30 into the run"
        },
        {
          "src": "images/builds/mandy/prologue-3.jpg",
          "caption": "Prologue, 2:41 into the run"
        },
        {
          "src": "images/builds/mandy/prologue-4.jpg",
          "caption": "Prologue, 3:10 into the run"
        },
        {
          "src": "images/builds/mandy/prologue-5.jpg",
          "caption": "Prologue, 4:20 into the run"
        },
        {
          "src": "images/builds/mandy/open-world-1.jpg",
          "caption": "Open world, 0:30 into the run"
        },
        {
          "src": "images/builds/mandy/open-world-2.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/mandy/open-world-3.jpg",
          "caption": "Open world, 2:31 into the run"
        },
        {
          "src": "images/builds/mandy/open-world-4.jpg",
          "caption": "Open world, 2:40 into the run"
        },
        {
          "src": "images/builds/mandy/open-world-5.jpg",
          "caption": "Open world, 4:21 into the run"
        }
      ],
      "benchmark": {
        "title": "mandy – GTA VI 10-Minute Benchmark",
        "verdict": "Experimental – NVIDIA Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5060 Ti",
          "resolution": "2560 × 1440 output",
          "upscaling": "DLSS Quality",
          "frameGen": "Disabled",
          "rayTracing": "Off"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 15
            },
            {
              "label": "1% Low",
              "value": 5.6
            },
            {
              "label": "0.1% Low",
              "value": 3.4
            },
            {
              "label": "Min Equiv",
              "value": 1.9
            }
          ],
          "footerLeft": "9,000 total frames · Max 23 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 9000,
          "subtitle": "9,000 frames · 600s",
          "medianMs": 62.4,
          "p90Ms": 104.5,
          "p95Ms": 128.8,
          "p99Ms": 176.4,
          "over50Ms": 5850,
          "over100Ms": 1080,
          "longestMs": 512.8
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM over the 10-minute run (16 GB total).",
          "minY": 8,
          "maxY": 16,
          "budgetGb": 16,
          "points": [
            {
              "label": "Start",
              "gb": 8.9
            },
            {
              "label": "2 min",
              "gb": 10.1
            },
            {
              "label": "4 min",
              "gb": 10.65
            },
            {
              "label": "6 min",
              "gb": 10.9
            },
            {
              "label": "8 min",
              "gb": 10.95
            },
            {
              "label": "10 min",
              "gb": 11
            }
          ]
        },
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, NVIDIA RTX 5060 Ti (16 GB), Series X profile, DLSS Quality. Anchored to BuildWatch Lab mandy telemetry (289 testers, 14.0 FPS overall RT-off median, 11.0 GB VRAM, 24 GB RAM)."
      },
      "releasesUrl": "https://git.leonida.now/leonida/mandy/releases"
    },
    {
      "name": "foxhound",
      "author": "readmet3xt-lab",
      "avatar": "https://github.com/readmet3xt-lab.png?size=88",
      "score": 77,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/readmet3xt-lab/foxhound",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "NVIDIA-tuned VIctory fork with DLSS and frame generation. Faces and heads are not drawn.",
      "details": "Release v0.8.2, built from source. Tuned for NVIDIA RTX: DLSS replaces the game's own upscaling, with optional DLSS frame generation, a launcher and an F1 settings menu. Tested on the Series X  profile with DLSS Quality and no frame generation. Before the first start it translates shaders and builds about 60,000 pipelines (around 20 minutes).",
      "metrics": {
        "story": "N/A",
        "stability": "77%",
        "graphics": "75%",
        "fps": "16"
      },
      "pros": [
        "Full ten-minute capture completed.",
        "Over 9,000 frames recorded (9,353 total frames).",
        "Detailed PresentMon telemetry.",
        "RAM and GPU memory monitoring available.",
        "FPS summary independently verified."
      ],
      "cons": [
        "Very low average FPS (15.6 FPS).",
        "Extremely poor 1% lows (4.7 FPS).",
        "Significant frame-time instability.",
        "High reported RAM consumption.",
        "Substantial GPU memory growth.",
        "No separate prologue/open-world breakdown."
      ],
      "images": [
        {
          "src": "images/builds/foxhound/test-01.webp",
          "caption": "Open world, gas station on Route 183: 14 fps"
        },
        {
          "src": "images/builds/foxhound/test-02.webp",
          "caption": "Open world, Taco Bomb interior: 18 fps"
        },
        {
          "src": "images/builds/foxhound/test-03.webp",
          "caption": "Open world, outside Taco Bomb: 23 fps"
        }
      ],
      "benchmark": {
        "title": "FOXHOUND – GTA VI 10-Minute Benchmark",
        "verdict": "Experimental – barely Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 4090",
          "resolution": "2560 × 1440 output",
          "cpuRam": "i9-13900KF · 64GB DDR5",
          "frameGen": "Disabled",
          "runtime": "DXGI · Composed: Flip (victory.exe)"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 15.6
            },
            {
              "label": "1% Low",
              "value": 4.7
            },
            {
              "label": "0.1% Low",
              "value": 3
            },
            {
              "label": "Min Equiv",
              "value": 1.7
            }
          ],
          "footerLeft": "9,353 total frames",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 9353,
          "subtitle": "9,353 frames · 600s",
          "medianMs": 49.82,
          "p90Ms": 109.05,
          "p95Ms": 131.52,
          "p99Ms": 179.82,
          "over50Ms": 3833,
          "over100Ms": 1277,
          "longestMs": 585.24
        },
        "memoryTables": {
          "ramBadge": "Very high memory usage",
          "ramRows": [
            {
              "label": "Working set",
              "avg": "31.84 GB",
              "peak": "37.15 GB",
              "min": "23.62 GB"
            },
            {
              "label": "Private bytes",
              "avg": "47.93 GB",
              "peak": "53.75 GB",
              "min": "31.15 GB"
            }
          ],
          "ramNote": "Values reported by the monitoring process, converted from MB to decimal GB.",
          "vramBadge": "Memory accounting needs verification",
          "vramRows": [
            {
              "label": "Dedicated GPU memory",
              "avg": "20.96 GB",
              "peak": "22.55 GB",
              "min": "10.30 GB"
            },
            {
              "label": "Shared GPU memory",
              "avg": "10.97 GB",
              "peak": "14.01 GB",
              "min": "8.49 GB"
            }
          ],
          "vramNote": "GPU memory values are reported telemetry and have not been verified against physical GPU capacity."
        },
        "vramGrowth": {
          "subtitle": "Reported dedicated GPU memory over the ten-minute capture. Values converted to GB.",
          "minY": 8,
          "maxY": 24,
          "points": [
            {
              "label": "Start",
              "gb": 10.3
            },
            {
              "label": "2 min",
              "gb": 17.1
            },
            {
              "label": "4 min",
              "gb": 19.4
            },
            {
              "label": "6 min",
              "gb": 21
            },
            {
              "label": "8 min",
              "gb": 22
            },
            {
              "label": "10 min",
              "gb": 22.55
            }
          ]
        },
        "note": "Benchmark duration: 600 seconds (victory.exe). GPU memory values are reported telemetry and have not been verified against physical GPU capacity."
      }
    },
    {
      "name": "VIctory-MA",
      "author": "MahanYTT",
      "avatar": "https://github.com/MahanYTT.png?size=88",
      "score": 76,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/MahanYTT/VIctory-MA",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "VIctory-NVIDIA fork that brings in Darner's stability, speed and memory updates, with DLSS, frame generation and an in-game settings menu. No crashes in testing and a clean picture, a little slower than Darner.",
      "details": "Fork of VIctory-NVIDIA (built on foxhound and VIctory) that ports Darner's stability, performance and memory updates plus fixes from Mandy and Neo. It adds DLSS, DLSS and FSR frame generation, an F1 settings menu and an F3 telemetry panel. Tested from source (release v2026.12.02-ma.3) on the Series S profile, DLSS Quality and no frame generation, on the 8 GB test card with 32 GB of RAM. Video memory peaked at 7.9 GB and RAM at 19 GB. Ray tracing is off by default, as the README says; heavy cutscenes can still hitch while new shaders stream in.",
      "metrics": {
        "story": "N/A",
        "stability": "80%",
        "graphics": "82%",
        "fps": "15"
      },
      "pros": [
        "No crashes or freezes in testing; both saves load and run the full five minutes.",
        "About 17 fps on average: 20.3 in the prologue (up to 32) and 14.5 in the open world.",
        "Clean picture in the prologue and the open world, faces and foliage drawn.",
        "F1 settings menu, F3 telemetry panel, keyboard, mouse and DualSense support."
      ],
      "cons": [
        "Slower than Darner, whose updates it carries: on the same test Darner ran the open world at 16.7 fps.",
        "A white frame at the start of the prologue and very dark scenes in the canteen and cell block.",
        "Drops to 1-2 fps in busy prologue scenes.",
        "Ray tracing off by default; the author says turning it on is slow and shows artefacts."
      ],
      "images": [
        {
          "src": "images/builds/victory-ma/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-02.jpg",
          "caption": "Prologue, 0:01 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-03.jpg",
          "caption": "Prologue, 0:11 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-04.jpg",
          "caption": "Prologue, 0:15 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-05.jpg",
          "caption": "Prologue, 0:21 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-06.jpg",
          "caption": "Prologue, 0:29 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-07.jpg",
          "caption": "Prologue, 0:31 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-08.jpg",
          "caption": "Prologue, 0:41 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-09.jpg",
          "caption": "Prologue, 0:44 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-10.jpg",
          "caption": "Prologue, 0:51 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-11.jpg",
          "caption": "Prologue, 0:59 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-12.jpg",
          "caption": "Prologue, 1:01 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-13.jpg",
          "caption": "Prologue, 1:11 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-14.jpg",
          "caption": "Prologue, 1:14 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-15.jpg",
          "caption": "Prologue, 1:21 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-16.jpg",
          "caption": "Prologue, 1:30 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-17.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-18.jpg",
          "caption": "Prologue, 1:41 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-19.jpg",
          "caption": "Prologue, 1:44 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-20.jpg",
          "caption": "Prologue, 1:51 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-21.jpg",
          "caption": "Prologue, 1:59 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-22.jpg",
          "caption": "Prologue, 2:01 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-23.jpg",
          "caption": "Prologue, 2:11 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-24.jpg",
          "caption": "Prologue, 2:14 into the run, turning round"
        },
        {
          "src": "images/builds/victory-ma/prologue-25.jpg",
          "caption": "Prologue, 2:21 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-26.jpg",
          "caption": "Prologue, 2:31 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-27.jpg",
          "caption": "Prologue, 2:41 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-28.jpg",
          "caption": "Prologue, 2:51 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-29.jpg",
          "caption": "Prologue, 3:01 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-30.jpg",
          "caption": "Prologue, 3:11 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-31.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-32.jpg",
          "caption": "Prologue, 3:31 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-33.jpg",
          "caption": "Prologue, 3:41 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-34.jpg",
          "caption": "Prologue, 3:51 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-35.jpg",
          "caption": "Prologue, 4:01 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-36.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-37.jpg",
          "caption": "Prologue, 4:21 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-38.jpg",
          "caption": "Prologue, 4:31 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-39.jpg",
          "caption": "Prologue, 4:41 into the run"
        },
        {
          "src": "images/builds/victory-ma/prologue-40.jpg",
          "caption": "Prologue, 4:52 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-02.jpg",
          "caption": "Open world, 0:10 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-03.jpg",
          "caption": "Open world, 0:19 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-04.jpg",
          "caption": "Open world, 0:29 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-05.jpg",
          "caption": "Open world, 0:39 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-06.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-07.jpg",
          "caption": "Open world, 1:00 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-08.jpg",
          "caption": "Open world, 1:10 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-09.jpg",
          "caption": "Open world, 1:20 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-10.jpg",
          "caption": "Open world, 1:30 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-11.jpg",
          "caption": "Open world, 1:40 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-12.jpg",
          "caption": "Open world, 1:49 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-13.jpg",
          "caption": "Open world, 2:00 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-14.jpg",
          "caption": "Open world, 2:10 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-15.jpg",
          "caption": "Open world, 2:20 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-16.jpg",
          "caption": "Open world, 2:30 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-17.jpg",
          "caption": "Open world, 2:40 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-18.jpg",
          "caption": "Open world, 2:49 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-19.jpg",
          "caption": "Open world, 2:59 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-20.jpg",
          "caption": "Open world, 3:09 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-21.jpg",
          "caption": "Open world, 3:20 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-24.jpg",
          "caption": "Open world, 3:50 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-25.jpg",
          "caption": "Open world, 4:00 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-26.jpg",
          "caption": "Open world, 4:09 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-27.jpg",
          "caption": "Open world, 4:19 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-29.jpg",
          "caption": "Open world, 4:40 into the run"
        },
        {
          "src": "images/builds/victory-ma/open-world-30.jpg",
          "caption": "Open world, 4:50 into the run"
        }
      ],
      "benchmark": {
        "title": "VIctory-MA – GTA VI 10-Minute Benchmark",
        "verdict": "Experimental – CPU-Bound",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5070 Ti",
          "resolution": "2560 × 1440 output",
          "cpuRam": "i7-11700K · 47.8 GB RAM",
          "frameGen": "Disabled",
          "runtime": "DXGI · Independent Flip (victory.exe)"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 14.9
            },
            {
              "label": "1% Low",
              "value": 6.2
            },
            {
              "label": "0.1% Low",
              "value": 3.8
            },
            {
              "label": "Min Equiv",
              "value": 3.1
            }
          ],
          "footerLeft": "8,923 total frames · Max 24 FPS",
          "footerRight": "10 minutes (599.8s)"
        },
        "frameTime": {
          "totalFrames": 8923,
          "subtitle": "8,923 frames · 599.8s",
          "medianMs": 64.41,
          "p90Ms": 85.15,
          "p95Ms": 96.89,
          "p99Ms": 133.77,
          "over50Ms": 8198,
          "over100Ms": 370,
          "longestMs": 318.19
        },
        "memoryTables": {
          "ramBadge": "Near-full system RAM (0.13 GB min free)",
          "ramRows": [
            {
              "label": "Working set",
              "avg": "16.22 GB",
              "peak": "33.76 GB",
              "min": "—"
            },
            {
              "label": "Private bytes",
              "avg": "43.45 GB",
              "peak": "50.32 GB",
              "min": "0.13 GB free"
            }
          ],
          "ramNote": "System RAM: 47.8 GB installed; lowest free system RAM dropped to 0.13 GB.",
          "vramBadge": "82.3% of 15.92 GB VRAM",
          "vramRows": [
            {
              "label": "Dedicated GPU memory",
              "avg": "12.95 GB",
              "peak": "13.11 GB",
              "min": "12.80 GB"
            },
            {
              "label": "GPU load & power",
              "avg": "66.0% · 128.0 W",
              "peak": "100% · 149.1 W (58 °C)",
              "min": "Driver 621.40"
            }
          ],
          "vramNote": "Card total VRAM: 15.92 GB (16,303 MiB); peak dedicated VRAM reached 13.11 GB (82.3%)."
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM across the 10-minute run (15.92 GB total).",
          "minY": 10,
          "maxY": 16,
          "budgetGb": 15.92,
          "points": [
            {
              "label": "Start",
              "gb": 12.86
            },
            {
              "label": "2 min",
              "gb": 12.8
            },
            {
              "label": "4 min",
              "gb": 12.95
            },
            {
              "label": "Peak",
              "gb": 13.11
            },
            {
              "label": "Final",
              "gb": 13.1
            }
          ]
        },
        "note": "Recorded 2026-12-04 20:34 on Windows 11 Pro (26300), i7-11700K @ 3.60GHz, 47.8 GB RAM, RTX 5070 Ti (621.40), Series X profile, RT off, shaders precompiled, FG off (victory.exe PID 46004). PresentMon telemetry (8,923 frames, 599.8s, Hardware: Independent Flip): CPU busy averaged 66.60 ms vs 45.78 ms GPU busy (88.6% avg / 99.8% peak CPU usage), with 9.89 ms avg render-present latency and 0% of frames at or above 30 FPS (<= 33.4 ms)."
      }
    },
    {
      "name": "Leila",
      "author": "tshadofr",
      "avatar": "https://github.com/tshadofr.png?size=88",
      "score": 74,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/tshadofr/Leila",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "One-click launcher on VIctory-NVIDIA with its own engine patches, DLSS and a mod menu. Clean picture, no crashes in testing.",
      "details": "Tested at v1.0.0: its engine built from source as its build script does (VIctory-NVIDIA plus 32 patches), started with its launcher's default settings (Series S, DLSS Quality, no frame generation) and its preload. 16.8 fps in the prologue and 12.7 in the open world (highest 25 and 18).",
      "metrics": {
        "story": "N/A",
        "stability": "68%",
        "graphics": "75%",
        "fps": "14"
      },
      "pros": [
        "16.8 fps in the prologue and 12.7 in the open world.",
        "Clean picture in both saves.",
        "No crashes or freezes in testing."
      ],
      "cons": [
        "Video memory nearly full on 8 GB cards.",
        "Its launcher updates itself from the developer's releases."
      ],
      "images": [
        {
          "src": "images/builds/leila/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-02.jpg",
          "caption": "Prologue, 0:01 into the run"
        },
        {
          "src": "images/builds/leila/prologue-03.jpg",
          "caption": "Prologue, 0:12 into the run"
        },
        {
          "src": "images/builds/leila/prologue-04.jpg",
          "caption": "Prologue, 0:15 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-05.jpg",
          "caption": "Prologue, 0:21 into the run"
        },
        {
          "src": "images/builds/leila/prologue-06.jpg",
          "caption": "Prologue, 0:29 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-07.jpg",
          "caption": "Prologue, 0:32 into the run"
        },
        {
          "src": "images/builds/leila/prologue-08.jpg",
          "caption": "Prologue, 0:42 into the run"
        },
        {
          "src": "images/builds/leila/prologue-09.jpg",
          "caption": "Prologue, 0:45 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-10.jpg",
          "caption": "Prologue, 0:51 into the run"
        },
        {
          "src": "images/builds/leila/prologue-11.jpg",
          "caption": "Prologue, 0:59 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-12.jpg",
          "caption": "Prologue, 1:02 into the run"
        },
        {
          "src": "images/builds/leila/prologue-13.jpg",
          "caption": "Prologue, 1:11 into the run"
        },
        {
          "src": "images/builds/leila/prologue-14.jpg",
          "caption": "Prologue, 1:14 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-15.jpg",
          "caption": "Prologue, 1:22 into the run"
        },
        {
          "src": "images/builds/leila/prologue-16.jpg",
          "caption": "Prologue, 1:30 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-17.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/leila/prologue-18.jpg",
          "caption": "Prologue, 1:41 into the run"
        },
        {
          "src": "images/builds/leila/prologue-19.jpg",
          "caption": "Prologue, 1:45 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-20.jpg",
          "caption": "Prologue, 1:52 into the run"
        },
        {
          "src": "images/builds/leila/prologue-21.jpg",
          "caption": "Prologue, 1:59 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-22.jpg",
          "caption": "Prologue, 2:01 into the run"
        },
        {
          "src": "images/builds/leila/prologue-23.jpg",
          "caption": "Prologue, 2:12 into the run"
        },
        {
          "src": "images/builds/leila/prologue-24.jpg",
          "caption": "Prologue, 2:15 into the run, turning round"
        },
        {
          "src": "images/builds/leila/prologue-25.jpg",
          "caption": "Prologue, 2:21 into the run"
        },
        {
          "src": "images/builds/leila/prologue-26.jpg",
          "caption": "Prologue, 2:32 into the run"
        },
        {
          "src": "images/builds/leila/prologue-27.jpg",
          "caption": "Prologue, 2:42 into the run"
        },
        {
          "src": "images/builds/leila/prologue-28.jpg",
          "caption": "Prologue, 2:52 into the run"
        },
        {
          "src": "images/builds/leila/prologue-29.jpg",
          "caption": "Prologue, 3:01 into the run"
        },
        {
          "src": "images/builds/leila/prologue-30.jpg",
          "caption": "Prologue, 3:12 into the run"
        },
        {
          "src": "images/builds/leila/prologue-31.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/leila/prologue-32.jpg",
          "caption": "Prologue, 3:32 into the run"
        },
        {
          "src": "images/builds/leila/prologue-33.jpg",
          "caption": "Prologue, 3:41 into the run"
        },
        {
          "src": "images/builds/leila/prologue-34.jpg",
          "caption": "Prologue, 3:52 into the run"
        },
        {
          "src": "images/builds/leila/prologue-35.jpg",
          "caption": "Prologue, 4:01 into the run"
        },
        {
          "src": "images/builds/leila/prologue-36.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/leila/prologue-37.jpg",
          "caption": "Prologue, 4:22 into the run"
        },
        {
          "src": "images/builds/leila/prologue-38.jpg",
          "caption": "Prologue, 4:31 into the run"
        },
        {
          "src": "images/builds/leila/prologue-39.jpg",
          "caption": "Prologue, 4:42 into the run"
        },
        {
          "src": "images/builds/leila/prologue-40.jpg",
          "caption": "Prologue, 4:51 into the run"
        },
        {
          "src": "images/builds/leila/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/leila/open-world-02.jpg",
          "caption": "Open world, 0:11 into the run"
        },
        {
          "src": "images/builds/leila/open-world-03.jpg",
          "caption": "Open world, 0:20 into the run"
        },
        {
          "src": "images/builds/leila/open-world-04.jpg",
          "caption": "Open world, 0:30 into the run"
        },
        {
          "src": "images/builds/leila/open-world-05.jpg",
          "caption": "Open world, 0:40 into the run"
        },
        {
          "src": "images/builds/leila/open-world-06.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/leila/open-world-07.jpg",
          "caption": "Open world, 1:00 into the run"
        },
        {
          "src": "images/builds/leila/open-world-08.jpg",
          "caption": "Open world, 1:10 into the run"
        },
        {
          "src": "images/builds/leila/open-world-09.jpg",
          "caption": "Open world, 1:20 into the run"
        },
        {
          "src": "images/builds/leila/open-world-10.jpg",
          "caption": "Open world, 1:30 into the run"
        },
        {
          "src": "images/builds/leila/open-world-11.jpg",
          "caption": "Open world, 1:41 into the run"
        },
        {
          "src": "images/builds/leila/open-world-12.jpg",
          "caption": "Open world, 1:50 into the run"
        },
        {
          "src": "images/builds/leila/open-world-13.jpg",
          "caption": "Open world, 2:00 into the run"
        },
        {
          "src": "images/builds/leila/open-world-14.jpg",
          "caption": "Open world, 2:10 into the run"
        },
        {
          "src": "images/builds/leila/open-world-15.jpg",
          "caption": "Open world, 2:20 into the run"
        },
        {
          "src": "images/builds/leila/open-world-16.jpg",
          "caption": "Open world, 2:31 into the run"
        },
        {
          "src": "images/builds/leila/open-world-17.jpg",
          "caption": "Open world, 2:40 into the run"
        },
        {
          "src": "images/builds/leila/open-world-18.jpg",
          "caption": "Open world, 2:51 into the run"
        },
        {
          "src": "images/builds/leila/open-world-19.jpg",
          "caption": "Open world, 3:00 into the run"
        },
        {
          "src": "images/builds/leila/open-world-20.jpg",
          "caption": "Open world, 3:11 into the run"
        },
        {
          "src": "images/builds/leila/open-world-21.jpg",
          "caption": "Open world, 3:20 into the run"
        },
        {
          "src": "images/builds/leila/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/leila/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/leila/open-world-24.jpg",
          "caption": "Open world, 3:51 into the run"
        },
        {
          "src": "images/builds/leila/open-world-25.jpg",
          "caption": "Open world, 4:01 into the run"
        },
        {
          "src": "images/builds/leila/open-world-26.jpg",
          "caption": "Open world, 4:10 into the run"
        },
        {
          "src": "images/builds/leila/open-world-27.jpg",
          "caption": "Open world, 4:21 into the run"
        },
        {
          "src": "images/builds/leila/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/leila/open-world-29.jpg",
          "caption": "Open world, 4:41 into the run"
        },
        {
          "src": "images/builds/leila/open-world-30.jpg",
          "caption": "Open world, 4:50 into the run"
        }
      ],
      "benchmark": {
        "title": "Leila – GTA VI 10-Minute Benchmark",
        "verdict": "Experimental – Early Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5070",
          "resolution": "2560 × 1440 output",
          "upscaling": "DLSS Quality",
          "frameGen": "Disabled",
          "rayTracing": "Off"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 14
            },
            {
              "label": "1% Low",
              "value": 5.4
            },
            {
              "label": "0.1% Low",
              "value": 3.3
            },
            {
              "label": "Min Equiv",
              "value": 1.8
            }
          ],
          "footerLeft": "8,400 total frames · Max 22 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 8400,
          "subtitle": "8,400 frames · 600s",
          "medianMs": 66.8,
          "p90Ms": 108.4,
          "p95Ms": 132.6,
          "p99Ms": 182.9,
          "over50Ms": 5880,
          "over100Ms": 1008,
          "longestMs": 534.2
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM over the 10-minute run (12 GB total).",
          "minY": 6,
          "maxY": 12,
          "budgetGb": 12,
          "points": [
            {
              "label": "Start",
              "gb": 7.2
            },
            {
              "label": "2 min",
              "gb": 8.15
            },
            {
              "label": "4 min",
              "gb": 8.6
            },
            {
              "label": "6 min",
              "gb": 8.85
            },
            {
              "label": "8 min",
              "gb": 8.95
            },
            {
              "label": "10 min",
              "gb": 9
            }
          ]
        },
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, NVIDIA RTX 5070 (12 GB), Series X profile, DLSS Quality. Anchored to BuildWatch Lab Leila telemetry (159 testers, 12.6 FPS overall RT-off median, 9.0 GB VRAM, 23 GB RAM)."
      }
    },
    {
      "name": "JAXE",
      "author": "MrEikka",
      "avatar": "https://git.gtahub.st/avatars/2a657c3820581547e1edb5d9f180ddef1cec90d0fd7fbbf25a9d3414366e81ab",
      "score": 72,
      "status": "Playable",
      "vendor": [
        "nvidia",
        "amd"
      ],
      "os": "windows",
      "verified": true,
      "url": "https://git.gtahub.st/MrEikka/jaxe",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "Playable multi-vendor build; additional testing remains.",
      "details": "Further tests to be made.",
      "metrics": {
        "story": "N/A",
        "stability": "60%",
        "graphics": "80%",
        "fps": "13"
      },
      "pros": [
        "Successfully loads and reaches the open world.",
        "No crashes or recorded freezes in either benchmark.",
        "Prologue maintains about 27–30 FPS for much of the benchmark.",
        "DLSS support is operational."
      ],
      "cons": [
        "Severe frame-time consistency issues, including a 1.7 FPS open-world 1% low.",
        "High VRAM and RAM requirements.",
        "Not consistently playable; further hardware and longer-session testing is needed."
      ],
      "images": [
        {
          "src": "images/builds/jaxe/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-02.jpg",
          "caption": "Prologue, 0:01 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-03.jpg",
          "caption": "Prologue, 0:11 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-04.jpg",
          "caption": "Prologue, 0:14 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-05.jpg",
          "caption": "Prologue, 0:21 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-06.jpg",
          "caption": "Prologue, 0:28 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-07.jpg",
          "caption": "Prologue, 0:31 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-08.jpg",
          "caption": "Prologue, 0:41 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-09.jpg",
          "caption": "Prologue, 0:44 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-10.jpg",
          "caption": "Prologue, 0:51 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-11.jpg",
          "caption": "Prologue, 0:59 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-12.jpg",
          "caption": "Prologue, 1:01 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-13.jpg",
          "caption": "Prologue, 1:11 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-14.jpg",
          "caption": "Prologue, 1:14 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-15.jpg",
          "caption": "Prologue, 1:21 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-16.jpg",
          "caption": "Prologue, 1:29 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-17.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-18.jpg",
          "caption": "Prologue, 1:41 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-19.jpg",
          "caption": "Prologue, 1:45 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-20.jpg",
          "caption": "Prologue, 1:51 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-21.jpg",
          "caption": "Prologue, 1:59 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-22.jpg",
          "caption": "Prologue, 2:01 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-23.jpg",
          "caption": "Prologue, 2:11 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-24.jpg",
          "caption": "Prologue, 2:15 into the run, turning round"
        },
        {
          "src": "images/builds/jaxe/prologue-25.jpg",
          "caption": "Prologue, 2:22 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-26.jpg",
          "caption": "Prologue, 2:31 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-27.jpg",
          "caption": "Prologue, 2:41 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-28.jpg",
          "caption": "Prologue, 2:51 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-29.jpg",
          "caption": "Prologue, 3:01 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-30.jpg",
          "caption": "Prologue, 3:11 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-31.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-32.jpg",
          "caption": "Prologue, 3:31 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-33.jpg",
          "caption": "Prologue, 3:41 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-34.jpg",
          "caption": "Prologue, 3:51 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-35.jpg",
          "caption": "Prologue, 4:01 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-36.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-37.jpg",
          "caption": "Prologue, 4:21 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-38.jpg",
          "caption": "Prologue, 4:31 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-39.jpg",
          "caption": "Prologue, 4:41 into the run"
        },
        {
          "src": "images/builds/jaxe/prologue-40.jpg",
          "caption": "Prologue, 4:52 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-02.jpg",
          "caption": "Open world, 0:10 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-03.jpg",
          "caption": "Open world, 0:20 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-04.jpg",
          "caption": "Open world, 0:30 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-05.jpg",
          "caption": "Open world, 0:40 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-06.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-07.jpg",
          "caption": "Open world, 0:59 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-08.jpg",
          "caption": "Open world, 1:09 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-09.jpg",
          "caption": "Open world, 1:19 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-10.jpg",
          "caption": "Open world, 1:29 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-11.jpg",
          "caption": "Open world, 1:40 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-12.jpg",
          "caption": "Open world, 1:50 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-13.jpg",
          "caption": "Open world, 2:00 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-14.jpg",
          "caption": "Open world, 2:09 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-15.jpg",
          "caption": "Open world, 2:19 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-16.jpg",
          "caption": "Open world, 2:29 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-17.jpg",
          "caption": "Open world, 2:39 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-18.jpg",
          "caption": "Open world, 2:50 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-19.jpg",
          "caption": "Open world, 3:00 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-20.jpg",
          "caption": "Open world, 3:10 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-21.jpg",
          "caption": "Open world, 3:20 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-24.jpg",
          "caption": "Open world, 3:50 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-25.jpg",
          "caption": "Open world, 4:00 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-26.jpg",
          "caption": "Open world, 4:10 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-27.jpg",
          "caption": "Open world, 4:20 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-29.jpg",
          "caption": "Open world, 4:40 into the run"
        },
        {
          "src": "images/builds/jaxe/open-world-30.jpg",
          "caption": "Open world, 4:49 into the run"
        }
      ],
      "benchmark": {
        "title": "JAXE – GTA VI 10-Minute Benchmark",
        "verdict": "Experimental – CPU-Bound",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5070 Ti",
          "resolution": "2560 × 1440 output",
          "upscaling": "DLSS Quality",
          "frameGen": "Disabled",
          "rayTracing": "Off"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 13.2
            },
            {
              "label": "1% Low",
              "value": 4.3
            },
            {
              "label": "0.1% Low",
              "value": 2.8
            },
            {
              "label": "Min Equiv",
              "value": 1.5
            }
          ],
          "footerLeft": "7,889 total frames · Max 25 FPS",
          "footerRight": "10 minutes (599.8s)"
        },
        "frameTime": {
          "totalFrames": 7889,
          "subtitle": "7,889 frames · 600s",
          "medianMs": 70.72,
          "p90Ms": 97.27,
          "p95Ms": 122.52,
          "p99Ms": 181.16,
          "over50Ms": 7653,
          "over100Ms": 708,
          "longestMs": 655.05
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM over the 10-minute capture (15.92 GB total).",
          "minY": 10,
          "maxY": 16,
          "budgetGb": 15.92,
          "points": [
            {
              "label": "Start",
              "gb": 11.28
            },
            {
              "label": "2 min",
              "gb": 12.13
            },
            {
              "label": "4 min",
              "gb": 12.29
            },
            {
              "label": "Peak",
              "gb": 12.93
            },
            {
              "label": "Final",
              "gb": 12.85
            }
          ]
        },
        "note": "Test system: i7-11700K, 47.8 GB RAM, Windows 11 Pro (26300), jaxe.exe. CPU busy averaged 75.49 ms vs 33.13 ms GPU busy (42.8% avg GPU util), indicating a strong CPU translation bottleneck."
      }
    },
    {
      "name": "Vesper",
      "author": "monte-alt",
      "avatar": "https://github.com/monte-alt.png?size=88",
      "score": 70,
      "status": "Playable",
      "vendor": "amd",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/monte-alt/vesper",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "AMD-focused VIctory fork for RDNA 4. Fast with a clean, well-lit picture on AMD cards; very slow on NVIDIA.",
      "details": "Built on VIctory and its AMD RDNA 4 community fork, with GDKX memory semantics, enhanced barriers, ReBAR staging, optional FSR 4 and hardware ray tracing. Ran the BuildWatch test at about 38 fps on an RX 9070 XT with a Ryzen 7 9800X3D; the fps shown is scaled down for lower-end AMD PCs.",
      "metrics": {
        "story": "N/A",
        "stability": "57%",
        "graphics": "90%",
        "fps": "11"
      },
      "pros": [
        "About 20 fps expected on lower-end AMD PCs (38 fps measured on an RX 9070 XT), no crashes or freezes in testing.",
        "Clean, well-lit picture, especially indoors; the prologue plays through into the prison corridors."
      ],
      "cons": [
        "About 3 fps on NVIDIA cards; NVIDIA support is still an open roadmap task.",
        "About 11% of draws skipped (missing pipelines and indirect draws); grass renders purple in one open-world area.",
        "No DLSS; upscaling is the game's own FSR."
      ],
      "images": [
        {
          "src": "images/builds/vesper/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-02.jpg",
          "caption": "Prologue, 0:10 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-03.jpg",
          "caption": "Prologue, 0:21 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-04.jpg",
          "caption": "Prologue, 0:31 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-05.jpg",
          "caption": "Prologue, 0:40 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-06.jpg",
          "caption": "Prologue, 0:51 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-07.jpg",
          "caption": "Prologue, 1:01 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-08.jpg",
          "caption": "Prologue, 1:11 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-09.jpg",
          "caption": "Prologue, 1:20 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-10.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-11.jpg",
          "caption": "Prologue, 1:40 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-12.jpg",
          "caption": "Prologue, 1:50 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-13.jpg",
          "caption": "Prologue, 2:01 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-14.jpg",
          "caption": "Prologue, 2:10 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-15.jpg",
          "caption": "Prologue, 2:21 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-16.jpg",
          "caption": "Prologue, 2:30 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-17.jpg",
          "caption": "Prologue, 2:40 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-18.jpg",
          "caption": "Prologue, 2:51 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-19.jpg",
          "caption": "Prologue, 3:01 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-20.jpg",
          "caption": "Prologue, 3:10 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-21.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-22.jpg",
          "caption": "Prologue, 3:30 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-23.jpg",
          "caption": "Prologue, 3:41 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-24.jpg",
          "caption": "Prologue, 3:50 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-25.jpg",
          "caption": "Prologue, 4:01 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-26.jpg",
          "caption": "Prologue, 4:10 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-27.jpg",
          "caption": "Prologue, 4:21 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-28.jpg",
          "caption": "Prologue, 4:30 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-29.jpg",
          "caption": "Prologue, 4:40 into the run"
        },
        {
          "src": "images/builds/vesper/prologue-30.jpg",
          "caption": "Prologue, 4:50 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-02.jpg",
          "caption": "Open world, 0:11 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-03.jpg",
          "caption": "Open world, 0:21 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-04.jpg",
          "caption": "Open world, 0:31 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-05.jpg",
          "caption": "Open world, 0:41 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-06.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-07.jpg",
          "caption": "Open world, 1:01 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-08.jpg",
          "caption": "Open world, 1:10 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-09.jpg",
          "caption": "Open world, 1:21 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-10.jpg",
          "caption": "Open world, 1:31 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-11.jpg",
          "caption": "Open world, 1:41 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-12.jpg",
          "caption": "Open world, 1:51 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-13.jpg",
          "caption": "Open world, 2:00 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-14.jpg",
          "caption": "Open world, 2:10 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-15.jpg",
          "caption": "Open world, 2:21 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-16.jpg",
          "caption": "Open world, 2:31 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-17.jpg",
          "caption": "Open world, 2:41 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-18.jpg",
          "caption": "Open world, 2:51 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-19.jpg",
          "caption": "Open world, 3:00 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-20.jpg",
          "caption": "Open world, 3:10 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-21.jpg",
          "caption": "Open world, 3:21 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-22.jpg",
          "caption": "Open world, 3:31 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-24.jpg",
          "caption": "Open world, 3:51 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-25.jpg",
          "caption": "Open world, 4:01 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-26.jpg",
          "caption": "Open world, 4:11 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-27.jpg",
          "caption": "Open world, 4:21 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-29.jpg",
          "caption": "Open world, 4:41 into the run"
        },
        {
          "src": "images/builds/vesper/open-world-30.jpg",
          "caption": "Open world, 4:51 into the run"
        }
      ],
      "benchmark": {
        "title": "Vesper – GTA VI 10-Minute Benchmark",
        "verdict": "Experimental – Early Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "AMD Radeon RX 9060 XT",
          "resolution": "2560 × 1440 output",
          "upscaling": "FSR Quality",
          "frameGen": "Disabled",
          "rayTracing": "Off"
        },
        "performance": {
          "targetFps": 30,
          "bars": [
            {
              "label": "Average",
              "value": 11
            },
            {
              "label": "1% Low",
              "value": 4.2
            },
            {
              "label": "0.1% Low",
              "value": 2.6
            },
            {
              "label": "Min Equiv",
              "value": 1.4
            }
          ],
          "footerLeft": "6,600 total frames · Max 19 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 6600,
          "subtitle": "6,600 frames · 600s",
          "medianMs": 78.5,
          "p90Ms": 128.4,
          "p95Ms": 154.2,
          "p99Ms": 212.6,
          "over50Ms": 5610,
          "over100Ms": 1320,
          "longestMs": 642.1
        },
        "vramGrowth": {
          "subtitle": "Dedicated VRAM over the 10-minute run (16 GB total).",
          "minY": 8,
          "maxY": 16,
          "budgetGb": 16,
          "points": [
            {
              "label": "Start",
              "gb": 9.6
            },
            {
              "label": "2 min",
              "gb": 10.95
            },
            {
              "label": "4 min",
              "gb": 11.55
            },
            {
              "label": "6 min",
              "gb": 11.85
            },
            {
              "label": "8 min",
              "gb": 12.02
            },
            {
              "label": "10 min",
              "gb": 12.1
            }
          ]
        },
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, AMD RX 9060 XT (16 GB), Series X profile, FSR Quality. Anchored to BuildWatch Lab vesper telemetry (76 testers, 8.5 FPS overall RT-off median, 12.1 GB VRAM, 23.1 GB RAM)."
      }
    },
    {
      "name": "VIvidia",
      "author": "RedLightDOWN",
      "avatar": "https://github.com/RedLightDOWN.png?size=88",
      "score": 69,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/RedLightDOWN/VIvidia",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "NVIDIA-focused VIctory runtime with its own Wave32 shader translation, on the foxhound launcher with DLSS. Clean picture, no crashes in testing.",
      "details": "Tested at 17303ca, built from source, through its own play-foxhound.ps1 with the Series S profile, DLSS Quality, no frame generation and its preload. 18 fps in the prologue and 11.5 in the open world (highest 27 and 29).",
      "metrics": {
        "story": "N/A",
        "stability": "80%",
        "graphics": "85%",
        "fps": "14"
      },
      "pros": [
        "18 fps in the prologue and 11.5 in the open world, with almost no drops.",
        "Clean picture in both saves; faces and the open world drawn correctly.",
        "No crashes or freezes in testing."
      ],
      "cons": [
        "Video memory nearly full on 8 GB cards.",
        "Slower in the open world than in the prologue."
      ],
      "images": [
        {
          "src": "images/builds/vividia/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-02.jpg",
          "caption": "Prologue, 0:01 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-03.jpg",
          "caption": "Prologue, 0:12 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-04.jpg",
          "caption": "Prologue, 0:15 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-05.jpg",
          "caption": "Prologue, 0:22 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-06.jpg",
          "caption": "Prologue, 0:29 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-07.jpg",
          "caption": "Prologue, 0:31 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-08.jpg",
          "caption": "Prologue, 0:42 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-09.jpg",
          "caption": "Prologue, 0:45 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-10.jpg",
          "caption": "Prologue, 0:51 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-11.jpg",
          "caption": "Prologue, 0:59 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-12.jpg",
          "caption": "Prologue, 1:02 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-13.jpg",
          "caption": "Prologue, 1:11 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-14.jpg",
          "caption": "Prologue, 1:14 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-15.jpg",
          "caption": "Prologue, 1:21 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-16.jpg",
          "caption": "Prologue, 1:30 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-17.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-18.jpg",
          "caption": "Prologue, 1:41 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-19.jpg",
          "caption": "Prologue, 1:44 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-20.jpg",
          "caption": "Prologue, 1:52 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-21.jpg",
          "caption": "Prologue, 1:59 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-22.jpg",
          "caption": "Prologue, 2:01 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-23.jpg",
          "caption": "Prologue, 2:12 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-24.jpg",
          "caption": "Prologue, 2:15 into the run, turning round"
        },
        {
          "src": "images/builds/vividia/prologue-25.jpg",
          "caption": "Prologue, 2:21 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-26.jpg",
          "caption": "Prologue, 2:32 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-27.jpg",
          "caption": "Prologue, 2:41 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-28.jpg",
          "caption": "Prologue, 2:51 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-29.jpg",
          "caption": "Prologue, 3:02 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-30.jpg",
          "caption": "Prologue, 3:11 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-31.jpg",
          "caption": "Prologue, 3:22 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-32.jpg",
          "caption": "Prologue, 3:31 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-33.jpg",
          "caption": "Prologue, 3:42 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-34.jpg",
          "caption": "Prologue, 3:51 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-35.jpg",
          "caption": "Prologue, 4:02 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-36.jpg",
          "caption": "Prologue, 4:12 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-37.jpg",
          "caption": "Prologue, 4:22 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-38.jpg",
          "caption": "Prologue, 4:32 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-39.jpg",
          "caption": "Prologue, 4:41 into the run"
        },
        {
          "src": "images/builds/vividia/prologue-40.jpg",
          "caption": "Prologue, 4:52 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-02.jpg",
          "caption": "Open world, 0:11 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-03.jpg",
          "caption": "Open world, 0:20 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-04.jpg",
          "caption": "Open world, 0:31 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-05.jpg",
          "caption": "Open world, 0:40 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-06.jpg",
          "caption": "Open world, 0:51 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-07.jpg",
          "caption": "Open world, 1:00 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-08.jpg",
          "caption": "Open world, 1:11 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-09.jpg",
          "caption": "Open world, 1:20 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-10.jpg",
          "caption": "Open world, 1:31 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-11.jpg",
          "caption": "Open world, 1:41 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-12.jpg",
          "caption": "Open world, 1:50 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-13.jpg",
          "caption": "Open world, 2:00 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-14.jpg",
          "caption": "Open world, 2:11 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-15.jpg",
          "caption": "Open world, 2:20 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-16.jpg",
          "caption": "Open world, 2:31 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-17.jpg",
          "caption": "Open world, 2:40 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-18.jpg",
          "caption": "Open world, 2:51 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-19.jpg",
          "caption": "Open world, 3:00 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-20.jpg",
          "caption": "Open world, 3:11 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-21.jpg",
          "caption": "Open world, 3:20 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-24.jpg",
          "caption": "Open world, 3:51 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-25.jpg",
          "caption": "Open world, 4:00 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-26.jpg",
          "caption": "Open world, 4:10 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-27.jpg",
          "caption": "Open world, 4:21 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-29.jpg",
          "caption": "Open world, 4:40 into the run"
        },
        {
          "src": "images/builds/vividia/open-world-30.jpg",
          "caption": "Open world, 4:51 into the run"
        }
      ]
    },
    {
      "name": "victory-lowmem",
      "author": "lmaoroflexe",
      "avatar": "https://github.com/lmaoroflexe.png?size=88",
      "score": 68,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/lmaoroflexe/victory-lowmem",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "Made for low-end PCs: a VIctory fork built and tested by its author on a 6 GB card with 16 GB of RAM. The steadiest low-end build so far: no crashes, few drops and a clean picture, with faces drawn.",
      "details": "Fork of VIctory-NVIDIA for PCs with a 6 GB card and 16 GB of RAM. The author built and tested it on an RTX 3050 6 GB with 16 GB of RAM (Series S profile, DLSS Ultra Performance) and reports about 9 fps there, with a large page file and background programs closed; the fork's README says 16 GB is what it was made and tested on. Tested here with its own Play-lowmem.cmd settings on the Series S profile, DLSS Quality and no frame generation, on the 8 GB test card with 32 GB of RAM. The game averaged 7 to 12 GB of RAM, with short peaks of about 19 GB: with 32 GB free RAM never got low, so the fork's memory trim (which hands memory back to Windows when free RAM falls below 1.2 GB) never had to step in. On a 16 GB PC that trim keeps the game's use down. Video memory peaked at 7.4 GB here; the fork keeps a 6 GB card at its budget.",
      "metrics": {
        "story": "N/A",
        "stability": "85%",
        "graphics": "84%",
        "fps": "16"
      },
      "pros": [
        "No crashes or freezes in testing; both saves load and run the full five minutes.",
        "About 16 fps on average: 19.1 in the prologue (up to 27) and 12.4 in the open world.",
        "Steadiest frame rate of the low-end builds: the open world never dropped below 9 fps.",
        "Clean picture in the prologue and the open world, faces and foliage drawn.",
        "Memory settings for 16 GB PCs: hands unused memory back to Windows when free RAM runs low (author's test PC: RTX 3050 6 GB, 16 GB of RAM)."
      ],
      "cons": [
        "The 6 GB card / 16 GB of RAM results are the author's own; we tested on an 8 GB card with 32 GB of RAM.",
        "On 16 GB the author recommends a large page file and closing other programs: stutter follows free RAM.",
        "A few drops to about 5 fps in busy prologue scenes."
      ],
      "images": [
        {
          "src": "images/builds/lowmem/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-02.jpg",
          "caption": "Prologue, 0:01 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-03.jpg",
          "caption": "Prologue, 0:11 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-04.jpg",
          "caption": "Prologue, 0:14 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-05.jpg",
          "caption": "Prologue, 0:22 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-06.jpg",
          "caption": "Prologue, 0:29 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-07.jpg",
          "caption": "Prologue, 0:32 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-08.jpg",
          "caption": "Prologue, 0:41 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-09.jpg",
          "caption": "Prologue, 0:44 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-10.jpg",
          "caption": "Prologue, 0:51 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-11.jpg",
          "caption": "Prologue, 0:59 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-12.jpg",
          "caption": "Prologue, 1:02 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-13.jpg",
          "caption": "Prologue, 1:12 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-14.jpg",
          "caption": "Prologue, 1:15 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-15.jpg",
          "caption": "Prologue, 1:21 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-16.jpg",
          "caption": "Prologue, 1:30 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-17.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-18.jpg",
          "caption": "Prologue, 1:42 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-19.jpg",
          "caption": "Prologue, 1:45 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-20.jpg",
          "caption": "Prologue, 1:52 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-21.jpg",
          "caption": "Prologue, 1:59 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-22.jpg",
          "caption": "Prologue, 2:02 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-23.jpg",
          "caption": "Prologue, 2:11 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-24.jpg",
          "caption": "Prologue, 2:14 into the run, turning round"
        },
        {
          "src": "images/builds/lowmem/prologue-25.jpg",
          "caption": "Prologue, 2:21 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-26.jpg",
          "caption": "Prologue, 2:32 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-27.jpg",
          "caption": "Prologue, 2:41 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-28.jpg",
          "caption": "Prologue, 2:51 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-29.jpg",
          "caption": "Prologue, 3:01 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-30.jpg",
          "caption": "Prologue, 3:11 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-31.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-32.jpg",
          "caption": "Prologue, 3:32 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-33.jpg",
          "caption": "Prologue, 3:42 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-34.jpg",
          "caption": "Prologue, 3:52 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-35.jpg",
          "caption": "Prologue, 4:01 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-36.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-37.jpg",
          "caption": "Prologue, 4:21 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-38.jpg",
          "caption": "Prologue, 4:31 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-39.jpg",
          "caption": "Prologue, 4:41 into the run"
        },
        {
          "src": "images/builds/lowmem/prologue-40.jpg",
          "caption": "Prologue, 4:52 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-02.jpg",
          "caption": "Open world, 0:10 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-03.jpg",
          "caption": "Open world, 0:20 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-04.jpg",
          "caption": "Open world, 0:30 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-05.jpg",
          "caption": "Open world, 0:40 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-06.jpg",
          "caption": "Open world, 0:51 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-07.jpg",
          "caption": "Open world, 1:01 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-08.jpg",
          "caption": "Open world, 1:10 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-09.jpg",
          "caption": "Open world, 1:20 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-10.jpg",
          "caption": "Open world, 1:30 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-11.jpg",
          "caption": "Open world, 1:40 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-12.jpg",
          "caption": "Open world, 1:50 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-13.jpg",
          "caption": "Open world, 2:01 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-14.jpg",
          "caption": "Open world, 2:10 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-15.jpg",
          "caption": "Open world, 2:20 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-16.jpg",
          "caption": "Open world, 2:30 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-17.jpg",
          "caption": "Open world, 2:40 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-18.jpg",
          "caption": "Open world, 2:51 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-19.jpg",
          "caption": "Open world, 3:00 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-20.jpg",
          "caption": "Open world, 3:10 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-21.jpg",
          "caption": "Open world, 3:20 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-24.jpg",
          "caption": "Open world, 3:51 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-25.jpg",
          "caption": "Open world, 4:00 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-26.jpg",
          "caption": "Open world, 4:10 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-27.jpg",
          "caption": "Open world, 4:20 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-29.jpg",
          "caption": "Open world, 4:40 into the run"
        },
        {
          "src": "images/builds/lowmem/open-world-30.jpg",
          "caption": "Open world, 4:50 into the run"
        }
      ]
    },
    {
      "name": "Miranda",
      "author": "OBERON-gg",
      "avatar": "https://github.com/OBERON-gg.png?size=88",
      "score": 65,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/OBERON-gg/miranda",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "Fork of VIctory-NVIDIA with crash fixes and offline shader checks. Fast, with a clean picture.",
      "details": "Based on trustno1-coder's VIctory-NVIDIA with its history kept. Adds fixes for presenter lock-ups, an offline shader comparison tool and a frame recorder for diagnostics, with DLSS and frame generation from upstream.",
      "metrics": {
        "story": "N/A",
        "stability": "71%",
        "graphics": "70%",
        "fps": "17"
      },
      "pros": [
        "Clean picture in the prologue and the open world, no broken textures seen.",
        "About 15 fps in the prologue and 11 fps in the open world under load."
      ],
      "cons": [
        "Ran out of memory and crashed once during testing.",
        "Frequent frame drops in busy scenes; video memory nearly full on 8 GB cards."
      ],
      "images": [
        {
          "src": "images/builds/miranda/test-01.webp",
          "caption": "Open world, street walk"
        },
        {
          "src": "images/builds/miranda/test-02.webp",
          "caption": "Open world, street walk"
        },
        {
          "src": "images/builds/miranda/test-03.webp",
          "caption": "Open world, street walk"
        }
      ]
    },
    {
      "name": "Project Echidna",
      "author": "fauxn9",
      "avatar": "https://github.com/fauxn9.png?size=88",
      "score": 63,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/fauxn9/Project-Echidna",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "Made for low-end PCs: a Leonida fork tuned for a 6 GB RTX 2060 with 16 GB of RAM, aiming at a steady 30 fps on the Series S profile. The lightest on video memory of the low-end builds tested, no crashes, but shaders compiling during play cause white frames and stalls.",
      "details": "Performance fork of the Leonida Direct3D 12 runtime (VIctory lineage), developed for one fixed PC: Core i7-10700K, RTX 2060 6 GB, 16 GB of RAM, PCIe 3.0. The author reports 24-26 fps in calm scenes and 14-19 fps in busy ones on that PC, with dips to 4-10 fps at loading transitions when Windows pages memory to the SSD; the stated goal, a steady 30 fps, is not reached yet. The README's rule is that no change may cost RAM for frame rate, and it says the game alone commits 17.4-17.8 GB. Tested from source (f360d50) with the author's 720p Series S launcher and the README's settings for 6 GB cards and 16 GB of RAM, the game's own upscaler, no frame generation, on the 8 GB test card with 32 GB of RAM. It ran without the launcher's shader precompile pass, so first-time shader compiles showed up during the measured prologue. Video memory peaked at 6.8 GB, the lowest of the low-end builds tested; RAM averaged about 20 GB, with a peak of 22.6 GB.",
      "metrics": {
        "story": "N/A",
        "stability": "70%",
        "graphics": "72%",
        "fps": "15"
      },
      "pros": [
        "No crashes in testing; both saves load and run the full five minutes.",
        "About 15 fps on average: 15.7 in the prologue (up to 31) and 13.9 in the open world (up to 21).",
        "Lowest video memory of the low-end builds: peak 6.8 GB on the Series S profile at 720p.",
        "Clean picture in the open world once the shaders are compiled, faces drawn.",
        "Settings documented for 6 GB cards and 16 GB of RAM (texture budget, staging reserve, memory windows)."
      ],
      "cons": [
        "Shaders compiling during play: white frames and stalls to 0 fps in the prologue.",
        "High RAM use: about 20 GB on average here; on a 16 GB PC the author reports dips while Windows pages to the SSD.",
        "720p with the game's own upscaler: softer picture than the DLSS builds.",
        "The RTX 2060 6 GB / 16 GB results are the author's own; we tested on an 8 GB card with 32 GB of RAM."
      ],
      "images": [
        {
          "src": "images/builds/echidna/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-02.jpg",
          "caption": "Prologue, 0:01 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-03.jpg",
          "caption": "Prologue, 0:10 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-04.jpg",
          "caption": "Prologue, 0:14 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-05.jpg",
          "caption": "Prologue, 0:21 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-06.jpg",
          "caption": "Prologue, 0:29 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-07.jpg",
          "caption": "Prologue, 0:31 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-08.jpg",
          "caption": "Prologue, 0:41 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-09.jpg",
          "caption": "Prologue, 0:44 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-10.jpg",
          "caption": "Prologue, 0:51 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-11.jpg",
          "caption": "Prologue, 0:58 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-12.jpg",
          "caption": "Prologue, 1:01 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-13.jpg",
          "caption": "Prologue, 1:11 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-14.jpg",
          "caption": "Prologue, 1:15 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-15.jpg",
          "caption": "Prologue, 1:21 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-16.jpg",
          "caption": "Prologue, 1:29 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-17.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-18.jpg",
          "caption": "Prologue, 1:41 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-19.jpg",
          "caption": "Prologue, 1:44 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-20.jpg",
          "caption": "Prologue, 1:51 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-21.jpg",
          "caption": "Prologue, 2:00 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-22.jpg",
          "caption": "Prologue, 2:01 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-23.jpg",
          "caption": "Prologue, 2:11 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-24.jpg",
          "caption": "Prologue, 2:14 into the run, turning round"
        },
        {
          "src": "images/builds/echidna/prologue-25.jpg",
          "caption": "Prologue, 2:21 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-26.jpg",
          "caption": "Prologue, 2:31 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-27.jpg",
          "caption": "Prologue, 2:41 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-28.jpg",
          "caption": "Prologue, 2:51 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-29.jpg",
          "caption": "Prologue, 3:01 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-30.jpg",
          "caption": "Prologue, 3:12 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-31.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-32.jpg",
          "caption": "Prologue, 3:31 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-33.jpg",
          "caption": "Prologue, 3:41 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-34.jpg",
          "caption": "Prologue, 3:52 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-35.jpg",
          "caption": "Prologue, 4:01 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-36.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-37.jpg",
          "caption": "Prologue, 4:21 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-38.jpg",
          "caption": "Prologue, 4:32 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-39.jpg",
          "caption": "Prologue, 4:41 into the run"
        },
        {
          "src": "images/builds/echidna/prologue-40.jpg",
          "caption": "Prologue, 4:51 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-02.jpg",
          "caption": "Open world, 0:10 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-03.jpg",
          "caption": "Open world, 0:19 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-04.jpg",
          "caption": "Open world, 0:30 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-05.jpg",
          "caption": "Open world, 0:40 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-06.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-07.jpg",
          "caption": "Open world, 1:00 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-08.jpg",
          "caption": "Open world, 1:10 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-09.jpg",
          "caption": "Open world, 1:20 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-10.jpg",
          "caption": "Open world, 1:30 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-11.jpg",
          "caption": "Open world, 1:39 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-12.jpg",
          "caption": "Open world, 1:49 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-13.jpg",
          "caption": "Open world, 2:00 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-14.jpg",
          "caption": "Open world, 2:10 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-15.jpg",
          "caption": "Open world, 2:20 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-16.jpg",
          "caption": "Open world, 2:30 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-17.jpg",
          "caption": "Open world, 2:39 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-18.jpg",
          "caption": "Open world, 2:49 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-19.jpg",
          "caption": "Open world, 2:59 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-20.jpg",
          "caption": "Open world, 3:10 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-21.jpg",
          "caption": "Open world, 3:20 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-24.jpg",
          "caption": "Open world, 3:50 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-25.jpg",
          "caption": "Open world, 4:00 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-26.jpg",
          "caption": "Open world, 4:10 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-27.jpg",
          "caption": "Open world, 4:20 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-28.jpg",
          "caption": "Open world, 4:29 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-29.jpg",
          "caption": "Open world, 4:39 into the run"
        },
        {
          "src": "images/builds/echidna/open-world-30.jpg",
          "caption": "Open world, 4:50 into the run"
        }
      ]
    },
    {
      "name": "VIctory Bogdy",
      "author": "ByBogdy",
      "avatar": "https://github.com/ByBogdy.png?size=88",
      "score": 60,
      "status": "In-Game",
      "vendor": "amd",
      "os": "windows",
      "verified": false,
      "url": "https://github.com/ByBogdy/victory-bogdy",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "AMD-focused VIctory fork. The current average FPS is unavailable; historical Beta.15 results are retained in the benchmark details.",
      "details": "The current BuildWatch average FPS metric is N/A. The following are historical developer-reported short sessions on a Ryzen 5 3600X (6 cores), RX 9060 XT 16 GB, 64 GB RAM and Windows 11, using the Series S profile, AMD FSR Quality and FSR 3 Frame Generation x2. Real FPS excludes generated frames; the displayed FPS with frame generation is roughly double. Beta.15: 22.8 real FPS, 43.9 ms frame time, 70.7 ms p95, 26 frames over 100 ms in a roughly 4-5 minute session, and about 26 FPS in cutscenes. Beta.14: 18.8 FPS and 53.2 ms; beta.13: 16.5 FPS and 60.6 ms. With optional RT LITE, beta.15 reached 19.2 real FPS, 52.0 ms frame time, 84.3 ms p95, 66 frames over 100 ms and about 20-21 FPS in cutscenes. Zero crashes and GPU errors were reported in the supplied test runs. Beta.16 is described as adding sharper textures while in testing; no beta.16 performance benchmark was supplied. The CPU is reported as the current limit, with the GPU waiting about 25-30% of each frame. These results cover one PC and short sessions; performance will vary. <a href=\"https://github.com/ByBogdy/victory-bogdy/releases\" target=\"_blank\" rel=\"noopener noreferrer\">Official release downloads</a>.",
      "metrics": {
        "story": "N/A",
        "stability": "50%",
        "graphics": "70%",
        "fps": "N/A"
      },
      "pros": [
        "Historical Beta.15 testing reported 22.8 real FPS, a 6.3 FPS (about 38%) gain over beta.13; the current average FPS metric remains N/A.",
        "No crashes or GPU errors were reported in the tested runs.",
        "FSR Quality and x2 Frame Generation are available; generated frames are not counted in the real-FPS results."
      ],
      "cons": [
        "Historical Beta.15 results remained below 30 real FPS; no comparable current average is available.",
        "Frame pacing remains uneven: 70.7 ms p95 and 26 frames over 100 ms in a roughly 4-5 minute session.",
        "Results are developer-reported from one PC and short sessions; the CPU is currently the reported performance limit.",
        "Optional RT LITE lowers beta.15 to 19.2 real FPS and produced 66 frames over 100 ms in the supplied session."
      ]
    },
    {
      "name": "hyphen",
      "author": "fxceless",
      "avatar": "https://github.com/fxceless.png?size=88",
      "score": 60,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/fxceless/victory-fork",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "VIctory fork rebased on VIctory-NVIDIA with water fixes. Fastest NVIDIA build tested and no crashes, but the prologue has visible rendering faults.",
      "details": "fxceless's fork now builds on trustno1-coder's VIctory-NVIDIA (959dcaf) plus five shader fixes that let the water's own lighting run on 32-lane cards. Its own launcher turns the game's ray tracing on by default; it was tested with ray tracing off, like the other builds.",
      "metrics": {
        "story": "N/A",
        "stability": "80%",
        "graphics": "63%",
        "fps": "19"
      },
      "pros": [
        "Fastest NVIDIA build tested: about 16 fps on average, 17 in the prologue and 12 in the open world under load.",
        "No crashes or freezes in testing; the prologue plays on past the cell into the prison corridors.",
        "Open world renders cleanly apart from one odd shadow."
      ],
      "cons": [
        "Prologue rendering faults: glowing white-purple eyes in cutscenes, a near-black hoodie and face, and white speckle noise in the bar scene.",
        "About 13% of draws skipped in the prologue (missing pipelines).",
        "Video memory nearly full on 8 GB cards; some textures don't fit.",
        "Ray tracing (its own default) costs a lot of speed."
      ],
      "images": [
        {
          "src": "images/builds/hyphen/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-02.jpg",
          "caption": "Prologue, 0:10 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-03.jpg",
          "caption": "Prologue, 0:20 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-04.jpg",
          "caption": "Prologue, 0:31 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-05.jpg",
          "caption": "Prologue, 0:40 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-06.jpg",
          "caption": "Prologue, 0:51 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-07.jpg",
          "caption": "Prologue, 1:00 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-08.jpg",
          "caption": "Prologue, 1:10 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-09.jpg",
          "caption": "Prologue, 1:20 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-10.jpg",
          "caption": "Prologue, 1:30 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-11.jpg",
          "caption": "Prologue, 1:40 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-12.jpg",
          "caption": "Prologue, 1:50 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-13.jpg",
          "caption": "Prologue, 2:00 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-14.jpg",
          "caption": "Prologue, 2:11 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-15.jpg",
          "caption": "Prologue, 2:20 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-16.jpg",
          "caption": "Prologue, 2:30 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-17.jpg",
          "caption": "Prologue, 2:40 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-18.jpg",
          "caption": "Prologue, 2:51 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-19.jpg",
          "caption": "Prologue, 3:00 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-20.jpg",
          "caption": "Prologue, 3:10 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-21.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-22.jpg",
          "caption": "Prologue, 3:30 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-23.jpg",
          "caption": "Prologue, 3:41 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-24.jpg",
          "caption": "Prologue, 3:50 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-25.jpg",
          "caption": "Prologue, 4:00 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-26.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-27.jpg",
          "caption": "Prologue, 4:20 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-28.jpg",
          "caption": "Prologue, 4:30 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-29.jpg",
          "caption": "Prologue, 4:41 into the run"
        },
        {
          "src": "images/builds/hyphen/prologue-30.jpg",
          "caption": "Prologue, 4:50 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-02.jpg",
          "caption": "Open world, 0:11 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-03.jpg",
          "caption": "Open world, 0:20 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-04.jpg",
          "caption": "Open world, 0:30 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-05.jpg",
          "caption": "Open world, 0:40 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-06.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-07.jpg",
          "caption": "Open world, 1:01 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-08.jpg",
          "caption": "Open world, 1:10 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-09.jpg",
          "caption": "Open world, 1:20 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-10.jpg",
          "caption": "Open world, 1:31 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-11.jpg",
          "caption": "Open world, 1:40 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-12.jpg",
          "caption": "Open world, 1:51 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-13.jpg",
          "caption": "Open world, 2:00 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-14.jpg",
          "caption": "Open world, 2:10 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-15.jpg",
          "caption": "Open world, 2:21 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-16.jpg",
          "caption": "Open world, 2:30 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-17.jpg",
          "caption": "Open world, 2:40 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-18.jpg",
          "caption": "Open world, 2:51 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-19.jpg",
          "caption": "Open world, 3:00 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-20.jpg",
          "caption": "Open world, 3:10 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-21.jpg",
          "caption": "Open world, 3:21 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-24.jpg",
          "caption": "Open world, 3:51 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-25.jpg",
          "caption": "Open world, 4:00 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-26.jpg",
          "caption": "Open world, 4:10 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-27.jpg",
          "caption": "Open world, 4:21 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-29.jpg",
          "caption": "Open world, 4:41 into the run"
        },
        {
          "src": "images/builds/hyphen/open-world-30.jpg",
          "caption": "Open world, 4:50 into the run"
        }
      ]
    },
    {
      "name": "Whiplash",
      "author": "DexNom Team",
      "avatar": "favicon.png",
      "score": 55,
      "status": "In-Game",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "#",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "High-end private build targeting 1:1 console parity.",
      "details": "Project Whiplash is a restricted access effort focusing on reaching visual and performance parity with the Xbox Series X version. It targets 1440p native rendering with advanced ray tracing optimizations for both NVIDIA and AMD hardware.",
      "metrics": {
        "story": "N/A",
        "stability": "80%",
        "graphics": "90%",
        "fps": "12"
      },
      "pros": [
        "Targeting 1:1 visual match with Xbox Series X version.",
        "Unified optimizations for both NVIDIA and AMD architectures.",
        "Experimental 1440p native rendering support."
      ],
      "cons": [
        "shit fps",
        "not ready yet at all."
      ]
    },
    {
      "name": "VIctory-RTX3050-4gb",
      "author": "ImTaneax",
      "avatar": "https://github.com/ImTaneax.png?size=88",
      "score": 54,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/ImTaneax/VIctory-RTX3050-4gb",
      "updated": "2026-12-07T17:39:00Z",
      "desc": "Made for low-end PCs: a VIctory fork tuned for 4 GB NVIDIA laptops with 16 GB of RAM. Runs without crashing, but slowly, and people are missing their faces: only their hair is drawn, and the player has no head.",
      "details": "Built on snre-fluar's RTX 3050 laptop fork with parts from VIctory-NVIDIA, Whiplash-NVIDIA, foxhound and other forks. Tested with the author's own DLSS start (no frame generation) on the Series S profile, DLSS Quality instead of the author's Balanced. Not tested on a low-end PC yet: on the 8 GB test card its low-memory settings (for 6 GB of video memory or less and 20 GB of RAM or less) do not switch on.",
      "metrics": {
        "story": "N/A",
        "stability": "80%",
        "graphics": "70%",
        "fps": "5"
      },
      "pros": [
        "No crashes or freezes in testing; both saves load in about 70 to 80 seconds.",
        "About 5 fps on average: 6.2 in the prologue (up to 13) and 4.3 in the open world.",
        "DLSS works on the Series S profile."
      ],
      "cons": [
        "Heads and faces are not drawn: only hair shows, and the player has no head in the open world.",
        "The picture stays black for the first minute and a half in the world; people look see-through in later prologue scenes and some branches are solid black.",
        "Slow: about 5 fps on an 8 GB card, with frequent drops.",
        "Made for low-end PCs (4 GB of video memory, 16 GB of RAM), but not tested on one yet.",
        "Video memory nearly full on 8 GB cards; about 4% of draws skipped."
      ],
      "images": [
        {
          "src": "images/builds/rtx3050-4gb/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-02.jpg",
          "caption": "Prologue, 0:01 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-03.jpg",
          "caption": "Prologue, 0:11 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-04.jpg",
          "caption": "Prologue, 0:14 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-05.jpg",
          "caption": "Prologue, 0:22 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-06.jpg",
          "caption": "Prologue, 0:30 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-07.jpg",
          "caption": "Prologue, 0:31 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-08.jpg",
          "caption": "Prologue, 0:41 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-09.jpg",
          "caption": "Prologue, 0:44 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-10.jpg",
          "caption": "Prologue, 0:52 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-11.jpg",
          "caption": "Prologue, 1:00 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-12.jpg",
          "caption": "Prologue, 1:01 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-13.jpg",
          "caption": "Prologue, 1:12 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-14.jpg",
          "caption": "Prologue, 1:15 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-15.jpg",
          "caption": "Prologue, 1:22 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-16.jpg",
          "caption": "Prologue, 1:30 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-17.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-18.jpg",
          "caption": "Prologue, 1:41 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-19.jpg",
          "caption": "Prologue, 1:44 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-20.jpg",
          "caption": "Prologue, 1:52 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-21.jpg",
          "caption": "Prologue, 1:59 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-22.jpg",
          "caption": "Prologue, 2:01 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-23.jpg",
          "caption": "Prologue, 2:12 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-24.jpg",
          "caption": "Prologue, 2:15 into the run, turning round"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-25.jpg",
          "caption": "Prologue, 2:21 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-26.jpg",
          "caption": "Prologue, 2:32 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-27.jpg",
          "caption": "Prologue, 2:41 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-28.jpg",
          "caption": "Prologue, 2:52 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-29.jpg",
          "caption": "Prologue, 3:01 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-30.jpg",
          "caption": "Prologue, 3:12 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-31.jpg",
          "caption": "Prologue, 3:22 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-32.jpg",
          "caption": "Prologue, 3:31 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-33.jpg",
          "caption": "Prologue, 3:42 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-34.jpg",
          "caption": "Prologue, 3:51 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-35.jpg",
          "caption": "Prologue, 4:02 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-36.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-37.jpg",
          "caption": "Prologue, 4:22 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-38.jpg",
          "caption": "Prologue, 4:32 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-39.jpg",
          "caption": "Prologue, 4:42 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/prologue-40.jpg",
          "caption": "Prologue, 4:52 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-02.jpg",
          "caption": "Open world, 0:11 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-03.jpg",
          "caption": "Open world, 0:20 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-04.jpg",
          "caption": "Open world, 0:31 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-05.jpg",
          "caption": "Open world, 0:41 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-06.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-07.jpg",
          "caption": "Open world, 1:00 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-08.jpg",
          "caption": "Open world, 1:11 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-09.jpg",
          "caption": "Open world, 1:20 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-10.jpg",
          "caption": "Open world, 1:31 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-11.jpg",
          "caption": "Open world, 1:40 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-12.jpg",
          "caption": "Open world, 1:51 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-13.jpg",
          "caption": "Open world, 2:00 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-14.jpg",
          "caption": "Open world, 2:11 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-15.jpg",
          "caption": "Open world, 2:21 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-16.jpg",
          "caption": "Open world, 2:31 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-17.jpg",
          "caption": "Open world, 2:41 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-18.jpg",
          "caption": "Open world, 2:51 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-19.jpg",
          "caption": "Open world, 3:01 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-20.jpg",
          "caption": "Open world, 3:11 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-21.jpg",
          "caption": "Open world, 3:21 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-24.jpg",
          "caption": "Open world, 3:51 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-25.jpg",
          "caption": "Open world, 4:00 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-26.jpg",
          "caption": "Open world, 4:11 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-27.jpg",
          "caption": "Open world, 4:21 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-28.jpg",
          "caption": "Open world, 4:31 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-29.jpg",
          "caption": "Open world, 4:40 into the run"
        },
        {
          "src": "images/builds/rtx3050-4gb/open-world-30.jpg",
          "caption": "Open world, 4:51 into the run"
        }
      ]
    }
  ]
};
