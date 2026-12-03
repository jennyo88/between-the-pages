# Development direction after v1.16

The Data Foundation is implemented for Bookmory, with a versioned schema and a compatibility projection. The next step is release hardening and fixture-driven expansion, not another increase in Wrapped cards.

| Release | Goal | Acceptance criteria |
| --- | --- | --- |
| 1.16.1 | Stabilization | Complete Spanish localization; validate worker/main-thread import, mobile Safari, real IndexedDB and PWA updates, physical Kobo, accessibility and all twelve themes. |
| 1.17 | Universal analytics bridge | Shared projection for date-only and timestamped sources, per-metric capability and missing-data rules, explicit source-library namespaces, import preview, test with synthetic mixed-capability fixtures. |
| 2.0 | Beyond Bookmory | Import real Goodreads CSV and StoryGraph exports using verified fixtures; show which metrics cannot be calculated, preserve separate reading events and raw provenance; no automatic merges. |
| 2.1 | E-reader companion | Read-only KOReader and Kobo export adapters after verifying actual formats. |
| 2.2 | Unified library | User-reviewed duplicate suggestions and reversible reconciliation across sources. |
| 2.3 | Literary archive | Opt-in portable library vault, versioned restore bundles, storage quota/deletion controls. |

Keep Wrapped at 20 cards. Prioritize accuracy, source attribution, privacy and test coverage. See DATA-MODEL.md for adapter requirements.
