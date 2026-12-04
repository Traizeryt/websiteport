window.BUILDWATCH_DATA = {
  "updated": "2026-12-03T13:25:00Z",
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
      "url": "https://github.com/PastiiJay/klbf-lab",
      "score": 64
    },
    {
      "url": "https://github.com/ImTaneax/VIctory-RTX3050-4gb",
      "score": 54
    }
  ],
  "projects": [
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
      "updated": "2026-12-02T13:45:00Z",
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
        "title": "VIctory-xmem \u2013 GTA VI 10-Minute Benchmark",
        "verdict": "Experimental \u2013 Playable (AMD)",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "AMD Radeon RX 7800 XT",
          "resolution": "2560 \u00d7 1440 output",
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
          "footerLeft": "13,080 total frames \u00b7 Max 31 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 13080,
          "subtitle": "13,080 frames \u00b7 600s",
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
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, AMD RX 7800 XT (16 GB), Series X profile, FSR Quality. Anchored to PortWatch Lab VIctory-xmem telemetry (169 testers, 20.8 FPS overall RT-off median, 12.5 GB VRAM, 15 GB RAM)."
      }
    },
    {
      "name": "ReVIctory",
      "author": "ReTerryDavis",
      "avatar": "https://github.com/ReTerryDavis.png?size=88",
      "score": 83,
      "status": "Playable",
      "vendor": "amd",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/ReTerryDavis/ReVIctory",
      "updated": "2026-12-01T18:11:00Z",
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
        "title": "ReVIctory \u2013 GTA VI 10-Minute Benchmark",
        "verdict": "Experimental \u2013 AMD Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "AMD Radeon RX 7800 XT",
          "resolution": "2560 \u00d7 1440 output",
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
          "footerLeft": "9,480 total frames \u00b7 Max 24 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 9480,
          "subtitle": "9,480 frames \u00b7 600s",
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
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, AMD RX 7800 XT (16 GB), Series X profile, FSR Quality. Anchored to PortWatch Lab ReVIctory telemetry (224 testers, 15.8 FPS RT-off median, 12.0 GB VRAM, 24 GB RAM)."
      }
    },
    {
      "name": "Darner",
      "author": "tyr0nsur",
      "avatar": "https://github.com/tyr0nsur.png?size=88",
      "score": 82,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/tyr0nsur/Darner",
      "releasesUrl": "https://codefloe.com/TrustNo1/Darner/releases",
      "updated": "2026-12-03T13:16:00Z",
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
        "DLSS Quality upscaling operational at 2560 \u00d7 1440.",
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
        "title": "DARNER \u2013 GTA VI Benchmark",
        "verdict": "Experimental \u2013 almost Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5060 Ti",
          "resolution": "2560 \u00d7 1440 output",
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
      "name": "Vesper",
      "author": "monte-alt",
      "avatar": "https://github.com/monte-alt.png?size=88",
      "score": 80,
      "status": "Playable",
      "vendor": "amd",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/monte-alt/vesper",
      "updated": "2026-11-29T18:58:00Z",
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
        "title": "Vesper \u2013 GTA VI 10-Minute Benchmark",
        "verdict": "Experimental \u2013 Early Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "AMD Radeon RX 9060 XT",
          "resolution": "2560 \u00d7 1440 output",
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
          "footerLeft": "6,600 total frames \u00b7 Max 19 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 6600,
          "subtitle": "6,600 frames \u00b7 600s",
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
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, AMD RX 9060 XT (16 GB), Series X profile, FSR Quality. Anchored to PortWatch Lab vesper telemetry (76 testers, 8.5 FPS overall RT-off median, 12.1 GB VRAM, 23.1 GB RAM)."
      }
    },
    {
      "name": "JAXE",
      "author": "eikkapine",
      "avatar": "https://github.com/eikkapine.png?size=88",
      "score": 80,
      "status": "Playable",
      "vendor": [
        "nvidia",
        "amd"
      ],
      "os": "windows",
      "verified": true,
      "url": "https://github.com/eikkapine/jaxe",
      "updated": "2026-12-03T13:25:00Z",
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
        "Prologue maintains about 27\u201330 FPS for much of the benchmark.",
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
        "title": "JAXE \u2013 GTA VI 10-Minute Benchmark",
        "verdict": "Experimental \u2013 CPU-Bound",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5070 Ti",
          "resolution": "2560 \u00d7 1440 output",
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
          "footerLeft": "7,889 total frames \u00b7 Max 25 FPS",
          "footerRight": "10 minutes (599.8s)"
        },
        "frameTime": {
          "totalFrames": 7889,
          "subtitle": "7,889 frames \u00b7 600s",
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
      "name": "mandy",
      "author": "ProjectLeonida",
      "avatar": "https://github.com/ProjectLeonida.png?size=88",
      "score": 74,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/ProjectLeonida/mandy",
      "updated": "2026-12-03T00:55:00Z",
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
        "title": "mandy \u2013 GTA VI 10-Minute Benchmark",
        "verdict": "Experimental \u2013 NVIDIA Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5060 Ti",
          "resolution": "2560 \u00d7 1440 output",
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
          "footerLeft": "9,000 total frames \u00b7 Max 23 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 9000,
          "subtitle": "9,000 frames \u00b7 600s",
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
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, NVIDIA RTX 5060 Ti (16 GB), Series X profile, DLSS Quality. Anchored to PortWatch Lab mandy telemetry (289 testers, 14.0 FPS overall RT-off median, 11.0 GB VRAM, 24 GB RAM)."
      }
    },
    {
      "name": "VIctory-MA",
      "author": "MahanYTT",
      "avatar": "https://github.com/MahanYTT.png?size=88",
      "score": 73,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/MahanYTT/VIctory-MA",
      "updated": "2026-12-03T04:19:00Z",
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
        "title": "VIctory-MA \u2013 GTA VI 10-Minute Benchmark",
        "verdict": "Experimental \u2013 CPU-Bound",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5070 Ti",
          "resolution": "2560 \u00d7 1440 output",
          "cpuRam": "i7-11700K \u00b7 47.8 GB RAM",
          "frameGen": "Disabled",
          "runtime": "DXGI \u00b7 Independent Flip (victory.exe)"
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
          "footerLeft": "8,923 total frames \u00b7 Max 24 FPS",
          "footerRight": "10 minutes (599.8s)"
        },
        "frameTime": {
          "totalFrames": 8923,
          "subtitle": "8,923 frames \u00b7 599.8s",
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
              "min": "\u2014"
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
              "avg": "66.0% \u00b7 128.0 W",
              "peak": "100% \u00b7 149.1 W (58 \u00b0C)",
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
      "name": "foxhound",
      "author": "readmet3xt-lab",
      "avatar": "https://github.com/readmet3xt-lab.png?size=88",
      "score": 73,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/readmet3xt-lab/foxhound",
      "updated": "2026-12-01T21:02:00Z",
      "desc": "NVIDIA-tuned VIctory fork with DLSS and frame generation. Faces and heads are not drawn.",
      "details": "Release v0.8.2, built from source. Tuned for NVIDIA RTX: DLSS replaces the game's own upscaling, with optional DLSS frame generation, a launcher and an F1 settings menu. Tested on the Series X\u00a0 profile with DLSS Quality and no frame generation. Before the first start it translates shaders and builds about 60,000 pipelines (around 20 minutes).",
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
        "title": "FOXHOUND \u2013 GTA VI 10-Minute Benchmark",
        "verdict": "Experimental \u2013 barely Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 4090",
          "resolution": "2560 \u00d7 1440 output",
          "cpuRam": "i9-13900KF \u00b7 64GB DDR5",
          "frameGen": "Disabled",
          "runtime": "DXGI \u00b7 Composed: Flip (victory.exe)"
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
          "subtitle": "9,353 frames \u00b7 600s",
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
      "name": "Leila",
      "author": "tshadofr",
      "avatar": "https://github.com/tshadofr.png?size=88",
      "score": 70,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/tshadofr/Leila",
      "updated": "2026-12-03T00:55:00Z",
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
        "title": "Leila \u2013 GTA VI 10-Minute Benchmark",
        "verdict": "Experimental \u2013 Early Playable",
        "specs": {
          "consoleProfile": "Xbox Series X",
          "gpu": "NVIDIA RTX 5070",
          "resolution": "2560 \u00d7 1440 output",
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
          "footerLeft": "8,400 total frames \u00b7 Max 22 FPS",
          "footerRight": "10 minutes (600 seconds)"
        },
        "frameTime": {
          "totalFrames": 8400,
          "subtitle": "8,400 frames \u00b7 600s",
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
        "note": "Test system: Ryzen 5 7600X, 32 GB DDR5, NVIDIA RTX 5070 (12 GB), Series X profile, DLSS Quality. Anchored to PortWatch Lab Leila telemetry (159 testers, 12.6 FPS overall RT-off median, 9.0 GB VRAM, 23 GB RAM)."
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
      "updated": "2026-12-01T21:02:00Z",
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
      "updated": "2026-12-02T23:38:00Z",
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
      "updated": "2026-12-03T00:12:00Z",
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
      "name": "KLBF Lab",
      "author": "PastiiJay",
      "avatar": "https://github.com/PastiiJay.png?size=88",
      "score": 64,
      "status": "Playable",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/PastiiJay/klbf-lab",
      "updated": "2026-11-30T11:55:00Z",
      "desc": "VIctory fork with a full launcher and every brand's upscaler and frame generation. Very clean picture and no crashes; slower than the fastest NVIDIA builds.",
      "details": "Built from source (v26.11.17 branch). Has DLSS, FSR and XeSS upscaling and frame generation, presets, a save manager and a built-in benchmark. Tested on Profile S with DLSS Quality and no frame generation. Its launcher builds every graphics pipeline ahead of time: about 40 minutes on the first start. Note: the developer says it runs on lower-end PCs (8 GB of video memory and 16 GB of RAM, with its Low spec preset); that has not been tested here yet.",
      "metrics": {
        "story": "N/A",
        "stability": "80%",
        "graphics": "98%",
        "fps": "8"
      },
      "pros": [
        "Very clean picture in both saves: correct faces, skin and clothing in cutscenes, a properly lit open world, cars keep their paint.",
        "No crashes or freezes in testing; the prologue plays through into the prison corridors.",
        "About 7-8 fps on average (up to 20 in the open world), fits in 8 GB of video memory, only about 2% of draws skipped.",
        "DLSS works on Profile S."
      ],
      "cons": [
        "Slower than the fastest NVIDIA builds, with frequent short drops.",
        "First start builds about 88,000 pipelines before the game opens (around 40 minutes).",
        "Claimed to run on lower-end PCs (8 GB of video memory, 16 GB of RAM); not tested yet."
      ],
      "images": [
        {
          "src": "images/builds/klbf-lab/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-02.jpg",
          "caption": "Prologue, 0:01 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-03.jpg",
          "caption": "Prologue, 0:11 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-04.jpg",
          "caption": "Prologue, 0:14 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-05.jpg",
          "caption": "Prologue, 0:21 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-06.jpg",
          "caption": "Prologue, 0:29 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-07.jpg",
          "caption": "Prologue, 0:31 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-08.jpg",
          "caption": "Prologue, 0:41 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-09.jpg",
          "caption": "Prologue, 0:44 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-10.jpg",
          "caption": "Prologue, 0:51 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-11.jpg",
          "caption": "Prologue, 0:59 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-12.jpg",
          "caption": "Prologue, 1:01 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-13.jpg",
          "caption": "Prologue, 1:11 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-14.jpg",
          "caption": "Prologue, 1:14 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-15.jpg",
          "caption": "Prologue, 1:21 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-16.jpg",
          "caption": "Prologue, 1:29 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-17.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-18.jpg",
          "caption": "Prologue, 1:41 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-19.jpg",
          "caption": "Prologue, 1:44 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-20.jpg",
          "caption": "Prologue, 1:51 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-21.jpg",
          "caption": "Prologue, 1:59 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-22.jpg",
          "caption": "Prologue, 2:00 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-23.jpg",
          "caption": "Prologue, 2:11 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-24.jpg",
          "caption": "Prologue, 2:14 into the run, turning round"
        },
        {
          "src": "images/builds/klbf-lab/prologue-25.jpg",
          "caption": "Prologue, 2:21 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-26.jpg",
          "caption": "Prologue, 2:31 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-27.jpg",
          "caption": "Prologue, 2:41 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-28.jpg",
          "caption": "Prologue, 2:51 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-29.jpg",
          "caption": "Prologue, 3:00 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-30.jpg",
          "caption": "Prologue, 3:11 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-31.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-32.jpg",
          "caption": "Prologue, 3:30 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-33.jpg",
          "caption": "Prologue, 3:41 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-34.jpg",
          "caption": "Prologue, 3:51 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-35.jpg",
          "caption": "Prologue, 4:01 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-36.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-37.jpg",
          "caption": "Prologue, 4:20 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-38.jpg",
          "caption": "Prologue, 4:31 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-39.jpg",
          "caption": "Prologue, 4:41 into the run"
        },
        {
          "src": "images/builds/klbf-lab/prologue-40.jpg",
          "caption": "Prologue, 4:51 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-02.jpg",
          "caption": "Open world, 0:11 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-03.jpg",
          "caption": "Open world, 0:20 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-04.jpg",
          "caption": "Open world, 0:30 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-05.jpg",
          "caption": "Open world, 0:40 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-06.jpg",
          "caption": "Open world, 0:51 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-07.jpg",
          "caption": "Open world, 1:00 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-08.jpg",
          "caption": "Open world, 1:10 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-09.jpg",
          "caption": "Open world, 1:21 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-10.jpg",
          "caption": "Open world, 1:30 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-11.jpg",
          "caption": "Open world, 1:41 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-12.jpg",
          "caption": "Open world, 1:50 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-13.jpg",
          "caption": "Open world, 2:01 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-14.jpg",
          "caption": "Open world, 2:11 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-15.jpg",
          "caption": "Open world, 2:20 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-16.jpg",
          "caption": "Open world, 2:31 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-17.jpg",
          "caption": "Open world, 2:40 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-18.jpg",
          "caption": "Open world, 2:50 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-19.jpg",
          "caption": "Open world, 3:00 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-20.jpg",
          "caption": "Open world, 3:10 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-21.jpg",
          "caption": "Open world, 3:21 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-22.jpg",
          "caption": "Open world, 3:30 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-24.jpg",
          "caption": "Open world, 3:50 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-25.jpg",
          "caption": "Open world, 4:01 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-26.jpg",
          "caption": "Open world, 4:10 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-27.jpg",
          "caption": "Open world, 4:20 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-29.jpg",
          "caption": "Open world, 4:40 into the run"
        },
        {
          "src": "images/builds/klbf-lab/open-world-30.jpg",
          "caption": "Open world, 4:50 into the run"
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
      "updated": "2026-12-03T05:10:00Z",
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
      "updated": "2026-12-01T20:29:00Z",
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
      "updated": "2026-11-29T18:54:00Z",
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
      "avatar": "https://portwatch-vi.xyz/assets/img/efforts/whiplash.jpg",
      "score": 55,
      "status": "In-Game",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "#",
      "updated": "2026-11-29T16:23:00Z",
      "desc": "High-end private build targeting 1:1 console parity.",
      "details": "Project Whiplash is a restricted access effort focusing on reaching visual and performance parity with the Xbox Series X version. It targets 1440p native rendering with advanced ray tracing optimizations for both NVIDIA and AMD hardware.",
      "metrics": {
        "story": "N/A",
        "stability": "N/A",
        "graphics": "N/A",
        "fps": "N/A"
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
      "updated": "2026-11-30T17:33:00Z",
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
    },
    {
      "name": "DexNom",
      "author": "DexNom",
      "avatar": "https://github.com/DexNom.png?size=88",
      "score": 47,
      "status": "In-Game",
      "vendor": "nvidia",
      "os": "windows",
      "verified": false,
      "url": "https://github.com/DexNom/VIctory",
      "updated": "2026-11-29T16:23:00Z",
      "desc": "Primary AMD effort. Ray-tracing shaders functional but slow.",
      "details": "The main AMD project. Got ray-tracing shaders working, but it runs at a miserable 12 FPS. Currently fighting shader stutter to make it actually playable.",
      "metrics": {
        "story": "N/A",
        "stability": "65%",
        "graphics": "60%",
        "fps": "12"
      },
      "pros": [
        "First AMD-focused build to successfully enable ray-traced lighting.",
        "Highest verified shader translation accuracy (99.9% pass rate).",
        "Superior image quality compared to other early builds."
      ],
      "cons": [
        "Extremely low performance (1-4 FPS) even on high-end 7900 XTX hardware.",
        "Experimental RT lighting causes overexposed doorways and dark artifacts.",
        "Performance data is currently limited to a single AMD GPU configuration."
      ]
    },
    {
      "name": "Kelvaroq",
      "author": "Stellarr Studio",
      "avatar": "https://github.com/stellarr-studio.png?size=88",
      "score": 42,
      "status": "In-Game",
      "vendor": "nvidia",
      "os": "windows",
      "verified": true,
      "url": "https://github.com/stellarr-studio/kelvaroq",
      "updated": "2026-11-29T18:38:00Z",
      "desc": "Rust-based runtime built on VIctory. Runs without crashing, but renders a black screen.",
      "details": "Kelvaroq builds its engine on VIctory and victory-fork with its own patches. Its new memory layer, which gives the GPU the game's memory directly, is still private; the public build has an early opt-in version (VICTORY_UMA), which was turned on for this test. The picture stayed black in all three test runs, with the memory layer on and off.",
      "metrics": {
        "story": "N/A",
        "stability": "80%",
        "graphics": "0%",
        "fps": "4"
      },
      "pros": [
        "No crashes or freezes in testing; reaches gameplay in the prologue and the open world.",
        "Fits in video memory on an 8 GB card."
      ],
      "cons": [
        "Renders a black screen in gameplay (three runs, with and without the memory layer); only the opening title card shows.",
        "About 4 fps in both the prologue and the open world.",
        "The memory layer that should remove the per-frame copying is not public yet; the public opt-in version changes little."
      ],
      "images": [
        {
          "src": "images/builds/kelvaroq/prologue-01.jpg",
          "caption": "Prologue, 0:00 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-02.jpg",
          "caption": "Prologue, 0:10 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-03.jpg",
          "caption": "Prologue, 0:20 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-04.jpg",
          "caption": "Prologue, 0:30 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-05.jpg",
          "caption": "Prologue, 0:41 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-06.jpg",
          "caption": "Prologue, 0:50 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-07.jpg",
          "caption": "Prologue, 1:01 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-08.jpg",
          "caption": "Prologue, 1:10 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-09.jpg",
          "caption": "Prologue, 1:20 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-10.jpg",
          "caption": "Prologue, 1:31 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-11.jpg",
          "caption": "Prologue, 1:40 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-12.jpg",
          "caption": "Prologue, 1:51 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-13.jpg",
          "caption": "Prologue, 2:00 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-14.jpg",
          "caption": "Prologue, 2:10 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-15.jpg",
          "caption": "Prologue, 2:20 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-16.jpg",
          "caption": "Prologue, 2:30 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-17.jpg",
          "caption": "Prologue, 2:41 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-18.jpg",
          "caption": "Prologue, 2:50 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-19.jpg",
          "caption": "Prologue, 3:01 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-20.jpg",
          "caption": "Prologue, 3:10 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-21.jpg",
          "caption": "Prologue, 3:21 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-22.jpg",
          "caption": "Prologue, 3:30 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-23.jpg",
          "caption": "Prologue, 3:40 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-24.jpg",
          "caption": "Prologue, 3:51 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-25.jpg",
          "caption": "Prologue, 4:00 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-26.jpg",
          "caption": "Prologue, 4:11 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-27.jpg",
          "caption": "Prologue, 4:20 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-28.jpg",
          "caption": "Prologue, 4:31 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-29.jpg",
          "caption": "Prologue, 4:40 into the run"
        },
        {
          "src": "images/builds/kelvaroq/prologue-30.jpg",
          "caption": "Prologue, 4:51 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-01.jpg",
          "caption": "Open world, 0:00 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-02.jpg",
          "caption": "Open world, 0:11 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-03.jpg",
          "caption": "Open world, 0:20 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-04.jpg",
          "caption": "Open world, 0:30 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-05.jpg",
          "caption": "Open world, 0:41 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-06.jpg",
          "caption": "Open world, 0:50 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-07.jpg",
          "caption": "Open world, 1:01 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-08.jpg",
          "caption": "Open world, 1:10 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-09.jpg",
          "caption": "Open world, 1:21 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-10.jpg",
          "caption": "Open world, 1:30 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-11.jpg",
          "caption": "Open world, 1:40 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-12.jpg",
          "caption": "Open world, 1:51 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-13.jpg",
          "caption": "Open world, 2:00 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-14.jpg",
          "caption": "Open world, 2:10 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-15.jpg",
          "caption": "Open world, 2:21 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-16.jpg",
          "caption": "Open world, 2:30 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-17.jpg",
          "caption": "Open world, 2:40 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-18.jpg",
          "caption": "Open world, 2:50 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-19.jpg",
          "caption": "Open world, 3:00 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-20.jpg",
          "caption": "Open world, 3:11 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-21.jpg",
          "caption": "Open world, 3:20 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-22.jpg",
          "caption": "Open world, 3:31 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-23.jpg",
          "caption": "Open world, 3:40 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-24.jpg",
          "caption": "Open world, 3:51 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-25.jpg",
          "caption": "Open world, 4:00 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-26.jpg",
          "caption": "Open world, 4:11 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-27.jpg",
          "caption": "Open world, 4:20 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-28.jpg",
          "caption": "Open world, 4:30 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-29.jpg",
          "caption": "Open world, 4:41 into the run"
        },
        {
          "src": "images/builds/kelvaroq/open-world-30.jpg",
          "caption": "Open world, 4:50 into the run"
        }
      ]
    }
  ]
};
