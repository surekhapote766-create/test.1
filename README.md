# Amazon, Uncovered

A free, static one-page wildlife journal. White background, responsive layout, three clickable image covers per animal, keyboard-accessible controls, category filters, and research/photo credits.

## Preview

Open `index.html` in your browser. No build, installation, account, paid API, or server is needed. Optional Google Fonts fall back to system fonts if unavailable.

## Publish on GitHub Pages for free

1. Create a **public** GitHub repository named `amazon-uncovered` (or choose your own name).
2. Upload the **contents** of this directory to the repository root. Include `assets`, `index.html`, `styles.css`, `app.js`, `favicon.svg`, and `.nojekyll`.
3. Open **Settings > Pages**.
4. Under Source select **Deploy from a branch**, then **main** and **/(root)**. Save.
5. Once deployment completes, the Pages settings show your website link, normally `https://YOUR-USERNAME.github.io/amazon-uncovered/`.

Use relative asset paths as supplied so the site works at a repository subpath. Do not upload the parent research directory or any private files.

## Content and image credits

This is a curated selection of species described in 2025–2026, not a comprehensive list of the latest Amazon discoveries. Scientific publication dates are shown separately from press coverage dates. Researched on 4 December 2026. The collection does not update automatically.

- **Laimosemion laranja** — Abrantes et al. (2026), https://doi.org/10.3897/zse.102.187659. Male and female photos by Yuri Abrantes (Figures 2–3). Third image is a cropped detail of the male photograph.
- **Ranitomeya aetherea** — Koch et al. (2025), https://doi.org/10.1371/journal.pone.0321748. Photos by Alexander Tamanini Mônico. Three individual panels A, B, C cropped from Figure 5.
- **Ranitomeya aquamarina** — Mônico et al. (2025), https://doi.org/10.3897/zookeys.1236.146533. Photos by Alexander Tamanini Mônico. Individual panels A, C, E cropped from Figure 4.

Research photographs are licensed CC BY 4.0: https://creativecommons.org/licenses/by/4.0/. Cropping and resizing are the only image changes. Photo copyrights remain with their respective authors. No generated images or photos of substitute species are used.

To update content, edit the `animals` array in `app.js`; keep exactly three photos per animal and retain attribution. Upload changes to the publishing branch to update the website.
