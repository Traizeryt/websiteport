# BuildWatch VI

**Independent intelligence tracking the progress of GTA VI PC porting projects.**

[![Website](https://img.shields.io/badge/Website-BuildWatch%20VI-blue?style=for-the-badge)](https://buildwatch-three.vercel.app/)

**Live Website:** https://buildwatch-three.vercel.app/

---

## About

BuildWatch VI is an independent tracking platform dedicated to monitoring the development and progress of community-driven GTA VI PC porting projects.

Our goal is to provide a realistic, transparent overview of how close these projects are to achieving a stable, playable experience on PC.

Rather than relying on exaggerated progress percentages or speculative claims, BuildWatch evaluates actual development progress, technical achievements, and compatibility milestones.

**No inflated scores. No unnecessary hype. Just development progress.**

## Features

- **Overall Project Readiness** – A centralized percentage representing the current state of development.
- **Live Progress Tracking** – Monitor ongoing development and project updates.
- **Multi-Factor Scoring** – Evaluate projects across several technical categories.
- **Development Analytics** – Track important milestones and progress over time.
- **Playable Build Prediction** – An estimated target based on observed development progress and developer discussions.
- **Public Repository Tracking** – Focus on publicly accessible development repositories.
- **Community Contributions** – Submit repositories for consideration and help expand project coverage.

## Scoring System

BuildWatch uses a multi-factor evaluation system to assess development progress.

Projects are evaluated across the following categories:

| Category | What It Measures |
|---|---|
| Story | Gameplay and mission functionality |
| Progress | Overall development milestones |
| Stability | Crashes, bugs, and consistency |
| Uptime | Runtime reliability |
| Graphics | Rendering and visual accuracy |
| Parity | Similarity to the original console experience |
| FPS | Performance and frame-rate consistency |
| Frames | Frame pacing and consistency |

**Important:** Scores are subjective development assessments, not a mathematical measurement of how close a project is to a perfect 1:1 console port.

A high score does not guarantee complete compatibility or identical console functionality.

## Playability vs. Optimization

Getting GTA VI to execute on a PC is only the beginning.

A genuinely playable experience requires considerably more work, including:

- Stable frame rates and consistent frame pacing.
- Reliable graphics rendering.
- Correct memory management.
- Hardware compatibility.
- Reduced crashes and runtime errors.
- Functional gameplay systems.

BuildWatch distinguishes between achieving basic execution and reaching a genuinely playable experience.

## Predictions

BuildWatch provides estimated development targets based on:

- Observed repository progress.
- Technical milestones.
- Development activity.
- Available developer discussions.
- Current compatibility and performance limitations.

Predictions are estimates, not confirmed release dates or guarantees.

## Contributing

Want your GTA VI PC porting project tracked?

You can contribute by submitting a publicly accessible development repository through the website.

We welcome developers, researchers, and community members interested in following the progress of GTA VI PC porting efforts.

## Community

Interested in contributing or following development?

Join our Discord community through the link available on the website.

## Disclaimer

BuildWatch VI is an independent community tracking project. It is not affiliated with, endorsed by, or associated with Rockstar Games, Take-Two Interactive, or their subsidiaries.

GTA VI and all associated trademarks belong to their respective owners.

All progress assessments and predictions are independent estimates and should not be interpreted as official development information.

---

**BuildWatch VI — Tracking the progress. Measuring the reality.**

## Adding or Updating Builds

Build data lives in `builds.js`. To add a build or update one, write a `.txt` with all of its data and run:

```
node tools/update-builds.js build.txt            # add/update builds in builds.js
node tools/update-builds.js build.txt --dry-run  # preview only
```

See [`build.example.txt`](build.example.txt) for the format. Each build starts with `name:`; a file can hold several builds. If the build's repo link is already on the site it is updated, otherwise it is added; builds not in the file are left alone. The image is taken from the repo owner on GitHub, and `updated:` is shown on the site as "upd. 2h ago" (the file's save time is used if it's missing). The list is ranked by score.
