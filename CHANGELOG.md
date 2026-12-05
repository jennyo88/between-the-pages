# v2.1.7 — Illustrated Library Edition

- Recurate six themes with illustrated book-cover art directions; retain stable theme identifiers and existing preferences.
- New local illustration primitives for dimensional bound books, layered open pages, celestial clouds, botanical veins, ink accents, and compact illustrated motifs for selected analytic cards. Data charts and their semantic animations remain separate and accurate.
- E-Ink Press uses a dedicated white/near-black palette, no page grain, stronger chart text, and cached contrast-enhanced grayscale cover derivatives. Original images stay unchanged. Cover conversion is also used in reflowable EPUB and HTML, posters and Classic galleries. Custom palette values are retained but not applied while E-Ink Press is selected.
- All twelve existing Node suites pass. Isolated Chromium tests rendered 20 cards from the latest backup and the demo in all six themes at story and fixed e-reader proportions, checked representative animation frames, and verified monochrome pixels, including simulated color covers in standard and fixed-layout EPUBs. Physical devices, live site/PWA, and video encoding were not retested.

# v2.1.6 — Meaningful Motion Edition

- Animate Editorial chart geometry instead of cropping a finished chart: baseline-grown bars, radial hour rays, swept format and goal arcs, calendar cells, proportional pace tiles, book-height comparisons, DNF markers and TBR timelines.
- Count up supported numeric heroes; reveal ranked rows from lowest to highest, then the winner. Animate actual dated-completion skyline layers, sequential covers and the finale's earned medals and milestone fill. No extra achievement overlays on analytical cards.
- Cinematic timing is the default (5–14 seconds per card); fixed 6/10/15-second options remain. Pause/resume and reduced motion remain available.
- Playback & video options: compact 540×960, standard 720×1280, high 1080×1920; full report or a selected Highlight Reel of up to eight available cards. Highlight Reel numbering is independent of the complete report.
- Optional original synthesized audio cues for playback and video separately, disabled by default. MP4 preferred when supported; WebM fallback. Browser codecs vary; no external audio assets or network requests.
- Six themes, 20-card limit, manual downloads, local-first design, previous imports and Classic layout preserved. Editorial motion is shared with video; Classic retains its previous analytical-card animation behavior.
- New pure chart geometry and timeline tests. Artwork remains original local vector artwork, including reusable book-stack, clock, bookplate and data-illustration recipes; a separate detailed raster illustration library is deferred.

# v2.1.5 — Art Direction Edition

- Concentrate earned achievements and one next book milestone on the final card, including accessible and reflowable exports.
- Remove milestone overlays and segmented ranking decoration from editorial analytics.
- Refine the six retained theme identities, palettes, typography, illustrated books, clocks, botanical details, decorative framing, print grain and cover treatments.
- Retain shared motion rendering and a shared achievement finale in Classic.
- Preserve local-only processing, the 20-card limit, manual downloads and existing sources.

# v2.1.4 — Literary Quest Edition

- Consolidate the theme chooser to exactly six art directions: Arcade Wrapped, Midnight Quest, Gilded Library, Library Journal, Manga Quest, Monochrome Press. Existing saved themes and template theme IDs migrate to the nearest retained theme; custom palette settings remain intact. Retired visual designs are no longer selectable.
- Strengthen illustrated compositions with theme-specific ornaments, contrasting serif/sans typography, segmented or continuous charts, and different medal silhouettes. These are vector design treatments, not separate hand-painted artwork for every card.
- Add milestone tracks for completed reads, recorded streaks, logged time, top-series finishes, five-star finishes, same-day finishes and long books. Progress is relative to the previous threshold, not total annual goal progress. The finale shows the highest unlocked badge in each eligible family; the annual goal badge is unlocked only when the recorded goal is met. No invented XP, comparative rankings or fabricated measurements.
- Editorial motion and video use the same animated regions, including achievement reveals and milestone tracks. Classic retains the earlier visual composition. Editorial card transcripts and reflowable EPUB/HTML include the milestone and badge facts. The 20-card cap, manual downloads, three import sources and opt-in cover retrieval remain unchanged.
- Tests: eleven Node suites passed; isolated Chromium imported the latest Bookmory backup and prepared a 20-card PDF; six themes × 20 cards × three proportions produced non-null Editorial renderings with simulated cover tiles. All 20 default-theme final animation frames matched their static renderer; fit, pause/resume, reduced motion and Classic switching passed; a three-card 360 × 640 MP4 was encoded. No live provider or native Safari/Kobo/PWA verification. Partial Spanish support. No personal records or preview images packaged.

# v2.1.3 — Editorial Motion Edition

- Restore independent content reveals to Editorial cards without changing the static compositions. Artwork and charts use directional reveals, and headlines, statistics, individual cover tiles, rankings and supporting metrics enter in a staggered sequence. The shared compositor reaches the exact original finished pixels within 2.3 seconds; the rest of each card is held for reading.
- Playback uses the same timeline for pause/resume; reduced motion and full-size reading show the complete plate. The fitted player and Classic composition are retained.
- Editorial MP4/WebM video recording now uses the same region reveals plus transitions. Classic video remains crossfade-only. The video is still silent and manual-download only, as is PDF.
- Verification: all ten Node suites; isolated Chromium with the latest Bookmory backup (223 completions), simulated cover tiles, all 20 cards with distinct early/middle/end frames and exact equality between the final frame and static renderer, 390 × 844 fit, pause/resume, reduced motion and Classic switching; a three-card accelerated MP4 recording at 360 × 640. Quick Wrapped PDF generation passed. Native Safari, full-duration mobile video, live cover providers and deployed PWA updates remain unverified. No private data included. Cache release bumped to 2.1.3.

# v2.1.2 — Editorial Design Edition

- Editorial composition is the new Quick Wrapped default; Classic remains available in Design Studio → Card composition and is remembered with templates.
- Six composition families: statement, illustration, ranking, spotlight, gallery and bookplate (with data-chart layouts). Larger type, theme-specific serif/sans display fonts, restrained borders and print texture, sculptural book stacks, illustrated clocks and bookplates.
- The same local Canvas renderer generates editorial browser cards, animated player cards, story PNGs, PDF, illustrated Kobo EPUB and motion-video frames. Each output reflows at its native aspect ratio. The square summary, poster, reflowable EPUB and offline HTML retain their existing formats. Extreme text overflow falls back to Classic.
- Text transcripts remain available for accessible reading; reduced-motion settings and fitted player are retained. Editorial playback uses a whole-plate reveal; Classic preserves the original element animations. Video still uses crossfades.
- Manual PDF and video downloads remain unchanged. No private data, user cover images or online artwork bundled. PWA shell cache bumped to 2.1.2.
- Verification: nine existing Node suites; isolated Chromium with the latest December 2 backup (223 finishes), all 20 cards across twelve themes and three aspect ratios, generated cover tiles, local-only Quick PDF, EPUB/Kobo EPUB, HTML, PNG, poster and square output, fit check at 390 × 844, Classic and Spanish UI switching. Native Safari, full video encoding in this release, live cover retrieval, PWA and physical Kobo remain unverified.

# v2.1.1 — Motion & Download Update

- Fit entire animated cards to the available player width and height; recalculate on layout, content and viewport changes. Add a full-size reading mode and landscape controls.
- Create downloadable silent 720 × 1280 portrait videos from the selected illustrated cards and already prepared covers, at the selected playback duration. Prefer MP4, fall back to WebM when available. The video uses crossfades rather than exact browser element animations.
- Video recording remains local, provides progress and cancellation, and stops if the tab is hidden. Download only when requested.
- Quick Wrapped prepares its PDF without triggering a download; the existing retained link becomes the primary save action.
- Update the PWA shell cache to 2.1.1.

# v2.1 — Motion Edition

- Animated story player available from Quick Wrapped results and standard presentation.
- Staggered headline, statistic, artwork and cover reveals; selected quantitative chart marks animate to their actual values.
- 6/10/15-second playback, segmented progress, previous/next, jump, restart and replay.
- Keyboard and touch navigation, native modal focus containment, reduced motion, explicit pause when reading or leaving the tab.
- Reuses prepared artwork; no new cover lookups, uploads or storage. All static export formats unchanged.
- Eight Node regression suites; isolated Chromium playback, PDF creation and mobile viewport checks. Native Safari, installed PWA and video encoding not verified.

# v2.0.3 — Reliability, Cover Intelligence & Experience

- Simplified Quick Wrapped heading and expandable import help.
- Results dashboard with actual highlights, PDF, card ZIP, summary sharing/download, Almanac, personalization and retry.
- Cancellable Quick PDF and worker import, import timeout, page-by-page yielding and canvas release.
- Optional Open Library title/author search fallback with normalized exact matching, volume and ISBN checks, ambiguity rejection, bounded paced requests and session-only cache.
- No new metadata inferred for analytics. The search cover can be a different edition.
- Preserves all prior importers, themes, analytics and 20-card cap.
- Seven Node suites and injected Chromium local-mode PDF generation for Bookmory and fictional Goodreads/StoryGraph fixtures. Live network and native devices remain unverified.

# v2.0 — Beyond Bookmory

- Header-detected Goodreads and StoryGraph CSV adapters and source-aware import summary.
- Local CSV parser with quoted field support, ISBN validation and reading-model projection.
- Dated versus undated completions, conservative rating attribution and source-specific data coverage.
- Existing Quick Wrapped, cover retrieval, Insights and Almanac use the shared projection.
- Updated welcome screen, import instructions, service worker and CSV regression tests.
- No cross-source merge, fabricated timers, remote metadata enrichment or private dataset packaged.
- Tested using fictional CSVs and latest private Bookmory backup in injected Chromium. Live CSV samples from actual user accounts and native-device testing remain pending.

# v1.17.1 — Quick Wrapped

- Add a prominent one-step backup picker that imports, selects the latest completion year, chooses supported cards, prepares covers and creates the PDF automatically.
- Provide explicit online cover permission or a local-only alternative, progress feedback and a persistent in-session download link.
- Add a quick PDF action for an already imported backup using the selected period; preserve manual customization, stored designs and templates.
- Clear pending quick intent on cancelled/manual imports, release obsolete report URLs and lock navigation while the quick report is being prepared.
- Add English/Spanish quick controls and update the service worker shell to 1.17.1.
- Browser workflow tested with mocked cover responses; real providers and native device download handling remain unverified.

# v1.17 — Universal Analytics

- Share period selection and data-availability policies across Wrapped, Insights and the Almanac.
- Add edition coverage report, nullable aggregate totals and automatically omit unavailable Wrapped cards.
- Retain undated completions in Lifetime; never assign them to a guessed calendar date or infer activity from finish dates.
- Add developer-only common projection with optional calendar-date fields and explicit source-library namespaces; reject invalid/ambiguous date precision and cross-library comparison.
- Improve clock, format, abandonment, TBR and rating sample handling. Preserve 20-card cap, theme collection, previous storage/cover controls and export formats.
- Add mixed-capability tests and update the application-shell cache to 1.17. Additional platform importers, full localization and physical-device verification remain pending.

# v1.16 — Data Foundation

- Add canonical schema v1, Bookmory adapter, field provenance, scoped record IDs and relational validation. Preserve the existing Bookmory-facing analytics through a compatibility projection.
- Separate book entries, reading attempts, timer sessions, tags, series, collections, notes, goals and activity dates. Preserve unknowns, native length units and recorded timezone metadata.
- Data Review includes lifetime counts, data coverage, warnings and same-library normalized record comparisons. Add explicit private normalized JSON download (note text and image bytes excluded, not an import format).
- New schema fixture tests; keep existing regression suites and 20-card limit. Update service worker cache to 1.16.
- Other source adapters, cross-platform matching, date-only precision, complete Spanish localization and native-device verification remain future work.

# v1.15 — cumulative literary companion release

- **1.11.1:** Opt-in correction profile persistence and validated JSON exchange; compare backups using stable book IDs and relevant metadata/reading changes.
- **1.12:** Literary Almanac with monthly chapters, full dated completion list, selected Wrapped, optional notes/reflection and four export formats.
- **1.12.1:** Cover manager with search, edition filter, preparation status, manual attachment, explicit local save/restore/delete, book cards and cover mosaics.
- **1.13:** Time Capsule with immutable PDF snapshots, summary comparison, portable archive JSON, deletion and local size limits.
- **1.14:** Six new coordinated design systems, with shared browser and canvas treatments; original six themes and all design settings remain available.
- **1.15:** Expanded Spanish navigation, main card vocabulary and literary library UI; not full localization of every advanced analytic/export string.
- Service-worker shell updated; Wrapped remains at 20 maximum. No personal data included.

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

# v1.10.3 — Graphic editorial polish

- Shared graphics for rating distribution, calendar, same-day finishes, TBR timeline, goal progress and logged-time equivalents.
- Larger shelf artwork, clearer author cover captions, quieter background and borderless metric rows.
- Corrected incomplete goal label; retained maximum 20 cards.

## v1.10.2 — The Editorial Update

- Reduced the maximum from 25 to 20, with 12-card Essentials, 20-card Classic and evidence-aware Smart Wrapped. Grouped 20 standard cards in narrative order, retained three optional custom slots and migrated old saved templates.
- Explicit genre-family and trope mappings, separate format groups and original-tag analytics; added rating distribution, minimum five ratings for ranked genre/length/month categories, and clearer labels.
- Separated abandonment from completion cohorts, goals from annotations, series from rereads, and author ranking from discovery. Corrected TBR wait to entry-to-earliest-start and aligned marathon hero/cover. Kept detailed analytics in Insights; removed DNA scores from the finale and poster.
- Preserved graphic artwork, local/optional remote covers, all themes, all export formats, PWA and Bookmory import. Updated service-worker cache and manifest. Added synthetic analytics regression assertions.

## v1.10.1 — The Illustrated Edition

- Added optional offline-ready cover embedding for all visual exports, reflowable EPUB and self-contained HTML.
- Gallery / Optimized / Omit defaults, optional online and ISBN retrieval, local archive extraction, manual cover attachment, bounded image decoding, memory-only cover cache and missing-image choices.
- Added data-generated bookshelf, reading orbit, milestone badges and Reading DNA fingerprint to existing cards; preserved 25-card cap and old graphic fallback.
- Added cover preparation progress and controls; no remote requests without permission. Updated service-worker shell and privacy documentation.
- Preserved core analytics, six themes, design templates, export sizes and existing PWA features.

## v1.10 — Refinement & Accessibility

- Reorganized setup shortcuts, preset order, persistent start action and presentation tools.
- Added keyboard focus, current-card accessibility semantics, larger controls and motion preference.
- Added optional Spanish navigation preview (not full translation of cards or exports).
- Separated styles and JavaScript into assets; updated PWA precache for all assets.
- Added dedicated local import worker with fallback, guarded decompression, validated record normalization, and recovery after failed replacement import.
- Reduced repeated note and timer scans and deferred closed-panel rendering.
- Added dependency-free synthetic core regression tests, including 20,000 records.
- Retained the v1.9 template format, graphic renderer, export engine and 2–25 card limit.

## v1.9 — Template Library

- Save up to 30 named reusable designs with exact card selection and order, theme, custom palette, typography, spacing, export layouts and custom statistic sources.
- Apply, rename, update, duplicate, delete, and export saved templates; import schema-validated JSON designs with duplicate-safe names.
- Six curated collections for manga, romance, fantasy, audiobooks, Kobo and social stories.
- Template files use an allowlisted schema and do not store reading history or session-only headings; names are explicitly included.
- Preserves Graphic Edition graphics, Smart Wrapped, flexible 2–25 card selection, existing export engine, Bookmory file picker, and PWA shell; increments service worker release to 1.9.

## v1.8.1 — Graphic-led cards

- Shared vector illustrations and real-data graphics for on-screen cards and illustrated exports.
- Ranking bars, matching-period comparisons, radial session clock, activity calendar and percentage rings.
- Compact metric tiles and expandable methodology. Full statistics remain available in text exports.
- All existing themes, 25-card maximum and backup handling retained.

# v1.8 — Storytelling update

- Smart Wrapped: data-aware selection, flexible up to 25.
- Seven layout families for presentation and illustrated export.
- Reading DNA finale, with disclosed rules and missing data handling.
- Theme-aware 1800 × 2400 reading poster.
- Preserve unrestricted file picker and PWA; bump cache version.

# v1.7.1 — Curated analytics and flexible card count

- Set a hard maximum of 25 total cards (including the fixed opening and ending); no mandatory 20-card count.
- Introduce Essentials (12), Classic (20), and Extended (25) presets and grouped card selection.
- Combine overlapping growth, activity, pace, author, series, cohort and rating cards; replace repeated awards with goals and annotations.
- Keep specialist and original analytics accessible in grouped dashboard sections and custom statistic sources.
- Use selected count in presentation, offline HTML and all export formats; bump service worker cache release.

# v1.7 — Advanced reading analytics

- Twelve optional analytics cards and an independent overview with calculation notes.
- One-click analytics preset retaining exactly 20 cards.
- Matched-period historical comparisons; sparse data shown explicitly.
- Existing v1.6 design studio, file picker, themes, exports, and privacy behavior retained.
- Service worker cache release 1.7.

# v1.6 — Design studio

- Custom colors with contrast feedback, typography and spacing controls.
- Drag ordering and touch-friendly move buttons for the 18 middle cards.
- Three configurable statistics cards and session-only custom headings.
- Separate story/PDF and Kobo layout presets and live illustrated previews.
- Persist generic design preferences; preserve privacy and file picker hotfix.
- Bump service worker cache release to 1.6.

# v1.5.1 — Backup file picker hotfix

- Remove the native file-type filter to allow selection of custom .bookmory extensions, including on Apple file pickers. Existing size and database validation remain in place.
- Bump the service-worker cache version so installed apps can receive the fix.

# v1.5 — Installable app

- Add web app manifest, app icons including maskable and Apple touch variants, standalone launch and platform-specific installation help.
- Cache only the public app shell via a scoped, versioned service worker; offline import, demo and exports remain local.
- Remember selected visual theme in browser localStorage, not the backup or generated statistics.
- Show offline readiness and optional update notifications; ask before reloading imported data, defer updates during exports.
- Keep v1.4 calculation and export engine unchanged.

# v1.4 — Export center

- Add standard reflowable EPUB and illustrated Kobo fixed-layout EPUB exports.
- Add 20-page US Letter PDF, all-card PNG ZIP, square PNG summary, standalone HTML and selected-card JSON.
- Replace story image renderer with a dimension-aware, theme-aware layout including activity and hour charts.
- Preserve existing import, demo, navigation, themes, 20-card selection and text summary.
- All export formats are generated locally; no database or personal exports included.

# Changelog

## 1.3
- Six selectable visual themes with previews and palette swatches.
- Instant theme switching during presentation without resetting navigation.
- Theme-aware all-card view and story PNG colors, motifs and filenames.
- Preserves typography, demo, 20-card selection, local importer and privacy.

## 1.2
- Interactive fictional demo from the landing and import screens.
- Two years of deterministic sample reading records use the regular calculation engine.
- Demo labels on cards, PNGs, and summaries; explicit transition to personal import.
- No private dataset, external demo dependencies, or online covers in demo mode.
- Preserves guided setup and balanced typography.

## 1.1
- Responsive landing page and four-stage guided workflow.
- Dedicated backup import, edition and card selection.
- Immersive presentation with fullscreen where supported, keyboard and swipe navigation.
- Collapsible existing export controls.
- Preserves v1.0.2 card typography and calculations.
- Landing illustrations use fictional numbers; interactive demo is not included.
