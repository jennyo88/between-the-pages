# Privacy

Between the Pages processes reading backups locally in memory. No analytics, accounts, tracking, or backup upload endpoints are included. The service worker caches only the public website shell; localStorage remembers the selected visual theme and generic design preferences. Reloading or clearing data discards imported reading history. Browser storage can be cleared in browser settings. Optional online covers contact their image host only when explicitly enabled, and are not cached by this app. Exports may contain personal reading information; review before sharing. GitHub Pages hosts the public files and may process routine hosting request data under its own privacy policy.


Version 1.6 also stores generic design preferences: palette, typography, spacing, layout presets, ordering, and statistic source identifiers. Custom heading text, imported records and calculated results remain in memory. Reset design preferences in the design studio or clear site storage.

Smart selection, Reading DNA and posters are computed locally. Posters include reading statistics and titles even when those cards are not selected; review before sharing. No cover lookups occur during poster generation.


## Version 1.9 — saved templates
The Template Library stores explicitly named design templates in browser localStorage (up to 30). Templates contain their name, selected card identifiers/order, theme, typography, spacing, colors, export layouts and statistic source identifiers. They do not contain imported reading records, calculated values, book titles or session-only custom heading text. Names are user-entered and can contain personal details; they are stored locally and included when a template is exported. Review names before sharing. Imported templates are validated and only supported design fields are retained. Delete individual templates in the library or clear site storage to remove all of them. Clearing the imported reading data or reloading does not delete templates. No server synchronization is provided.

## Version 1.10 — interface preferences and import processing
Language (English or Spanish navigation preview) and motion preferences are saved locally. The import worker processes files on the device and returns records to the main application in memory. No backup is written to browser storage by the worker. The service worker only caches public shell assets, including scripts and CSS. No personal data is included in the supplied regression tests.
