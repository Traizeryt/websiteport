# BuildWatch VI

A static HTML, CSS, and JavaScript website. No installation, dependencies, or build command is needed.

## Files

- `index.html` — page content and metadata
- `styles.css` — complete compiled styling
- `script.js` — project cards, timers, animations, and pop-ups
- `vendor/` — local Lucide icon script and its license
- `.nojekyll` — disables Jekyll processing on GitHub Pages

## Upload to GitHub

1. Extract the ZIP.
2. Create or open a GitHub repository.
3. Upload the **contents** of the extracted `buildwatch-github` folder into the repository root. Keep `index.html`, `styles.css`, and `script.js` together, and keep the `vendor` folder beside them.
4. Commit the uploaded files.

## Publish with GitHub Pages

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select your main branch and the **/(root)** folder, then save.
4. GitHub will show the public site address when deployment finishes.

You can also test locally by opening `index.html` in a browser. The site's images and Google Font use their existing online addresses, so they require an internet connection. The CSS, JavaScript, and icons are included locally.
