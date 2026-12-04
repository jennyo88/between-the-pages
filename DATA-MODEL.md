# Universal reading data model — schema 1

## Scope

Version 1.16 separates the source adapter, normalized reading facts, integrity validation and the legacy Bookmory compatibility projection. `assets/reading-model.js` is platform-independent JavaScript, usable in a worker or Node without a DOM. `ReadingModel.fromBookmory(rows)` is the only production adapter today. `assets/core.js` reads Bookmory SQLite/ZIP/entry-array JSON, invokes the adapter, then projects canonical facts into the existing Wrapped/Insights/Almanac interfaces. Bookmory-only metadata and local image handling remain in the projection. Future adapters need their own verified mappings and a common analytics projection before they can be offered to users.

## Schema

The envelope is `{format: "between-the-pages-reading-model", version: 1, source, books, readings, sessions, collections, series, notes, activity, goals, quality}`. Entity arrays use IDs and references, rather than nesting sessions or conflating multiple completions of the same title.

| Entity | Important fields | Meaning |
| --- | --- | --- |
| Book | `id`, `title`, `authors`, `isbn`, `language`, `publisher`, `createdAtMs`, `length`, `tags`, `collectionIds`, `seriesIds`, `coverReference` | One source library entry, not a deduplicated literary work. |
| Reading | `bookId`, `status`, `startedAtMs`, `endedAtMs`, `rating`, `length`, `progress`, `primaryFormat`, `formats`, `createdAtMs`, timezone metadata | One reading attempt; rereads are separate. |
| Session | `readingId`, `startedAtMs`, `durationSeconds`, `createdAtMs`, `timezone` | One recorded timer; not an estimate derived from dates. |
| Collection / series | `id`, `name` | Separate from raw tags and reading formats. |
| Note | `bookId`, `readingId`, `createdAtMs`, `text` | Plain text when extractable; unknown or unresolved associations remain null. |
| Activity | `date`, `bookIds` | Recorded activity-cache dates; not fabricated sessions. |
| Goal | `year`, `target` | Recorded annual reading goal. |

All entities have `source` with adapter, store, source key, path to the original record, and identity strategy. The adapter-level `source.fieldProvenance` maps each normalized field to its originating path(s); per-entity `fieldOverrides` records fallback authors. `ReadingModel.fieldSource(model, kind, entity, field)` exposes the mapping, not raw values. Paths describe attempted source fields even when the normalized value is missing. Notes use the first available textual source; image bytes are not part of this schema. Raw tags stay separate from classified genres and user correction profiles. Formats include a primary classification plus all recorded recognized format families, without counting a multi-format reading multiple times in the existing primary-format chart.

### Identity and comparison

IDs are deterministic JSON tuples namespaced by adapter and entity kind. Bookmory book IDs use entry keys; reading IDs use the parent key and unique `nth`; session IDs use the parent reading ID and a unique `created_at`. If those source identifiers are absent/ambiguous, reading IDs fall back to creation timestamp or ordinal, and session IDs to ordinal. Fallback identities produce warnings and are not guaranteed stable across source edits/reordering. Demo IDs have their own namespace. These IDs are scoped to snapshots of the **same source library**; they are not ISBN matches, cross-source IDs or globally unique user/library identifiers. Comparing unrelated libraries is not supported. No automatic merge or deduplication occurs.

### Missing values and units

Unavailable scalar facts are `null`; absence of a recorded session is not evidence that the reader read for zero seconds. Ratings of zero are unrated, not a zero-star rating. Length/progress is `{value, unit}` for recognized source units, or null. `time` means the native Bookmory length/progress value (no conversion to pages or session seconds). Actual pages read is not currently computed from page logs. The existing page total means page lengths of finished reading records. Timestamp fields are epoch milliseconds; recorded timezone metadata is retained when present but display/edition membership uses the browser's local timezone, as in earlier releases. Activity dates stay calendar keys. Future date-only sources need explicit date-precision support rather than artificial exact timestamps.

## Validation and coverage

`ReadingModel.validate` checks supported schema version, unique entity IDs, data types and relational references. Fatal structural issues stop import; recoverable quality issues produce warnings (including unknown status, absent dates/lengths/formats, invalid rating/timer facts, unresolved references and progress exceeding length). Warnings are informational and capped at 1,000 detailed entries plus the total. Coverage counts available versus relevant records: completed-reading dates/ratings/page lengths/formats; valid timers and readings with timers. An empty timer set does not establish zero reading time. Existing Bookmory display conventions remain in the compatibility projection; not every legacy dashboard statistic has been generalized to missing-data-aware multi-source behavior yet.

## Privacy and developer export

Data Review shows the current entire-library counts, coverage, warning titles and normalized comparison. Export normalized data (JSON) requires confirmation. It includes personal book titles, tags, dates, ratings, source keys, cover references and note metadata, but omits note text and image bytes. It includes neither raw backup nor local storage contents. This is a developer/interchange preview, **not an import or restore format** in 1.16. The normalized library is held in memory only. Existing optional local archives, profiles and covers still follow their own controls.

## Adapter acceptance tests for v2.0

1. Obtain anonymized actual Goodreads and StoryGraph export fixtures (including date-only entries, multiple reads, missing ratings, unknown units, and duplicate ISBNs).
2. Implement adapters to this schema or explicitly version the schema if a source requires new precision or provenance semantics.
3. Define source-library namespaces and a shared analytics projection, preserving null values and exposing unavailable metrics rather than zeros. Test against Bookmory baseline.
4. Introduce an import-preview report; identify possible overlapping entries/reads without silently merging. A title or ISBN alone is insufficient to identify a reading event.
5. Verify mobile Safari, worker import, offline PWA cache upgrade, persistent storage, exports and physical Kobo before declaring stabilization complete.

Run `node tests/reading-model.test.cjs` plus the three existing test suites. The fixtures are fictional. Real private backups are only used for local regression checks and are never packaged.

## v1.17 compatible extensions

Schema version 1 accepts optional `books[].createdDate`, `readings[].startedDate`, `readings[].endedDate`, and `sessions[].startedDate` strings in strict `YYYY-MM-DD` format. When supplied, the corresponding millisecond field must be null; a real timestamp must not be paired with an ambiguous second date. Bookmory continues to use recorded milliseconds and browser-local display dates. No synthetic midnight timestamps are introduced.

A future adapter must supply an explicit nonempty `source.libraryId` to `UniversalAnalytics.project`, namespace stable IDs by source library, and declare `source.capabilities.abandonment` if abandonment is known to be supported. The Bookmory adapter can accept an optional libraryId in developer calls; ordinary existing imports retain the previous same-library ID policy. `ReadingModel.compare` rejects explicitly different library IDs. The developer projection does not merge libraries or enable importing normalized JSON. See UNIVERSAL-ANALYTICS.md.

## v2.0 source adapters

`ReadingCSV.fromCSV` creates validated schema 1 models and projects them through `UniversalAnalytics.project`. Adapter names are `goodreads` and `storygraph`, with source-specific provenance and calendar-only fields. `source.libraryId` is a single-import namespace, not an account identifier. Compare only confirmed same-account exports; cross-source comparison is rejected. See CSV-IMPORT.md for rules and limits.
