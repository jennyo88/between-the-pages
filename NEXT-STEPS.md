# Development direction after v1.15

## Recommendation: release hardening before expanding the data ecosystem

The product now has five coherent experiences: Wrapped (20 cards maximum), Reading Insights (record-level drilldown), Literary Almanac (separate book), Time Capsule (immutable local PDFs), and Design Studio / Cover Library. Additional features should strengthen these rather than enlarge Wrapped.

| Version | Focus | Acceptance criteria |
| --- | --- | --- |
| 1.15.1 | Stabilization and localization completion | Full Spanish translation of primary and advanced analytics and export chrome; native Safari/PWA installation; real IndexedDB persistence/reopening; manual Kobo check; accessible dialogs and focus; test export fidelity on all twelve themes. |
| 1.16 | Data foundation | Versioned normalized reading schema independent of Bookmory; stable source IDs; per-field provenance; distinction between book entities, reading events, reading sessions, tags and formats; missing-data semantics; fixture-based adapter tests. |
| 2.0 | Beyond Bookmory | Goodreads CSV and StoryGraph import adapters first, using real exported fixtures; unsupported metrics explicitly marked unavailable; user-controlled duplicate matching; imports remain local. |
| 2.1 | E-reader integrations | KOReader and Kobo reading data adapters after verifying supported exports/database schemas; no device modification or credential access; reading time only when recorded. |
| 2.2 | Combined library | Merge and reconcile imported records with provenance, dry-run preview, manual conflict resolution and reversible local changes. |
| 2.3 | Literary archive evolution | Versioned portable full archive bundles, optional local library vault, export/restore, storage quotas and deletion review. Preserve immutable PDF editions. |

## Design principles

- Keep the 20-card Wrapped and evidence-based Smart selection; put technical statistics into Insights.
- Distinguish “books”, “reading records”, “sessions”, “pages in finished books” and “pages actually read”. Never invent missing values.
- Use record-level inspector and data quality reports before introducing new rankings.
- Treat separate source histories as potentially overlapping, not automatically additive.
- Require explicit opt-in for local persistence and external cover retrieval; never embed private data in the public release.
- Maintain an automated regression suite for imports, all card types, bilingual layouts, exports, template migrations and service worker updates.

The highest-risk work is the multi-source schema and duplicate resolution, not the visual design. Obtain actual anonymized samples for new import formats before promising complete support.
