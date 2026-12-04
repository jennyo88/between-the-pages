# Beyond Bookmory · v2.0

## Getting started

Choose **Quick Wrapped → Choose library file & create report with covers**, or use the local-only button. Select one source export. The same file picker supports Bookmory, Goodreads and StoryGraph; CSV source detection uses column headers, not filenames other than the `.csv` extension or CSV MIME type. The personalized route displays the detected source and import counts before the presentation. Quick Wrapped intentionally skips a separate preview to retain the one-click workflow.

- **Goodreads:** desktop website → My Books → Import and export → Export Library. Save the original CSV.
- **StoryGraph:** Manage Account → Export StoryGraph Library. Save the original CSV.
- **Bookmory:** existing compatible backup/SQLite/entry JSON workflow is unchanged.

The report uses the latest dated completion year or Lifetime if no completion has a usable date. Additional undated completions remain available in Lifetime. The 20-card maximum remains unchanged; incomplete data may produce fewer cards.

## Mapping and limits

| Fact | Goodreads CSV | StoryGraph CSV |
| --- | --- | --- |
| Book identity | Book Id; fallback title/author | ISBN/UID or title/author fallback; occurrence suffix for repeated identifiers |
| Authors | Author, Additional Authors | Authors (or Author (last, first) as recorded) |
| Read status | Exclusive Shelf plus Read Count | Read Status plus Read Count |
| Completion | Date Read (one date) | Dates Read and Last Date Read |
| Start | Not exported | Explicit complete ranges only |
| Rereads | Additional count preserved as undated | Explicit date ranges; residual count preserved as undated |
| Rating | My Rating, 0 = unavailable | Star Rating including fractional stars |
| Page length | Number of Pages, except audio edition | Not mapped; typical export omits length |
| Format | Binding as edition-format proxy | Format |
| Shelves/tags | Bookshelves | Tags and optional explicitly exported Genres |
| Cover | Valid ISBN-13 or ISBN-10 | Valid ISBN in ISBN/UID or ISBN |
| Timer, daily activity, notes, goal, series | Not imported | Not imported |

The single rating in each row is attributed at most once, to the latest recorded completion when status is read. Undated rereads do not duplicate ratings. Goodreads Binding describes an edition, not necessarily the actual reading method. Shelves/tags are user metadata, not inferred genres; the existing conservative classification rules apply. StoryGraph moods, pacing, contributors, content warnings and reviews are not imported. Reviews and private notes from either source are ignored, not turned into dated annotations. DNF statuses are retained where explicit; CSV DNF dates are unavailable and thus lifetime-only. Goodreads custom DNF shelves do not override exclusive status. Unknown statuses remain unknown. No inferred series memberships, exact timestamps, timers, streak dates, or pages actually read.

Supported dates: year-first slash or ISO, day-first slash for StoryGraph-style dates, and comma/semicolon/newline-separated complete date ranges with hyphen, en dash or em dash. Single dates are completions only; invalid or partial dates remain unassigned and are flagged. Unrecognized date syntax requires further adapter development, not invented dates. ISBN checksum validation rejects UIDs and malformed numbers. CSV handles BOM, CRLF, quoted commas, escaped quotes, and quoted multiline fields. Limits: 30 MB, 100,000 data rows, 250 columns, 200,000 completed reading records overall. Identical rows are skipped and counted; conflicting repeated Goodreads IDs stop import. StoryGraph repeated identifiers remain separate and receive identity warnings. Source IDs are scoped to a single source library; different accounts cannot be reliably identified from CSV. Only compare snapshots from the same account after confirmation. Cross-source merging is not supported.

## Covers and privacy

All parsing is local. With permission, Quick Wrapped requests Open Library covers using valid ISBNs for featured books. Missing ISBNs, missing images, browser CORS, provider rate limits or failed downloads result in omitted covers. No title-search fallback, external metadata enrichment, proxy, account login or synchronization is included. Local-only mode performs no external cover requests. Original files are unchanged. The public package contains no real reader dataset.

## Evidence and verification

Header/date conventions cross-checked against public documentation and samples:
- Goodreads official export guidance: https://help.goodreads.com/s/article/How-do-I-import-or-export-my-books-1553870934590
- Goodreads public CSV header: https://github.com/bgstieber/files_for_blog/blob/master/goodreads-data-analysis/goodreads_library_export.csv
- StoryGraph header and import discussion: https://github.com/mateusz-bak/openreads/issues/525
- StoryGraph example CSV date/status fields: https://tangled.org/hectorsector.com/books/commit/5c610ea9a87430677d5631805e8ce051080847a3

Run `node tests/csv-import.test.cjs` and the five existing suites. The adapter tests use fictional records. Injected Chromium tests used fictional CSVs and a private Bookmory backup: Quick PDFs generated for all three sources, ISBN cover lookup simulated, local-only requests absent, and Almanac snapshots generated. Real reader Goodreads/StoryGraph files, deployed worker/service worker, actual remote provider availability, native Safari and physical Kobo remain unverified. The first multi-source release should be treated as initial CSV support pending real export testing.
