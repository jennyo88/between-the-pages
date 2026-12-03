# Between the Pages

An independent, browser-based reading recap generator for Bookmory backups. Import a backup, select an annual, monthly or lifetime edition, customize 20 cards, and save story PNGs or a text summary.

## Publish on GitHub Pages

Create a repository named `between-the-pages`. Upload the contents of this folder (not the containing folder) to the root of `main`. In Settings → Pages, choose Deploy from a branch → `main` → `/ (root)` → Save. Your project site URL will be `https://YOUR-USERNAME.github.io/between-the-pages/`.

For an existing user site, put the files in a `between-the-pages` subfolder of its publishing source instead. Do not replace an existing site's index.html.

## Privacy

No personal reading data is embedded. Files are processed in memory by the browser, and there is no server upload, analytics or storage of imported backups. Clearing data or reloading discards the imported data. Optional online covers are off by default and make external HTTPS image requests when enabled. GitHub Pages itself is hosted by GitHub. A content security policy blocks script network requests.

Never commit real backups, exported private reading data, or personal EPUB files unless you deliberately want them public. The included gitignore is a convenience, not a security guarantee.

## Compatibility

The importer supports the tested Bookmory SQLite entry-table schema and ZIP backups containing a compatible database. A browser that supports DecompressionStream with deflate-raw is needed for compressed backups; otherwise extract the database and import it directly. Encrypted and incompatible databases are not supported. Reading dates use the browser's local time zone. No affiliation with Bookmory or Spotify.

No build step, API key, or backend required.

## Readability update

Version 1.0.1 relaxes letter spacing, reduces heavy headline weights, and increases line heights in cards and PNG exports. Cards can expand vertically for longer text.

## Balanced typography — v1.0.2

Restores some headline and statistic weight while preserving the readable letter spacing, line heights, and wrapping of v1.0.1. PNG exports use corresponding heavier weights. Actual weight rendering depends on the system font.

## Version 1.1 — Guided experience

A responsive landing page with illustrative (fictional) sample cards, a dedicated local backup import screen, a personalization stage with edition and 20-card selection, and a distraction-free presentation with keyboard, swipe and optional browser fullscreen. Export controls are tucked into Save & explore. Existing calculations, balanced typography, PNG and summary exports remain. Theme selection and new export formats are future releases. The current PNG renderer produces 1080 × 1920 story images.

Upgrade an existing deployment by replacing index.html and README.md.

## Version 1.2 — Explore a demo

Visitors can open a fully interactive example without a backup. A deterministic, entirely fictional library contains 84 completions in 2025 and 52 in 2024, plus abandoned reads, sessions, tags, collections, series, notes and goals. The demo uses the same calculation engine as imports, supports all editions and card selection, and labels every card and export as fictional. It never loads online covers. Choose **Create my own Wrapped** to import a real backup; loading the demo over an imported backup requires confirmation. Reloading clears the current data.

To update GitHub Pages, replace `index.html`, `README.md` and `CHANGELOG.md`. No new dependencies.

## Version 1.3 — Visual identity

Choose Wrapped, Dark Academia, Literary Journal, Midnight Reader, Vintage Library or E-Ink during personalization. Each theme has a coordinated set of card palettes and decorative treatment. Change the theme while presenting without resetting your card or edition. Show all cards and 1080 × 1920 PNG exports use the selected colors; exported filenames include the theme. The E-Ink style is a light, high-contrast palette, not an EPUB export. The theme remains selected until the page is reloaded; no preferences or data are stored.

Replace index.html, README.md and CHANGELOG.md to upgrade. No dependencies or server changes.

## Version 1.4 — Export center

Open **Export center & explore** during presentation. All downloads are generated locally using the selected edition, 20 cards, and theme, with no external libraries or network requests required.

| Format | Output |
| --- | --- |
| Current story PNG | 1080 × 1920 pixels |
| All stories ZIP | 20 individually numbered story PNGs |
| Square summary | 1080 × 1080 pixels, reading personality and core metrics |
| Standard EPUB | EPUB 3, reflowable text, 20 chapters and table of contents |
| Kobo EPUB | Fixed-layout EPUB 3, 20 illustrated 1072 × 1448 pages, `.fxl.kepub.epub` extension |
| PDF | 20 US Letter portrait pages, raster artwork |
| Offline HTML | 20 selectable-text cards, contents and anchor navigation, no scripts |
| Statistics JSON | Selected card labels, values, descriptions and metrics (not the original database) |

The Kobo export is designed for the Clara Colour's display proportions. Copy the file onto the Kobo's mounted USB drive, keep the `.fxl.kepub.epub` extension, and safely eject. Standard EPUB supports adjustable font sizes, but an e-reader may override theme colors. Fixed-layout EPUB and PDF preserve the artwork; PDF text is not selectable. The offline HTML and standard EPUB preserve text and metrics but omit graphical charts. All demo outputs carry fictional-data labels. Online covers are omitted from the new exports. Review personal exports before sharing them. The separate text summary includes the source filename as in previous releases.

Rendering uses browser system fonts; appearance can vary by platform. Image exports fit their content to the target dimensions; dense cards can use smaller text. Tested using Chromium with a mobile viewport, demo exports in all eight formats, and a Kobo export of the original 938-book test backup. EPUB archives, XML, spine counts and image dimensions were checked; PDF page counts and rendering were verified. Physical Kobo rendering, Safari, and live GitHub Pages deployment have not been tested. No real backup or personal export is distributed in this package.

To upgrade, replace `index.html`, `README.md` and `CHANGELOG.md`. No backend or new dependency required.
