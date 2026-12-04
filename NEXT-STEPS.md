# Development direction after v2.0

| Version | Focus |
| --- | --- |
| 2.0.1 | Real exported CSV fixture verification, broader date grammar, accessibility, Safari and PWA stabilization. |
| 2.1 | E-reader companion: verify KOReader and Kobo reading database schemas, read-only local adapters. |
| 2.2 | Unified library: user-reviewed, reversible duplicate suggestions, explicit account/library identities, reconciliation without silent merges. |
| 2.3 | Portable literary archive: opt-in vault and restore, privacy controls and quota handling. |

Prioritize 2.0.1 before combining reading sources. Current CSV support is based on public schema conventions and fictional fixtures, not actual reader-account exports. Do not infer timers from completion dates or merge by title/ISBN alone. Keep the Wrapped cap of 20 and the automatic Quick Wrapped workflow.
