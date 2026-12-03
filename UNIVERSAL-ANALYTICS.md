# Universal Analytics bridge — v1.17

## Scope

`assets/universal-analytics.js` contains deterministic, in-memory functions. `scope(projectedLibrary, {match, lifetime, readFilter, includeActivity})` returns scoped finishes, abandonments, valid dated sessions, exact-clock sessions, recorded active dates, page/rating/date/format samples, coverage counts, and nullable logged seconds/page-length totals. Wrapped uses the same populations as Insights (with independent filters) and Almanac. Completion dates scope finishes; session dates scope logged time. A filtered Insights view does not attribute library-level activity dates to particular books.

- Annual/monthly/custom intervals exclude undated completions and disclose their source count; Lifetime includes them but date-based charts omit them. No data is assigned a guessed date.
- Logged seconds are null when no qualifying timer exists; page total is null when no qualifying page length exists. Page totals are not pages actually read. Recorded activity is from activity dates or valid dated timers, not completion dates.
- Calendar-only timer records can contribute duration and date, never a start hour. Rating samples exclude unrated records. Zero perfect ratings is meaningful only where ratings exist. Unknown formats remain in the distribution but cannot become a favorite format. DNF cards need actual abandonment events; zero observed abandonments is only meaningful for supported sources.
- Coverage describes qualifying records rather than asserting a complete real-world reading history. `completionDates` refers to all matching source completions before the calendar filter; most other coverage values refer to the selected edition's completions.
- The opening and finale survive sparse records; unavailable middle cards are omitted. Existing preset choices are retained where possible, and the maximum remains 20. Legacy exploratory analytics in the detailed dashboard are not all fully generalized yet.

## Developer projection

`project(model)` validates a canonical model, requires `model.source.libraryId`, and produces the existing analytics-facing book/read/session view. IDs are scoped to the supplied adapter and library. Date-only fields use the exact recorded calendar day; real timestamps keep local display semantics. The projection is intended for adapter development and synthetic tests; it is not exposed as a file importer, and no cross-source merge is performed. Bookmory still uses its compatibility projection to preserve source-specific metadata and cover behavior.

## Tests

`tests/universal-analytics.test.cjs` tests missing measurements, undated completions, strict date-only validation, date-only session timing, source-library isolation, shared Insights and Almanac scoping and card availability. Other regression suites remain intact.
