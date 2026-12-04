# Privacy — Between the Pages v2.1.1

Between the Pages is a static, independent browser application. Bookmory backups and Goodreads/StoryGraph CSV exports are read and processed locally. CSV reviews/private notes are not imported. There is no application server, analytics tracker, user account or automatic upload. The public hosting provider may keep ordinary request logs. Your original backup is never edited. Reloading discards the imported database and session-specific heading text. The service worker caches only the public application shell.

The animated player reuses current-session cards and prepared cover images. Opening or playing it does not make additional external cover requests, save reading data or transmit the report. Playback timing is session-only.

## Optional persistent storage

- **Design and preferences:** theme, typography, layout, generic settings, language, motion, cover mode and saved templates are stored in localStorage. Template names are user-entered; template exports contain design settings rather than calculated statistics or the backup.
- **Correction profile:** only an explicit Save current corrections action stores normalized tag keys and classifications in localStorage. This profile applies to later personal imports, not the fictional demo. Export, import and delete it in Data Review. Imported profiles may be applied temporarily before saving.
- **Cover library:** only an explicit Save prepared images action stores actual normalized image data and identifying book entry ID, title and author in IndexedDB. Restore saved covers when wanted; Delete saved covers clears persistent cover images. Images already loaded may remain in current-session memory until the backup is cleared. The storage budget is 64 MB of encoded image data.
- **Time Capsule:** only explicit saving/import stores an immutable illustrated PDF and summary numbers (edition, date, theme, card count, book count, hours, streak, pages). It may contain personal reading details and artwork. Download, export/import and delete saved editions in Time Capsule. Up to 30 editions and 128 MB of PDFs, subject to browser quotas. It does not save the original Bookmory database.
- **Backup comparison:** the second backup is processed locally and not persisted. The comparison result stays in the current session.

Local storage is not encrypted by the application, is available to this site on the current browser profile and can be evicted or cleared by the browser/OS. Use site storage settings to clear all saved content. Clearing/reloading the active backup alone does not delete explicitly saved archives, covers, profiles or templates. Export copies of valuable data before clearing site storage. No automatic cross-device sync is provided.

## Optional online covers

Remote cover retrieval is off by default and requires explicit session permission. Quick Wrapped’s online button explicitly enables original-host, ISBN and title/author cover requests for the current backup; the local-only quick button disables all three. Quick PDFs are held in session memory, with a download link, and are not automatically archived. The PDF is saved only when you choose Download PDF. Animated video creation uses the current rendered cards and prepared covers locally, with no additional cover requests or uploads. The video remains in memory until downloaded or the player is closed. When enabled, the browser requests original HTTPS cover URLs and, if separately allowed, Open Library ISBN cover URLs or title/author searches. Open Library receives the featured book title, author and/or ISBN, never the full backup, ratings or timer records. Image providers can observe IP address and ordinary request metadata. Requests omit credentials and referrers. Cover retrieval can fail because of browser cross-origin restrictions; missing covers are omitted by default. Book titles and authors can be sent to Open Library only when title/author cover lookup is explicitly enabled, not for analytics. Cover settings are remembered but network permission resets on a new backup. Respect third-party image rights.

## Exports

Generated files are local downloads. Wrapped exports can contain reading statistics and prepared covers. The Almanac may include the entire selected edition's book list and optional private notes/reflection; these are off by default. Archive JSON contains the saved PDF and summary data, not merely a design template. Review all personal exports before sharing. Archive imports are treated as downloadable PDFs, not executed inside the application. The fictional demo is synthetic and is labelled as such.

## v1.16 normalized model

The reading model is created in memory from the imported backup and is not automatically saved. Data Review can display source-linked validation warnings. A confirmed normalized JSON export contains private book metadata, reading events, timer durations and dates, source identifiers, cover references, and note metadata, but not note text or embedded image bytes. The JSON is not a backup-restore format. Review it before sharing. Comparison is intended only for two snapshots of your own same-source library; it does not merge them.

## v1.17 analytics

The edition coverage report is calculated in memory. The statistics JSON export now includes aggregate coverage counts, unknown-date counts and nullable totals for logged seconds and pages in finished books. No extra storage, external requests, data uploads or automatic cross-source merging are introduced. The developer projection is not a user-facing upload format.
