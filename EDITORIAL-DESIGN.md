# Meaningful Motion Edition (v2.1.6)

See [MOTION-DESIGN.md](MOTION-DESIGN.md) for the current animation system, testing and limitations. The following records the earlier Art Direction Edition.

# Art Direction Edition (v2.1.5)

Arcade Wrapped: bold neon typography and solid graphics; Midnight: indigo celestial illustration and moonlit serif; Gilded Library: jewel tones, gold borders and botanical/architectural ornament; Library Journal: parchment grain and botanical illustration; Manga Editorial: high-contrast panel framing and screentones; Monochrome Press: spare black ink with engraved-inspired detail. The existing chart data, theme IDs and custom palettes are retained. The finale alone contains medals and the book-count milestone track. Classic analytical layouts remain available, with the shared finale.

# Editorial Design Edition

The approved mockups are visual inspiration, not final raster templates. The shipped application draws editable, deterministic literary vector artwork using Canvas and the reader's actual statistics. This means the illustrations are simplified rather than the photorealistic/engraved artwork in the concept images. No mockup numbers or private data are bundled.

## Composition

| Card | Treatment |
|---|---|
| Opening | Centered book illustration and year |
| Books | Large hero count and three decorative stacked books (not one spine per read) |
| Time | Illustrated clock and book stack; actual hours and equivalent days |
| Goal | Labelled progress bar |
| Calendar | Actual monthly activity calendar |
| Reading clock | Radial chart from recorded starts |
| Marathon | Cover spotlight and logged duration |
| Pace | Labelled proportion |
| Length | Cover and page-based comparison |
| Formats | Proportional breakdown |
| Genres | Editorial proportional ranking |
| Authors | Representative covers and ranking |
| Series | Gallery and numbered list |
| Collections | Library-index rows |
| Tropes | Lollipop rankings |
| Five-star club | Two-row gallery when enough covers are available |
| Ratings | Histogram |
| DNF | Stopping-point bar |
| TBR | Cover and dated timeline |
| Finale | Literary bookplate and actual highlights |

Twelve existing palettes remain. Literary themes use serif display typography, subtle frames and procedural grain; modernist and manga use graphic edges, risograph uses offset line texture. Custom palettes and typography remain available. Missing covers continue to be omitted by default. Decorative art can be disabled; charts remain when data is available. For unusually dense cards the renderer can fall back to Classic.

## Verification

Nine existing Node regression suites passed. In isolated Chromium (injected local application assets, simulated localStorage, main-thread importer), the latest Bookmory backup produced 223 completions and a 20-card PDF. All 20 cards rendered in twelve themes at three output proportions (story, Letter and Kobo) using simulated generated cover tiles. Local-only Quick Wrapped, PDF, EPUB, illustrated Kobo EPUB, offline HTML, PNG, poster and square summary generated. Fitted player bounds checked at 390 × 844; Classic and Spanish UI switching succeeded. Midnight deck visually inspected with and without simulated covers. No network cover access was tested. Native Safari, deployed PWA, physical Kobo, and actual new video encoding were not tested in this release. Spanish remains partial. Video frames share the new renderer, with existing crossfade recording behavior retained.

The standard EPUB and offline HTML remain reflowable rather than embedding the editorial plates. The poster and square summary retain their separate compositions. The browser uses raster card images plus an accessible text transcript; As of v2.1.3, Editorial animation uses timed content regions (headlines, statistics, individual cover tiles and ranking rows, and directional chart/artwork reveals) composed from the original card pixels and printed background. Classic remains available for the old individual-element animation.
