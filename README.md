# Between the Pages — v2.1.7 · Illustrated Library Edition

**Illustrated Library:** Six illustrated art directions: Illustrated Pop, Midnight Storybook, Gilded Botanical, Illustrated Journal, Manga Ink and E-Ink Press. All retain stable theme IDs for saved designs. E-Ink Press intentionally overrides custom palette colors while selected and uses white paper, near-black ink, stronger chart labels and contrast-enhanced grayscale cover copies. Original prepared covers are unchanged. Choose standard EPUB for reflowable text or the illustrated Kobo EPUB for the fixed visual composition; physical Kindle and Kobo rendering are not verified. See [ILLUSTRATED-THEMES.md](ILLUSTRATED-THEMES.md).

**Art Direction:** Six more distinct literary visual systems. Achievement medals and one book-count milestone track appear only on the finale; the analytical cards use their original data without quest overlays. See [ACHIEVEMENTS.md](ACHIEVEMENTS.md) for transparent thresholds and theme migration.

**New default:** Editorial card composition, with larger typography and locally drawn literary illustrations. Choose Design Studio → Card composition → Classic to return to the previous layout. The Editorial renderer is shared by the standard preview, player, PNG, PDF, illustrated Kobo EPUB and video frames; reflowable exports keep selectable text. Cards fit the player by default, with a readable text transcript available in full-size mode. Downloads remain manual. Six curated themes replace the previous twelve; the 20-card maximum is preserved. See [EDITORIAL-DESIGN.md](EDITORIAL-DESIGN.md) for design and testing details.

**Animated Wrapped:** select Play my Wrapped after Quick Wrapped, or Play animated Wrapped from the standard presentation. Cinematic timing is the default (5–14 seconds depending on the card); fixed 6/10/15-second playback is available. Editorial charts build from their actual values, supported numeric heroes count up, rankings reveal from last to first, covers appear sequentially, and the finale unlocks its earned achievements. Reduced motion starts paused and displays completed cards. Fit card and Read full size remain available. Under **Playback & video options**, choose compact (540 × 960), standard (720 × 1280) or high (1080 × 1920), and the complete report or up to eight selected highlights. Sound cues are synthesized locally and disabled by default, with separate playback and video switches. Select **Create video** and keep the tab visible; download the finished MP4 or WebM manually. Video format and audio codec depend on browser support. Classic retains earlier motion for analytical cards; the shared Editorial finale is animated. Quick Wrapped prepares its PDF without initiating a download. See [MOTION-DESIGN.md](MOTION-DESIGN.md).

Quick start: see [USER-GUIDE.md](USER-GUIDE.md) for the current workflow, permissions, limitations and testing status.

Three library sources, one private reading story. Import a Bookmory backup or an original Goodreads/StoryGraph CSV using the same Quick Wrapped or Customize file picker. CSV headers identify the source automatically. One library at a time; no cross-platform merging. Quick Wrapped uses the latest dated reading year and available ISBNs for optional cover retrieval. Cards without evidence are skipped, up to 20 total. See [CSV-IMPORT.md](CSV-IMPORT.md) for precise source mappings, date handling, source-specific limitations and verification.

The rest of this README is historical release documentation. Statements about Bookmory-only import refer to those older versions.

# Between the Pages — v1.17.1 · Quick Wrapped

Deploy the full ZIP contents at the GitHub Pages repository root in one commit. No intermediate releases are required.

## Quick Wrapped: one-step report creation

- On the welcome screen, choose **Choose backup & create report with covers** and select your Bookmory backup. Quick Wrapped automatically selects the latest year with dated completed reads (or Lifetime if no such year exists), uses the signature Wrapped theme, selects up to 20 supported cards, prepares featured covers and generates the illustrated PDF.
- (Updated in v2.1.1.) A retained **Download PDF** link appears when preparation finishes. The app never downloads the Quick Wrapped PDF automatically; the link remains available during the session via Export.
- Cover permission is explicit: the online button allows requests to original HTTPS cover hosts and Open Library using available ISBNs. Unavailable covers are omitted. The **Create report without online requests** option keeps cover retrieval local-only.
- After importing manually, Quick Wrapped is also available on the setup screen using your selected period. Quick mode resets the current session design to curated defaults without overwriting saved templates or stored preferences. All manual customization, themes and other export formats remain available.

Verification: five existing Node test suites; injected Chromium mobile-viewport workflow using a private Bookmory backup and simulated cover responses; online and offline paths, PDF page count and download fallback link, cancellation, manual import, and undated Lifetime handling. Actual cover host availability, automatic download behavior on Safari and native PWA deployment were not tested. No personal backup or generated personal report is included in the deployment ZIP.

---

# Between the Pages — v1.17 · Universal Analytics

Deploy the entire ZIP at the existing GitHub Pages repository root in one commit. No intermediate releases are required.

- Wrapped, Insights and Almanac share an edition-scoped evidence selector. Calendar editions use recorded calendar dates; Lifetime also counts undated completed records without placing them in calendar graphics.
- Missing timer totals, page lengths and ratings are unavailable rather than zero. Partial coverage is shown in the new **Data availability for this edition** panel and in the Insights view. Statistics JSON includes aggregate coverage and nullable numeric totals.
- Classic, Essentials, Smart and custom selection skip unavailable cards. A selected card can return when changing periods if evidence becomes available. The 20-card maximum and all twelve themes remain unchanged.
- Recognized formats are ranked ahead of unknown formats; dates alone do not establish reading activity or time of day. Ratings and page-based lengths are limited to qualifying records.
- Developer bridge: `UniversalAnalytics.project(model)` supports explicit source-library namespaces and calendar-only dates without fabricating timestamps. `UniversalAnalytics.scope` applies the same evidence rules to the projected reading records. Bookmory remains the only production importer; this bridge is not a new supported upload format or a merge engine.

Test with `for f in tests/*.cjs; do node "$f"; done`. Five suites cover the previous model, core analytics, Insights, library and the new mixed-capability scenarios. See `UNIVERSAL-ANALYTICS.md` for the scope contract. Browser compatibility verification is limited to injected Chromium (navigation and native PWA updates are not exercised); physical Kobo, Safari, and complete Spanish localization remain pending.

---

# Between the Pages — v1.16 · Data Foundation

Deploy the complete ZIP contents in one commit, preserving directories. The existing 20-card Wrapped, twelve themes, Insights, Literary Almanac, Cover Library, Time Capsule and optional local storage controls remain available.

## What changed

- Versioned, source-independent schema with separate book entries, readings, timer sessions, tags, series, collections, goals, notes and activity dates.
- Bookmory adapter plus validation and compatibility projection used by both worker and main-thread imports. Stable source IDs where supported; fallback identities flagged.
- **Data Review → Reading data model** shows lifetime record counts, metric coverage and validation warnings. Compare two backups from the same library to inspect changes to readings and sessions, not only book entries.
- Optional developer JSON export of normalized data: private, excludes note text and image bytes; not yet importable. No new automatic storage or external requests.
- See `DATA-MODEL.md` for the schema, missing-data semantics and adapter contract. Goodreads/StoryGraph/Kobo/KOReader import and cross-source merging are not implemented yet.

Run `node tests/reading-model.test.cjs`, `node tests/core.test.cjs`, `node tests/insights.test.cjs` and `node tests/library.test.cjs`. Regression checks used two private Bookmory backups and fictional fixtures, with no personal data in this ZIP. Browser tests use an injected Chromium document because deployed-site navigation is blocked in the test environment. Native Safari/PWA, physical Kobo and full localization still need stabilization.

---

# Between the Pages — v1.15 (cumulative release)

Upload the **entire ZIP contents** to the existing GitHub Pages repository, preserving the directory structure and replacing the old application files. Deploy in one commit. No external libraries, backend or accounts are required. The original Wrapped remains capped at 20 cards.

## What is included since v1.11

| Milestone | Implemented in this cumulative release |
| --- | --- |
| 1.11.1 Data Review | Explicitly saved tag correction profile, JSON import/export/reset, compare a second backup against the current library by entry ID. Existing record inspector and quality report retained. |
| 1.12 Literary Almanac | Separate illustrated or reflowable book with selected Wrapped, monthly summaries, complete chronological completion list (including rereads), optional plain-text notes and personal reflection. EPUB, fixed-layout Kobo EPUB, PDF and offline HTML. |
| 1.12.1 Cover Library | Search and filter books, prepare visible covers, attach or replace locally, save/restore/delete cover assets on-device, single book-card PNG, visible mosaic and multi-sheet ZIP cover wall. |
| 1.13 Time Capsule | Explicitly save immutable illustrated PDF editions and summary metrics; list, compare, download, export/import archive JSON and delete. |
| 1.14 Signature designs | Six additional layout treatments: Modernist, Art Deco, Literary Scrapbook, Manga Editorial, Risograph and Monochrome Press. Existing six themes retained. |
| 1.15 Localization | Expanded Spanish navigation, new library screens and common Wrapped card narratives and metrics. Advanced methodology, some graph labels, export captions and interface text remain English. Not a complete translation. |

## Where to find the new experiences

Import your Bookmory backup as usual. The personalization screen contains buttons for Data Review, Literary Almanac, Cover Library and Time Capsule; the presentation's More tools menu also opens the library. Reading Insights retains independent filters. Select a year, month or lifetime edition in personalization before exporting an Almanac. The Almanac is separate from Wrapped and uses its edition. The illustrated Almanac has a 250-page safety limit; use reflowable EPUB or offline HTML for larger editions. A reading-list entry is a finish, not necessarily a distinct book. Notes are opt-in and include plain text extracted from Bookmory's Quill records; embedded media are excluded. Cover artwork uses already prepared images; missing images are omitted by default. The archive saves the currently selected cards as a PDF, not the underlying backup. It is not an editable or restorable raw reading library.

**Local persistence:** Correction profiles are saved only by explicit action (localStorage). Saved covers and PDF archive editions use IndexedDB. Importing a backup or making a Wrapped does not automatically save it. Profiles may be exported as JSON; covers can be deleted; archived editions have portable JSON backups and individual deletion. Archive cap: 30 editions / 128 MB; cover budget: 64 MB encoded images. Browser storage limits and eviction may be lower. Data is not synced between devices. Clearing the current backup does not delete opt-in saved content. See PRIVACY.md.

**Testing:** Core, Insights and library Node tests are provided. Mobile Chromium tests used an injected application document because test website navigation was blocked. Persistence was tested against simulated storage, not real IndexedDB; actual PWA install/update, Safari, live cover hosts and physical Kobo rendering remain unverified. The earlier 938-entry backup was used privately for regression tests; no real backup or reading exports are distributed.

```
node tests/core.test.cjs
node tests/insights.test.cjs
node tests/library.test.cjs
```

## Earlier release history (historical documentation)

# v1.11 — Reading Insights

This release adds a dedicated, interactive Insights workspace without changing the Gallery Edition card layouts or 20-card limit.

- Open **Insights** during personalization, or **More tools → Analytics** during Wrapped. Import a backup or start the fictional demo first.
- Filter independently by year, month, custom dates, genre, author, series, format or title/author text. Wrapped's edition and selected cards are not changed by dashboard filters.
- Overview, Books, Authors, Series, Genres, Ratings, Habits and Data Review tabs. Click a statistic or ranking to inspect contributing records. Lists are paginated. Rankings show up to 24 groups; monthly overview shows the latest 24 recorded months in the selected interval.
- Finishes use completion dates; abandoned reads use abandonment dates; logged time uses timer start dates. Session totals include sessions for unfinished books. Unfiltered activity includes streak-cache dates; metadata-filtered activity uses matching timer dates only. Ratings exclude unrated reads. Genre families overlap; coauthors receive individual credit.
- Data Review checks the entire imported backup, regardless of dashboard filters: missing dates, ratings, lengths and formats; reversed dates; possible duplicate title/author groups; missing cover references; and searchable recorded tag classifications. Duplicate flags are suggestions only, not deletions or proof of duplicates. Cover reference checks do not validate live images.
- Tag overrides are scoped to the imported library in memory, affect both Wrapped and Insights, and reset on a new import or page reload. Existing automatic multi-family mapping can be restored; a manual genre/trope override assigns a single chosen family. Non-genre/trope classifications are excluded from those rankings. Original backup remains unchanged. No reading data, overrides or dashboard filters are stored in localStorage or sent to a server.
- Existing advanced analytics remain accessible under a separately labeled, unfiltered Wrapped-edition section. Full import comparison, persistent override profiles and live cover validation are not included yet.
- Deploy all files together; service worker cache version 1.11 includes the new assets/insights.js module.
- Run `node tests/core.test.cjs` and `node tests/insights.test.cjs` for synthetic regression tests. Browser test: injected application in mobile-sized Chromium with original backup, filter and record drilldown, tag overrides and reset, and all nine existing export paths; remote cover responses simulated. Native Safari, live GitHub Pages/PWA and physical Kobo behavior remain unverified.

# v1.10.4 — Gallery Edition

A full 20-card visual audit: proportional quarterly/monthly/yearly book-stack skyline (illustrative layers), open-book cover and literary bookplate finale, quieter framing, larger cover spotlights, balanced galleries, distinct author/series rankings and collection tabs, clearer trope lollipops, calendar aligned Monday–Sunday, goal ruler, same-day finish split, and explicit rating interval labels. Existing analytics, preferences, templates, cover defaults, PWA and 20-card maximum retained.

# Graphic editorial polish (v1.10.3)

Update all files together. The 20-card limit, cover preferences, templates and export types remain unchanged.

# Between the Pages — v1.10.2: The Editorial Update

A privacy-first Bookmory reading recap with six themes, saved design templates, graphic-led artwork, optional covers, nine export choices and a **2–20 card limit**. Essentials selects 12; Classic selects 20; Smart selects up to 20 supported by the available data. Opening and personality are fixed. Three optional custom cards can replace standard cards, not increase the limit.

## What changed

- 20 standard cards in narrative order. Specialist historical comparisons, ratings by length, unexpected gems, rereads, completion cohorts, annotation counts, raw tags, and experimental DNA scores remain in Insights or the custom-statistic sources. The finale uses real reading totals instead of six arbitrary scores.
- Genre families use an explicit alias dictionary. A read counts once per recognized family; cross-genre membership can still overlap. Medium, audience, format and trope tags do not enter genre rankings. Unknown tags are retained in original-tag analytics, not guessed. Genre evolution uses current recorded tags, not historical tag snapshots.
- Format grouping uses one recorded format per completed read (ebook, audiobook, physical, other/unknown). The original labels remain in Insights. Tropes rank by frequency; average ratings display only when at least five finishes have ratings. The rating spectrum excludes unrated finishes and uses non-overlapping bins.
- DNFs use abandonment records only; median progress uses known valid positions and lengths. The reading-start cohort is a separate dashboard insight. TBR wait uses the earliest recorded start of a finished book, not its finish date. Book length totals describe completed page-based books, not pages logged in timer sessions.
- The longest-session cover matches the marathon hero. Author galleries use representatives from different authors and exclude books reserved for the top-series gallery. Missing cover settings remain Gallery / Optimized / Omit; remote fetching is opt-in.
- Saved schema-1 templates are migrated on read/import: months maps to reading calendar, rating trends maps to rating spectrum, retired cards are dropped, duplicate mapped IDs are collapsed, and order is capped at 18 middle cards. Stored originals are not overwritten until template storage is next saved. Export a copy of important designs before updating.
- Replace the six runtime files below together in one commit: `index.html`, `assets/app.js`, `assets/core.js`, `assets/refinement.js`, `manifest.webmanifest`, `sw.js`. The remaining runtime assets are unchanged from 1.10.1. Also replace this README, CHANGELOG and `tests/core.test.cjs` for current documentation and tests.
- Run `node tests/core.test.cjs` to verify synthetic normalization, genre aliases, excluded tag types, tropes, format grouping and non-overlapping rating bins. Service-worker cache version 1.10.2.

## Previous releases (historical notes)

The following sections describe earlier versions and their original limits, not the current card maximum.

## Version 1.10.1 — The Illustrated Edition

- Open Personalize → Design Studio → Book artwork & literary art. Defaults: **Gallery**, **Optimized**, **Omit missing covers**. Generative art is on. Cover preferences are local device preferences, not part of template JSON.
- Embedded Bookmory ZIP images are extracted locally (8 MB per image, 32 MB combined). Use Prepare covers & preview to populate the gallery. Exports also prepare the necessary covers automatically. Enable online downloads only if you want requests to the original HTTPS image hosts; optionally allow ISBN lookups on Open Library. Online permission resets when the backup changes or the app reloads.
- Cover preparation is best-effort and bounded. Only browser-readable raster images are embedded; CORS, offline access, image-host restrictions or missing metadata can prevent retrieval. Missing covers are omitted by default; choose title or illustrated tiles if desired. If a host blocks downloads, attach your own local cover file to a featured book. The Prepare button retries unavailable images. The app does not use a proxy or circumvent image-host restrictions.
- Cover galleries are used for five-star reads, top authors, top series and individual book spotlights. Poster and square summary use favorite covers. Story PNG, bulk ZIP, PDF and Kobo EPUB rasterize the artwork; reflowable EPUB packages JPEG assets and offline HTML embeds data URLs. JSON and TXT remain text/metadata only. All downloads remain usable offline; review before sharing because covers may be copyrighted.
- The opening bookshelf draws up to 300 recorded completions, with page-based heights and tag-based patterns; the reading orbit shows up to 366 dates, with longer periods using two chronological rings. Achievement badges use explicit recorded milestones (30-day streak, 100 completions, at least one five-star read). The Reading DNA fingerprint maps existing trait scores to bands. These enhance existing cards, not the count. Toggle generative art off to restore the previous graphics.
- Deploy the full folder structure, including the new `assets/illustrated.js` and `sw.js` (cache version 1.10.1). No server or API key required.
- Verified the existing core suite, real 938-book import with 222 completions, both embedded files extracted, real local cover decoding, default no-network/omit behavior and all nine export choices with synthetic successful image responses in injected Chromium. Actual remote-host CORS, Safari, native worker/PWA installation and Kobo hardware remain unverified.

## Version 1.10 (previous release)

- Personalize with quick links to Cards, Themes, Templates, Design Studio and Insights; presets appear before the checklist and the start button remains reachable. The presentation toolbar has a compact More tools menu and a direct Export button.
- Keyboard focus indicators, labeled controls, current-card semantics, larger interactive targets, reduced-motion preference and system reduced-motion support. Spanish navigation preview is optional; card narratives, analytics details and exported content remain English. The browser remembers language and motion preferences locally.
- The application is separated into HTML, stylesheet, shared data core, main application, UI refinement module and an import worker. The service worker precaches all of these files. Background parsing uses a dedicated worker where supported, with a local main-thread fallback. No network processing of the backup.
- File-size and archive-expansion checks, defensive record normalization, unknown/invalid ratings treated as unrated, recovery of the previously loaded data after a failed import. Select a `.db` extracted from a copy if your browser cannot decompress ZIP backups.
- Indexed note lookups, a single-pass hour histogram and deferred rendering of closed design/analytics panels reduce avoidable work. The 25-card maximum, six themes, graphic-led rendering, template schema and export choices remain unchanged.
- For maintainers: run `node tests/core.test.cjs` (Node 20+) to check synthetic counts, durations, pages, ratings, dates, malformed input and 20,000-record normalization. These tests contain no personal library.

**Deployment:** Upload the entire release, including `assets/`, `sw.js`, `index.html`, `manifest.webmanifest`, `icons/` and the documentation. Replacing `index.html` alone will not work in v1.10. Use the installed app's Check for updates and Update now controls after deployment. The service worker cache version is 1.10.

**Verification:** Mobile-sized Chromium with injected application document and simulated storage passed demo, saved preferences, navigation, templates, 25-card generation, personal backup regression, invalid-file recovery, story PNG, poster PNG, standard EPUB, Kobo EPUB, HTML and JSON exports. The injected test uses the local fallback importer; direct URL navigation is blocked in the test environment. Actual worker startup, live service worker installation/offline reopening, Safari and physical Kobo rendering remain unverified. Additional regression checks passed for square PNG, bulk ZIP (25 correctly sized PNGs) and 25-page PDF. Accessibility changes are not a formal conformance audit.

## Use the library

1. Import your Bookmory backup or start the fictional demo.
2. Open Personalize → Template Library (or Templates in the presentation toolbar).
3. Choose one of the six curated designs, or customize your card choices and Design Studio settings.
4. Enter a name and select Save current design. Up to 30 named templates are stored locally in this browser. Apply, Update, Rename, Duplicate, Export JSON or Delete from each saved tile. Update and Delete require confirmation.
5. Import a `.template.json` file to add a shared design to your library. Import does not automatically apply it. Duplicate names receive a numbered suffix. Files must use the supported schema and pass field validation; the current design remains unchanged if an import fails.

Templates preserve the exact selected card IDs and order, theme, custom palette, font weight, spacing, Story/PDF and Kobo layouts, and custom statistic sources. Smart Wrapped recommendations are saved as their current selection, not as a rule. The opening and Reading DNA finale are always included. Applying a saved design recalculates the values using the currently selected edition and backup. Curated genre collections are design presets, not genre filters or guarantees that every metric is available. They may include cards with missing data. Use Smart Wrapped instead to select based on data availability.

The library stores no backup, book titles, ratings, calculated values or custom headings. Custom headings remain session-only; applying a template preserves existing session headings after confirmation. Template names are user-entered and included in JSON downloads, so avoid personal details in names you share. JSON import/export uses the `between-the-pages-design` format, schema 1; reading-statistics JSON is a separate format. Export templates as backups before clearing browser storage. Templates do not synchronize across devices. Import JSON to move designs to another device.

## Curated designs

- Manga & graphic novels — 18 cards, Wrapped, airy spacing.
- Romance reader — 20 cards, Literary Journal.
- Fantasy worlds — 20 cards, Midnight Reader.
- Audiobook listener — 17 cards, Vintage Library, airy spacing. Logged time is not necessarily audiobook-only listening time.
- Kobo keepsake — 20 cards, E-Ink, larger Kobo typography, airy spacing.
- Social stories — 12 cards, Wrapped, extra bold, larger story typography, airy spacing.

## Deployment

Upload the complete release contents to the existing GitHub Pages repository root, including `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`, and documentation. The service worker release is 1.10.1; use Check for updates / Update now in an installed app after deployment. No server or new dependencies are required. Browser storage may be cleared or evicted; keep exported copies of valuable templates.

## Earlier v1.9 verification

Chromium functional tests use an injected application document and simulated localStorage because the test environment blocks navigation to the local test origin. Verified all six curated presets, saving, updating, renaming, duplication, deletion, JSON download/import, validation, restored storage, and applying a 25-card template to a real backup. Live PWA installation, Safari and physical Kobo rendering remain unverified.

## Earlier releases

## v1.8.1 — Graphic-led cards

- Shared vector illustrations and real-data graphics for on-screen cards and illustrated exports.
- Ranking bars, matching-period comparisons, radial session clock, activity calendar and percentage rings.
- Compact metric tiles and expandable methodology. Full statistics remain available in text exports.
- All existing themes, 25-card maximum and backup handling retained.

# Between the Pages — v1.8: Curated cards

Choose **Essentials (12)**, **Classic (20)** or **Extended (25)**, or freely select 2–25 total cards. Opening and personality are fixed. The 23 standard middle-card choices are grouped by subject, with three optional custom cards. At the cap, deselect a card before choosing another. All exports follow the actual selected count. Related growth, activity gaps, weekend reading, author discovery, rereads, completion cohorts and rating trends have been consolidated; redundant or specialist insights remain in grouped Advanced Analytics and as custom statistic sources. Detailed raw measures retain their original definitions. Design settings continue to be saved locally, not personal data. Deploy the entire package, including the updated service worker.

## Previous releases (historical descriptions)

# Between the Pages — v1.7

## Advanced analytics (v1.7)
Open **Advanced analytics** in Personalize, or **Analytics** during a presentation. Twelve optional cards cover five-year history, like-for-like growth, tag and rating evolution, returning authors, rereads, coauthors, tag pairs, length versus rating, activity gaps, weekday/weekend time, and started-versus-finished cohorts. The overview shows every insight without modifying the presentation. The analytics preset selects 18 middle cards; the opening and personality cards remain fixed. The original default selection is unchanged. Each optional card is compatible with the existing themes, designer and exports.

Comparisons use matched calendar intervals (current partial periods stop at the browser's current date), not a full previous year for a partial current year. Historical records are limited to the selected edition's end. Tag memberships overlap; rating changes require at least three ratings per interval; missing history is not treated as zero. Rereads use the same Bookmory entry ID and earlier finish dates. Activity gaps are gaps in recorded activity only. Started-versus-finished is a dated cohort, not an estimate of eventual completion. See each card's methodology. No new personal information is stored or transmitted. Deploy all files together, including the updated service worker.

## Design studio
Open **Customize → Design studio** or use the **Design studio** button during a presentation. Choose typography, spacing, custom colors, and independent Story/PDF and Kobo layout presets. Use the actual export preview to check dense cards. Arrange the 18 middle cards using drag and drop or up/down buttons; the opening and personality cards stay fixed. Configure up to three custom statistics cards, each combining up to three existing computed card statistics, and include them in your selection of 18 middle cards. Edit any selected card heading; headings are session-only. The opening and ending count toward exactly 20 cards.

Generic design preferences (colors, typography, spacing, layout presets, card ordering and statistic source IDs) are saved on the device. Custom headings, imported books, and calculated statistics are not saved. Reset design settings from the studio. The active 20-card selection itself is session-only; reselect custom cards after importing a new backup. Colors with low contrast display a warning; choose accessible colors before exporting. Larger type may be reduced automatically when required to fit dense cards. The standard EPUB and HTML keep reflowable text; illustrated exports use the layout controls.

Deploy the full package together, including `sw.js` with its bumped release. Existing installed users can check for updates.

# Between the Pages

An independent, browser-based reading recap generator for Bookmory backups. Import a backup, select an annual, monthly or lifetime edition, customize 20 cards, and save story PNGs or a text summary.

## Publish on GitHub Pages

Create a repository named `between-the-pages`. Upload the contents of this folder (not the containing folder) to the root of `main`. In Settings → Pages, choose Deploy from a branch → `main` → `/ (root)` → Save. Your project site URL will be `https://YOUR-USERNAME.github.io/between-the-pages/`.

For an existing user site, put the files in a `between-the-pages` subfolder of its publishing source instead. Do not replace an existing site's index.html.

## Privacy

No personal reading data is embedded. Files are processed in memory by the browser, and there is no server upload, analytics or storage of imported backups. Clearing data or reloading discards the imported data. Optional online covers are off by default and make external HTTPS image requests when enabled. GitHub Pages itself is hosted by GitHub. A content security policy blocks application-script network requests. The service worker fetches and caches only public application shell files.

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

Choose Wrapped, Dark Academia, Literary Journal, Midnight Reader, Vintage Library or E-Ink during personalization. Each theme has a coordinated set of card palettes and decorative treatment. Change the theme while presenting without resetting your card or edition. Show all cards and 1080 × 1920 PNG exports use the selected colors; exported filenames include the theme. The E-Ink style is a light, high-contrast palette, not an EPUB export. In v1.3 the theme was session-only; v1.5 added persistent theme preferences and v1.6 adds persistent generic design preferences.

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

## Version 1.5 — Installable PWA

Upload **all** files in this release (including the `icons/` folder, `manifest.webmanifest`, `sw.js`, and `index.html`) to the same GitHub Pages directory. Use HTTPS. Relative paths support project sites such as `/between-the-pages/` and a dedicated subfolder on a user site. No build step. The service worker does not control other paths outside its scope.

1. Open the live site online and wait for **Offline ready · App cached**.
2. On iPhone/iPad, use Safari → Share → Add to Home Screen (enable Open as Web App if shown). On Android/Chromium, use the install button when offered or the browser menu. On desktop, use Chrome/Edge install or Safari Add to Dock when available.
3. Reopen the app offline; import a backup already saved to your device or explore the demo. Exports run offline. Optional external book covers require internet.

Only public application files are cached. The chosen theme ID and generic design preferences are stored in localStorage; imported backups, reading results and exports are not stored by the app in persistent storage or service-worker caches. Reloading clears imported data. Browser-managed caches and preferences can be evicted or removed. Exports saved by the user remain in their chosen download location.

Updates: keep `sw.js` at the same URL; bump its `RELEASE` constant on every release changing cached assets. New workers precache the new shell and wait until existing windows close or the user chooses Update now. The update prompt warns about losing in-memory reading data and blocks an update while an export is running. Other open tabs are not forcibly reloaded. Check for updates from the welcome screen, or let the app check on return to the foreground. GitHub Pages propagation can take time; deploy all files in one commit.

Local testing: run `python3 -m http.server 8000` from the release directory and visit `http://localhost:8000/`. Opening index.html from Finder does not enable service workers. Real-device installation and live deployment require testing on the target browser.

## v1.5.1 — Backup file picker

The file chooser no longer filters by extension. Select your original `.bookmory` backup without renaming it; unsupported files are rejected by the existing importer. Deploy both `index.html` and `sw.js` together. Existing installations can use Check for updates and Update now to activate the new cache.

## v1.8 Storytelling
Smart Wrapped recommends evidence-supported cards, with a maximum of 25 (fewer for sparse data). Click a manual preset or edit selections to leave smart mode. Reading DNA replaces the finale with six transparent descriptive scores, not population percentiles; missing data remains unavailable. The six scores and rules are included in text exports. Nine export choices include a 1800 × 2400 annual poster using title tiles instead of external covers. Poster summarizes the edition independently of card selection. Illustrated exports use layout-specific typography and accents. Reflowable EPUB and offline HTML prioritize readable text.
