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

A responsive landing page with illustrative (fictional) sample cards, a dedicated local backup import screen, a personalization stage with edition and 20-card selection, and a distraction-free presentation with keyboard, swipe and optional browser fullscreen. Export controls are tucked into Save & explore. Existing calculations, balanced typography, PNG and summary exports remain. The interactive fictional demo, theme selection and new export formats are future releases. PNGs retain the existing 1080 × 3000 tall-card format.

Upgrade an existing deployment by replacing index.html and README.md.
