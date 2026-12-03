# Development direction after v1.17

The shared scope, missing-data policy and developer projection are in place. Bookmory is still the only production importer.

| Release | Goal | Acceptance criteria |
| --- | --- | --- |
| 1.17.1 | Stabilization | Finish Spanish localization, accessibility review, Safari, PWA cache upgrades, IndexedDB and physical Kobo testing. Harden legacy advanced analytics for partial evidence. |
| 2.0 | Beyond Bookmory | Verify real Goodreads CSV and StoryGraph exports, implement read-only adapters with source namespaces, preview coverage and unsupported metrics before accepting import, preserve date precision and record identity. Validate on anonymized fixtures. |
| 2.1 | E-reader companion | Verify actual KOReader and Kobo data formats; implement read-only adapters. |
| 2.2 | Unified library | User-reviewed, reversible duplicate suggestions and cross-source reconciliation; no silent merges. |
| 2.3 | Literary archive | Versioned portable library vault and restore with explicit opt-in, privacy and quota controls. |

Keep the Wrapped cap at 20 cards. Do not infer session time, actual pages read, or activity dates from a completion date alone. Obtain verified source fixtures before declaring support for other platforms.
