# Between the Pages · v2.1

## Create a report
1. Export a library from Bookmory (Settings → Backup), Goodreads (My Books → Import and export → Export Library), or StoryGraph (Manage Account → Export StoryGraph Library).
2. Select **Create my Wrapped**, then choose the export. The online button authorizes original cover-host requests and Open Library ISBN or title/author lookups. Use the local-only button for no external book lookups.
3. The app selects the latest dated reading year (or lifetime if no completion dates), relevant statistics and up to 20 cards. Stop preparation if needed; retry online or local-only. Download the PDF using the retained link if automatic download is blocked.
4. The results panel offers the report preview, individual card ZIP, shareable square summary (system share when supported, otherwise download), Almanac and personalization.

## Play your animated story
- Choose **Play my Wrapped** on the Quick Wrapped results screen, or **Play animated Wrapped** on the regular card presentation.
- Playback begins at the opening card and stops at the finale. Choose 6, 10 or 15 seconds per card. Use previous/next, the card selector, restart, or replay.
- Pause at any point, use arrow keys or swipe horizontally; use Space when focus is on the card or player rather than another control. Scroll vertically to read a tall card; scrolling or opening details pauses playback. Switching tabs also pauses playback; press Play when ready.
- With reduced motion enabled, playback starts paused and transitions are disabled. Closing returns to the original report without changing its selected card.
- Motion playback is in the browser. PDF, images, EPUB and offline HTML remain static; video export is deferred. Covers must already be prepared through Quick Wrapped or Cover Library.

## Cover matching
Original and embedded covers are preferred. For online lookup, the ISBN is checksum-validated; Open Library title/author lookup accepts only a unique cover candidate with the same normalized title (including volume number) and author. A valid supplied ISBN must also occur in the search result. Search is paced, limited to 12 new searches per report preparation, and cached only for the current session. Even a work-level match can have a different edition's artwork. Ambiguous or unavailable covers are omitted by default. Use Cover Library or manual attachments for corrections. No remote metadata changes the reading statistics. See [Open Library Search API](https://openlibrary.org/dev/docs/api/search).

## Troubleshooting
- Choose the original CSV rather than a spreadsheet-converted copy. Incorrect headers or malformed exports produce an error. Bookmory backups may also be imported as an uncompressed SQLite file.
- Worker imports support cancellation and time out after two minutes. Browsers without worker support use the existing local fallback, which cannot be interrupted during parsing.
- Stop Quick Wrapped to cancel remaining image downloads and PDF pages. In-flight image decoding/encoding can take a moment. Retry local-only for faster preparation or when offline.
- Missing covers: the provider may block cross-origin image requests, impose limits or lack the cover. No external proxy is used.
- Missing cards: the source may not contain sufficient data. No artificial reading timers or ratings are generated.
- iOS: if automatic download is blocked, tap Download PDF. System sharing depends on browser support.
- PWA: save your report before applying an available update. If the old site remains visible, check for updates and reload.

## Compatibility and privacy
The latest private Bookmory backup and fictional CSV fixtures were tested in an injected Chromium document. Actual user CSV samples, live cover retrieval, deployed PWA updates, Safari, physical Kobo and complete Spanish localization remain outstanding. No private reading file is included in the release. See [PRIVACY.md](PRIVACY.md).
