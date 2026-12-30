# Willaby Coffee — Homepage migration

A standalone HTML/CSS/JavaScript website. Based on the supplied screenshots of the Willaby-owned Wix homepage. No build process, framework, subscription, or package installation required.

## Preview
Open `index.html` in a browser, or run `python -m http.server 8000` inside this directory and open http://localhost:8000.

## GitHub Pages
1. Create a GitHub repository (or use your existing one).
2. Upload the contents of this folder to its root, including the assets folder and .nojekyll.
3. In the repository, open Settings > Pages and select Deploy from a branch, main, /(root), then Save.
4. Use the Pages URL GitHub provides. Configure a custom domain only when ready.

## Project structure
- index.html — homepage content and structure
- styles.css — responsive visual styling and color variables
- config.js — URLs to the future pages, sample form and Facebook
- script.js — mobile navigation and clearly labeled messages for unfinished links
- assets/ — original mountain photograph and logos, plus temporary screenshot-derived filler photographs
- assets/fonts/ — bundled open-source fonts and their licenses

## Homepage images
The original La Pena mountain photo and both logos supplied by Byron are now included at their original resolution. CSS handles the dark green hero overlay and the whitespace around the mountain logo. The other images remain temporary fillers until you choose replacements. Keep the filenames or update the HTML/CSS references.

| Asset | Status |
| --- | --- |
| logo-header.webp | Original supplied mountain logo |
| logo-footer.webp | Original supplied white coffee bean logo |
| hero-mountains.webp | Original supplied La Pena mountain landscape |
| our-story.webp | Temporary filler |
| green-coffee.webp | Temporary filler |
| careful-selection.webp | Temporary filler |
| dedicated-processing.webp | Temporary filler |
| responsible-farming.webp | Temporary filler |
| coffee-sacks.webp | Temporary filler |

## Typography
The font mapping matches the Wix section settings:
- Hero, Our Coffee Values (facts), Our Heritage (story), and Quality Standards (green coffee): Ogg headings where applicable and Neue Haas Grotesk Display Pro body text.
- Quality at Every Step, Let's Grow Together and footer: Playfair Display and Lato, bundled locally.
- Header: existing logo and menu styling.

Ogg and Neue Haas Grotesk Display Pro font files were not supplied. CSS uses the named fonts if installed locally, otherwise Bodoni Moda and Helvetica Neue/Arial serve as fallbacks. To use the exact fonts for every visitor, obtain webfont files with appropriate usage rights, place them in assets/fonts/, and uncomment the matching @font-face rules at the start of styles.css (adjust filenames if needed). The mobile layout is adapted from desktop because no mobile reference was supplied.

## Links
Edit `config.js` when the destination is ready. Set `facebook` to the exact official page URL; it opens in a new tab. Set `about`, `contact`, `shop`, `sample`, and `availability` to real URLs or relative files when those pages are built. Until then a dialog explains that the page or link is not ready. No data is collected and no request is falsely submitted.

The desktop section order, copy, and visible spelling are preserved, including “Single Origen” and “State Wide Distribution.” Consider correcting those to “Single Origin” and “Statewide Distribution” when desired.

## Copilot instructions
Keep the existing design and homepage sections intact. Use the same CSS variables and design system for future pages. Do not add unverified certifications, lot data, pricing, or contact details. Keep functionality in plain HTML/CSS/JavaScript unless the project owner specifically requests a framework.
