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

See [`build.example.txt`](build.example.txt) for the format. Each build starts with `name:`; a file can hold several builds. If the build's repo link is already on the site it is updated, otherwise it is added; builds not in the file are left alone. A `releases:` URL optionally sets a separate user-facing release link, while `repo:` remains the GitHub monitoring source. Add `remove: Build Name` before the first build block to remove a build being replaced; the updater errors if that name is not present. The image is taken from the repo owner on GitHub, and `updated:` is shown on the site as "upd. 2h ago" (the file's save time is used if it's missing). The list is ranked by score.

### Build images

Verified builds have an **Images** button that opens a gallery (it's greyed out until a build has images). To add screenshots:

1. Put the files in `images/builds/<build-name>/`, e.g. `images/builds/miranda/prologue-cell.jpg`. Use `.jpg`, `.png` or `.webp`, ideally 1920 px wide or less and under ~500 KB each.
2. Add an `images:` list to that build's block in the `.txt`, one `- path | caption` line per image (the caption is optional). They show in that order:

   ```
   images:
   - images/builds/miranda/prologue-cell.jpg | Prologue: the cell scene
   - images/builds/miranda/open-world-night.jpg | Open world at night
   ```

3. Run `node tools/update-builds.js file.txt`, then commit the images together with `builds.js`.

If a block has no `images:` section, the build keeps the images it already has. `images: none` removes them. The script stops with an error if an image file is missing, so broken pictures can't be published. `https://` links to images hosted elsewhere also work.

## Live Repository Activity

The Live Activity section directly under the Fluxer announcement shows only the latest recorded fork, push, commit, release, or tag from every public GitHub repository listed in `builds.js`. The GitHub Actions workflow reads that generated list each run, so tracked repositories added later are included automatically. Activity is informational only and never changes scores or rankings.

`.github/workflows/buildwatch-monitor.yml` polls GitHub every five minutes and supports manual runs from **Actions → BuildWatch GitHub monitoring → Run workflow**. Historical events and polling cursors are retained in the public `activity.json` feed on GitHub Pages; the feed is redeployed only when its data changes, so monitoring does not trigger Vercel deployments. The initial poll establishes a baseline and does not present pre-existing activity as newly detected. API failures stop publication rather than replacing history with incomplete data.

No custom secret, PAT, database, or paid service is required. Actions uses its built-in `GITHUB_TOKEN`; the workflow grants read access to repository contents and Pages deployment permissions only where needed. GitHub Pages must be available for the repository, with GitHub Actions as its publishing source. The workflow attempts to enable Pages during its first publication; if repository policy prevents that, enable it under **Settings → Pages** and rerun the workflow.

GitHub's REST API limits how much very old push-event detail remains available. The monitor polls the event stream and commit, fork, release, and tag endpoints with pagination and rate-limit retries; the JSON feed preserves everything the API reports after monitoring starts. GitHub does not expose a creation timestamp for lightweight tags, so those are labeled with when BuildWatch first observed them; tag-creation events use GitHub's timestamp. If the workflow reports a failure, inspect its logs before retrying; an unreadable prior feed is never treated as an empty history.
