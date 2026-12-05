## v2.1.7 theme selection

Choose **E-Ink Press** for a white-background, monochrome edition on grayscale or color E-Ink screens. It temporarily overrides custom palette colors. Choose the standard EPUB for selectable, reflowable text (Kindle devices require a compatible conversion/import workflow); choose the illustrated Kobo EPUB for fixed card designs. PDF preserves the illustrated cards. No physical-device compatibility guarantee is made. The other five themes remain colorful illustrated compositions.

# v2.1.6 — Meaningful Motion Edition

Six curated themes are refined with theme-specific artwork and styling. All earned achievement medals and the book-count milestone track are shown only on the final card, including in Classic. See [ACHIEVEMENTS.md](ACHIEVEMENTS.md). Next: real-device checks and source-specific achievement ideas.

# v2.1.3 Editorial Motion update

Quick Wrapped uses Editorial composition by default. For a customized report, open Design Studio and choose Editorial or Classic under Card composition. Theme, typography, spacing, cover settings and existing templates remain available. The visual card and transcript share the same reading records. Expand Read card text for selectable text; inside the fitted player use Read full size first. PDF and video are downloaded only after you select the download control.

# Between the Pages · v2.1.1

## Create a report
1. Export a library from Bookmory (Settings → Backup), Goodreads (My Books → Import and export → Export Library), or StoryGraph (Manage Account → Export StoryGraph Library).
2. Select **Create my Wrapped**, then choose the export. The online button authorizes original cover-host requests and Open Library ISBN or title/author lookups. Use the local-only button for no external book lookups.
3. The app selects the latest dated reading year (or lifetime if no completion dates), relevant statistics and up to 20 cards. Stop preparation if needed; retry online or local-only. The PDF is prepared in memory. Tap Download PDF only when you want to save it; it is never downloaded automatically.
4. The results panel offers the report preview, individual card ZIP, shareable square summary (system share when supported, otherwise download), Almanac and personalization.

## Play your animated story
- Choose **Play my Wrapped** on the Quick Wrapped results screen, or **Play animated Wrapped** on the regular card presentation.
- Playback begins at the opening card and stops at the finale. Choose 6, 10 or 15 seconds per card. Use previous/next, the card selector, restart, or replay.
- Pause at any point, use arrow keys or swipe horizontally; use Space when focus is on the card or player rather than another control. All cards automatically fit the available player space. Choose Read full size to pause and scroll at a larger size, or Fit card to restore the full-card view. Opening details pauses playback. Switching tabs also pauses playback; press Play when ready.
- With reduced motion enabled, playback starts paused and transitions are disabled. Closing returns to the original report without changing its selected card.
- In **Playback & video options**, select Full Wrapped or Highlight Reel (up to 8 cards), compact/standard/high resolution, and optional synthesized sound. Sound is off by default, with separate playback and recording controls. Cinematic timing (5–14 seconds) is the default; fixed speeds remain available. **Create video** records the illustrated cards and actual Editorial chart motion. MP4 is preferred and WebM is the fallback; codec compatibility varies by browser. Keep the tab visible until recording finishes, then tap Download. Cancel or close to discard incomplete recordings. PDF and other static exports remain manual. No video or audio is uploaded.

## Cover matching
Original and embedded covers are preferred. For online lookup, the ISBN is checksum-validated; Open Library title/author lookup accepts only a unique cover candidate with the same normalized title (including volume number) and author. A valid supplied ISBN must also occur in the search result. Search is paced, limited to 12 new searches per report preparation, and cached only for the current session. Even a work-level match can have a different edition's artwork. Ambiguous or unavailable covers are omitted by default. Use Cover Library or manual attachments for corrections. No remote metadata changes the reading statistics. See [Open Library Search API](https://openlibrary.org/dev/docs/api/search).

## Troubleshooting
- Choose the original CSV rather than a spreadsheet-converted copy. Incorrect headers or malformed exports produce an error. Bookmory backups may also be imported as an uncompressed SQLite file.
- Worker imports support cancellation and time out after two minutes. Browsers without worker support use the existing local fallback, which cannot be interrupted during parsing.
- Stop Quick Wrapped to cancel remaining image downloads and PDF pages. In-flight image decoding/encoding can take a moment. Retry local-only for faster preparation or when offline.
- Missing covers: the provider may block cross-origin image requests, impose limits or lack the cover. No external proxy is used.
- Missing cards: the source may not contain sufficient data. No artificial reading timers or ratings are generated.
- iOS: tap Download PDF to save the prepared report. Video format availability and saving behavior depend on the browser; use a different compatible browser if recording is unavailable. System sharing depends on browser support.
- PWA: save your report before applying an available update. If the old site remains visible, check for updates and reload.

## Compatibility and privacy
The latest private Bookmory backup and fictional CSV fixtures were tested in an injected Chromium document. Actual user CSV samples, live cover retrieval, deployed PWA updates, Safari, physical Kobo and complete Spanish localization remain outstanding. No private reading file is included in the release. See [PRIVACY.md](PRIVACY.md).
